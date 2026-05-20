"use client";
import Image from "next/image";
import { useState } from "react";
import { OFFICES } from "@/lib/data";

type Region = "africa" | "asia" | "europe";

export default function OfficesPage() {
  const [region, setRegion] = useState<Region>("africa");

  return (
    <>
      {/* Hero */}
      <section style={{ padding: "140px 5% 80px", background: "linear-gradient(135deg, #050D1A 0%, #0D1F3C 100%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <Image src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1800&q=80" alt="Africa map" fill style={{ objectFit: "cover", opacity: 0.07 }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(5,13,26,0.95) 0%, rgba(13,31,60,0.9) 100%)" }} />
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: "0.62rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#C9A84C", marginBottom: "12px", display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ width: "30px", height: "1px", background: "#C9A84C", display: "inline-block" }} /> Global Presence
          </div>
          <h1 style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 600, lineHeight: 1.1 }}>
            TFCA <span style={{ color: "#C9A84C" }}>Offices & Partners</span>
          </h1>
          <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.9, maxWidth: "560px", marginTop: "20px", fontWeight: 300 }}>
            We maintain a strong regional presence across Africa with international banking partnerships worldwide.
          </p>
          <div style={{ display: "flex", gap: "40px", marginTop: "40px", paddingTop: "32px", borderTop: "1px solid rgba(201,168,76,0.15)", flexWrap: "wrap" }}>
            {[{ num: "8", label: "African Offices" }, { num: "8", label: "Asia & Middle East" }, { num: "5", label: "Europe & Americas" }, { num: "30+", label: "Countries Covered" }].map((s) => (
              <div key={s.label}>
                <div style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "2rem", fontWeight: 700, color: "#C9A84C", lineHeight: 1 }}>{s.num}</div>
                <div style={{ fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#8899AA", marginTop: "4px" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section style={{ padding: "100px 5%", background: "#0D1F3C" }}>
        {/* Tabs */}
        <div style={{ display: "flex", gap: "0", marginBottom: "40px", borderBottom: "2px solid rgba(201,168,76,0.15)" }}>
          {(["africa", "asia", "europe"] as Region[]).map((r) => (
            <button key={r} onClick={() => setRegion(r)} style={{
              padding: "12px 28px", fontSize: "0.7rem", letterSpacing: "0.12em",
              textTransform: "uppercase", fontWeight: 600, cursor: "pointer", background: "none",
              border: "none", borderBottom: `2px solid ${region === r ? "#C9A84C" : "transparent"}`,
              marginBottom: "-2px", color: region === r ? "white" : "#8899AA",
              transition: "all 0.3s", fontFamily: "inherit"
            }}>
              {r === "africa" ? "Africa" : r === "asia" ? "Asia & Middle East" : "Europe & Americas"}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }} className="offices-grid">
          {OFFICES[region].map((office) => (
            <div key={office.country} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.18)", borderRadius: "4px", padding: "22px 20px", transition: "all 0.3s", cursor: "default" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(201,168,76,0.05)"; e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(201,168,76,0.18)"; e.currentTarget.style.transform = "translateY(0)"; }}>
              <span style={{ fontSize: "1.8rem", display: "block", marginBottom: "12px" }}>{office.flag}</span>
              <h4 style={{ fontSize: "0.84rem", fontWeight: 600, marginBottom: "4px" }}>{office.country}</h4>
              <div style={{ fontSize: "0.68rem", color: "#C9A84C", marginBottom: "4px" }}>{office.city}</div>
              <p style={{ fontSize: "0.66rem", color: "#8899AA", lineHeight: 1.6 }}>{office.address}</p>
            </div>
          ))}
        </div>
        <style>{`
          @media(max-width:1024px){.offices-grid{grid-template-columns:repeat(3,1fr) !important;}}
          @media(max-width:768px){.offices-grid{grid-template-columns:repeat(2,1fr) !important;}}
          @media(max-width:480px){.offices-grid{grid-template-columns:1fr !important;}}
        `}</style>
      </section>

      {/* Map image */}
      <section style={{ padding: "0 5% 100px", background: "#0D1F3C" }}>
        <div style={{ borderRadius: "4px", overflow: "hidden", position: "relative", height: "360px" }}>
          <Image src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1800&q=80" alt="World Map" fill style={{ objectFit: "cover", opacity: 0.5 }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(13,31,60,0.7) 0%, rgba(13,31,60,0.4) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", textAlign: "center", padding: "40px" }}>
            <h2 style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "2.5rem", fontWeight: 600, marginBottom: "12px" }}>
              Africa is Our <span style={{ color: "#C9A84C" }}>Home. The World is Our Market.</span>
            </h2>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.7)", maxWidth: "500px", lineHeight: 1.9 }}>
              From our African offices, we connect clients to banking partners and trade opportunities across the globe.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
