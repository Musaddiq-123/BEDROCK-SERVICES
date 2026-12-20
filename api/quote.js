
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, type, service, area, size, date, notes } = req.body || {};

  if (!name || !type || !service || !area) {
    return res.status(400).json({ error: "Please complete the required fields." });
  }

  const details = [
    "NEW BEDROCK QUOTE REQUEST",
    "",
    `Name: ${name}`,
    `Property: ${type}`,
    `Service: ${service}`,
    `Area: ${area}`,
    `Size: ${size || "Not provided"}`,
    `Preferred date: ${date || "Not provided"}`,
    `Notes: ${notes || "None"}`
  ].join("\n");

  const results = await Promise.allSettled([
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM,
        to: ["bedrockmanagementandservice@gmail.com"],
        subject: `New Quote Request - ${name}`,
        text: details
      })
    }).then(async r => {
      if (!r.ok) throw new Error("Email delivery failed");
      return r.json();
    }),

    sendWhatsApp(details, [
      name, type, service, area,
      size || "Not provided",
      date || "Not provided",
      notes || "None"
    ])
  ]);

  const emailSent = results[0].status === "fulfilled";
  const whatsappSent = results[1].status === "fulfilled";

  return res.status(emailSent ? 200 : 502).json({
    emailSent,
    whatsappSent,
    message: emailSent && whatsappSent
      ? "Quote notifications sent."
      : "Some notifications could not be delivered."
  });
}

async function sendWhatsApp(details, values) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const template = process.env.WHATSAPP_TEMPLATE_NAME;
  const version = process.env.WHATSAPP_API_VERSION;

  if (!token || !phoneId || !template || !version) {
    throw new Error("WhatsApp is not configured.");
  }

  const response = await fetch(
    `https://graph.facebook.com/${version}/${phoneId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: "2349130886052",
        type: "template",
        template: {
          name: template,
          language: { code: "en_US" },
          components: [{
            type: "body",
            parameters: values.map(value => ({
              type: "text",
              text: String(value).slice(0, 500)
            }))
          }]
        }
      })
    }
  );

  if (!response.ok) {
    throw new Error("WhatsApp delivery failed.");
  }

  return response.json();
}
