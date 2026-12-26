export interface BrevoEmailPayload {
  toEmail: string;
  toName?: string;
  subject: string;
  htmlContent: string;
  textContent?: string;
}

export async function sendBrevoEmail(
  payload: BrevoEmailPayload
): Promise<{ sent: boolean; devMode?: boolean; error?: string }> {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail =
    process.env.BREVO_SENDER_EMAIL || "care@brightnestdental.com";
  const senderName =
    process.env.BREVO_SENDER_NAME || "BrightNest Dental Studio";

  if (!apiKey) {
    console.info(
      `[Brevo Dev Mode] Would send email to ${payload.toEmail} | Subject: ${payload.subject}`
    );
    return { sent: false, devMode: true };
  }

  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: { email: senderEmail, name: senderName },
        to: [{ email: payload.toEmail, name: payload.toName || payload.toEmail }],
        subject: payload.subject,
        htmlContent: payload.htmlContent,
        textContent: payload.textContent,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("[Brevo] Email send failed:", res.status, errText);
      return { sent: false, error: `Brevo error ${res.status}` };
    }

    return { sent: true };
  } catch (error) {
    console.error("[Brevo] Request error:", error);
    return { sent: false, error: "Brevo network error" };
  }
}
