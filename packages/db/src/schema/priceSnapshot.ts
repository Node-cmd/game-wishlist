import { desc } from "drizzle-orm";
import { index, integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";
import { games } from "./game.js";

export const priceSnapshots = pgTable(
  "price_snapshots",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    gameId: integer("game_id")
      .references(() => games.id, { onDelete: "cascade" })
      .notNull(),
    store: varchar("store", { length: 100 }).notNull(),
    priceCents: integer("price_cents").notNull(),
    regularPriceCents: integer("regular_price_cents"),
    collectedAt: timestamp("collected_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("price_snapshots_game_collected_idx").on(table.gameId, desc(table.collectedAt)),
  ]
);
