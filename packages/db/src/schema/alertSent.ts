import { sql } from "drizzle-orm";
import { check, integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { wishlistItems } from "./wishlistItem.js";

export const alertsSent = pgTable(
  "alerts_sent",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    wishlistItemId: integer("wishlist_item_id")
      .references(() => wishlistItems.id, { onDelete: "cascade" })
      .notNull(),
    rule: text("rule").notNull(),
    store: varchar("store", { length: 100 }).notNull(),
    priceCents: integer("price_cents").notNull(),
    sentAt: timestamp("sent_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    check("alerts_sent_rule_check", sql`${table.rule} in ('drop', 'rebound', 'target')`),
  ]
);
