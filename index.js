const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", () => {
  console.log("Delta Store Online!");

  client.user.setPresence({
    status: "online",
    activities: [{
      name: "Delta Store | Best Services",
      type: 0
    }]
  });
});

client.login(process.env.TOKEN);
