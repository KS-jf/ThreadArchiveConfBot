import { Client, GatewayIntentBits } from "discord.js";

// ★ ここに自分の Bot トークンを貼る
const TOKEN = process.env.TOKEN;

// 無料サーバーの最大アーカイブ期間（7日 = 10080分）
const MAX_ARCHIVE_DURATION = 10080;

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// Bot がオンラインになったとき
client.once("ready", () => {
  console.log(`ログイン完了: ${client.user.tag}`);
});

// スレッドが作成されたとき
client.on("threadCreate", async (thread) => {
  try {
    console.log(`スレッド作成検知: ${thread.name}`);

    // すでに最大なら何もしない
    if (thread.autoArchiveDuration === MAX_ARCHIVE_DURATION) {
      console.log("すでに最大アーカイブ期間です。");
      return;
    }

    // アーカイブ期間を最大に変更
    await thread.setAutoArchiveDuration(MAX_ARCHIVE_DURATION);
    console.log(`アーカイブ期間を 7日 に設定しました: ${thread.name}`);
  } catch (error) {
    console.error("アーカイブ期間の設定に失敗:", error);
  }
});

// Bot を起動
client.login(TOKEN);