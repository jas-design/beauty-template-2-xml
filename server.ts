import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize server-side Gemini Client with named parameters and required telemetry headers
let ai: GoogleGenAI | null = null;
const API_KEY = process.env.GEMINI_API_KEY;

if (API_KEY && API_KEY !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("GoogleGenAI initialized successfully on server.");
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI:", err);
  }
} else {
  console.log("GEMINI_API_KEY is not configured or holds placeholder value.");
}

// ---------------------- API ROUTES FIRST ----------------------

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Gemini AI skincare advisor proxy
app.post("/api/gemini/chat", async (req, res) => {
  const { messages, userProfile } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages format. Must be an array." });
  }

  // Fallback simulator if API key is not configured yet
  if (!ai) {
    console.log("No dynamic AI key detected, returning premium simulated response.");
    const lastUserQuery = messages[messages.length - 1]?.content?.toLowerCase() || "";
    let simulatedResponse = "Hello! I am Aura, your virtual skincare consultant at Neermala Aesthetics. I would love to guide your glowing skin journey. Since our smart AI connection is in offline sandbox, here is my expert recommendation:\n\nFor balanced deep rejuvenation and glowing texture, I highly suggest our **HydraFacial Deluxe**. It deep-cleanses pores while infusing clinical serums like Hyaluronic Acid and Peptides. \n\nWould you like me to book a consultation with Dr. Evelyn Ross?";
    if (lastUserQuery.includes("botox") || lastUserQuery.includes("filler") || lastUserQuery.includes("inject")) {
      simulatedResponse = "Our medical cosmetic injectables (Botox & Juvéderm filler) are administered with ultimate precision by Dr. Evelyn Ross to achieve organic, youthful definition. Results can be seen within 4-7 days. I highly suggest using our **Book Appointment** form below to secure a prioritized consultation with us!";
    } else if (lastUserQuery.includes("acne") || lastUserQuery.includes("pimple") || lastUserQuery.includes("breakout")) {
      simulatedResponse = "For active acne, our **Clinical Acne Therapy** combined with botanical-infused chemical peels is highly targeted. It deep-cleanses trapped oils and uses gentle high-frequency waves to sanitize active bacteria. Let's schedule a session with our Master Esthetician Elena Rostova to diagnose your custom skin barrier.";
    } else if (lastUserQuery.includes("price") || lastUserQuery.includes("cost") || lastUserQuery.includes("membership")) {
      simulatedResponse = "Neermala Aesthetics offers three premium membership levels. Our popular **Premium Plan ($149/mo)** includes a customizable monthly HydraFacial or Chemical Peel plus 20% off all clinical services. You can view our interactive Pricing cards or sign up today!";
    }
    return res.json({ text: simulatedResponse });
  }

  try {
    // Format thread log for Gemini parameters
    const promptInstructions = `You are "Aura", the virtual luxury Skincare Consultant & AI Assistant at Neermala Aesthetics & Beauty Clinic.
Clinic Context:
- Founder & Physician: Dr. Evelyn Ross (Board-certified Cosmetic Dermatologist, 15+ years experience)
- Master Esthetician & Skin Coach: Elena Rostova (Specialist in advanced skin-tightening and botanical facials)
- Location: 742 Luxe Boulevard, Suite 100, Beverly Hills, CA 90210
- Core Treatments: HydraFacial Deluxe ($179), Botox/Fillers ($12/unit), Clinical Acne Therapy ($149), Laser Skin Rejuvenation ($249), Pro-Botanical Peels ($119), Precision Laser Hair Removal ($99+), Advanced Microneedling ($299), Facial Microcurrent Sculpting ($139).
- Memberships: Starter ($79/mo), Premium ($149/mo - Most popular), Luxury VIP ($229/mo).

Communication Tone:
- Gentle, elegant, ultra-premium, feminine, clinical yet highly welcoming (like a luxury med spa concierges).
- Give precise, high-science biological explanations regarding skin health (e.g. skin barrier, epidermal turnover, hyaluronic hydration, antioxidant shielding, physical mineral protection, collagen synthesis).
- Keep explanations crisp, scannable, and formatted beautifully in markdown. Do not write excessively long blocks. Encourage booking.
- If the user provides a profile (Name: ${userProfile?.name || 'Guest'}, Email: ${userProfile?.email || 'N/A'}, City: ${userProfile?.city || 'N/A'}), greet them by name and personalize accordingly.

Instructions:
Respond to the user context directly. Answer their question scientifically and invite them to book an appointment with our elite team using our digital booking calendar.`;

    // Map the conversation array to what GoogleGenAI expects
    const geminiContents = messages.map(m => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: geminiContents as any,
      config: {
        systemInstruction: promptInstructions,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Endpoint Error:", error);
    res.status(500).json({ error: "Gemini response error. Please try again soon." });
  }
});

// ---------------------- FRONTEND / VITE serving setup ----------------------

async function initializeViteOrStatic() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite dev middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode serving bundled assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Neermala aesthetics server running at http://localhost:${PORT}`);
  });
}

initializeViteOrStatic();
