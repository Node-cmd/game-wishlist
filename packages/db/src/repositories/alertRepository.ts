import { desc, eq } from "drizzle-orm";
import type { Database } from "../client.js";
import { alertsSent } from "../schema/alertSent.js";

export type AlertSent = typeof alertsSent.$inferSelect;
export type NewAlertSent = typeof alertsSent.$inferInsert;

export type AlertRule = "drop" | "rebound" | "target";

export type CreateAlertInput = Omit<NewAlertSent, "id" | "sentAt" | "rule"> & {
  rule: AlertRule;
};

export class AlertRepository {
  constructor(private readonly db: Database) {}

  async findLastByWishlistItem(wishlistItemId: number): Promise<AlertSent | null> {
    const [alert] = await this.db
      .select()
      .from(alertsSent)
      .where(eq(alertsSent.wishlistItemId, wishlistItemId))
      .orderBy(desc(alertsSent.sentAt))
      .limit(1);
    return alert ?? null;
  }

  async create(data: CreateAlertInput): Promise<AlertSent> {
    const [created] = await this.db.insert(alertsSent).values(data).returning();
    return created;
  }
}
