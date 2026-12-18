"use client";

import { gaEvent } from "@/lib/campaign-analytics";
import { CONSENT_TEXT, CONSENT_VERSION } from "@/lib/signup-contract";

import { useState, useEffect, useCallback, useRef } from "react";
import { X, Mail, User, ArrowRight, Check, Loader2 } from "lucide-react";

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SignupModal({ isOpen, onClose }: SignupModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const handleClose = useCallback(() => {
    onClose();
    // Reset form after close animation
    setTimeout(() => {
      setConsent(false);
      setFirstName("");
      setLastName("");
      setEmail("");
      setStatus("idle");
      setMessage("");
    }, 300);
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLInputElement>("input")?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
      }
      if (event.key !== "Tab") return;
      const elements = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), a[href], [tabindex="0"]'
      ) ?? []);
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (!first) {
        event.preventDefault();
        dialogRef.current?.focus();
      } else if (event.shiftKey && (document.activeElement === first || !dialogRef.current?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current?.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [isOpen, handleClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !consent || status === "loading") return;
    setStatus("loading");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email, consent, consentVersion: CONSENT_VERSION,
          firstName: firstName || undefined,
          lastName: lastName || undefined,
        }),
      });

      const data = await res.json();

      if (res.ok && data.recorded === true && typeof data.subscribed === "boolean") {
        setStatus(data.subscribed ? "success" : "error");
        setMessage(data.message);
        if (!data.subscribed) return;
        gaEvent("email_signup", { method: "company_theatre_modal" });
        setEmail("");
        setFirstName("");
        setLastName("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog" aria-modal="true" aria-labelledby="newsletter-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      onClick={handleClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal */}
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto bg-black border border-white/20 shadow-[12px_12px_0_0_#ff3b1d] p-8 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
          aria-label="Close"
        >
          <X size={24} />
        </button>

        <h3 id="newsletter-title" className="text-2xl font-bold uppercase tracking-[0.05em] text-white md:text-3xl">
          Get first word on our next production.
        </h3>
        <p className="mt-4 text-base leading-7 text-white/72">
          Join our mailing list for production news and ticket updates.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="relative block">
              <span className="mb-2 block text-sm text-white/80">First name (optional)</span>
              <User className="absolute left-4 bottom-4 text-gray-400" size={18} />
              <input
                type="text"
                value={firstName}
                onChange={(e) => { setFirstName(e.target.value); if (status !== "idle") setStatus("idle"); }}
                aria-label="First name" maxLength={100} placeholder="First name"
                className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent transition-all"
                disabled={status === "loading" || status === "success"}
              />
            </label>
            <label className="relative block">
              <span className="mb-2 block text-sm text-white/80">Last name (optional)</span>
              <User className="absolute left-4 bottom-4 text-gray-400" size={18} />
              <input
                type="text"
                value={lastName}
                onChange={(e) => { setLastName(e.target.value); if (status !== "idle") setStatus("idle"); }}
                aria-label="Last name" maxLength={100} placeholder="Last name"
                className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent transition-all"
                disabled={status === "loading" || status === "success"}
              />
            </label>
          </div>

          <label className="relative block">
              <span className="mb-2 block text-sm text-white/80">Email address</span>
            <Mail className="absolute left-4 bottom-4 text-gray-400" size={18} />
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (status !== "idle") setStatus("idle"); }}
              aria-label="Email address" maxLength={254} placeholder="Email address"
              className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent transition-all"
              disabled={status === "loading" || status === "success"}
              required
            />
          </label>

        <label className="flex items-start gap-3 text-sm text-white/80 leading-5">
          <input type="checkbox" name="consent" required checked={consent} onChange={e => setConsent(e.target.checked)} disabled={status === "loading" || status === "success"} className="mt-1 shrink-0" />
          <span>{CONSENT_TEXT}</span>
        </label>

          <button
            type="submit"
            disabled={status === "loading" || status === "success" || !email || !consent}
            className="w-full px-6 py-4 bg-accent hover:bg-accent/90 disabled:bg-accent/50 text-white font-bold uppercase tracking-wide rounded-lg transition-all flex items-center justify-center gap-2"
          >
            {status === "loading" ? (
              <Loader2 className="animate-spin" size={20} />
            ) : status === "success" ? (
              <>
                <Check size={20} />
                Subscribed
              </>
            ) : (
              <>
                Subscribe
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {message && (
          <p role="status" aria-live="polite" className={`mt-4 text-sm text-center ${status === "success" ? "text-green-400" : "text-red-400"}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

// Simple button that opens the modal
export function SignupButton({ className, children }: { className?: string; children?: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)} className={className}>
        {children || "Sign Up"}
      </button>
      <SignupModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
