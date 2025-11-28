import client, { db } from "@/app";
import { channels, roles } from "@/db/schema";
import { channel } from "diagnostics_channel";
import { APIRole, Guild, Role, TextChannel } from "discord.js";
import { eq } from "drizzle-orm";
import { Gzip } from "zlib";

export async function hasBeenSetup(): Promise<boolean> {
    const dbase = db
    const logresult = await dbase.select().from(channels).where(eq(channels.name, "log"))
    if (logresult.length == 0) return false
    const staffresult = await dbase.select().from(roles).where(eq(roles.name, "staff"))
    if (staffresult.length == 0) return false
    return true;
}

export async function logChannel(): Promise<TextChannel | undefined>{
    const dbase = db
    const logresult = await dbase.select().from(channels).where(eq(channels.name, "log"))
    if (logresult.length == 0) return undefined
    return client.guilds.cache.at(0)?.channels.cache.get(logresult.at(0)?.id!) as TextChannel
}

export async function welcomeleaveChannel(): Promise<TextChannel | undefined>{
    const dbase = db
    const logresult = await dbase.select().from(channels).where(eq(channels.name, "welcomeleave"))
    if (logresult.length == 0) return undefined
    return client.guilds.cache.at(0)?.channels.cache.get(logresult.at(0)?.id!) as TextChannel
}

export async function staffRole(): Promise<Role | undefined>{
    const dbase = db
    const staffresult = await dbase.select().from(roles).where(eq(roles.name, "staff"))
    if (staffresult.length == 0) return undefined
    return client.guilds.cache.at(0)?.roles.cache.get(staffresult.at(0)?.id?.toString()!)
}
export async function setup(staffrole: Role | APIRole, logChannel: TextChannel, welcomeleaveChannel: TextChannel){

    await db.insert(channels).values({
        name: "log",
        id: logChannel.id
    })

    await db.insert(channels).values({
        name: "welcomeleave",
        id: welcomeleaveChannel.id
    })

    await db.insert(roles).values({
        name: "staff",
        id: staffrole.id
    })

}