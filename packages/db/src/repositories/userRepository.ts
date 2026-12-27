import { eq } from "drizzle-orm";
import type { Database } from "../client.js";
import { users } from "../schema/user.js";

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type CreateUserInput = Pick<NewUser, "firebaseUid" | "email" | "alias"> &
  Partial<Pick<NewUser, "role" | "isActive">>;

export class UserRepository {
  constructor(private readonly db: Database) {}

  async findById(id: number): Promise<User | null> {
    const [user] = await this.db.select().from(users).where(eq(users.id, id));
    return user ?? null;
  }

  async findByFirebaseUid(firebaseUid: string): Promise<User | null> {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.firebaseUid, firebaseUid));
    return user ?? null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const [user] = await this.db.select().from(users).where(eq(users.email, email));
    return user ?? null;
  }

  async create(data: CreateUserInput): Promise<User> {
    const [created] = await this.db.insert(users).values(data).returning();
    return created;
  }

  async updateAlias(id: number, alias: string): Promise<User | null> {
    const [updated] = await this.db
      .update(users)
      .set({ alias })
      .where(eq(users.id, id))
      .returning();
    return updated ?? null;
  }

  async setActive(id: number, isActive: boolean): Promise<User | null> {
    const [updated] = await this.db
      .update(users)
      .set({ isActive })
      .where(eq(users.id, id))
      .returning();
    return updated ?? null;
  }

  async deleteById(id: number): Promise<boolean> {
    const deleted = await this.db
      .delete(users)
      .where(eq(users.id, id))
      .returning({ id: users.id });
    return deleted.length > 0;
  }
}
