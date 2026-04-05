# Deployment Guide: Trivium Intelligence

This guide outlines the steps to take your application live on **Triviumint.com**.

## Phase 1: Purchase Your Domain
1. Go to a domain registrar like [Namecheap](https://www.namecheap.com) or [GoDaddy](https://www.godaddy.com).
2. Search for and purchase **Triviumint.com**.

## Phase 2: Publish from AI Studio
1. Click the **Publish** button in the top-right corner of the AI Studio interface.
2. This will generate a public URL for your application.

## Phase 3: Connect Custom Domain
Once the app is published, you will need to point your domain to the hosting servers.

### DNS Settings (General)
In your domain registrar's dashboard, you will likely need to add these records:

| Type | Host | Value |
|------|------|-------|
| A | @ | [IP Address provided by AI Studio after publishing] |
| CNAME | www | [Your published .run.app URL] |

*Note: The exact IP address will be visible in your AI Studio project dashboard under the "Domains" or "Settings" tab after you hit Publish.*

## Phase 4: Keeping TIN (AI) Active
To ensure your AI strategist remains functional on the live site:
1. Ensure your **GEMINI_API_KEY** is securely stored in the environment variables of your production environment.
2. If you are using a custom backend, ensure the `process.env.GEMINI_API_KEY` is correctly mapped.

## Phase 5: SSL & Security
The platform usually handles SSL (HTTPS) automatically once the domain is connected. Ensure that "Always use HTTPS" is enabled in your settings to maintain a premium, secure feel for your clients.

---

**Need Help?**
If you encounter issues with DNS propagation (which can take up to 24-48 hours), contact your domain registrar's support team.
