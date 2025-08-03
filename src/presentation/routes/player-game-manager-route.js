import { makeJoinPlayerToTheGameController } from '../controllers/player-game-manager-controller.js';
import { makeJoinPlayerToTheGameLogic } from '../../domain/logic/player-game-manager-logic.js';
import { createPlayerGameManagerDB } from '../../infrastructure/services/player-game-manager-service-db.js';
import { getGameRuleByIdDB } from '../../infrastructure/services/game-rule-db-service.js';
import { getPlayerGameManagerByIdsDB } from '../../infrastructure/services/player-game-manager-service-db.js';
import { Router } from 'express';
import { authenticateToken } from "../middlewares/auth-middleware.js";


const playerGameManagerRoutes = Router();

const joinPlayerToTheGameLogic = makeJoinPlayerToTheGameLogic(createPlayerGameManagerDB, getGameRuleByIdDB, getPlayerGameManagerByIdsDB);
const joinPlayerToTheGameController = makeJoinPlayerToTheGameController({ joinPlayerToTheGameLogic });

playerGameManagerRoutes.post('/player-manager', authenticateToken, joinPlayerToTheGameController);


export default playerGameManagerRoutes;