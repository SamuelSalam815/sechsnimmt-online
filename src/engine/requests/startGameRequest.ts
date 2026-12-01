import type { Deck } from '#engine/dataTypes/cards/deck.js';
import type { GameRules } from '#engine/dataTypes/game/gameRules.js';
import type { PlayerProfile } from '#engine/dataTypes/playerState/player.js';
import type { GameRequestBase } from '#engine/requests/gameRequestBase.js';
import type { RequestType } from '#engine/requests/requestType.js';

export interface StartGameRequest extends GameRequestBase {
  type: RequestType.StartGame;
  players: PlayerProfile[];
  gameRules: GameRules;
  newShuffledDeck: Deck;
}
