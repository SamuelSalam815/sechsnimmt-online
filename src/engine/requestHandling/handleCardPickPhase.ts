import type { CardId } from '#engine/dataTypes/cards/card.js';
import {
  GamePhase,
  type RoundGameState,
} from '#engine/dataTypes/game/gameState.js';
import {
  findPlayer,
  type PlayerId,
} from '#engine/dataTypes/playerState/player.js';
import {
  findPick,
  findSeat,
  wouldEveryOtherSeatHavePicked,
} from '#engine/dataTypes/table/roundLifecycle.js';
import { findCardInHand } from '#engine/dataTypes/table/roundSeat.js';
import {
  type GameAction,
  pickCard,
  unpickCard,
} from '#engine/reducers/gameSlice.js';
import { applyActions } from '#engine/requestHandling/applyActions.js';
import type { PhaseHandlingResult } from '#engine/requestHandling/phaseHandlingResult.js';
import { resolveAbandon } from '#engine/requestHandling/resolveAbandon.js';
import { resolveReveal } from '#engine/requestHandling/resolveReveal.js';
import type { GameRequest } from '#engine/requests/gameRequest.js';
import { RequestType } from '#engine/requests/requestType.js';
import { ErrorCode } from '#engine/result.js';

export function handleCardPickPhase(
  state: RoundGameState,
  request: GameRequest,
): PhaseHandlingResult {
  if (request.type === RequestType.AbandonGame) {
    const { playerId } = request;
    return findPlayer(state.players, playerId).use(() => ({
      actions: abandonActions(state, playerId),
    }));
  }
  if (
    request.type !== RequestType.PickCard &&
    request.type !== RequestType.UnpickCard
  ) {
    return {
      errorCode: ErrorCode.WrongPhase,
      message: `The card pick phase rejects the ${request.type} request: it accepts only the pick card, unpick card and abandon game requests`,
    };
  }
  const { playerId, cardId } = request;
  const round = state.round;
  const checkPlayerExists = findPlayer(state.players, playerId);
  if (request.type === RequestType.UnpickCard) {
    return checkPlayerExists
      .andThen(() => findPick(round, playerId, cardId))
      .use(() => ({ actions: [unpickCard({ playerId })] }));
  }
  return checkPlayerExists
    .andThen(() => findSeat(round, playerId))
    .andThen((seat) => findCardInHand(seat, cardId))
    .use((card) => ({ actions: pickActions(state, playerId, card.id) }));
}

function pickActions(
  state: RoundGameState,
  playerId: PlayerId,
  cardId: CardId,
): GameAction[] {
  const pickAction = pickCard({ playerId, cardId });
  if (!wouldEveryOtherSeatHavePicked(state.round, playerId)) {
    return [pickAction];
  }
  return [pickAction, ...resolveReveal(applyActions(state, [pickAction]))];
}

// The players who stay may all have picked already, and the reveal then waits
// for no one.
function abandonActions(
  state: RoundGameState,
  playerId: PlayerId,
): GameAction[] {
  const actions = resolveAbandon(state, playerId);
  const stateAfterAbandon = applyActions(state, actions);
  if (
    stateAfterAbandon.phase === GamePhase.GameOver ||
    !wouldEveryOtherSeatHavePicked(state.round, playerId)
  ) {
    return actions;
  }
  return [...actions, ...resolveReveal(stateAfterAbandon)];
}
