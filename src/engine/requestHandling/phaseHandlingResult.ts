import type { GameAction } from '#engine/reducers/gameSlice.js';
import type { ErrorMessage } from '#engine/result.js';

export type PhaseHandlingResult = ErrorMessage | { actions: GameAction[] };
