import { hasBeenSetup, logChannel } from '@/utils/setup';
import { MiddlewareContext } from 'commandkit';
import { log } from 'console';
import { EmbedBuilder } from 'discord.js';

export async function beforeExecute(ctx: MiddlewareContext) {
  // This function will be executed before the command is executed
  if (ctx.commandName == "setup"){
    return;
  }
    if (! await hasBeenSetup()){
                const responseEmbed = new EmbedBuilder()
                responseEmbed.setTitle("Setup nicht fertig!")
                responseEmbed.setDescription("Führe den Command /setup <logchannel> <staffrole> aus um den Bot nutzen zu können!")
                responseEmbed.setColor("Red")
                ctx.interaction?.isRepliable() ? await ctx.interaction.reply({embeds: [responseEmbed], ephemeral: true}) : (await ctx.message.delete())
    }
                  const responseEmbed = new EmbedBuilder()
                responseEmbed.setTitle("User führt einen Command aus!")
                responseEmbed.addFields([{name: "User", value: ctx.interaction.user.globalName?.toString()!}, {name: "Command", value: ctx.command.command.name}])
                responseEmbed.setColor("Yellow")
                const lChannel = await logChannel()
                lChannel?.send({embeds: [responseEmbed]})
}

export async function afterExecute(ctx: MiddlewareContext) {
                      const responseEmbed = new EmbedBuilder()
                responseEmbed.setTitle("User hat einen Command ausgeführt!")
                responseEmbed.addFields([{name: "User", value: ctx.interaction.user.globalName?.toString()!}, {name: "Command", value: ctx.command.command.name}])
                responseEmbed.setColor("Green")
                const lChannel = await logChannel()
                lChannel?.send({embeds: [responseEmbed]})
}