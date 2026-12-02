
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  try {
    const { name, email, mobile } = req.body || {};

    if (!name || !email || !mobile) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    const message =
      `New Website Form Submission\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Mobile: ${mobile}`;

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message
        })
      }
    );

    const result = await response.json();

    if (!result.ok) {
      return res.status(500).json({
        success: false,
        message: "Telegram message failed"
      });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
}
