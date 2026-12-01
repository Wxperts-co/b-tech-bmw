import nodemailer from "nodemailer";
import type { AppointmentFormInput, ContactFormInput } from "./form-schemas";

const BUSINESS_NAME = "Btech BMW Service & Repair";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getMailerConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const adminEmail = process.env.ADMIN_EMAIL?.trim();
  const bccRaw = process.env.BCC_EMAILS || "";

  if (!host || !user || !pass || !adminEmail || !Number.isFinite(port)) {
    throw new Error(
      "Missing required SMTP or ADMIN_EMAIL environment variables."
    );
  }

  const bccEmails = bccRaw
    .split(",")
    .map((email) => email.trim())
    .filter((email) => email.length > 0);

  return {
    host,
    port,
    user,
    pass,
    adminEmail,
    bccEmails,
  };
}

function createTransporter(config: ReturnType<typeof getMailerConfig>) {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });
}

interface DetailRow {
  label: string;
  value: string;
  href?: string;
}

function buildRowsHtml(rows: DetailRow[]): string {
  return rows
    .map(({ label, value, href }, index) => {
      const borderStyle =
        index === rows.length - 1 ? "" : "border-bottom:1px solid #e2e8f0;";
      const safeValue = escapeHtml(value);
      const renderedValue = href
        ? `<a href="${escapeHtml(href)}" style="color:#0070c0;font-weight:600;text-decoration:none;">${safeValue}</a>`
        : safeValue;

      return `
      <tr>
        <td style="padding:12px 16px;${borderStyle}font-size:13px;font-weight:700;color:#0f172a;width:170px;vertical-align:top;background-color:#f8fafc;">${escapeHtml(label)}</td>
        <td style="padding:12px 16px;${borderStyle}font-size:14px;color:#334155;line-height:1.5;white-space:pre-wrap;">${renderedValue}</td>
      </tr>`;
    })
    .join("");
}

function wrapEmailLayout(params: {
  eyebrow: string;
  title: string;
  subtitle: string;
  bodyHtml: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:28px 14px;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #dbe4f0;">
    <!-- BMW M-inspired tricolor top bar -->
    <tr>
      <td style="padding:0;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td width="34%" height="5" style="background-color:#00a3e0;font-size:0;line-height:0;">&nbsp;</td>
            <td width="33%" height="5" style="background-color:#00338d;font-size:0;line-height:0;">&nbsp;</td>
            <td width="33%" height="5" style="background-color:#e30613;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Header -->
    <tr>
      <td style="background-color:#061326;background:linear-gradient(135deg,#061326 0%,#003a70 65%,#0070c0 100%);padding:28px 30px;color:#ffffff;">
        <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#38bdf8;">
          ${escapeHtml(params.eyebrow)}
        </p>
        <h1 style="margin:0;font-size:22px;font-weight:800;line-height:1.3;color:#ffffff;">
          ${escapeHtml(params.title)}
        </h1>
        <p style="margin:8px 0 0;font-size:13px;line-height:1.5;color:#cbd5e1;">
          ${escapeHtml(params.subtitle)}
        </p>
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="padding:28px 30px;">
        ${params.bodyHtml}
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color:#f8fafc;padding:20px 30px;border-top:1px solid #e2e8f0;text-align:center;">
        <p style="margin:0;font-size:13px;font-weight:700;color:#0f172a;">
          ${BUSINESS_NAME}
        </p>
        <p style="margin:6px 0 0;font-size:12px;color:#64748b;line-height:1.6;">
          7500 14th Ave #8, Sacramento, CA 95820 &bull; Mon&ndash;Fri: 6:00 AM &ndash; 1:00 PM<br />
          Phone: <a href="tel:9169558735" style="color:#0070c0;font-weight:700;text-decoration:none;">(916) 955-8735</a>
          &bull;
          <a href="https://www.btechbmwservice.com" style="color:#0070c0;text-decoration:none;">www.btechbmwservice.com</a>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function dispatchAdminAndUserEmails(params: {
  subject: string;
  adminHtml: string;
  adminText: string;
  userEmail: string;
  userHtml: string;
  userText: string;
}) {
  const config = getMailerConfig();
  const transporter = createTransporter(config);
  const fromAddress = `"${BUSINESS_NAME}" <${config.user}>`;

  await Promise.all([
    transporter.sendMail({
      from: fromAddress,
      to: config.adminEmail,
      bcc: config.bccEmails.length > 0 ? config.bccEmails : undefined,
      replyTo: params.userEmail,
      subject: params.subject,
      html: params.adminHtml,
      text: params.adminText,
    }),
    transporter.sendMail({
      from: fromAddress,
      to: params.userEmail,
      replyTo: config.adminEmail,
      subject: params.subject,
      html: params.userHtml,
      text: params.userText,
    }),
  ]);
}

export async function sendContactFormEmails(data: ContactFormInput) {
  const subject = `${BUSINESS_NAME} - Contact Us`;
  const rows: DetailRow[] = [
    { label: "Full Name", value: data.name },
    { label: "Email", value: data.email, href: `mailto:${data.email}` },
    {
      label: "Phone",
      value: data.phone,
      href: `tel:${data.phone.replace(/[^\d+]/g, "")}`,
    },
    { label: "Service Needed", value: data.service },
    { label: "Message", value: data.message },
  ];

  const adminHtml = wrapEmailLayout({
    eyebrow: `${BUSINESS_NAME} • Admin Notification`,
    title: "New Contact Us Submission",
    subtitle: "A visitor submitted a message on btechbmwservice.com/contact-us.",
    bodyHtml: `
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
        ${buildRowsHtml(rows)}
      </table>
      <p style="margin:18px 0 0;font-size:12px;color:#64748b;">
        Tip: Click <strong>Reply</strong> in your email client to respond directly to ${escapeHtml(data.name)}.
      </p>`,
  });

  const adminText = [
    `${BUSINESS_NAME} - Contact Us`,
    ...rows.map((r) => `${r.label}: ${r.value}`),
  ].join("\n");

  const userHtml = wrapEmailLayout({
    eyebrow: `${BUSINESS_NAME} • Sacramento, CA`,
    title: "Thank You for Contacting Us",
    subtitle: "We have received your message and will respond shortly.",
    bodyHtml: `
      <p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#0f172a;">
        Hi <strong>${escapeHtml(data.name)}</strong>,
      </p>
      <div style="margin:0 0 20px;padding:16px 18px;background-color:#f0f9ff;border:1px solid #bae6fd;border-left:4px solid #0070c0;border-radius:10px;font-size:14px;line-height:1.6;color:#1e293b;">
        Thank you for reaching out to <strong>${BUSINESS_NAME}</strong>. Our Sacramento BMW specialists have received your inquiry regarding <strong>${escapeHtml(data.service)}</strong> and will get back to you shortly.
      </div>
      <p style="margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:#64748b;">
        Your Submission Summary
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
        ${buildRowsHtml([
          { label: "Service Needed", value: data.service },
          { label: "Your Message", value: data.message },
        ])}
      </table>
      <div style="margin-top:24px;text-align:center;">
        <a href="tel:9169558735" style="display:inline-block;padding:12px 24px;background-color:#0070c0;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;border-radius:10px;">
          Call Us: (916) 955-8735
        </a>
      </div>`,
  });

  const userText = [
    `Hi ${data.name},`,
    "",
    `Thank you for contacting ${BUSINESS_NAME} regarding "${data.service}".`,
    "Our Sacramento BMW specialists have received your message and will respond shortly.",
    "Need immediate assistance? Call (916) 955-8735 (Mon–Fri, 6:00 AM – 1:00 PM).",
  ].join("\n");

  await dispatchAdminAndUserEmails({
    subject,
    adminHtml,
    adminText,
    userEmail: data.email,
    userHtml,
    userText,
  });
}

export async function sendAppointmentFormEmails(data: AppointmentFormInput) {
  const subject = `${BUSINESS_NAME} - Book Appointment`;
  const rows: DetailRow[] = [
    { label: "Full Name", value: data.name },
    { label: "Email", value: data.email, href: `mailto:${data.email}` },
    {
      label: "Phone",
      value: data.phone,
      href: `tel:${data.phone.replace(/[^\d+]/g, "")}`,
    },
    { label: "BMW Model", value: data.model },
    { label: "Service Needed", value: data.service },
    { label: "Preferred Date", value: data.date },
    { label: "Preferred Time", value: data.time },
    {
      label: "Additional Details",
      value: data.details || "None provided",
    },
  ];

  const adminHtml = wrapEmailLayout({
    eyebrow: `${BUSINESS_NAME} • Admin Notification`,
    title: "New Service Appointment Request",
    subtitle:
      "A customer requested a BMW service slot on btechbmwservice.com/book-appointment.",
    bodyHtml: `
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
        ${buildRowsHtml(rows)}
      </table>
      <p style="margin:18px 0 0;font-size:12px;color:#64748b;">
        Tip: Click <strong>Reply</strong> in your email client to confirm directly with ${escapeHtml(data.name)}.
      </p>`,
  });

  const adminText = [
    `${BUSINESS_NAME} - Book Appointment`,
    ...rows.map((r) => `${r.label}: ${r.value}`),
  ].join("\n");

  const userHtml = wrapEmailLayout({
    eyebrow: `${BUSINESS_NAME} • Sacramento, CA`,
    title: "Appointment Request Received",
    subtitle: "Our BMW specialists will confirm your requested slot shortly.",
    bodyHtml: `
      <p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#0f172a;">
        Hi <strong>${escapeHtml(data.name)}</strong>,
      </p>
      <div style="margin:0 0 20px;padding:16px 18px;background-color:#f0f9ff;border:1px solid #bae6fd;border-left:4px solid #e30613;border-radius:10px;font-size:14px;line-height:1.6;color:#1e293b;">
        Thank you for requesting a service appointment with <strong>${BUSINESS_NAME}</strong>. Our team will review your preferred date and time and confirm your appointment shortly.
      </div>
      <p style="margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:#64748b;">
        Requested Appointment Details
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
        ${buildRowsHtml([
          { label: "BMW Model", value: data.model },
          { label: "Service Needed", value: data.service },
          { label: "Preferred Date", value: data.date },
          { label: "Preferred Time", value: data.time },
        ])}
      </table>
      <div style="margin-top:24px;text-align:center;">
        <a href="tel:9169558735" style="display:inline-block;padding:12px 24px;background-color:#e30613;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;border-radius:10px;">
          Questions? Call (916) 955-8735
        </a>
      </div>`,
  });

  const userText = [
    `Hi ${data.name},`,
    "",
    `Thank you for requesting a BMW service appointment with ${BUSINESS_NAME}.`,
    `BMW Model: ${data.model}`,
    `Service Needed: ${data.service}`,
    `Preferred Date: ${data.date}`,
    `Preferred Time: ${data.time}`,
    "",
    "Our team will confirm your appointment shortly. For immediate help, call (916) 955-8735.",
  ].join("\n");

  await dispatchAdminAndUserEmails({
    subject,
    adminHtml,
    adminText,
    userEmail: data.email,
    userHtml,
    userText,
  });
}
