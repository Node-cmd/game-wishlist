export { db, pool, type Database } from "./client.js";
export * from "./schema/index.js";
export {
  UserRepository,
  type User,
  type NewUser,
  type CreateUserInput,
} from "./repositories/userRepository.js";
export {
  WishlistRepository,
  type WishlistItem,
  type NewWishlistItem,
  type WishlistItemWithGame,
  type ActiveWishlistEntry,
  type CreateWishlistItemInput,
  type UpdateWishlistRulesInput,
} from "./repositories/wishListRepository.js";
export {
  GameRepository,
  type Game,
  type NewGame,
  type GameDetails,
  type NewGameDetails,
  type UpsertGameInput,
  type UpsertGameDetailsInput,
} from "./repositories/gameRepository.js";
export {
  PriceSnapshotRepository,
  type PriceSnapshot,
  type NewPriceSnapshot,
} from "./repositories/priceSnapshotRepository.js";
export {
  AlertRepository,
  type AlertSent,
  type NewAlertSent,
  type AlertRule,
  type CreateAlertInput,
} from "./repositories/alertRepository.js";
