"use client";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", service: "Letters of Credit (LC)", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" style={{ background: "#162C50", padding: "100px 5%" }}>
      <div style={{ marginBottom: "60px" }}>
        <div style={{ fontSize: "0.62rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#C9A84C", marginBottom: "12px", display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ width: "30px", height: "1px", background: "#C9A84C", display: "inline-block" }} />
          Get In Touch
        </div>
        <h2 style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 600, lineHeight: 1.15 }}>
          Contact <span style={{ color: "#C9A84C" }}>Us</span>
        </h2>
        <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.9, maxWidth: "500px", fontWeight: 300, marginTop: "12px" }}>
          Ready to secure your trade transactions? Our team of experts is here to help.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "60px", alignItems: "start" }} className="contact-grid">
        {/* Info */}
        <div>
          {[
            { icon: "📧", label: "Email", value: "info@tfcafricanregion.com" },
            { icon: "🌍", label: "African Headquarters", value: "Pan-African operations with offices in 8 African countries" },
            { icon: "🌐", label: "Global Coverage", value: "30+ countries served through international banking partners" },
            { icon: "📋", label: "Registration", value: "RC No. 8538180" },
          ].map((item) => (
            <div key={item.label} style={{ display: "flex", gap: "16px", alignItems: "flex-start", marginBottom: "28px" }}>
              <div style={{ width: "44px", height: "44px", background: "rgba(201,168,76,0.1)", borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0 }}>
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#C9A84C", marginBottom: "4px" }}>{item.label}</div>
                <div style={{ fontSize: "0.84rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.6 }}>{item.value}</div>
              </div>
            </div>
          ))}

          {/* ICC note */}
          <div style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "4px", padding: "20px", marginTop: "10px" }}>
            <div style={{ fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9A84C", marginBottom: "8px", fontWeight: 600 }}>Compliance Note</div>
            <p style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>
              All client enquiries are subject to KYC/AML verification. Transactions are processed in accordance with UCP 600, URDG 758, and ISP98.
            </p>
          </div>
        </div>

        {/* Form */}
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.18)", borderRadius: "4px", padding: "40px" }}>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>✅</div>
              <h3 style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "1.5rem", color: "#C9A84C", marginBottom: "8px" }}>Enquiry Sent!</h3>
              <p style={{ fontSize: "0.8rem", color: "#8899AA" }}>Our team will get back to you within 24 hours.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div>
                <label style={{ fontSize: "0.63rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#8899AA", display: "block", marginBottom: "7px" }}>Full Name</label>
                <input className="form-input" type="text" placeholder="Your full name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div>
                <label style={{ fontSize: "0.63rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#8899AA", display: "block", marginBottom: "7px" }}>Email Address</label>
                <input className="form-input" type="email" placeholder="your@email.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div>
                <label style={{ fontSize: "0.63rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#8899AA", display: "block", marginBottom: "7px" }}>Service Required</label>
                <select className="form-input" value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })}>
                  {["Letters of Credit (LC)", "Standby Letter of Credit", "Bank Guarantees", "Proof of Funds", "Blocked Funds", "Performance Bond", "Bank Comfort Letters", "Ready, Willing & Able", "Project Funding", "Advance Payment Bond", "Bid Bond", "Other"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ fontSize: "0.63rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#8899AA", display: "block", marginBottom: "7px" }}>Message</label>
                <textarea className="form-input" rows={4} placeholder="Tell us about your requirement..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} style={{ resize: "vertical" }} />
              </div>
              <button onClick={handleSubmit} style={{
                background: "linear-gradient(135deg, #C9A84C, #A0792E)", color: "#0D1F3C",
                border: "none", padding: "14px", borderRadius: "2px", fontSize: "0.72rem",
                fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase",
                cursor: "pointer", width: "100%", fontFamily: "inherit", transition: "all 0.3s"
              }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(201,168,76,0.3)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                Send Enquiry →
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }
      `}</style>
    </section>
  );
}
