import { setup } from '@/utils/setup';
import type { CommandData, ChatInputCommand } from 'commandkit';
import { ApplicationCommandOptionType, ChannelType, EmbedBuilder, MessageFlags, TextChannel } from 'discord.js';

export const command: CommandData = {
    name: 'setupbot',
    description: '',
    options: [
        {
            name: "logchannel",
            description: "Hier werden alle Logs hineingeschickt!",
            type: ApplicationCommandOptionType.Channel,
            required: true
        },
                {
            name: "welcomeleavechannel",
            description: "Hier werden join/leave Nachrichten eingesendet!",
            type: ApplicationCommandOptionType.Channel,
            required: true
        },
        {
            name: "staffrole",
            description: "Diese Rolle hat Zugriff auf Tickets!",
            type: ApplicationCommandOptionType.Role,
            required: true
        }
    ]
};

export const chatInput: ChatInputCommand = async (ctx) => {
    await ctx.interaction.deferReply({flags: [MessageFlags.Ephemeral]})
    const staffrole = ctx.interaction.options.getRole('staffrole', true);
    const logChannel = ctx.interaction.options.getChannel('logchannel', true);
    const welcomeleaveChannel = ctx.interaction.options.getChannel('welcomeleavechannel', true);
    if (logChannel.type !== ChannelType.GuildText){
        await ctx.interaction.reply("Der Channel ist kein TextChannel !")
    }
    if(welcomeleaveChannel.type !== ChannelType.GuildText){
        await ctx.interaction.reply("Das ist kein Text Channel!")
    }
        await setup(staffrole, logChannel as TextChannel, welcomeleaveChannel as TextChannel)
    const responseEmbed = new EmbedBuilder()
    responseEmbed.setTitle("Bot Setup fertig.")
    responseEmbed.addFields([{name: "Erfolgreich", value: "Ja", inline: false}])
    responseEmbed.setColor("Green")
    await ctx.interaction.editReply({embeds:[responseEmbed]})
};