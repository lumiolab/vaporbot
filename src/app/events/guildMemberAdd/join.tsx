import { logChannel, staffRole, welcomeleaveChannel } from '@/utils/setup';
import { Container, EventHandler, MediaGallery, MediaGalleryItem, Separator, TextDisplay } from 'commandkit';
import { ButtonStyle, Colors, EmbedBuilder, MessageFlags, channelMention, userMention } from 'discord.js';
import {
    type ChatInputCommand,
    type OnButtonKitClick,
    ActionRow,
    Button,
    CommandData,
    } from 'commandkit';
import { welcomeImage } from '@/utils/images';

export const once = false;

const handler: EventHandler<'guildMemberAdd'> = async (event) => {

    const embed = (
        <Container accentColor={Colors.Green}>
            <TextDisplay>## Willkommen!</TextDisplay>
            <Separator></Separator>
            <TextDisplay>Willkommen auf dem Server {userMention(event.id)}!</TextDisplay>
            <TextDisplay>Wir hoffen natürlich das du viel Spaß hast!</TextDisplay>
            <Separator></Separator>
            <TextDisplay>Unsere Server IP: `vapornet.de`</TextDisplay>
            <Separator></Separator>
            <MediaGallery>
                <MediaGalleryItem url={welcomeImage()}></MediaGalleryItem>
            </MediaGallery>
        </Container>
    )

    const wlChannel = await welcomeleaveChannel()

    wlChannel?.send({
        flags: [MessageFlags.IsComponentsV2],
        components: [embed]
    })

};

export default handler;