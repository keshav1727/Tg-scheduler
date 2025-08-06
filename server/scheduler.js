const cron = require("node-cron");
const { sendTelegramMessage } = require("./telegram");

function getCronPattern(interval, type) {
    if (type === "minutes") return `*/${interval} * * * *`;
    if (type === "hours") return `0 */${interval} * * *`;
    return null;
}

function scheduleMessage({
    message,
    telegramUserId,
    repeat,
    startDate,
    startTime,
    endDate,
    endTime,
    repeatInterval,
    repeatType,
}) {
    if (repeat === "once") {
        const delay = dateObj.getTime() - Date.now();
        if (delay > 0) {
            setTimeout(() => {
                sendTelegramMessage(telegramUserId, message);
            }, delay);
            console.log("✅ One-time message scheduled");
        } else {
            console.log("❌ Skipped: Time already passed");
        }
        return;
    }

    const start = new Date(`${startDate}T${startTime}`).getTime();
    const end = new Date(`${endDate}T${endTime}`).getTime();
    const cronPattern = getCronPattern(repeatInterval, repeatType);

    if (!cronPattern) {
        console.error("❌ Invalid repeat config");
        return;
    }

    const job = cron.schedule(cronPattern, () => {
        const now = Date.now();
        if (now >= start && now <= end) {
            sendTelegramMessage(telegramUserId, message);
        } else if (now > end) {
            job.stop();
            console.log("⏹️ Repeat window ended.");
        }
    });

    console.log("🔁 Repeating message scheduled:", cronPattern);
}

module.exports = { scheduleMessage };
