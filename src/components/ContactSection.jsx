"use client";

import { useState } from "react";
import { PROFILE } from "@/data/profile";
import IconComponent from "@/components/IconComponent";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
    if (submitted) setSubmitted(false);
  };

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      setCopiedField("");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim() || `Portfolio Inquiry from ${name}`;
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
    setError("");
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="relative z-10 -mb-24 bg-transparent pt-20 lg:-mb-28 lg:pt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 rounded-2xl border border-borderPrimary/80 bg-white p-6 card-shadow sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-16">
          {/* Left column: Contact info */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl">
              Let&apos;s discuss your project
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {PROFILE.availabilityNote} Reach out directly via email, phone,
              or the message form.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email card */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-transparent bg-surface-light p-4 transition-all hover:border-borderPrimary hover:bg-white hover:shadow-md">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 flex-1 items-center gap-4"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-[#A53DFF] transition-colors">
                    <IconComponent iconName="mail" iconSize={22} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted">
                      My Email
                    </p>
                    <p className="truncate text-sm font-semibold text-textPrimary sm:text-[15px]">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, "email")}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-borderPrimary bg-white text-textSoecondary transition-colors hover:border-[#A53DFF] hover:text-[#A53DFF]"
                >
                  <IconComponent
                    iconName={copiedField === "email" ? "check" : "copy"}
                    iconSize={16}
                  />
                </button>
              </div>

              {/* Phone card */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-transparent bg-surface-light p-4 transition-all hover:border-borderPrimary hover:bg-white hover:shadow-md">
                <a
                  href={PROFILE.phoneHref}
                  className="flex min-w-0 flex-1 items-center gap-4"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-[#A53DFF]">
                    <IconComponent iconName="phone" iconSize={22} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted">
                      Call Me Now
                    </p>
                    <p className="truncate text-sm font-semibold text-textPrimary sm:text-[15px]">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, "phone")}
                  aria-label="Copy phone number"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-borderPrimary bg-white text-textSoecondary transition-colors hover:border-[#A53DFF] hover:text-[#A53DFF]"
                >
                  <IconComponent
                    iconName={copiedField === "phone" ? "check" : "copy"}
                    iconSize={16}
                  />
                </button>
              </div>

              {/* Resume download card */}
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="flex items-center gap-4 rounded-xl border border-transparent bg-surface-light p-4 transition-all hover:border-borderPrimary hover:bg-white hover:shadow-md"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-[#A53DFF]">
                  <IconComponent iconName="download" iconSize={22} />
                </span>
                <div>
                  <p className="text-xs font-medium text-muted">Resume</p>
                  <p className="text-sm font-semibold text-textPrimary sm:text-[15px]">
                    Download CV (PDF)
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-muted">
              Prefer to write a quick note? Fill out the form below to open a
              pre-filled email in your default mail client.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-navy-soft"
                  >
                    Name <span className="text-[#A53DFF]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-1.5 w-full border-0 border-b-2 border-borderPrimary bg-transparent px-0 py-2.5 text-sm text-textPrimary placeholder:text-subtle transition-colors focus:border-[#A53DFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-navy-soft"
                  >
                    Email <span className="text-[#A53DFF]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full border-0 border-b-2 border-borderPrimary bg-transparent px-0 py-2.5 text-sm text-textPrimary placeholder:text-subtle transition-colors focus:border-[#A53DFF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-navy-soft"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project discussion, role opportunity, etc."
                  className="mt-1.5 w-full border-0 border-b-2 border-borderPrimary bg-transparent px-0 py-2.5 text-sm text-textPrimary placeholder:text-subtle transition-colors focus:border-[#A53DFF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-navy-soft"
                >
                  Message <span className="text-[#A53DFF]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me a bit about your project or role..."
                  className="mt-1.5 w-full resize-none border-0 border-b-2 border-borderPrimary bg-transparent px-0 py-2.5 text-sm text-textPrimary placeholder:text-subtle transition-colors focus:border-[#A53DFF] focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
                >
                  {error}
                </p>
              )}

              {submitted && (
                <p
                  role="status"
                  className="flex items-center gap-2 rounded-lg bg-primary-tint px-4 py-2.5 text-sm font-medium text-primary-dark"
                >
                  <IconComponent iconName="check" iconSize={16} />
                  Your email client should open with this message pre-filled. You
                  can also email {PROFILE.email} directly.
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-md bg-[#A53DFF] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#A53DFF]/25 transition-colors hover:bg-primary-dark"
                >
                  Submit
                  <IconComponent iconName="send" iconSize={16} iconColor="#FFFFFF" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
