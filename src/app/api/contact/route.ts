import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  company?: string;
  project?: string;
  services?: string[];
  source?: string;
  captchaToken?: string;
};

const MAX_FILES = 5;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [
  "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "png", "jpg", "jpeg", "zip",
];

type Attachment = { filename: string; content: Buffer };

const asText = (value: FormDataEntryValue | null) =>
  typeof value === "string" ? value : undefined;

/** Accepts the original JSON body, or multipart form data when the visitor attached files. */
async function readRequest(
  req: Request,
): Promise<{ body: ContactPayload; attachments: Attachment[]; error?: string }> {
  const contentType = req.headers.get("content-type") || "";
  if (!contentType.includes("multipart/form-data")) {
    return { body: (await req.json()) as ContactPayload, attachments: [] };
  }

  const form = await req.formData();
  const body: ContactPayload = {
    name: asText(form.get("name")),
    email: asText(form.get("email")),
    phone: asText(form.get("phone")),
    location: asText(form.get("location")),
    company: asText(form.get("company")),
    project: asText(form.get("project")),
    source: asText(form.get("source")),
    captchaToken: asText(form.get("captchaToken")),
    services: form.getAll("services").filter((v): v is string => typeof v === "string"),
  };

  const files = form
    .getAll("files")
    .filter((v): v is File => typeof v !== "string" && v.size > 0);
  if (files.length > MAX_FILES) {
    return { body, attachments: [], error: `Please attach at most ${MAX_FILES} files.` };
  }
  const attachments: Attachment[] = [];
  for (const file of files) {
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      return { body, attachments: [], error: "This file type is not allowed." };
    }
    if (file.size > MAX_FILE_BYTES) {
      return { body, attachments: [], error: "Each file must be 10 MB or smaller." };
    }
    attachments.push({
      // keep only the base name so a crafted filename cannot carry a path
      filename: file.name.replace(/[\\/]/g, "_"),
      content: Buffer.from(await file.arrayBuffer()),
    });
  }
  return { body, attachments };
}

export async function POST(req: Request) {
  try {
    const { body, attachments, error: requestError } = await readRequest(req);
    if (requestError) {
      return NextResponse.json({ error: requestError }, { status: 400 });
    }
    const {
      name,
      email,
      phone,
      location,
      company,
      project,
      services,
      source,
      captchaToken,
    } = body;

    if (!name || !email || !project || !source) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 },
      );
    }

    if (!captchaToken) {
      return NextResponse.json(
        { error: "reCAPTCHA verification failed. Please try again." },
        { status: 400 },
      );
    }

    // Verify ReCAPTCHA Secret
    const recaptchaSecretKey = process.env.RECAPTCHA_SECRET_KEY;
    if (recaptchaSecretKey) {
      const verifyRes = await fetch(
        `https://www.google.com/recaptcha/api/siteverify?secret=${recaptchaSecretKey}&response=${captchaToken}`,
        { method: "POST" },
      );

      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        return NextResponse.json(
          { error: "Invalid reCAPTCHA token." },
          { status: 400 },
        );
      }
    }

    const smtpHost = process.env.SMTP_HOST || process.env.MAIL_HOST;
    const smtpPort = Number(
      process.env.SMTP_PORT || process.env.MAIL_PORT || 587,
    );
    const smtpUser =
      process.env.SMTP_USER ||
      process.env.SMTP_USERNAME ||
      process.env.MAIL_USERNAME;
    const smtpPass = process.env.SMTP_PASS || process.env.MAIL_PASSWORD;
    const smtpEncryption = (
      process.env.SMTP_ENCRYPTION ||
      process.env.MAIL_ENCRYPTION ||
      ""
    ).toLowerCase();
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || smtpUser;

    const secure =
      smtpEncryption === "ssl" ||
      smtpEncryption === "smtps" ||
      smtpPort === 465;

    if (!smtpHost || !smtpPort || !smtpUser || !smtpPass || !receiverEmail) {
      return NextResponse.json(
        { error: "Email server is not configured." },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure,
      requireTLS: smtpEncryption === "tls",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    console.log("SMTP Ready calling verify...");
    await transporter.verify();

    const selectedServices =
      services && services.length > 0 ? services.join(", ") : "None selected";
    const resolvedPhone = phone || "Not provided";
    const resolvedLocation = location || company || "Not provided";

    const subject = `New Contact Inquiry from ${name}`;
    const text = `
New inquiry received:

Name: ${name}
Email: ${email}
Phone: ${resolvedPhone}
Location: ${resolvedLocation}
Source: ${source}
Services: ${selectedServices}
Attachments: ${attachments.length ? attachments.map((a) => a.filename).join(", ") : "None"}
Project Description:
${project}
`.trim();

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
        <h2 style="margin-bottom: 12px;">New Contact Inquiry</h2>
        <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
          <tr><td style="padding: 8px; font-weight: 600;">Name</td><td style="padding: 8px;">${name}</td></tr>
          <tr><td style="padding: 8px; font-weight: 600;">Email</td><td style="padding: 8px;">${email}</td></tr>
          <tr><td style="padding: 8px; font-weight: 600;">Phone</td><td style="padding: 8px;">${resolvedPhone}</td></tr>
          <tr><td style="padding: 8px; font-weight: 600;">Location</td><td style="padding: 8px;">${resolvedLocation}</td></tr>
          <tr><td style="padding: 8px; font-weight: 600;">Source</td><td style="padding: 8px;">${source}</td></tr>
          <tr><td style="padding: 8px; font-weight: 600;">Services</td><td style="padding: 8px;">${selectedServices}</td></tr>
          <tr><td style="padding: 8px; font-weight: 600; vertical-align: top;">Project</td><td style="padding: 8px; white-space: pre-wrap;">${project}</td></tr>
        </table>
      </div>
    `;

    await transporter.sendMail({
      from: `"Contact Form" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: email,
      subject,
      text,
      html,
      attachments,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown email transport error";
    console.error("Contact email send failed:", message);

    return NextResponse.json(
      {
        error:
          process.env.NODE_ENV === "development"
            ? `Unable to send inquiry: ${message}`
            : "Unable to send the inquiry right now.",
      },
      { status: 500 },
    );
  }
}
