
import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const channels = sqliteTable("channels", {
    id: text(),
    name: text().notNull()
});
export const roles = sqliteTable("roles", {
    id: text(),
    name: text().notNull()
});