import { makeJoinPlayerToTheGameController, makeStartGameController, makeLeaveGameController, makeFinishGameController } from '../controllers/player-game-manager-controller.js';
import { makeJoinPlayerToTheGameLogic, makeStartGameLogic, makeLeaveGameLogic, makeFinishGameLogic } from '../../domain/logic/player-game-manager-logic.js';
import { createPlayerGameManagerDB, getPlayerGameManagerByIdsDB, deletePlayerGameManagerByIdDB } from '../../infrastructure/services/player-game-manager-service-db.js';
import { getGameRuleByIdDB, patchStatusGameRuleDB } from '../../infrastructure/services/game-rule-db-service.js';
import { authenticateToken } from "../middlewares/auth-middleware.js";
import { getGameManagerByIdDB } from '../../infrastructure/services/game-manager-db-service.js';
import { Router } from 'express';


const playerGameManagerRoutes = Router();

const joinPlayerToTheGameLogic = makeJoinPlayerToTheGameLogic(createPlayerGameManagerDB, getGameRuleByIdDB, getPlayerGameManagerByIdsDB);
const startGameLogic = makeStartGameLogic(getGameManagerByIdDB, getGameRuleByIdDB, patchStatusGameRuleDB);
const leaveGameLogic = makeLeaveGameLogic(getPlayerGameManagerByIdsDB, getGameRuleByIdDB, deletePlayerGameManagerByIdDB);
const finishGameLogic = makeFinishGameLogic(getGameRuleByIdDB, patchStatusGameRuleDB);

const joinPlayerToTheGameController = makeJoinPlayerToTheGameController({ joinPlayerToTheGameLogic });
const startGameController = makeStartGameController({ startGameLogic });
const leaveGameController = makeLeaveGameController({ leaveGameLogic });
const finishGameController = makeFinishGameController({ finishGameLogic });

playerGameManagerRoutes.post('/player-manager', authenticateToken, joinPlayerToTheGameController);
playerGameManagerRoutes.post('/start-game', authenticateToken, startGameController);
playerGameManagerRoutes.post('/leave-game', authenticateToken, leaveGameController);
playerGameManagerRoutes.post('/finish-game', authenticateToken, finishGameController);

export default playerGameManagerRoutes;