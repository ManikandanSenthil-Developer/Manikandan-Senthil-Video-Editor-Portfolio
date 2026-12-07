import { useState } from "react";
import { Mail, Instagram, Linkedin, Copy, Check, ArrowUpRight, Send, AlertCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface FormState {
  name: string;
  email: string;
  subject: string;
  projectType: string;
  message: string;
  honeypot: string; // Anti-spam bot field
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  general?: string;
}

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RECIPIENT_EMAIL = "2023pecai442@gmail.com";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    projectType: "YouTube / Long-Form Edit",
    message: "",
    honeypot: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RECIPIENT_EMAIL);
    setCopied(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2500);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validate Name
    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }

    // Validate Email
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Validate Subject
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required.";
    } else if (formData.subject.trim().length < 2) {
      newErrors.subject = "Subject must be at least 2 characters.";
    }

    // Validate Message
    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 5) {
      newErrors.message = "Message must be at least 5 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent duplicate submissions
    if (status === "submitting") return;

    // Reset status messages
    setStatusMessage("");
    setErrors({});

    // Client-side validation
    if (!validateForm()) {
      return;
    }

    // Silent bot trap
    if (formData.honeypot && formData.honeypot.trim().length > 0) {
      setStatus("error");
      setStatusMessage("MESSAGE COULD NOT BE SENT. PLEASE TRY AGAIN.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          projectType: formData.projectType,
          message: formData.message.trim(),
          honeypot: formData.honeypot,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setStatus("success");
        setStatusMessage("MESSAGE SENT SUCCESSFULLY.");
        toast.success("Message sent successfully!");
        // Clear form only on successful submission
        setFormData({
          name: "",
          email: "",
          subject: "",
          projectType: "YouTube / Long-Form Edit",
          message: "",
          honeypot: "",
        });
        setErrors({});
      } else {
        setStatus("error");
        const errMsg =
          data.message ||
          "MESSAGE COULD NOT BE SENT. PLEASE TRY AGAIN.";
        setStatusMessage(errMsg);
        if (data.errors) {
          setErrors(data.errors);
        }
        toast.error("Failed to send message. Please try again.");
      }
    } catch (err: unknown) {
      console.error("[Submission Error]:", err);
      setStatus("error");
      setStatusMessage("MESSAGE COULD NOT BE SENT. PLEASE TRY AGAIN.");
      toast.error("Network error. Please check your connection and try again.");
    }
  };

  const socialLinks = [
    {
      label: "LinkedIn",
      handle: "in/manikandansenthil2005",
      href: "https://www.linkedin.com/in/manikandansenthil2005/",
      icon: Linkedin,
    },
    {
      label: "Instagram",
      handle: "@zackyroar",
      href: "https://www.instagram.com/zackyroar/",
      icon: Instagram,
    },
    {
      label: "Direct Email",
      handle: RECIPIENT_EMAIL,
      href: `mailto:${RECIPIENT_EMAIL}`,
      icon: Mail,
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 border-b border-border bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-12 border-b border-neutral-800">
          <div>
            <div className="font-mono text-xs text-neutral-400 uppercase tracking-widest mb-1">
              CONTACT
            </div>
            <h2 className="editorial-title text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
              Start a Project
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 max-w-sm">
            Available for YouTube series, technical explainer videos, and creator post-production.
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Info & Social Connections */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Let's discuss your next video edit.
              </h3>
              <p className="text-neutral-400 font-sans text-sm sm:text-base leading-relaxed">
                Send an email or message through social channels with your footage overview, sample references, and timeline targets.
              </p>
            </div>

            {/* Email Copy Card */}
            <div className="p-5 border border-neutral-800 bg-black">
              <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2">
                Direct Email
              </div>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${RECIPIENT_EMAIL}`}
                  className="font-mono text-sm sm:text-base text-white hover:underline truncate"
                >
                  {RECIPIENT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 border border-neutral-800 hover:border-neutral-600 bg-neutral-900 text-neutral-300 hover:text-white transition-colors"
                  aria-label="Copy email address"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            {/* Social Channels */}
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-500">
                Direct Channels
              </div>
              <div className="divide-y divide-neutral-900 border border-neutral-800 bg-black">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 flex items-center justify-between hover:bg-neutral-900/60 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <s.icon size={18} className="text-neutral-400 group-hover:text-white transition-colors" />
                      <div>
                        <span className="font-display font-medium text-sm text-foreground block">
                          {s.label}
                        </span>
                        <span className="font-mono text-xs text-neutral-500 block">
                          {s.handle}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight size={16} className="text-neutral-500 group-hover:text-white transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-neutral-800 bg-black p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-800">
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  Project Inquiry
                </span>
                <span className="font-mono text-[11px] text-emerald-400 uppercase">
                  ● Real-Time Delivery
                </span>
              </div>

              {/* Status Banner */}
              {status === "success" && (
                <div className="mb-6 p-4 border border-emerald-500/40 bg-emerald-950/20 text-emerald-400 font-mono text-xs flex items-start gap-3">
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-emerald-400" />
                  <div>
                    <span className="font-semibold block uppercase">
                      MESSAGE SENT SUCCESSFULLY.
                    </span>
                    <span className="text-neutral-300 block mt-1 font-sans text-xs">
                      Your message was accepted by the email provider and delivered to {RECIPIENT_EMAIL}.
                    </span>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="mb-6 p-4 border border-red-500/40 bg-red-950/20 text-red-400 font-mono text-xs flex items-start gap-3">
                  <AlertCircle size={16} className="shrink-0 mt-0.5 text-red-400" />
                  <div>
                    <span className="font-semibold block uppercase">
                      MESSAGE COULD NOT BE SENT. PLEASE TRY AGAIN.
                    </span>
                    {statusMessage && statusMessage !== "MESSAGE COULD NOT BE SENT. PLEASE TRY AGAIN." && (
                      <span className="text-neutral-300 block mt-1 font-sans text-xs">
                        {statusMessage}
                      </span>
                    )}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Honeypot Spam Protection (Hidden from humans) */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  style={{ position: "absolute", left: "-9999px", opacity: 0 }}
                  aria-hidden="true"
                />

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs uppercase tracking-wider text-neutral-400 block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      disabled={status === "submitting"}
                      className={`w-full bg-neutral-950 border px-3.5 py-3 text-sm text-foreground placeholder:text-neutral-600 focus:outline-none font-sans ${
                        errors.name ? "border-red-500" : "border-neutral-800 focus:border-neutral-500"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-400 font-mono text-[11px] mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs uppercase tracking-wider text-neutral-400 block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      disabled={status === "submitting"}
                      className={`w-full bg-neutral-950 border px-3.5 py-3 text-sm text-foreground placeholder:text-neutral-600 focus:outline-none font-sans ${
                        errors.email ? "border-red-500" : "border-neutral-800 focus:border-neutral-500"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-400 font-mono text-[11px] mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Subject & Project Scope */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs uppercase tracking-wider text-neutral-400 block">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Project subject or title"
                      value={formData.subject}
                      onChange={(e) => {
                        setFormData({ ...formData, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: undefined });
                      }}
                      disabled={status === "submitting"}
                      className={`w-full bg-neutral-950 border px-3.5 py-3 text-sm text-foreground placeholder:text-neutral-600 focus:outline-none font-sans ${
                        errors.subject ? "border-red-500" : "border-neutral-800 focus:border-neutral-500"
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-red-400 font-mono text-[11px] mt-1">{errors.subject}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs uppercase tracking-wider text-neutral-400 block">
                      Project Type
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      disabled={status === "submitting"}
                      className="w-full bg-neutral-950 border border-neutral-800 px-3.5 py-3 text-sm text-foreground focus:outline-none focus:border-neutral-500 font-sans cursor-pointer"
                    >
                      <option value="YouTube / Long-Form Edit">YouTube Series / Long-Form Video</option>
                      <option value="Tech Explainer & Motion Breakdown">Tech Explainer & Motion Breakdown</option>
                      <option value="Short-Form & Social Retention">Short-Form / Social Retention Cuts</option>
                      <option value="Color Grading & Finishing">Color Grading & Post-Finishing</option>
                      <option value="Creator Collaboration Retainer">Ongoing Creator Retainer</option>
                    </select>
                  </div>
                </div>

                {/* Message Field */}
                <div className="space-y-1.5">
                  <label className="font-mono text-xs uppercase tracking-wider text-neutral-400 block">
                    Message Details *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Provide details about your footage, timeline targets, references, and deliverables..."
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    disabled={status === "submitting"}
                    className={`w-full bg-neutral-950 border px-3.5 py-3 text-sm text-foreground placeholder:text-neutral-600 focus:outline-none font-sans resize-none ${
                      errors.message ? "border-red-500" : "border-neutral-800 focus:border-neutral-500"
                    }`}
                  />
                  {errors.message && (
                    <p className="text-red-400 font-mono text-[11px] mt-1">{errors.message}</p>
                  )}
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full flex items-center justify-center gap-2 bg-foreground text-background font-mono text-xs uppercase tracking-widest font-semibold py-4 hover:bg-neutral-200 transition-colors border border-foreground disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={14} className={status === "submitting" ? "animate-pulse" : ""} />
                  <span>{status === "submitting" ? "SENDING..." : "Send Inquiry"}</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
