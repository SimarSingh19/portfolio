// EmailJS configuration.
//
// 1. Create a free account at https://www.emailjs.com
// 2. Add an Email Service (e.g. connect your Gmail) — copy its Service ID.
// 3. Create an Email Template with these variables: {{from_name}}, {{from_email}}, {{message}}
//    Set the template's "To Email" field to simarsinghss19@gmail.com — copy the Template ID.
// 4. Copy your Public Key from Account > General.
// 5. Create a file named `.env` in the project root (copy `.env.example`) and fill in:
//      VITE_EMAILJS_SERVICE_ID=...
//      VITE_EMAILJS_TEMPLATE_ID=...
//      VITE_EMAILJS_PUBLIC_KEY=...
//
// Restart `npm run dev` after adding the .env file — Vite only reads it on startup.

export const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "";
export const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "";
export const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "";

export const EMAILJS_CONFIGURED = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);
