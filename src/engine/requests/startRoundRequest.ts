import type { Deck } from '#engine/dataTypes/cards/deck.js';
import type { GameRequestBase } from '#engine/requests/gameRequestBase.js';
import type { RequestType } from '#engine/requests/requestType.js';

export interface StartRoundRequest extends GameRequestBase {
  type: RequestType.StartRound;
  newShuffledDeck: Deck;
}
