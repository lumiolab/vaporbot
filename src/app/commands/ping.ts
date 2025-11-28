import type { ChatInputCommand, MessageCommand, CommandData, MessageCommandContext, ChatInputCommandContext } from 'commandkit';
import { EmbedBuilder, APIEmbedField, EmbedField } from 'discord.js';

export const command: CommandData = {
  name: 'ping',
  description: "Ping the bot to check if it's online.",
};

export const chatInput: ChatInputCommand = async (ctx) => {
  const latency = (ctx.client.ws.ping ?? -1).toString();
  const responseEmbed = new EmbedBuilder()
  responseEmbed.setTitle("API Latency")
  responseEmbed.addFields([{name: "Online", value: "Ja", inline: false}, {name: "Latenz", value: latency+"ms"}])
    responseEmbed.setColor("Green")

  await ctx.interaction.reply({embeds: [responseEmbed], ephemeral: true});
};

export const message: MessageCommand = async (ctx) => {
    const latency = (ctx.client.ws.ping ?? -1).toString();
  const responseEmbed = new EmbedBuilder()
  responseEmbed.setTitle("API Latency")
  responseEmbed.addFields([{name: "Online", value: "Ja", inline: false}, {name: "Latenz", value: latency+"ms"}])
  responseEmbed.setColor("Green")

  await ctx.message.reply({embeds: [responseEmbed]});
};
