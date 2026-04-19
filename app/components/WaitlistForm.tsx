"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

// Swap this with your Web3Forms access key. Safe to commit — it only controls
// which inbox signups land in.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

export default function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [favorite, setFavorite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Honeypot
    const form = e.currentTarget;
    const hp = (form.elements.namedItem("company") as HTMLInputElement)?.value;
    if (hp) {
      setStatus("success");
      setMessage("You're on the list!");
      return;
    }

    const trimmed = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email.");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Crave Cupcakes signup: ${trimmed}`,
          from_name: "Crave Cupcakes Website",
          email: trimmed,
          first_name: firstName.trim() || "(not provided)",
          favorite_flavor: favorite || "(not provided)",
          page: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setMessage("You're in! Check your inbox for sweet things soon 🧁");
        setEmail("");
        setFirstName("");
        setFavorite("");
      } else {
        setStatus("error");
        setMessage("Something went wrong. Try again?");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Try again?");
    }
  }

  const disabled = status === "submitting" || status === "success";
  const inputClass =
    "w-full rounded-lg border border-[color:var(--border)] bg-white px-4 py-3 text-base text-[color:var(--foreground)] placeholder:text-[color:var(--muted)] outline-none transition focus:border-[color:var(--accent)] focus:ring-2 focus:ring-[color:var(--accent-ring)] disabled:opacity-60";

  if (compact) {
    return (
      <form onSubmit={onSubmit} className="w-full max-w-md" noValidate>
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
          aria-hidden="true"
        />
        <div className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor="email-compact" className="sr-only">
            Email
          </label>
          <input
            id="email-compact"
            name="email"
            type="email"
            required
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={disabled}
            className={`${inputClass} flex-1`}
          />
          <button
            type="submit"
            disabled={disabled}
            className="rounded-lg bg-[color:var(--accent)] px-6 py-3 text-base font-semibold text-[color:var(--accent-foreground)] transition hover:bg-[color:var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting"
              ? "Joining…"
              : status === "success"
                ? "You're in ✓"
                : "Get on the list"}
          </button>
        </div>
        <Message status={status} message={message} />
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-xl" noValidate>
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="email" className="mb-1 block text-xs text-[color:var(--muted)]">
            Email*
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={disabled}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="first" className="mb-1 block text-xs text-[color:var(--muted)]">
            First name
          </label>
          <input
            id="first"
            type="text"
            placeholder="Alex"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            disabled={disabled}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="flavor" className="mb-1 block text-xs text-[color:var(--muted)]">
            Favorite flavor
          </label>
          <select
            id="flavor"
            value={favorite}
            onChange={(e) => setFavorite(e.target.value)}
            disabled={disabled}
            className={inputClass}
          >
            <option value="">Pick one</option>
            <option value="vanilla">Vanilla Bean</option>
            <option value="chocolate">Double Chocolate</option>
            <option value="red-velvet">Red Velvet</option>
            <option value="strawberry">Strawberry</option>
            <option value="lemon">Lemon</option>
            <option value="seasonal">Whatever's seasonal</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={disabled}
        className="mt-5 w-full rounded-lg bg-[color:var(--accent)] px-6 py-3 text-base font-semibold text-[color:var(--accent-foreground)] transition hover:bg-[color:var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting"
          ? "Joining…"
          : status === "success"
            ? "You're in ✓"
            : "Get on the list"}
      </button>

      <Message status={status} message={message} />
    </form>
  );
}

function Message({ status, message }: { status: Status; message: string }) {
  return (
    <p
      className={`mt-3 min-h-5 text-sm ${
        status === "error"
          ? "text-red-500"
          : status === "success"
            ? "text-[color:var(--accent-hover)]"
            : "text-[color:var(--muted)]"
      }`}
      role="status"
      aria-live="polite"
    >
      {message || "No spam. A sweet note when something new comes out of the oven."}
    </p>
  );
}
