import nodemailer from "nodemailer";

export interface RFQPayload {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  productCategory?: string;
  productName?: string;
  partNumber?: string;
  manufacturer?: string;
  machineModel?: string;
  quantity?: string;
  partDetails: string;
}

const host = process.env.SMTP_HOST || "smtp.zoho.com";
const port = parseInt(process.env.SMTP_PORT || "465", 10);
const secure = process.env.SMTP_SECURE !== "false";
const user = process.env.SMTP_USER || "info@kitextrading.com";
const pass = process.env.SMTP_PASS || "";
const from = process.env.SMTP_FROM || `KITEX TRADING Website <${user}>`;

export const transporter = nodemailer.createTransport({
  host,
  port,
  secure,
  auth: {
    user,
    pass,
  },
});

function sanitizeHtml(str?: string): string {
  if (!str) return "N/A";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function buildRFQEmailHtml(data: RFQPayload): string {
  const submissionDate = new Date().toLocaleString("en-US", {
    timeZone: "Asia/Qatar",
    dateStyle: "full",
    timeStyle: "medium",
  });

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New RFQ - KITEX TRADING</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f6f9; margin: 0; padding: 20px; color: #1e293b; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 6px; overflow: hidden; border: 1px solid #e2e8f0; shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
    .header { background-color: #0B5ED7; color: #ffffff; padding: 24px; text-align: left; }
    .header h1 { margin: 0; font-size: 20px; font-weight: 800; letter-spacing: -0.5px; }
    .header p { margin: 4px 0 0 0; font-size: 13px; opacity: 0.9; }
    .content { padding: 24px; }
    .section-title { font-size: 12px; font-weight: 800; text-transform: uppercase; color: #0B5ED7; letter-spacing: 0.5px; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; margin-bottom: 14px; }
    .grid-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
    .grid-table td { padding: 8px 0; font-size: 14px; vertical-align: top; }
    .label { font-weight: 700; color: #64748b; width: 35%; }
    .value { font-weight: 600; color: #0f172a; }
    .details-box { background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 4px; padding: 14px; font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #334155; margin-bottom: 20px; }
    .footer { background-color: #0f172a; color: #94a3b8; padding: 16px 24px; font-size: 12px; text-align: center; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>KITEX TRADING</h1>
      <p>New Request for Quotation (RFQ)</p>
    </div>
    
    <div class="content">
      <!-- Customer Information -->
      <div class="section-title">Customer Information</div>
      <table class="grid-table">
        <tr>
          <td class="label">Full Name:</td>
          <td class="value">${sanitizeHtml(data.name)}</td>
        </tr>
        <tr>
          <td class="label">Company:</td>
          <td class="value">${sanitizeHtml(data.company || "N/A")}</td>
        </tr>
        <tr>
          <td class="label">Email Address:</td>
          <td class="value"><a href="mailto:${sanitizeHtml(data.email)}" style="color: #0B5ED7;">${sanitizeHtml(data.email)}</a></td>
        </tr>
        <tr>
          <td class="label">Phone Number:</td>
          <td class="value">${sanitizeHtml(data.phone || "N/A")}</td>
        </tr>
      </table>

      <!-- Product Information -->
      <div class="section-title">Product Information</div>
      <table class="grid-table">
        <tr>
          <td class="label">Product Category:</td>
          <td class="value">${sanitizeHtml(data.productCategory || "General Inquiry")}</td>
        </tr>
        <tr>
          <td class="label">Product Name:</td>
          <td class="value">${sanitizeHtml(data.productName || "N/A")}</td>
        </tr>
        <tr>
          <td class="label">Part Number:</td>
          <td class="value">${sanitizeHtml(data.partNumber || "N/A")}</td>
        </tr>
        <tr>
          <td class="label">Manufacturer:</td>
          <td class="value">${sanitizeHtml(data.manufacturer || "N/A")}</td>
        </tr>
        <tr>
          <td class="label">Machine Model:</td>
          <td class="value">${sanitizeHtml(data.machineModel || "N/A")}</td>
        </tr>
        <tr>
          <td class="label">Quantity:</td>
          <td class="value">${sanitizeHtml(data.quantity || "1")}</td>
        </tr>
      </table>

      <!-- Additional Requirements -->
      <div class="section-title">Additional Requirements &amp; Part Details</div>
      <div class="details-box">${sanitizeHtml(data.partDetails)}</div>

      <!-- Submission Info -->
      <table class="grid-table" style="margin-bottom: 0;">
        <tr>
          <td class="label">Submitted From:</td>
          <td class="value">KITEX TRADING Website</td>
        </tr>
        <tr>
          <td class="label">Submission Date:</td>
          <td class="value">${submissionDate} (AST)</td>
        </tr>
      </table>
    </div>

    <div class="footer">
      This inquiry was submitted directly via www.kitextrading.com
    </div>
  </div>
</body>
</html>
  `.trim();
}

export async function sendRFQEmail(data: RFQPayload): Promise<boolean> {
  const html = buildRFQEmailHtml(data);
  const text = `
NEW RFQ - KITEX TRADING WEBSITE

CUSTOMER INFORMATION
------------------------------------
Name: ${data.name}
Company: ${data.company || "N/A"}
Email: ${data.email}
Phone: ${data.phone || "N/A"}

PRODUCT INFORMATION
------------------------------------
Category: ${data.productCategory || "General Inquiry"}
Product Name: ${data.productName || "N/A"}
Part Number: ${data.partNumber || "N/A"}
Manufacturer: ${data.manufacturer || "N/A"}
Machine Model: ${data.machineModel || "N/A"}
Quantity: ${data.quantity || "1"}

ADDITIONAL REQUIREMENTS
------------------------------------
${data.partDetails}

------------------------------------
Submitted From: KITEX TRADING Website
Date: ${new Date().toISOString()}
  `.trim();

  try {
    await transporter.sendMail({
      from,
      to: "info@kitextrading.com",
      replyTo: data.email,
      subject: `New RFQ - KITEX TRADING Website (${data.name})`,
      text,
      html,
    });
    return true;
  } catch (error) {
    // Log server errors securely without exposing stack traces to client
    console.error("[SMTP Error] Failed to deliver RFQ email via Zoho SMTP:", error);
    throw new Error("SMTP_DELIVERY_FAILED");
  }
}
