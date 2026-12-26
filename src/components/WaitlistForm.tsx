"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, ArrowRight, MessageCircle, Bell } from "lucide-react";
import { BRAND } from "@/data/productData";

interface WaitlistFormProps {
  compact?: boolean;
}

export default function WaitlistForm({ compact = false }: WaitlistFormProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [goal, setGoal] = useState("Strength & Muscle Gain");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    const clean = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
    const digits = clean.replace(/\D/g, "");
    if (!isEmail && digits.length < 10) {
      setError("Please enter a valid email address or 10-digit WhatsApp number.");
      return;
    }
    setError("");
    try {
      const existing = JSON.parse(localStorage.getItem("beastamp_waitlist") || "[]");
      existing.push({ name: name.trim(), contact: clean, goal, timestamp: new Date().toISOString() });
      localStorage.setItem("beastamp_waitlist", JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${BRAND.phoneInternational}?text=${encodeURIComponent(
    `Hi BEAST AMP™ team! I want Early Access updates for the ${BRAND.flavor} Pre-Workout launch.\n\nName: ${name.trim() || "(Your Name)"}\nContact: ${contact.trim() || "(Email/Phone)"}\nTraining Goal: ${goal}`
  )}`;

  if (submitted) {
    return (
      <div className="p-7 rounded-3xl bg-emerald-950/50 border border-emerald-400/40 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7 text-emerald-400" />
        </div>
        <h3 className="font-display text-2xl font-bold text-white uppercase">
          You&apos;re On The Launch List, {name.trim()}!
        </h3>
        <p className="text-sm text-emerald-100/90 max-w-md mx-auto leading-relaxed">
          We&apos;ve saved your early-access request for <strong className="text-white">{BRAND.flavor}</strong>. Want instant priority updates straight from our team? Tap below to confirm on WhatsApp.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors shadow-lg shadow-emerald-900/40"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Confirm on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setContact("");
            }}
            className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold cursor-pointer"
          >
            Add Another Contact
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-3"} gap-3.5`}>
        <div>
          <label className="sr-only" htmlFor="wl-name">Your Name</label>
          <input
            id="wl-name"
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError("");
            }}
            className="w-full px-4 py-3.5 rounded-xl bg-[#050810] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
          />
        </div>
        <div>
          <label className="sr-only" htmlFor="wl-contact">Email or WhatsApp Number</label>
          <input
            id="wl-contact"
            type="text"
            placeholder="Email or WhatsApp No."
            value={contact}
            onChange={(e) => {
              setContact(e.target.value);
              if (error) setError("");
            }}
            className="w-full px-4 py-3.5 rounded-xl bg-[#050810] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
          />
        </div>
        {!compact && (
          <div>
            <label className="sr-only" htmlFor="wl-goal">Training Focus</label>
            <select
              id="wl-goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-[#050810] border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
            >
              <option value="Strength & Muscle Gain">Strength &amp; Muscle Gain</option>
              <option value="Fat Loss & Conditioning">Fat Loss &amp; Conditioning</option>
              <option value="Athletic Endurance">Athletic Endurance</option>
              <option value="Gym / Retail Bulk Stocking">Gym / Retail Bulk Stocking</option>
            </select>
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs sm:text-sm text-rose-400 flex items-center gap-1.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </p>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.01] active:scale-95 cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          <span>Notify Me at Launch</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-emerald-600/20 text-slate-200 hover:text-emerald-300 border border-white/15 hover:border-emerald-400/40 font-semibold text-sm transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400" />
          <span>Ping Us on WhatsApp</span>
        </a>
      </div>

      <p className="text-[11px] text-slate-400">
        Static preview mode: saves locally in your browser during pre-launch. Connect your email marketing API (Resend / Mailchimp / Supabase) before live drop.
      </p>
    </form>
  );
}
