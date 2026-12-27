import { integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const games = pgTable("games", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  itadId: varchar("itad_id", { length: 128 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  steamAppId: integer("steam_app_id"),
  coverUrl: text("cover_url"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
