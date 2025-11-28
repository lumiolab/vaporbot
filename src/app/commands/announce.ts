import { setup } from '@/utils/setup';
import type { CommandData, ChatInputCommand, CommandMetadata } from 'commandkit';
import { ApplicationCommandOptionType, ApplicationCommandType, ChannelType, EmbedBuilder, MessageFlags, PermissionFlagsBits, TextChannel } from 'discord.js';

export const command: CommandData = {
    name: 'announce',
    description: 'Kündige etwas an.',
    options: [
        {
            name: "channel",
            description: "Hier werden alle Logs hineingeschickt!",
            type: ApplicationCommandOptionType.Channel,
            required: true
        },
        {
            name: "titel",
            description: "Der Titel für die Ankündigung",
            type: ApplicationCommandOptionType.String,
            required: true
        },
        {
            name: "description",
            description: "Die Beschreibung für die Ankündigung",
            type: ApplicationCommandOptionType.String,
            required: true
        },
    ],
};

export const metadata: CommandMetadata = {
    userPermissions: 'Administrator',
};



export const chatInput: ChatInputCommand = async (ctx) => {
    await ctx.interaction.deferReply({flags: [MessageFlags.Ephemeral]})
    const title = ctx.interaction.options.getString("titel", true)
    const desc = ctx.interaction.options.getString("description", true)
    const channel = ctx.interaction.options.getChannel('channel', true);
    if (channel.type !== ChannelType.GuildText){
        await ctx.interaction.editReply(
            {
                content: "Channel ist kein TextChannel!"
            }
        )
    }
    const textChannel = channel as TextChannel
    const responseEmbed = new EmbedBuilder()
    responseEmbed.setTitle(title)
    responseEmbed.setColor("Gold")
    responseEmbed.setFooter({
        text: "VaporSMP Team |» Leitung."
    })
    responseEmbed.setDescription(desc)
    await textChannel.send({
        embeds: [responseEmbed]
    })
    await ctx.interaction.editReply({
        content: "Nachricht wurde gesendet!",
    })
};