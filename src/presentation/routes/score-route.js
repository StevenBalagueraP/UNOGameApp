import { createScoreDB, getScoreByIdDB, updateScoreById, deleteScoreById } from '../../infrastructure/services/score-service.js';
import { makeCreateScoreLogic, makeGetScoreByIdLogic, makeUpdateScoreByIdLogic, makeDeleteScoreByIdLogic } from '../../domain/logic/score-logic.js';
import { makeCreateScoreController, makeGetScoreByIdController, makeUpdateScoreByIdController, makeDeleteScoreByIdController } from '../controllers/score-controller.js';

import { Router } from 'express';

const scoreRoutes = Router();

const createScoreLogic = makeCreateScoreLogic({ createScoreDB });
const getScoreByIdLogic = makeGetScoreByIdLogic({ getScoreByIdDB });
const updateScoreByIdLogic = makeUpdateScoreByIdLogic({ updateScoreById });
const deleteScoreByIdLogic = makeDeleteScoreByIdLogic({ deleteScoreById, getScoreByIdDB });

const createScoreController = makeCreateScoreController({ createScoreLogic });
const getScoreByIdController = makeGetScoreByIdController({ getScoreByIdLogic });
const updateScoreByIdController = makeUpdateScoreByIdController({ updateScoreByIdLogic });
const deleteScoreByIdController = makeDeleteScoreByIdController({ deleteScoreByIdLogic });

scoreRoutes.post('/score', createScoreController);
scoreRoutes.get('/score/:id', getScoreByIdController);
scoreRoutes.put('/score/:id', updateScoreByIdController);
scoreRoutes.delete('/score/:id', deleteScoreByIdController);

export default scoreRoutes;