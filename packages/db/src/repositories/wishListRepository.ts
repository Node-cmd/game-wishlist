import { and, eq } from "drizzle-orm";
import type { Database } from "../client.js";
import { games } from "../schema/game.js";
import { gameDetails } from "../schema/gameDetails.js";
import { users } from "../schema/user.js";
import { wishlistItems } from "../schema/wishlistItem.js";

export type WishlistItem = typeof wishlistItems.$inferSelect;
export type NewWishlistItem = typeof wishlistItems.$inferInsert;

export type WishlistItemWithGame = WishlistItem & {
  game: typeof games.$inferSelect;
  details: typeof gameDetails.$inferSelect | null;
};

export type ActiveWishlistEntry = {
  item: WishlistItem;
  user: typeof users.$inferSelect;
  game: typeof games.$inferSelect;
};

export type CreateWishlistItemInput = Pick<NewWishlistItem, "userId" | "gameId"> &
  Partial<
    Pick<
      NewWishlistItem,
      "priceAtAddCents" | "targetPriceCents" | "alertOnDrop" | "alertOnRebound"
    >
  >;

export type UpdateWishlistRulesInput = Partial<
  Pick<NewWishlistItem, "targetPriceCents" | "alertOnDrop" | "alertOnRebound">
>;

export class WishlistRepository {
  constructor(private readonly db: Database) {}

  async findById(id: number): Promise<WishlistItem | null> {
    const [item] = await this.db
      .select()
      .from(wishlistItems)
      .where(eq(wishlistItems.id, id));
    return item ?? null;
  }

  async findByUserAndGame(userId: number, gameId: number): Promise<WishlistItem | null> {
    const [item] = await this.db
      .select()
      .from(wishlistItems)
      .where(and(eq(wishlistItems.userId, userId), eq(wishlistItems.gameId, gameId)));
    return item ?? null;
  }

  async findByUser(userId: number): Promise<WishlistItem[]> {
    return this.db
      .select()
      .from(wishlistItems)
      .where(eq(wishlistItems.userId, userId));
  }

  async findByUserWithDetails(userId: number): Promise<WishlistItemWithGame[]> {
    const rows = await this.db
      .select()
      .from(wishlistItems)
      .innerJoin(games, eq(wishlistItems.gameId, games.id))
      .leftJoin(gameDetails, eq(games.id, gameDetails.gameId))
      .where(eq(wishlistItems.userId, userId));

    return rows.map((row) => ({
      ...row.wishlist_items,
      game: row.games,
      details: row.game_details,
    }));
  }

  async findMonitoredGames(): Promise<(typeof games.$inferSelect)[]> {
    const rows = await this.db
      .selectDistinct({ game: games })
      .from(wishlistItems)
      .innerJoin(games, eq(wishlistItems.gameId, games.id))
      .innerJoin(users, eq(wishlistItems.userId, users.id))
      .where(eq(users.isActive, true));

    return rows.map((row) => row.game);
  }

  async findActiveEntriesByGame(gameId: number): Promise<ActiveWishlistEntry[]> {
    const rows = await this.db
      .select()
      .from(wishlistItems)
      .innerJoin(users, eq(wishlistItems.userId, users.id))
      .innerJoin(games, eq(wishlistItems.gameId, games.id))
      .where(and(eq(wishlistItems.gameId, gameId), eq(users.isActive, true)));

    return rows.map((row) => ({
      item: row.wishlist_items,
      user: row.users,
      game: row.games,
    }));
  }

  async create(data: CreateWishlistItemInput): Promise<WishlistItem> {
    const [created] = await this.db.insert(wishlistItems).values(data).returning();
    return created;
  }

  async updateRules(
    id: number,
    userId: number,
    data: UpdateWishlistRulesInput
  ): Promise<WishlistItem | null> {
    const [updated] = await this.db
      .update(wishlistItems)
      .set(data)
      .where(and(eq(wishlistItems.id, id), eq(wishlistItems.userId, userId)))
      .returning();
    return updated ?? null;
  }

  async deleteById(id: number, userId: number): Promise<WishlistItem | null> {
    const [deleted] = await this.db
      .delete(wishlistItems)
      .where(and(eq(wishlistItems.id, id), eq(wishlistItems.userId, userId)))
      .returning();
    return deleted ?? null;
  }
}
