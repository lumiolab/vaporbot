import type { EventHandler } from 'commandkit';
import { Logger } from 'commandkit/logger';
import { ActivityType, PresenceUpdateStatus } from 'discord.js';

const handler: EventHandler<'clientReady'> = async (client) => {
  Logger.info(`Logged in as ${client.user.username}!`);
  await client.user?.setPresence({
    activities: [{ name: `VaporSMP`, type: ActivityType.Watching }],
    status: PresenceUpdateStatus.DoNotDisturb,
  });
};

export default handler;
