"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Ph from "@/components/redesign/ui/Ph";
import TechTag from "@/components/redesign/case-studies/TechTag";

export default function SocialMediaInfrastructureCaseStudyClient() {
  return (
    <div className="rd">
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="cs-hero section" id="top">
        <div className="wrap">
          <p className="crumbs">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/case-studies">Case Studies</Link><span>/</span>
            <span>Video Upload Optimization</span>
          </p>
          <div className="cs-hero-grid">
            <div className="cs-hero-left">
              <span className="cs-tag">Media Infrastructure</span>
              <h1>Social Media<br /><em>Infrastructure.</em></h1>
              <p className="lede">Building a fast video upload system for large media files with AWS presigned URLs and FFmpeg compression.</p>
              <div className="cs-meta-row">
                <div className="cs-meta-item"><span>Platform</span><strong>Web Application</strong></div>
                <div className="cs-meta-item"><span>Frontend</span><strong>React</strong></div>
                <div className="cs-meta-item"><span>Backend</span><strong>CodeIgniter</strong></div>
                <div className="cs-meta-item"><span>Speciality</span><strong>Large file upload optimization</strong></div>
              </div>
            </div>
            <div className="cs-hero-ph">
              <Ph id="cs-video-upload-hero" tone="#aef0f7" alt="Video upload pipeline" ratio="4 / 5">
                <div className="ph-in">
                  <strong>Image prompt</strong>
                  <span>Server infrastructure visualization showing video upload pipeline, AWS cloud nodes and data flow diagram, dark technical environment with glowing connection lines, editorial tech photography</span>
                </div>
              </Ph>
            </div>
          </div>
          <div className="cs-stats">
            <div className="cs-stat"><b>2GB+</b><span>Files supported</span></div>
            <div className="cs-stat"><b>Direct</b><span>Upload to AWS</span></div>
            <div className="cs-stat"><b>Async</b><span>FFmpeg compression</span></div>
          </div>
        </div>
      </section>

      {/* ── 01 Overview ───────────────────────────────────────────── */}
      <section className="cs-overview section">
        <div className="wrap">
          <div className="cs-overview-in">
            <div className="cs-ov-label"><span>01 — Overview</span></div>
            <div className="cs-ov-body">
              <blockquote className="cs-ov-quote">
                This project focused on building a fast and stable upload infrastructure for a social media platform where users can send large video and media files. The core challenge was keeping the experience smooth even when file sizes reached 2GB or more.
              </blockquote>
              <p className="cs-ov-sub">The frontend was developed in React, while the backend used CodeIgniter. The initial goal was to support upload, compression, and storage in a way that would not overload the backend server or interrupt the user experience.</p>
              <p className="cs-ov-sub">After testing multiple approaches, the final architecture shifted heavy upload work away from the backend by using AWS Presigned URLs for direct upload, with FFmpeg compression handled asynchronously through a separate cron process.</p>
              <div className="cs-objectives">
                <h3 className="cs-obj-title">Core Objectives</h3>
                <ul className="cs-obj-list">
                  {[
                    "Handle large media uploads with minimal backend pressure",
                    "Improve upload stability for long-running file transfers",
                    "Compress videos without blocking the main upload flow",
                    "Keep the architecture scalable for social media traffic",
                  ].map((obj, i) => (
                    <li key={i}>
                      <span className="cs-obj-icon"><ArrowRight size={14} /></span>
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="cs-mosaic">
            <div className="cs-mosaic-a">
              <Ph id="cs-video-overview-a" tone="#aef0f7" alt="Phone uploading a large video" ratio="3 / 4">
                <div className="ph-in"><strong>Image prompt</strong><span>Close-up of a hand holding a smartphone mid-upload, progress ring at 80%, shallow depth of field, cyan rim light, editorial photography</span></div>
              </Ph>
            </div>
            <div className="cs-mosaic-b">
              <Ph id="cs-video-overview-b" tone="#c7b9ff" alt="Creator editing video on laptop" ratio="16 / 10">
                <div className="ph-in"><strong>Image prompt</strong><span>Creator at a desk editing a large video file on a laptop, soft lavender studio light, modern workspace</span></div>
              </Ph>
            </div>
            <div className="cs-mosaic-c">
              <Ph id="cs-video-overview-c" tone="#d9ff3f" alt="2GB file size badge" ratio="16 / 10">
                <div className="ph-in"><strong>Image prompt</strong><span>Abstract chartreuse tile with a bold '2GB+' file badge and a thin upload progress line, flat graphic design</span></div>
              </Ph>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 Features ───────────────────────────────────────────── */}
      <section className="cs-challenges section section--paper" id="features">
        <div className="wrap">
          <div className="cs-sec-head">
            <h2>02 — Features</h2>
            <p className="lede cs-sec-lede">A resilient media pipeline.</p>
          </div>
          <div className="cs-feat-split">
            <ol className="cs-feat-list">
              {[
                { id: "2.1", title: "Direct AWS Presigned Uploads", desc: "The frontend requests a presigned URL from the backend and uploads the file directly to AWS. This removes the need for the backend to act as a file relay and immediately improves speed and scalability." },
                { id: "2.2", title: "Chunk-Based Upload Experimentation", desc: "A second approach split large videos into smaller chunks for safer transfer. This improved reliability compared with backend-only upload, but still introduced complexity for merge and processing logic." },
                { id: "2.3", title: "FFmpeg Compression Workflow", desc: "Video optimization is handled using FFmpeg so that uploaded media can be compressed efficiently without slowing down the interactive upload flow." },
                { id: "2.4", title: "Cron-Driven Processing", desc: "A separate cron job checks for newly uploaded uncompressed videos, downloads them, compresses them, and pushes the optimized version back to AWS." },
                { id: "2.5", title: "Stable Media Storage Layer", desc: "The system stores file metadata after upload completion so the application can reliably track media assets across the platform lifecycle." },
              ].map((f) => (
                <li className="cs-feat-item" key={f.id}>
                  <span className="cs-feat-id">{f.id}</span>
                  <div className="cs-feat-body">
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <aside className="cs-feat-side">
              <Ph id="cs-video-presigned" tone="#c7b9ff" alt="Presigned URL direct upload flow" ratio="4 / 5">
                <div className="ph-in"><strong>Image prompt</strong><span>Isometric diagram: browser sending a file directly to an AWS S3 bucket while the backend only hands over a key, lavender and navy, thin glowing lines</span></div>
              </Ph>
              <p>Direct-to-storage upload via presigned URLs.</p>
            </aside>
          </div>
        </div>
      </section>

      {/* ── 03 Challenges ─────────────────────────────────────────── */}
      <section className="cs-solutions section" id="challenges">
        <div className="wrap">
          <div className="cs-sec-head">
            <h2>03 — Challenges</h2>
            <p className="lede cs-sec-lede">Implementation Hurdles</p>
          </div>
          <div className="cs-sol-grid cs-sol-grid--2">
            {[
              { title: "Slow Large File Uploads", challenge: "Uploading very large videos through the backend made the process slow and fragile.", solution: "Moved upload delivery directly to AWS using presigned URLs so the backend no longer became the bottleneck." },
              { title: "Backend Load Spikes", challenge: "Handling uploads, compression, and file storage together placed too much stress on the application server.", solution: "Separated storage and compression responsibilities so the backend only orchestrates the workflow." },
              { title: "Connection Interruptions", challenge: "A failed connection, page refresh, or browser close could interrupt the full upload flow.", solution: "Improved transfer stability by using direct-to-storage uploads and chunked upload experimentation." },
              { title: "Complex Compression Flow", challenge: "Trying to upload, compress, and persist files in one step created long processing times.", solution: "Moved compression into a separate cron-based FFmpeg workflow after upload completion." },
            ].map((cs, i) => (
              <div className="cs-sol-card" key={i}>
                <span className="cs-sol-idx">0{i + 1}</span>
                <h3>{cs.title}</h3>
                <ul className="cs-sol-pts">
                  <li><strong>Challenge:</strong> {cs.challenge}</li>
                  <li style={{ color: "var(--cobalt)" }}><strong>Solution:</strong> {cs.solution}</li>
                </ul>
              </div>
            ))}
          </div>
          <div className="cs-ba">
            <div className="cs-ba-item">
              <Ph id="cs-video-before" tone="#ffd6d6" alt="Before: backend relay" ratio="16 / 10">
                <div className="ph-in"><strong>Image prompt</strong><span>Congested server rack with a thick bottleneck of video files piling up at one node, muted red tones, technical illustration</span></div>
              </Ph>
              <span className="cs-ba-tag">Before · Backend relay</span>
            </div>
            <div className="cs-ba-item">
              <Ph id="cs-video-after" tone="#d9ff3f" alt="After: direct upload" ratio="16 / 10">
                <div className="ph-in"><strong>Image prompt</strong><span>Clean parallel streams of video files flowing straight into a cloud bucket, chartreuse and navy, calm technical illustration</span></div>
              </Ph>
              <span className="cs-ba-tag cs-ba-tag--after">After · Direct to AWS</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 Strategy ───────────────────────────────────────────── */}
      <section className="cs-arch-band section" id="strategy">
        <div className="wrap">
          <div className="cs-arch-in">
            <div className="cs-arch-left">
              <h2>04 — Strategy<br /><em>&amp; Outcome.</em></h2>
              <p>Presigned URLs, async compression, and cleaner scaling</p>
            </div>
            <div>
              <div className="cs-arch-cols" style={{ marginBottom: "clamp(32px,4vw,56px)" }}>
                <div className="cs-arch-col">
                  <h3>Strategic approach</h3>
                  <ul>
                    {[
                      { title: "Backend De-bottlenecking", desc: "By moving the actual file transfer to AWS, the backend no longer had to receive and stream massive media payloads." },
                      { title: "User Experience Protection", desc: "Uploads became less fragile because the direct-storage approach reduced the number of failure points during transfer." },
                    ].map((s, i) => <li key={i}><strong style={{ color: "#fff" }}>{s.title}:</strong> {s.desc}</li>)}
                  </ul>
                </div>
                <div className="cs-arch-col">
                  <h3>Architecture</h3>
                  <ul>
                    {[
                      { title: "Operational Simplicity", desc: "The backend stayed focused on orchestration, metadata, and workflow control instead of heavy media handling." },
                      { title: "Scalable Media Architecture", desc: "The final solution supports growth in file volume and size while leaving room for future optimization layers." },
                    ].map((s, i) => <li key={i}><strong style={{ color: "#fff" }}>{s.title}:</strong> {s.desc}</li>)}
                  </ul>
                </div>
              </div>
              <div className="cs-implications">
                <h3>What We Learned</h3>
                <ul>
                  <li>A solution that works is not always the most efficient one.</li>
                  <li>Presigned URLs are a strong pattern for direct, scalable uploads.</li>
                  <li>Compression is often best handled asynchronously after upload completion.</li>
                  <li>Performance optimization matters a lot in media-heavy social platforms.</li>
                </ul>
                <p className="cs-impl-footer">The project reinforced how architecture choices directly affect reliability, cost, and user trust in real-world production systems.</p>
              </div>
              <div className="cs-conclusion">
                <h3>Conclusion</h3>
                <p>The final social media upload system delivers a faster and more stable way to handle large video files.</p>
                <p>By combining AWS Presigned URLs, FFmpeg compression, and cron-driven processing, the platform now supports large media uploads with less backend strain and a better user experience.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stack ─────────────────────────────────────────────────── */}
      <section className="cs-stack section" id="stack">
        <div className="wrap">
          <div className="cs-stack-in">
            <div className="cs-stack-head">
              <div className="cs-stack-left">
                <h2>The <em>stack.</em></h2>
                <p>Technologies chosen for performance, scalability, and long-term maintainability.</p>
              </div>
              <span className="cs-stack-count">04</span>
            </div>
            <div className="cs-stack-tags">
              {["React", "CodeIgniter", "AWS S3", "FFmpeg"].map((t, i) => (
                <TechTag key={i} name={t} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="join section">
        <div className="wrap">
          <div className="join-in">
            <div>
              <h2>Moving large files<br />at <em>scale?</em></h2>
              <p className="lede">We design upload and media pipelines that stay fast and stable under real traffic.</p>
            </div>
            <div className="hero-actions">
              <Link href="/#contact" className="btn btn--solid">Start a conversation</Link>
              <Link href="/case-studies" className="btn btn--line">All case studies</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
