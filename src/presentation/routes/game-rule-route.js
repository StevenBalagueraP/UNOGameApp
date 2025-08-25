import { makeCreateGameRuleController, makeGetGameStatusController, makeGetCurrentPlayerController } from '../controllers/game-rule-controller.js';
import { makeCreateGameRuleLogic, makeGetGameStatusLogic, makeGetCurrentPlayerLogic } from '../../domain/logic/game-rule-logic.js';
import { createGameRuleDB, getGameRuleByIdDB } from '../../infrastructure/services/game-rule-db-service.js';
import { getPlayersByIdPlayerGameManager } from '../../infrastructure/services/player-game-manager-service-db.js';
import { getUserByIdDB } from '../../infrastructure/services/user-db-service.js';
import { authenticateToken } from "../middlewares/auth-middleware.js";
import { Router } from 'express';

const gameRuleRoutes = Router();

const createGameRuleLogic = makeCreateGameRuleLogic(createGameRuleDB);
const getGameStatusLogic = makeGetGameStatusLogic(getGameRuleByIdDB);
const getCurrentPlayerLogic = makeGetCurrentPlayerLogic({ getGameRuleByIdDB, getPlayersByIdPlayerGameManager, getUserByIdDB });
const createGameRuleController = makeCreateGameRuleController({ createGameRuleLogic });
const getGameStatusController = makeGetGameStatusController({ getGameStatusLogic });
const getCurrentPlayerController = makeGetCurrentPlayerController({ getCurrentPlayerLogic });

gameRuleRoutes.post('/game-rule', authenticateToken, createGameRuleController);
gameRuleRoutes.get('/game-rule/status/:id', authenticateToken, getGameStatusController);
gameRuleRoutes.get('/game-rule/current-player/:id', authenticateToken, getCurrentPlayerController);

export default gameRuleRoutes;
