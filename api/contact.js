// Vercel Function: the same /api/contact the Cloudflare Pages build has (functions/api/contact.js), so the quote form
// sends through the DayStar mail service (Amazon SES) here too. It needs the DS_LEAD_SECRET environment variable on the Vercel project.
import { onRequestGet, onRequestPost } from "../functions/api/contact.js";

export function GET(request) {
  return onRequestGet({ request, env: process.env });
}

export function POST(request) {
  return onRequestPost({ request, env: process.env });
}
