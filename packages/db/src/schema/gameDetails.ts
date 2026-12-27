import { integer, jsonb, pgTable, real, text, timestamp } from "drizzle-orm/pg-core";
import { games } from "./game.js";

export const gameDetails = pgTable("game_details", {
  gameId: integer("game_id")
    .primaryKey()
    .references(() => games.id, { onDelete: "cascade" }),
  rawgId: integer("rawg_id"),
  description: text("description"),
  rating: real("rating"),
  metacritic: integer("metacritic"),
  platforms: jsonb("platforms").$type<string[]>().notNull().default([]),
  screenshots: jsonb("screenshots").$type<string[]>().notNull().default([]),
  fetchedAt: timestamp("fetched_at", { withTimezone: true }).defaultNow().notNull(),
});
