import { makeCreateGameRuleController } from '../controllers/game-rule-controller.js';
import { makeCreateGameRuleLogic } from '../../domain/logic/game-rule-logic.js';
import { createGameRuleDB } from '../../infrastructure/services/game-rule-db-service.js';
import { authenticateToken } from "../middlewares/auth-middleware.js";
import { Router } from 'express';

const gameRuleRoutes = Router();

const createGameRuleLogic = makeCreateGameRuleLogic(createGameRuleDB);
const createGameRuleController = makeCreateGameRuleController({ createGameRuleLogic });
gameRuleRoutes.post('/game-rule',authenticateToken, createGameRuleController);

export default gameRuleRoutes;
