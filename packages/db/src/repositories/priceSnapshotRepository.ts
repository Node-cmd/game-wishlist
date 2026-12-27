import { and, desc, eq, gte } from "drizzle-orm";
import type { Database } from "../client.js";
import { priceSnapshots } from "../schema/priceSnapshot.js";

export type PriceSnapshot = typeof priceSnapshots.$inferSelect;
export type NewPriceSnapshot = typeof priceSnapshots.$inferInsert;

export class PriceSnapshotRepository {
  constructor(private readonly db: Database) {}

  async insertMany(items: NewPriceSnapshot[]): Promise<PriceSnapshot[]> {
    if (items.length === 0) return [];
    return this.db.insert(priceSnapshots).values(items).returning();
  }

  async findLatestPerStore(gameId: number): Promise<PriceSnapshot[]> {
    return this.db
      .selectDistinctOn([priceSnapshots.store])
      .from(priceSnapshots)
      .where(eq(priceSnapshots.gameId, gameId))
      .orderBy(priceSnapshots.store, desc(priceSnapshots.collectedAt));
  }

  async findRecentByGame(gameId: number, since: Date): Promise<PriceSnapshot[]> {
    return this.db
      .select()
      .from(priceSnapshots)
      .where(and(eq(priceSnapshots.gameId, gameId), gte(priceSnapshots.collectedAt, since)))
      .orderBy(desc(priceSnapshots.collectedAt));
  }
}
