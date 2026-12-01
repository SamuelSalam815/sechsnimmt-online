import type { CardId } from '#engine/dataTypes/cards/card.js';
import type { PlayerId } from '#engine/dataTypes/playerState/player.js';
import type { GameRequestBase } from '#engine/requests/gameRequestBase.js';
import type { RequestType } from '#engine/requests/requestType.js';

export interface PickCardRequest extends GameRequestBase {
  type: RequestType.PickCard;
  playerId: PlayerId;
  cardId: CardId;
}
