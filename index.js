require('dotenv').config()

const TelegramBot = require('node-telegram-bot-api')
const fs = require('fs-extra')

const token = process.env.BOT_TOKEN
const admin = process.env.ADMIN

const bot = new TelegramBot(token, {
    polling: true
})

console.log('BOT STORE TELEGRAM ACTIVE ✅')

// START
bot.onText(/\/start/, async (msg) => {

    const chatId = msg.chat.id

    bot.sendMessage(chatId,
`Halo 👋
Selamat datang di STORE INDONESIA 🇮🇩

Ketik /menu untuk melihat layanan kami.`)
})

// MENU
bot.onText(/\/menu/, async (msg) => {

    const chatId = msg.chat.id

    bot.sendMessage(chatId,
`╔══『 STORE INDONESIA 🇮🇩 』══╗

🎮 Gift Game
🕹 Roblox Gamepass
💎 Topup Game
💳 QRIS Payment
📦 Status Order
👨‍💻 Admin Store

╚══════════════════════╝

📌 COMMAND:
/harga
/payment
/order
/admin`)
})

// HARGA
bot.onText(/\/harga/, async (msg) => {

    const chatId = msg.chat.id

    bot.sendMessage(chatId,
`📋 LIST HARGA

🎮 Gift Game mulai 15K
🕹 Roblox GP sesuai item
💎 Topup sesuai nominal

Chat admin untuk detail lengkap.`)
})

// ORDER
bot.onText(/\/order/, async (msg) => {

    const chatId = msg.chat.id

    bot.sendMessage(chatId,
`📝 FORMAT ORDER

Game:
Username:
Item:
Pembayaran:

Contoh:
Game: Roblox
Username: player123
Item: 400 Robux
Pembayaran: QRIS`)
})