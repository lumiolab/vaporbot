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
    if (interaction.isButton()){
    if (!(interaction.customId == "tickets")){
            return;
        }

        await interaction.reply({
            content: 'Erstelle Ticket...',
            flags: MessageFlags.Ephemeral,
        });
        
        const sRole = await staffRole()


        for (const [, channel] of interaction.guild?.channels.cache!) {
            if (channel.name === `ticket-${interaction.user.username}`) {
                await interaction.editReply({
                    content: "Du kannst nur ein aktives Ticket offen haben!"
                })
                return
            }
        }

        const ticketChannel = await interaction.guild?.channels.create({
            name: "ticket-" + interaction.user.username,
            permissionOverwrites: [{
                id: interaction.guild.roles.everyone.id,
                deny: ["ViewChannel", "SendMessages"]
            },
            {
                id: sRole?.id!,
                allow: ["ViewChannel", "SendMessages"]
            },
            {
                id: interaction.user.id,
                allow: ["ViewChannel", "SendMessages"]
            }
        ]
        })

        await interaction.editReply({
            content: "Ticket erstellt: " + channelMention(ticketChannel?.id!)
        })

    const interactiveButton = (
        <ActionRow>
        <Button style={ButtonStyle.Danger} customId="ticket-close">
            Scließen.
        </Button>
        </ActionRow>
    );

    const responseEmbed = new EmbedBuilder()

    responseEmbed.setTitle("Schließen")
    responseEmbed.setDescription("**Wenn du deine Hilfe bekommen hast, kannst du das Ticket hier wieder schließen!** *(Achtung, aktuell ist dieses System in der Beta Phase!)*")
    responseEmbed.setColor("Blurple")

    await ticketChannel?.sendTyping()
    await ticketChannel?.send({
        embeds: [responseEmbed],
        components: [interactiveButton]
    })

    const lChannel = await logChannel()
        const responseEmbed1 = new EmbedBuilder()
                responseEmbed1.setTitle("Ticket erstellt!")
                responseEmbed1.addFields([{name: "Ticket Name", value: ticketChannel?.name!}])
                responseEmbed1.setColor("Green")
                lChannel?.send({embeds: [responseEmbed1]})

    }

};

export default handler;