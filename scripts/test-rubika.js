const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env.local');
const env = fs.readFileSync(envPath, 'utf8');
const vars = Object.fromEntries(
  env
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => line.split('='))
    .map(([k, ...rest]) => [k, rest.join('=')])
);

const rawApiUrl = vars.RUBIKA_API_URL;
const chatId = vars.RUBIKA_CHAT_ID;
const apiUrl = rawApiUrl.endsWith('/sendMessage')
  ? rawApiUrl
  : `${rawApiUrl.replace(/\/$/, '')}/sendMessage`;

console.log('apiUrl:', apiUrl);
console.log('chatId:', chatId);

(async () => {
  try {
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: 'تست ارسال روبیکا از پروژه' }),
    });
    console.log('status:', res.status);
    const body = await res.text();
    console.log('body:', body);
  } catch (err) {
    console.error('error:', err);
  }
})();
