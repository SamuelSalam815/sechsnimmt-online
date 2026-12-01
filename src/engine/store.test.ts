import { expect, test } from 'vitest';
import { GamePhase } from '#engine/dataTypes/game/gameState.js';
import { INITIAL_GAME_STATE_VERSION } from '#engine/dataTypes/game/gameStateVersion.js';
import { store } from '#engine/store.js';

test('the store starts in the pre-start phase with no state', () => {
  expect(store.getState().game).toEqual({
    phase: GamePhase.PreStart,
    version: INITIAL_GAME_STATE_VERSION,
  });
});

test('the store starts with an empty history', () => {
  expect(store.getState().history).toEqual([]);
});
