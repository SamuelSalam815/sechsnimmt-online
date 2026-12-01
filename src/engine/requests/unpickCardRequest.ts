import type { CardId } from '#engine/dataTypes/cards/card.js';
import type { PlayerId } from '#engine/dataTypes/playerState/player.js';
import type { GameRequestBase } from '#engine/requests/gameRequestBase.js';
import type { RequestType } from '#engine/requests/requestType.js';

export interface UnpickCardRequest extends GameRequestBase {
  type: RequestType.UnpickCard;
  playerId: PlayerId;
  cardId: CardId;
}
