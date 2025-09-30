const axios = require('axios');

const ZALO_API_BASE = 'https://bot.zapps.me';

// Set webhook
async function setWebhook(url) {
  const resp = await axios.post(
    `${ZALO_API_BASE}/bot/v1/setWebhook`,
    { url },
    {
      headers: {
        'Authorization': `Bearer ${process.env.ZALO_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
    }
  );
  console.log('✅ setWebhook response:', resp.data);
  return resp.data;
}

// Send message to user
async function sendMessage(userId, text) {
  try {
    const resp = await axios.post(
      `${ZALO_API_BASE}/bot/v1/messages`,
      {
        recipient: { user_id: userId },
        message: { text },
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.ZALO_ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );
    console.log('📤 Sent message:', resp.data);
    return resp.data;
  } catch (err) {
    console.error('❌ Failed to send message:', err.response?.data || err.message);
  }
}

module.exports = { setWebhook, sendMessage };
