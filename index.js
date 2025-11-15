import { Client, GatewayIntentBits } from "discord.js";
import dotenv from "dotenv";
dotenv.config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", () => {
  console.log(`Bot conectado como ${client.user.tag}`);

  const channelId = process.env.CHANNEL_ID;
  const canal = client.channels.cache.get(channelId);

  if (!canal) {
    console.log("No encontré el canal. Revisa el ID.");
    return;
  }

  const actualizarHora = () => {
    const ahora = new Date();
    const horaUTC = ahora.toISOString().slice(11, 16); // HH:MM
    
    canal.setName(`🕒 UTC ${horaUTC}`).catch(console.error);
  };

  actualizarHora(); // first time
  setInterval(actualizarHora, 60_000); // each minute
});

client.login(process.env.TOKEN);
