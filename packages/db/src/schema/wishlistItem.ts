import { boolean, integer, pgTable, timestamp, unique } from "drizzle-orm/pg-core";
import { games } from "./game.js";
import { users } from "./user.js";

export const wishlistItems = pgTable(
  "wishlist_items",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    userId: integer("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    gameId: integer("game_id")
      .references(() => games.id, { onDelete: "restrict" })
      .notNull(),
    priceAtAddCents: integer("price_at_add_cents"),
    targetPriceCents: integer("target_price_cents"),
    alertOnDrop: boolean("alert_on_drop").notNull().default(true),
    alertOnRebound: boolean("alert_on_rebound").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [unique("wishlist_items_user_game_unique").on(table.userId, table.gameId)]
);
