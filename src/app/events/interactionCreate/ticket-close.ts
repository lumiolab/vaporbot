import { logChannel, staffRole } from '@/utils/setup';
import type { EventHandler } from 'commandkit';
import { ButtonStyle, EmbedBuilder, MessageFlags, channelMention } from 'discord.js';
import {
    type ChatInputCommand,
    type OnButtonKitClick,
    ActionRow,
    Button,
    CommandData,
    } from 'commandkit';

export const once = false;

const handler: EventHandler<'interactionCreate'> = async (interaction, client) => {
        if (!(interaction.isButton())) return;
    if (!(interaction.customId == "ticket-close")){
            return;
        }
        const channelName = await interaction.guild?.channels.fetch(interaction.channelId)
        await interaction.channel?.delete()
        const lChannel = await logChannel()
        const responseEmbed = new EmbedBuilder()
                responseEmbed.setTitle("Ticket geschlossen!")
                responseEmbed.addFields([{name: "Ticket Name", value: channelName?.name!}])
                responseEmbed.setColor("Red")
                lChannel?.send({embeds: [responseEmbed]})
    }

export default handler;