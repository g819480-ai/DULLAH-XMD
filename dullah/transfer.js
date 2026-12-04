
'use strict';

const { zokou } = require("../framework/zokou");
const eco = require("../lib/economy");

zokou({
    nomCom: "transfer",
    desc: "Transfer money to another user",
    categorie: "Economy",
    reaction: "💸"
}, async (dest, zk, { ms, repondre, args }) => {
    try {
        const senderId = ms.key.participant || ms.key.remoteJid;
        const contextInfo =
            ms.message?.extendedTextMessage?.contextInfo || {};

        const targetId =
            contextInfo.mentionedJid?.[0] ||
            (args[1]?.includes("@")
                ? args[1]
                : args[1] + "@s.whatsapp.net");

        const amount = Number(args[0]);

        if (!Number.isSafeInteger(amount) || amount <= 0) {
            return repondre("❌ Enter a valid whole-number amount.");
        }

        if (!args[1] && !contextInfo.mentionedJid?.[0]) {
            return repondre("❌ Mention the person receiving the money.");
        }

        if (senderId === targetId) {
            return repondre("❌ You cannot transfer money to yourself.");
        }

        if (!targetId || !targetId.includes("@")) {
            return repondre("❌ Invalid recipient.");
        }

        const senderBalance = await eco.balance(senderId);

        if (senderBalance.wallet < amount) {
            return repondre(
                `❌ Insufficient wallet balance.\nYour balance: 🪙${senderBalance.wallet}`
            );
        }

        await eco.balance(targetId);

        // Deduct from sender and credit recipient
        await eco.addMoney(senderId, -amount);
        await eco.addMoney(targetId, amount);

        const updatedBalance = await eco.balance(senderId);

        await zk.sendMessage(dest, {
            text:
                `💸 *TRANSFER SUCCESSFUL*\n\n` +
                `👤 Sender: @${senderId.split("@")[0]}\n` +
                `🧑 Recipient: @${targetId.split("@")[0]}\n` +
                `💰 Amount: 🪙${amount.toLocaleString()}\n` +
                `💳 Remaining wallet: 🪙${updatedBalance.wallet.toLocaleString()}`,
            mentions: [senderId, targetId]
        });

    } catch (error) {
        console.error("[TRANSFER ERROR]", error);
        return repondre("❌ Transfer failed. Please try again.");
    }
});
