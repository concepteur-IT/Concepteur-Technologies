"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, DragEvent, FormEvent, KeyboardEvent } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { INTERESTS, SOURCES } from "@/data/redesign/home";

const MAX_FILES = 5;
const MAX_BYTES = 10 * 1024 * 1024;
const ACCEPT = ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.png,.jpg,.jpeg,.zip";

type Status = "idle" | "loading" | "success" | "error";

const formatSize = (n: number) =>
  n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  source: "",
  otherSourceDetail: "",
  project: "",
  services: [] as string[],
  otherServiceDetail: "",
};

/**
 * Same fields, validation rules, reCAPTCHA and /api/contact call as the existing form,
 * with the redesigned look and file attachments.
 */
export default function ContactForm() {
  const [data, setData] = useState(EMPTY);
  const [files, setFiles] = useState<File[]>([]);
  const [fileMsg, setFileMsg] = useState("");
  const [dragging, setDragging] = useState(false);
  const [wasValidated, setWasValidated] = useState(false);
  const [sourceInvalid, setSourceInvalid] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [statusText, setStatusText] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (name: keyof typeof EMPTY, value: string) =>
    setData((d) => ({ ...d, [name]: value }));
  const onText =
    (name: keyof typeof EMPTY) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      set(name, e.target.value);

  const toggleService = (service: string) =>
    setData((d) => ({
      ...d,
      services: d.services.includes(service)
        ? d.services.filter((s) => s !== service)
        : [...d.services, service],
    }));

  const addFiles = (list: FileList | File[]) => {
    setFileMsg("");
    const skipped: string[] = [];
    const next = [...files];
    Array.from(list).forEach((f) => {
      if (next.length >= MAX_FILES) skipped.push(`${f.name} (max ${MAX_FILES} files)`);
      else if (f.size > MAX_BYTES) skipped.push(`${f.name} (over 10 MB)`);
      else if (!next.some((g) => g.name === f.name && g.size === f.size)) next.push(f);
    });
    if (skipped.length) setFileMsg(`Not added: ${skipped.join(", ")}`);
    setFiles(next);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setStatusText("");
    setWasValidated(true);

    const form = formRef.current!;
    let bad = !form.checkValidity();
    if (!data.source) {
      setSourceInvalid(true);
      bad = true;
    }
    if (bad) {
      const first = form.querySelector<HTMLElement>(":invalid");
      if (first) first.focus();
      setStatus("error");
      setStatusText("Please complete the highlighted fields.");
      return;
    }
    if (!captchaToken) {
      setStatus("error");
      setStatusText("Please verify that you are not a robot.");
      return;
    }

    const services = data.services.includes("Other")
      ? [
          ...data.services.filter((s) => s !== "Other"),
          data.otherServiceDetail.trim() ? `Other: ${data.otherServiceDetail.trim()}` : "Other",
        ]
      : data.services;
    const source =
      data.source === "Other" && data.otherSourceDetail.trim()
        ? `Other: ${data.otherSourceDetail.trim()}`
        : data.source;

    setStatus("loading");
    try {
      let response: Response;
      if (files.length === 0) {
        // no attachments: the same JSON request the existing form sends
        response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            phone: data.phone,
            source,
            project: data.project,
            services,
            captchaToken,
          }),
        });
      } else {
        const body = new FormData();
        body.set("name", data.name);
        body.set("email", data.email);
        body.set("phone", data.phone);
        body.set("source", source);
        body.set("project", data.project);
        body.set("captchaToken", captchaToken);
        services.forEach((s) => body.append("services", s));
        files.forEach((f) => body.append("files", f));
        response = await fetch("/api/contact", { method: "POST", body });
      }
      if (!response.ok) throw new Error("Unable to send inquiry");

      setStatus("success");
      setStatusText("Inquiry sent successfully!");
      setData(EMPTY);
      setFiles([]);
      setWasValidated(false);
      setSourceInvalid(false);
      setCaptchaToken(null);
      recaptchaRef.current?.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
      setStatusText("Unable to send inquiry right now. Please try again.");
    }
  };

  return (
    <form
      ref={formRef}
      className={`form${wasValidated ? " was-validated" : ""}`}
      id="contactForm"
      noValidate
      onSubmit={onSubmit}
    >
      <label className="fld" data-msg="Please enter your name">
        <input name="name" placeholder=" " autoComplete="name" required value={data.name} onChange={onText("name")} />
        <span>Your name *</span>
      </label>
      <label className="fld" data-msg="Please enter a valid email address" suppressHydrationWarning>
        <input type="email" name="email" placeholder=" " autoComplete="email" required suppressHydrationWarning value={data.email} onChange={onText("email")} />
        <span>Email address *</span>
      </label>
      <label className="fld">
        <input type="tel" name="phone" placeholder=" " autoComplete="tel" value={data.phone} onChange={onText("phone")} />
        <span>Phone number / WhatsApp</span>
      </label>

      <SourceDropdown
        value={data.source}
        invalid={sourceInvalid}
        onChange={(v) => {
          set("source", v);
          setSourceInvalid(false);
        }}
      />

      {data.source === "Other" && (
        <div className="full">
          <label className="fld">
            <input name="otherSourceDetail" placeholder=" " value={data.otherSourceDetail} onChange={onText("otherSourceDetail")} />
            <span>Where did you hear about us?</span>
          </label>
        </div>
      )}

      <fieldset className="full chips">
        <legend>I am interested in...</legend>
        <div className="chip-row">
          {INTERESTS.map((s) => (
            <label key={s}>
              <input type="checkbox" name="services" value={s} checked={data.services.includes(s)} onChange={() => toggleService(s)} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {data.services.includes("Other") && (
        <div className="full">
          <label className="fld">
            <input name="otherServiceDetail" placeholder=" " value={data.otherServiceDetail} onChange={onText("otherServiceDetail")} />
            <span>What are you looking for?</span>
          </label>
        </div>
      )}

      <label className="fld full" data-msg="Please tell us a little about your project">
        <textarea name="project" rows={3} placeholder=" " required value={data.project} onChange={onText("project")} />
        <span>Brief project details *</span>
      </label>

      <div className="full attach">
        <input
          ref={fileInputRef}
          type="file"
          multiple
          hidden
          accept={ACCEPT}
          onChange={(e) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          className={`attach-btn${dragging ? " drag" : ""}`}
          onClick={() => fileInputRef.current?.click()}
          onDragEnter={(e) => { e.preventDefault(); setDragging(true); }}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={(e) => { e.preventDefault(); setDragging(false); }}
          onDrop={onDrop}
        >
          <i className="clip" aria-hidden="true" />
          <span>
            <b>
              Attach files <em>(optional)</em>
            </b>
            <small>Drop files here or browse. PDF, DOC, PNG, JPG, ZIP. Up to {MAX_FILES} files, 10 MB each.</small>
          </span>
        </button>
        <ul className="attach-list">
          {files.map((f, i) => (
            <li key={`${f.name}-${f.size}`}>
              <span>{f.name}</span>
              <small>{formatSize(f.size)}</small>
              <button
                type="button"
                aria-label={`Remove ${f.name}`}
                onClick={() => {
                  setFileMsg("");
                  setFiles((list) => list.filter((_, k) => k !== i));
                }}
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
        <p className="attach-msg" role="status" aria-live="polite">
          {fileMsg}
        </p>
      </div>

      <div className="full">
        <ReCAPTCHA
          ref={recaptchaRef}
          sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "dummy_key_to_satisfy_build"}
          onChange={setCaptchaToken}
          theme="light"
        />
      </div>

      <div className="full form-foot">
        <button className="btn btn--solid" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Send inquiry"}
          <i className="arr" />
        </button>
        <p
          className={`form-status${status === "error" ? " err" : status === "success" ? " ok" : ""}`}
          role="status"
          aria-live="polite"
        >
          {statusText}
        </p>
      </div>

      <small className="full">
        {status === "success"
          ? "Thank you for reaching out! One of our senior team members or our CTO is already reviewing your details and will reach out to you very soon."
          : "* Once you send your inquiry, one of our senior team members or our CTO will personally review your details and reach out to you promptly to discuss your project."}
      </small>
    </form>
  );
}

/** Accessible custom listbox with the floating label of the other fields. */
function SourceDropdown({
  value,
  invalid,
  onChange,
}: {
  value: string;
  invalid: boolean;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const labId = useId();
  const valId = useId();

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [open]);

  const openList = () => {
    setCur(Math.max(0, SOURCES.indexOf(value)));
    setOpen(true);
  };
  const choose = (i: number) => {
    onChange(SOURCES[i]);
    setOpen(false);
    btnRef.current?.focus();
  };
  const move = (delta: number) => setCur((c) => (c + delta + SOURCES.length) % SOURCES.length);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (open) move(1);
      else openList();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (open) move(-1);
      else openList();
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(cur);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`dd${open ? " open" : ""}${value ? " has-val" : ""}${invalid ? " invalid" : ""}`}
    >
      <button
        ref={btnRef}
        className="dd-btn"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${labId} ${valId}`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        <span className="dd-lab" id={labId}>How did you hear about us? *</span>
        <span className="dd-val" id={valId}>{value}</span>
      </button>
      <ul className="dd-list" role="listbox" tabIndex={-1}>
        {SOURCES.map((s, i) => (
          <li
            key={s}
            role="option"
            aria-selected={value === s}
            className={cur === i ? "is-active" : undefined}
            onClick={() => choose(i)}
            onMouseMove={() => setCur(i)}
          >
            {s}
          </li>
        ))}
      </ul>
      <p className="dd-err" role="alert" hidden={!invalid}>
        Please choose an option
      </p>
    </div>
  );
}
