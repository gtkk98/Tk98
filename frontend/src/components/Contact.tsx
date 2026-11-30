import { useState } from "react";
import { FaPaperPlane, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      // In production, change this to your deployed Google Cloud Run URL
      const response = await fetch("http://localhost:8002/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.status === "success") {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-medium text-white mb-4">Get In Touch</h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Column: Social Links */}
        <div className="flex flex-col justify-center space-y-6">
          <h3 className="text-2xl font-medium text-white">Let's talk about everything!</h3>
          <p className="text-[#B8B8B8] leading-relaxed">
            Don't like forms? Send me an email or connect with me on social platforms. I'm always open to discussing new projects, creative ideas, or opportunities.
          </p>
          <div className="flex gap-6 text-2xl">
            <a href="https://github.com/tk98" target="_blank" rel="noreferrer" className="text-[#B8B8B8] hover:text-blue-500 transition-colors"><FaGithub /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-[#B8B8B8] hover:text-blue-500 transition-colors"><FaLinkedin /></a>
            <a href="mailto:gihanthilina1997@gmail.com" className="text-[#B8B8B8] hover:text-blue-500 transition-colors"><FaEnvelope /></a>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-8 rounded-2xl bg-white/5 border border-white/10 shadow-xl">
          <div>
            <label className="block text-sm font-medium mb-2 text-[#B8B8B8]">Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#B8B8B8] focus:outline-none focus:ring-2 focus:ring-[#FF8A00]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-[#B8B8B8]">Email Address</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#B8B8B8] focus:outline-none focus:ring-2 focus:ring-[#FF8A00]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-[#B8B8B8]">Message</label>
            <textarea
              rows={4}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#B8B8B8] focus:outline-none focus:ring-2 focus:ring-[#FF8A00]"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3 bg-blue-600 text-white font-medium rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {status === "loading" ? "Sending..." : (
              <>
                Send Message <FaPaperPlane className="text-sm" />
              </>
            )}
          </button>

          {status === "success" && <p className="text-green-500 text-sm font-medium text-center">Message sent! I'll get back to you soon.</p>}
          {status === "error" && <p className="text-red-500 text-sm font-medium text-center">Something went wrong. Please try again.</p>}
        </form>
      </div>
    </section>
  );
}
