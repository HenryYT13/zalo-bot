const { sendMessage } = require('../utils/zaloApi');

function handleMessage(event) {
  if (!event.message) return;

  const userId = event.sender && event.sender.id;
  const text = event.message.text;

  console.log(`👤 User ${userId} said: ${text}`);

  if (text) {
    // Reply with echo
    sendMessage(userId, `You said: ${text}`);
  }
}

module.exports = { handleMessage };
