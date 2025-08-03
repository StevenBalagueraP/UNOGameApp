import { makeCreateGameRuleController } from '../controllers/game-rule-controller.js';
import { makeCreateGameRuleLogic } from '../../domain/logic/game-rule-logic.js';
import { createGameRuleDB } from '../../infrastructure/services/game-rule-db-service.js';
import { Router } from 'express';

const gameRuleRoutes = Router();

const createGameRuleLogic = makeCreateGameRuleLogic(createGameRuleDB);
const createGameRuleController = makeCreateGameRuleController({ createGameRuleLogic });
gameRuleRoutes.post('/game-rule', createGameRuleController);

export default gameRuleRoutes;
