require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const { setWebhook } = require('./src/utils/zaloApi');
const { handleMessage } = require('./src/handlers/messageHandler');

const app = express();
app.use(bodyParser.json());

// Webhook endpoint (Zalo will call this)
app.post('/webhook/zalo', (req, res) => {
  console.log('📩 Webhook event:', req.body);
  handleMessage(req.body); // pass to handler
  res.status(200).json({ status: 'ok' });
});

// Start server + register webhook
const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  try {
    await setWebhook(process.env.WEBHOOK_URL);
  } catch (err) {
    console.error('❌ Failed to set webhook:', err.message);
  }
});
