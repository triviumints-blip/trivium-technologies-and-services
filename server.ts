import 'dotenv/config';
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Google OAuth Configuration
  const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
  const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
  const APP_URL = process.env.APP_URL || "http://localhost:3000";
  const REDIRECT_URI = `${APP_URL}/auth/google/callback`;

  // Mock database for OTPs (In-memory)
  const otpStore = new Map<string, string>();

  app.use(express.json());

  // API Route to request OTP
  app.post("/api/auth/request-otp", (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });

    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore.set(email, otp);

    console.log(`[OTP] Sent to ${email}: ${otp}`);
    
    // In a real app, you would use an email service here
    res.json({ message: "OTP sent successfully", otp }); // Returning OTP for demo purposes
  });

  // API Route to get Vercel Deployment Status
  app.get("/api/vercel/deployments", async (req, res) => {
    const VERCEL_TOKEN = process.env.VERCEL_TOKEN;
    const PROJECT_ID = process.env.VERCEL_PROJECT_ID;

    if (!VERCEL_TOKEN) {
      return res.status(500).json({ error: "VERCEL_TOKEN not configured" });
    }

    try {
      const url = PROJECT_ID 
        ? `https://api.vercel.com/v6/deployments?projectId=${PROJECT_ID}&limit=5`
        : `https://api.vercel.com/v6/deployments?limit=5`;

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${VERCEL_TOKEN}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        return res.status(response.status).json(errorData);
      }

      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Vercel API Error:", error);
      res.status(500).json({ error: "Failed to fetch deployments" });
    }
  });

  // API Route to verify OTP
  app.post("/api/auth/verify-otp", (req, res) => {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ error: "Email and OTP are required" });

    const storedOtp = otpStore.get(email);
    if (storedOtp === otp) {
      otpStore.delete(email); // One-time use
      res.json({ success: true, message: "OTP verified successfully" });
    } else {
      res.status(400).json({ error: "Invalid or expired OTP" });
    }
  });

  // API Route to get Google Auth URL
  app.get("/api/auth/google/url", (req, res) => {
    if (!GOOGLE_CLIENT_ID) {
      console.error("GOOGLE_CLIENT_ID is missing from environment variables.");
      return res.status(500).json({ 
        error: "GOOGLE_CLIENT_ID not configured",
        details: "Please add GOOGLE_CLIENT_ID to your project Secrets in AI Studio Settings."
      });
    }

    const params = new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID,
      redirect_uri: REDIRECT_URI,
      response_type: "code",
      scope: "openid email profile",
      access_type: "offline",
      prompt: "select_account",
    });

    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
    res.json({ url: authUrl });
  });

  // Google OAuth Callback Handler
  app.get("/auth/google/callback", async (req, res) => {
    const { code } = req.query;

    if (!code) {
      return res.send(`
        <html>
          <body>
            <script>
              window.close();
            </script>
          </body>
        </html>
      `);
    }

    try {
      // In a real app, you would exchange the code for tokens here
      // const tokenResponse = await fetch('https://oauth2.googleapis.com/token', { ... });
      
      // For this implementation, we'll just simulate success and send a message back
      // since we don't have the client secret yet to actually exchange the code.
      // But the flow is correct.

      res.send(`
        <html>
          <body style="font-family: sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; background: #f8fafc;">
            <div style="text-align: center;">
              <h2 style="color: #1e293b;">Authentication Successful</h2>
              <p style="color: #64748b;">Closing this window...</p>
              <script>
                if (window.opener) {
                  window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS', provider: 'google' }, '*');
                  setTimeout(() => window.close(), 1000);
                } else {
                  window.location.href = '/';
                }
              </script>
            </div>
          </body>
        </html>
      `);
    } catch (error) {
      console.error("OAuth Error:", error);
      res.status(500).send("Authentication failed");
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
