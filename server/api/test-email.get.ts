import nodemailer from "nodemailer";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();

  console.log("SMTP Config:", {
    host: config.smtpHost,
    port: config.smtpPort,
    portType: typeof config.smtpPort,
    user: config.smtpUser,
    from: config.smtpFrom,
    hasPass: !!config.smtpPass,
  });

  const transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port: Number(config.smtpPort),
    secure: Number(config.smtpPort) === 465,
    auth: {
      user: config.smtpUser,
      pass: config.smtpPass,
    },
  });

  try {
    // First verify SMTP connection
    await transporter.verify();
    console.log("SMTP connection verified successfully");

    // Send test email
    const info = await transporter.sendMail({
      from: config.smtpFrom,
      to: config.smtpUser, // Send to self for testing
      subject: "Transplify Email Test",
      html: "<h1>Test Email</h1><p>If you see this, your SMTP is working correctly.</p>",
    });

    return { success: true, messageId: info.messageId };
  } catch (error: any) {
    console.error("SMTP Error:", error);
    return {
      success: false,
      error: error.message,
      code: error.code,
      command: error.command,
    };
  }
});
