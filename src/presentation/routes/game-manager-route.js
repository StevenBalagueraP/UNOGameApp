import { makeCreateGameManagerLogic, makeGetGameManagerByIdLogic, makeUpdateGameManagerByIdLogic, makeDeleteGameManagerByIdLogic } from '../../domain/logic/game-manager-logic.js';
import { makeCreateGameManagerController, makeGetGameManagerByIdController, makeUpdateGameManagerController, makeDeleteGameManagerController } from '../controllers/game-manager-controller.js';
import { createGameManagerDB, getGameManagerByIdDB, updateGameManagerById, deleteGameManagerById } from '../../infrastructure/services/game-manager-db-service.js';

import { Router } from 'express';

const gameManagerRoutes = Router();

const createGameManagerLogic = makeCreateGameManagerLogic(createGameManagerDB);
const getGameManagerByIdLogic = makeGetGameManagerByIdLogic(getGameManagerByIdDB);
const updateGameManagerLogic = makeUpdateGameManagerByIdLogic(updateGameManagerById);
const deleteGameManagerLogic = makeDeleteGameManagerByIdLogic(deleteGameManagerById, getGameManagerByIdDB);

const createGameManagerController = makeCreateGameManagerController({ createGameManagerLogic });
const getGameManagerByIdController = makeGetGameManagerByIdController({ getGameManagerByIdLogic });
const updateGameManagerController = makeUpdateGameManagerController({ updateGameManagerLogic });
const deleteGameManagerController = makeDeleteGameManagerController({ deleteGameManagerLogic });

gameManagerRoutes.post('/games', createGameManagerController);
gameManagerRoutes.get('/games/:id', getGameManagerByIdController);
gameManagerRoutes.put('/games/:id', updateGameManagerController);
gameManagerRoutes.delete('/games/:id', deleteGameManagerController);

export default gameManagerRoutes;