import { commandkit } from 'commandkit';
import { ActivityType, Client } from 'discord.js';

const client = new Client({
  intents: ['Guilds', 'GuildMembers', 'GuildMessages', 'MessageContent'],
});



import 'dotenv/config';
import { drizzle } from 'drizzle-orm/libsql';

export const db = drizzle(process.env.DB_FILE_NAME!);

commandkit.setPrefixResolver(async (messsage) => {
  return ""
})

export default client;