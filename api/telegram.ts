import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export default async function handler(req, res) {
    const update = req.body;
    console.log('Received update:', update);
    
    const chatId = update.message.chat.id;
    const text = update.message.text;

    if (text === "/start") {
        await sendMessage(chatId, "Bot siap mencatat transaksi ✅");
    }

    res.status(200).send("ok");
}

async function sendMessage(chatId, text) {
    const token = process.env.TELEGRAM_TOKEN;
    await axios.post(`https://api.telegram.org/bot${token}/sendMessage`, {
        chat_id: chatId,
        text: text,
    });
}