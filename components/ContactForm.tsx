"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    // Basic validation
    if (!data.name || !data.email || !data.message) {
      setStatus("error");
      return;
    }

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStatus("success");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
      <input
        name="name"
        type="text"
        placeholder="Your Name"
        className="p-3 border border-gray-300 rounded"
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Your Email"
        className="p-3 border border-gray-300 rounded"
        required
      />
      <textarea
        name="message"
        placeholder="Your Message"
        className="p-3 border border-gray-300 rounded h-32"
        required
      />
      <button
        type="submit"
        disabled={status === "submitting"}
        className="px-6 py-3 bg-black text-white rounded hover:bg-gray-800 disabled:bg-gray-400"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>

      {status === "success" && <p className="text-green-600">Message sent successfully!</p>}
      {status === "error" && <p className="text-red-600">Something went wrong. Please try again.</p>}
    </form>
  );
}
