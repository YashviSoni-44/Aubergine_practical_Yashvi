// frontend/src/components/UniversityCard.jsx
import React from "react";
import { toPng } from "html-to-image";

/**
 * UniversityCard
 * - shows visible UI card
 * - when Download clicked, creates a temporary visible DOM node,
 *   appends to document.body, captures it with html-to-image, then removes it.
 */
export default function UniversityCard({ uni }) {
  // helper to create the card HTML node (returns DOM element)
  function createTempCardNode(uni) {
    const wrapper = document.createElement("div");

    // polished card appearance
    wrapper.style.width = "600px";
    wrapper.style.padding = "28px";
    wrapper.style.borderRadius = "16px";
    wrapper.style.background = "#ffffff";
    wrapper.style.boxShadow = "0 8px 24px rgba(0,0,0,0.15)";
    wrapper.style.fontFamily = "Inter, Arial, sans-serif";
    wrapper.style.color = "#0f172a";
    wrapper.style.lineHeight = "1.4";
    wrapper.style.position = "fixed";
    wrapper.style.left = "50%";
    wrapper.style.top = "30px";
    wrapper.style.transform = "translateX(-50%)";
    wrapper.style.zIndex = "999999";
    wrapper.style.display = "flex";
    wrapper.style.flexDirection = "column";
    wrapper.style.gap = "16px";   // more elegant spacing

    // Title
    const title = document.createElement("div");
    title.style.fontSize = "26px";
    title.style.fontWeight = "700";
    title.style.color = "#0f172a";
    title.textContent = uni.name || "";

    // Website
    const website = document.createElement("div");
    website.style.fontSize = "16px";
    website.style.color = "#2563eb";
    website.style.wordBreak = "break-word";
    website.textContent = uni.web_page || "";

    // Province
    const prov = document.createElement("div");
    prov.style.fontSize = "16px";
    prov.style.color = "#374151";
    prov.textContent = "State / Province: " + (uni.state_province || "—");

    // Country
    const country = document.createElement("div");
    country.style.fontSize = "14px";
    country.style.color = "#6b7280";
    country.textContent = "Country: " + (uni.country || "—");

    wrapper.appendChild(title);
    wrapper.appendChild(website);
    wrapper.appendChild(prov);
    wrapper.appendChild(country);

    return wrapper;
    }


  async function downloadCard() {
    // 1. Create a fullscreen overlay container (visible to DOM, not clipped)
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100vw";
    overlay.style.height = "100vh";
    overlay.style.display = "flex";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.background = "rgba(0,0,0,0.001)"; // tiny transparent to allow render
    overlay.style.zIndex = "9999999";

    // 2. Create clean card inside this overlay
    const card = document.createElement("div");
    card.style.width = "600px";
    card.style.padding = "32px";
    card.style.borderRadius = "24px";
    card.style.background = "#ffffff";
    card.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
    card.style.fontFamily = "Inter, Arial, sans-serif";
    card.style.color = "#0f172a";
    card.style.display = "flex";
    card.style.flexDirection = "column";
    card.style.gap = "20px";
    card.style.textAlign = "left";

    // Fill content
    const title = document.createElement("div");
    title.style.fontSize = "28px";
    title.style.fontWeight = "700";
    title.textContent = uni.name;

    const website = document.createElement("div");
    website.style.fontSize = "18px";
    website.style.color = "#2563eb";
    website.textContent = uni.web_page;

    const province = document.createElement("div");
    province.style.fontSize = "18px";
    province.style.color = "#374151";
    province.textContent = `State / Province: ${uni.state_province || "—"}`;

    const country = document.createElement("div");
    country.style.fontSize = "16px";
    country.style.color = "#6b7280";
    country.textContent = `Country: ${uni.country}`;

    card.appendChild(title);
    card.appendChild(website);
    card.appendChild(province);
    card.appendChild(country);

    overlay.appendChild(card);
    document.body.appendChild(overlay);

    // 3. Wait for DOM to paint
    await new Promise(r => setTimeout(r, 120));

    try {
        // 4. Capture screenshot (entire card visible)
        const dataUrl = await toPng(card, {
        cacheBust: true,
        pixelRatio: 2,
        quality: 1
        });

        // 5. Trigger download
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = `${uni.name}.jpg`;
        link.click();

    } catch (err) {
        console.error("Image generation failed:", err);
        alert("Could not generate image.");

    } finally {
        // 6. Remove overlay
        overlay.remove();
    }
    }


  return (
    <div className="card">
    <div className="left">
        
        {/* University Name */}
        <div style={{ 
        fontWeight: 700, 
        fontSize: "18px", 
        color: "#111827" 
        }}>
        {uni.name}
        </div>

        {/* Website */}
        <div style={{ 
        marginTop: "6px", 
        fontSize: "14px" 
        }}>
        <a 
            href={uni.web_page} 
            target="_blank" 
            rel="noreferrer"
            style={{ color: "#2563eb" }}
        >
            {uni.web_page}
        </a>
        </div>

        {/* Province */}
        <div style={{ 
        marginTop: "6px", 
        fontSize: "15px", 
        color: "#374151" 
        }}>
        State / Province: {uni.state_province || "—"}
        </div>

    </div>

    <button className="button" onClick={downloadCard}>Download JPEG</button>
    </div>

  );
}
