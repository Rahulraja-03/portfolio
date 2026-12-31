"use client";

import { useState } from "react";
import { PROFILE } from "@/data/profile";
import ContactCard from "@/components/ContactCard";
import { handleDownloadCV, openMail } from "@/utils/sharedService";
import Input from "@/components/form/Input";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import TextArea from "@/components/form/TextArea";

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

  const handleChange = (name, value) => {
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

    setSubmitted(true);
    setError("");
    openMail({ subject, body });
  };

  return (
    <section id="contact" className="relative z-10 -mb-24 bg-transparent pt-12 lg:-mb-28 lg:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 rounded-2xl border border-borderPrimary/80 bg-white p-6 card-shadow sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-16">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl">
              Let&apos;s discuss your project
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {PROFILE.availabilityNote} Reach out directly via email, phone,
              or the message form.
            </p>

            <div className="mt-8 space-y-4">
              <ContactCard iconName={'mail'} title={'My Email'} content={PROFILE.email}
                btnIconName={copiedField === "email" ? "check" : "copy"}
                btnAriaLabel={copiedField === "email" ? "Email copied" : "Copy email address"}
                onConfirm={() => handleCopy(PROFILE.email, "email")} />
              <ContactCard iconName={'phone'} title={'Call Me Now'} content={PROFILE.phone}
                btnIconName={copiedField === "phone" ? "check" : "copy"}
                btnAriaLabel={copiedField === "phone" ? "Phone number copied" : "Copy phone number"}
                onConfirm={() => handleCopy(PROFILE.phone, "phone")} />
              <ContactCard iconName={'download'} title={'Resume'} content={'Download CV (PDF)'}
                btnIconName={"download"} btnAriaLabel="Download CV (PDF)"
                onConfirm={() => handleDownloadCV()} />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-muted">
              Prefer to write a quick note? Fill out the form below to open a
              pre-filled email in your default mail client.
            </p>
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input id="contact-name" labelName="Name" placeholder="Your name" value={formData.name} handleChange={(e) => handleChange("name", e.target.value)} />
                <Input id="contact-email" inputType="email" labelName="Email" placeholder="you@example.com" value={formData.email} handleChange={(e) => handleChange("email", e.target.value)} />
              </div>
              <Input id="contact-subject" inputType="text" isRequired={false} labelName="Subject" placeholder="Project discussion, role opportunity, etc."
                value={formData.subject} handleChange={(e) => handleChange("subject", e.target.value)} />
              <TextArea id="contact-message" labelName="Message" placeholder="Tell me a bit about your project or role..."
                value={formData.message} handleChange={(e) => handleChange("message", e.target.value)} />
              {error && (
                <p role="alert" className="rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">{error}</p>
              )}
              {submitted && (
                <Badge role="status" iconSide={'left'} iconName={"check"} iconSize={16} badgeDesign={'gap-2 rounded-lg bg-primary-tint px-4 py-2.5 text-sm font-medium text-primary-dark'}
                  badgeName={`Your email client should open with this message pre-filled. You can also email ${PROFILE.email} directly.`} />
              )}
              <div className="pt-2 flex items-center justify-center sm:block">
                <Button type="submit" btnName={'Submit'} btnDesign={'w-full max-w-xs sm:w-auto px-7 py-3.5 normalButton'} iconSide={'right'} iconName="send" iconSize={16} />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
