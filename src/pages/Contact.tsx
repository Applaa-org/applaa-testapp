import React, { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Simulate success
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="max-w-xl mx-auto bg-white/80 backdrop-blur-xl rounded-xl p-8 shadow-xl border border-slate-200/60">
      <h1 className="text-3xl font-bold mb-6 text-indigo-700">Contact Us</h1>

      <p className="mb-6 text-slate-700">
        Have questions, feedback, or just want to say hello? Send us a message!
      </p>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <label className="block">
          <span className="text-sm font-medium text-slate-600">Name</span>
          <input
            type="text"
            className="mt-1 block w-full rounded-md border border-slate-300 p-2 focus:ring-2 focus:ring-indigo-400"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
            aria-required="true"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-600">Email</span>
          <input
            type="email"
            className="mt-1 block w-full rounded-md border border-slate-300 p-2 focus:ring-2 focus:ring-indigo-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            aria-required="true"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-600">Message</span>
          <textarea
            rows={4}
            className="mt-1 block w-full rounded-md border border-slate-300 p-2 focus:ring-2 focus:ring-indigo-400 resize-y"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your message"
            required
            aria-required="true"
          />
        </label>

        <button
          type="submit"
          className="inline-flex items-center px-8 py-3 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          disabled={submitted}
          aria-live="polite"
        >
          {submitted ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}