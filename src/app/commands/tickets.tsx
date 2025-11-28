    import { staffRole } from '@/utils/setup';
        import { ticketImage } from '@/utils/images';
import {
    type ChatInputCommand,
    type OnButtonKitClick,
    ActionRow,
    Button,
    CommandData,
    Container,
    TextDisplay,
    Separator,
    MediaGallery,
    MediaGalleryItem,
    } from 'commandkit';
import { ButtonStyle, Colors, ComponentType, EmbedBuilder, MessageFlags, channelMention } from 'discord.js';

export const command: CommandData = {
    name: 'tickets',
    description: "Sende die Ticket Nachricht in den aktuellen Channel.",
};

    export const chatInput: ChatInputCommand = async ({ interaction }) => {
    const interactiveButton = (
        <Container accentColor={Colors.Purple}>
            <TextDisplay># Erstelle ein Ticket!</TextDisplay>
            <TextDisplay>Um ein Ticket zu erstellen drücke den Knopf unter dieser Nachricht.</TextDisplay>
            <Separator></Separator>
            <TextDisplay>*Achtung dieses System ist noch in der Beta!*</TextDisplay>
            <Separator></Separator>
            <MediaGallery>
                <MediaGalleryItem url={ticketImage()}></MediaGalleryItem>
            </MediaGallery>
                    <ActionRow>
        <Button style={ButtonStyle.Success} customId="tickets">
            Öffne ein Ticket!
        </Button>
        </ActionRow>
        </Container>
    );

    const responseEmbed = new EmbedBuilder()

    responseEmbed.setTitle("Tickets")
    responseEmbed.setDescription("**Wenn du Hilfe brauchst oder dich bewerben möchtest, kannst du hier ein Ticket erstellen!** *(Achtung, aktuell ist dieses System in der Beta Phase!)*")
    responseEmbed.setColor("Blurple")

    if (!(interaction.channel!.isSendable())){
        await interaction.reply({
            content: "Der Channel ist nicht besendbar!",
            flags: [MessageFlags.Ephemeral]
        })
        return;
    }

    await interaction.reply({
            content: "Sende Ticket Panel.",
            flags: [MessageFlags.Ephemeral]
    })

    await interaction.channel!.send({
        components: [interactiveButton],
        flags: [MessageFlags.IsComponentsV2]
    });
};
