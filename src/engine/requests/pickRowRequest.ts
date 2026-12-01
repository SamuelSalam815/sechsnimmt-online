import type { PlayerId } from '#engine/dataTypes/playerState/player.js';
import type { GameRequestBase } from '#engine/requests/gameRequestBase.js';
import type { RequestType } from '#engine/requests/requestType.js';

export interface PickRowRequest extends GameRequestBase {
  type: RequestType.PickRow;
  playerId: PlayerId;
  // A row has no identity of its own, so its position names it.
  rowIndex: number;
}
