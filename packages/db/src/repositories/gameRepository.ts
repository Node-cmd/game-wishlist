import { eq } from "drizzle-orm";
import type { Database } from "../client.js";
import { games } from "../schema/game.js";
import { gameDetails } from "../schema/gameDetails.js";

export type Game = typeof games.$inferSelect;
export type NewGame = typeof games.$inferInsert;
export type GameDetails = typeof gameDetails.$inferSelect;
export type NewGameDetails = typeof gameDetails.$inferInsert;

export type UpsertGameInput = Pick<NewGame, "itadId" | "title"> &
  Partial<Pick<NewGame, "steamAppId" | "coverUrl">>;

export type UpsertGameDetailsInput = Omit<NewGameDetails, "fetchedAt">;

export class GameRepository {
  constructor(private readonly db: Database) {}

  async findById(id: number): Promise<Game | null> {
    const [game] = await this.db.select().from(games).where(eq(games.id, id));
    return game ?? null;
  }

  async findByItadId(itadId: string): Promise<Game | null> {
    const [game] = await this.db.select().from(games).where(eq(games.itadId, itadId));
    return game ?? null;
  }

  async upsertByItadId(data: UpsertGameInput): Promise<Game> {
    const [upserted] = await this.db
      .insert(games)
      .values(data)
      .onConflictDoUpdate({
        target: games.itadId,
        set: {
          title: data.title,
          steamAppId: data.steamAppId,
          coverUrl: data.coverUrl,
          updatedAt: new Date(),
        },
      })
      .returning();
    return upserted;
  }

  async findDetailsByGameId(gameId: number): Promise<GameDetails | null> {
    const [details] = await this.db
      .select()
      .from(gameDetails)
      .where(eq(gameDetails.gameId, gameId));
    return details ?? null;
  }

  async upsertDetails(data: UpsertGameDetailsInput): Promise<GameDetails> {
    const [upserted] = await this.db
      .insert(gameDetails)
      .values(data)
      .onConflictDoUpdate({
        target: gameDetails.gameId,
        set: {
          rawgId: data.rawgId,
          description: data.description,
          rating: data.rating,
          metacritic: data.metacritic,
          platforms: data.platforms,
          screenshots: data.screenshots,
          fetchedAt: new Date(),
        },
      })
      .returning();
    return upserted;
  }
}
