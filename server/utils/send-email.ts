import { Resend } from "resend";
import nodemailer from "nodemailer";

export type DispatchResult = {
  success: boolean;
  messageId?: string;
  accepted?: string[];
  rejected?: string[];
  errorCode?: string;
  error?: string;
  durationMs: number;
};

function getResend(): Resend {
  const config = useRuntimeConfig();
  const apiKey = config.resendApiKey || process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not set in env");
  }
  return new Resend(apiKey);
}

function makeSMTPTransporter() {
  const config = useRuntimeConfig();
  const smtpPort = Number(config.smtpPort);
  return nodemailer.createTransport({
    host: config.smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: config.smtpUser, pass: config.smtpPass },
    connectionTimeout: 15_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
}

/**
 * Centralised mail dispatch via Resend HTTP API.
 *
 * Resend handles retries, deliverability, and reputation automatically.
 * We log and map the response to our standard DispatchResult type.
 */
async function dispatchMail(
  context: string,
  toEmail: string,
  mail: {
    from: string;
    to: string;
    subject: string;
    html?: string;
    text?: string;
  },
): Promise<DispatchResult> {
  const startedAt = Date.now();

  try {
    const resend = getResend();
    const response = await resend.emails.send(mail);
    const durationMs = Date.now() - startedAt;

    if (response.error) {
      console.error(
        `[email][${context}] Resend returned error. to=${toEmail} ` +
          `error="${response.error.message}" durationMs=${durationMs}`,
      );
      return {
        success: false,
        errorCode: "RESEND_ERROR",
        error: response.error.message,
        durationMs,
      };
    }

    if (response.data?.id) {
      console.log(
        `[email][${context}] sent OK to=${toEmail} messageId=${response.data.id} ` +
          `durationMs=${durationMs}`,
      );
      return {
        success: true,
        messageId: response.data.id,
        accepted: [toEmail],
        durationMs,
      };
    }

    console.error(
      `[email][${context}] Resend returned no error and no messageId. to=${toEmail} ` +
        `response=${JSON.stringify(response.data)} durationMs=${durationMs}`,
    );
    return {
      success: false,
      error: "Resend: unexpected response",
      durationMs,
    };
  } catch (err: any) {
    const durationMs = Date.now() - startedAt;
    console.error(
      `[email][${context}] Resend threw. to=${toEmail} ` +
        `error="${err?.message}" durationMs=${durationMs}`,
    );
    return {
      success: false,
      errorCode: "RESEND_EXCEPTION",
      error: err instanceof Error ? err.message : String(err),
      durationMs,
    };
  }
}

// ─── Booking confirmation (via SMTP to save Resend quota) ───────────────────

export async function sendPaymentConfirmationEmail(
  customerEmail: string,
  customerName: string,
  bookingData: {
    id: string;
    vehicle_name: string;
    pickup_location: string;
    dropoff_location: string;
    departure_date: string;
    departure_time: string;
    fare_max: number;
    payment_reference: string;
    trip_code: string;
  },
): Promise<DispatchResult> {
  const config = useRuntimeConfig();
  const startedAt = Date.now();

  const formatTime12 = (timeStr: string) => {
    if (!timeStr) return "";
    const [hours, minutes] = timeStr.split(":").map(Number);
    const period = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes.toString().padStart(2, "0")}${period}`;
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr + "T00:00:00");
    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    };
    return date.toLocaleDateString("en-US", options);
  };

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
        .header { background: #113768; color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
        .content { background: white; padding: 20px; border-radius: 0 0 8px 8px; }
        .section { margin: 20px 0; padding: 15px; background: #f5f5f5; border-radius: 6px; }
        .label { font-weight: bold; color: #113768; }
        .trip-code { font-size: 24px; font-weight: bold; color: #ef9137; font-family: monospace; letter-spacing: 4px; }
        .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; }
        a { color: #113768; text-decoration: none; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Payment Confirmed ✓</h1>
        </div>
        <div class="content">
          <p>Hello <strong>${customerName}</strong>,</p>

          <p>Your payment has been successfully received. Your charter bus booking is confirmed and drivers are now being notified.</p>

          <div class="section">
            <h3 style="margin-top: 0;">Booking Details</h3>
            <p><span class="label">Vehicle:</span> ${bookingData.vehicle_name}</p>
            <p><span class="label">Departure:</span> ${formatDate(bookingData.departure_date)} at ${formatTime12(bookingData.departure_time)}</p>
            <p><span class="label">Pickup:</span> ${bookingData.pickup_location}</p>
            <p><span class="label">Dropoff:</span> ${bookingData.dropoff_location}</p>
            <p><span class="label">Amount Paid:</span> ₦${bookingData.fare_max.toLocaleString("en-NG")}</p>
          </div>

          <div class="section">
            <h3 style="margin-top: 0;">Your Trip Code</h3>
            <p>Use this code when the driver arrives to verify your trip:</p>
            <div style="text-align: center; padding: 20px;">
              <div class="trip-code">${bookingData.trip_code}</div>
            </div>
          </div>

          <div class="section">
            <h3 style="margin-top: 0;">What's Next?</h3>
            <p>1. Drivers matching your route are being notified</p>
            <p>2. A driver will accept your booking shortly</p>
            <p>3. You'll receive the driver's details once confirmed</p>
            <p>4. Track your booking: <a href="https://transplify.com/charter/booking/${bookingData.id}">View Booking Details</a></p>
          </div>

          <p><strong>Payment Reference:</strong> ${bookingData.payment_reference}</p>
          <p><strong>Booking ID:</strong> ${bookingData.id}</p>

          <div class="footer">
            <p>If you have any questions, contact us at +234 706 810 5824 or visit our website.</p>
            <p>&copy; 2026 Transplify. All rights reserved.</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    const transporter = makeSMTPTransporter();
    await transporter.sendMail({
      from: config.smtpFrom,
      to: customerEmail,
      subject: `Payment Confirmed - Booking #${bookingData.id}`,
      html: htmlContent,
    });
    const durationMs = Date.now() - startedAt;
    console.log(
      `[email][payment-confirmation] sent OK to=${customerEmail} durationMs=${durationMs}`,
    );
    return { success: true, accepted: [customerEmail], durationMs };
  } catch (error: any) {
    const durationMs = Date.now() - startedAt;
    console.error(
      `[email][payment-confirmation] SMTP failed for ${customerEmail}. ` +
        `code=${error?.code} responseCode=${error?.responseCode} ` +
        `error="${error?.message}" durationMs=${durationMs}`,
    );
    return {
      success: false,
      errorCode: error?.code,
      error: error instanceof Error ? error.message : String(error),
      durationMs,
    };
  }
}

// ─── Password Reset ───────────────────────────────────────────────────────

export async function sendPasswordResetEmail(
  toEmail: string,
  toName: string,
  resetUrl: string,
): Promise<DispatchResult> {
  const config = useRuntimeConfig();

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; color: #333; margin: 0; padding: 0; }
        .container { max-width: 560px; margin: 0 auto; padding: 24px; background: #f9f9f9; }
        .header { background: #113768; color: white; padding: 28px 24px; border-radius: 8px 8px 0 0; text-align: center; }
        .header h1 { margin: 0; font-size: 22px; }
        .content { background: white; padding: 28px 24px; border-radius: 0 0 8px 8px; }
        .btn { display: inline-block; margin: 24px 0; padding: 14px 32px; background: #113768; color: #fff !important; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 15px; }
        .note { font-size: 12px; color: #999; margin-top: 20px; }
        .footer { text-align: center; margin-top: 24px; font-size: 12px; color: #999; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header"><h1>Reset your password 🔑</h1></div>
        <div class="content">
          <p>Hi <strong>${toName}</strong>,</p>
          <p>We received a request to reset your Transplify password. Click the button below to choose a new password.</p>
          <p style="text-align:center">
            <a href="${resetUrl}" class="btn">Reset Password</a>
          </p>
          <p>Or copy and paste this link into your browser:</p>
          <p style="word-break:break-all; font-size:13px; color:#555;">${resetUrl}</p>
          <p class="note">This link expires in 1 hour. If you didn't request a password reset, you can safely ignore this email — your password won't change.</p>
        </div>
        <div class="footer">&copy; ${new Date().getFullYear()} Transplify. All rights reserved.</div>
      </div>
    </body>
    </html>
  `;

  return dispatchMail("password-reset", toEmail, {
    from: String(config.smtpFrom || "Transplify <noreply@transplify.com>"),
    to: toEmail,
    subject: "Reset your Transplify password",
    html,
    text: `Hi ${toName},\n\nReset your Transplify password using this link (valid for 1 hour):\n\n${resetUrl}\n\nIf you didn't request a password reset, you can safely ignore this email.`,
  });
}

// ─── Email Verification ───────────────────────────────────────────────────

export async function sendVerificationEmail(
  toEmail: string,
  toName: string,
  verifyUrl: string,
): Promise<DispatchResult> {
  const config = useRuntimeConfig();

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; color: #333; margin: 0; padding: 0; }
        .container { max-width: 560px; margin: 0 auto; padding: 24px; background: #f9f9f9; }
        .header { background: #113768; color: white; padding: 28px 24px; border-radius: 8px 8px 0 0; text-align: center; }
        .header h1 { margin: 0; font-size: 22px; }
        .content { background: white; padding: 28px 24px; border-radius: 0 0 8px 8px; }
        .btn { display: inline-block; margin: 24px 0; padding: 14px 32px; background: #113768; color: #fff !important; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 15px; }
        .note { font-size: 12px; color: #999; margin-top: 20px; }
        .footer { text-align: center; margin-top: 24px; font-size: 12px; color: #999; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header"><h1>Verify your email ✉️</h1></div>
        <div class="content">
          <p>Hi <strong>${toName}</strong>,</p>
          <p>Thanks for registering with Transplify. Click the button below to verify your email address and activate your account.</p>
          <p style="text-align:center">
            <a href="${verifyUrl}" class="btn">Verify Email Address</a>
          </p>
          <p>Or copy and paste this link into your browser:</p>
          <p style="word-break:break-all; font-size:13px; color:#555;">${verifyUrl}</p>
          <p class="note">This link expires in 24 hours. If you didn't create an account, you can safely ignore this email.</p>
        </div>
        <div class="footer">&copy; ${new Date().getFullYear()} Transplify. All rights reserved.</div>
      </div>
    </body>
    </html>
  `;

  return dispatchMail("email-verification", toEmail, {
    from: String(config.smtpFrom || "Transplify <noreply@transplify.com>"),
    to: toEmail,
    subject: "Verify your Transplify account",
    html,
    text: `Hi ${toName},\n\nThanks for registering with Transplify. Verify your email using this link (valid for 24 hours):\n\n${verifyUrl}\n\nIf you didn't create an account, you can safely ignore this email.`,
  });
}
