const axios = require("axios");
require("dotenv").config();

async function sendTelegramMessage(userId, message) {
  try {
    await axios.post(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        chat_id: userId,
        text: message,
      }
    );
    console.log("📨 Telegram message sent");
  } catch (err) {
    console.error("❌ Error sending message:", err.response?.data || err.message);
  }
}

module.exports = { sendTelegramMessage };
