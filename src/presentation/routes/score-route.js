import { createScoreDB, getScoreByIdDB, updateScoreById, deleteScoreById, getScoresByIdGameRule } from '../../infrastructure/services/score-service.js';
import { makeCreateScoreLogic, makeGetScoreByIdLogic, makeUpdateScoreByIdLogic, makeDeleteScoreByIdLogic, makeGetScoresByIdGameRuleLogic } from '../../domain/logic/score-logic.js';
import { makeCreateScoreController, makeGetScoreByIdController, makeUpdateScoreByIdController, makeDeleteScoreByIdController, makeGetScoresByIdGameRuleController } from '../controllers/score-controller.js';
import { getUsersByIdsDB } from '../../infrastructure/services/user-db-service.js';
import { authenticateToken } from "../middlewares/auth-middleware.js";
import { Router } from 'express';

const scoreRoutes = Router();

const createScoreLogic = makeCreateScoreLogic({ createScoreDB });
const getScoreByIdLogic = makeGetScoreByIdLogic({ getScoreByIdDB });
const updateScoreByIdLogic = makeUpdateScoreByIdLogic({ updateScoreById });
const deleteScoreByIdLogic = makeDeleteScoreByIdLogic({ deleteScoreById, getScoreByIdDB });
const getScoresByIdGameRuleLogic = makeGetScoresByIdGameRuleLogic({ getScoresByIdGameRule, getUsersByIdsDB });

const createScoreController = makeCreateScoreController({ createScoreLogic });
const getScoreByIdController = makeGetScoreByIdController({ getScoreByIdLogic });
const updateScoreByIdController = makeUpdateScoreByIdController({ updateScoreByIdLogic });
const deleteScoreByIdController = makeDeleteScoreByIdController({ deleteScoreByIdLogic });
const getScoresByIdGameRuleController = makeGetScoresByIdGameRuleController({ getScoresByIdGameRuleLogic });

scoreRoutes.post('/score', createScoreController);
scoreRoutes.get('/score/:id', getScoreByIdController);
scoreRoutes.put('/score/:id', updateScoreByIdController);
scoreRoutes.delete('/score/:id', deleteScoreByIdController);
scoreRoutes.get('/scores-by-game-rule/:id', authenticateToken, getScoresByIdGameRuleController);

export default scoreRoutes;