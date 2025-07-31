import { Router } from 'express';
import { makeCreateGameController, makeGetGameByIdController, makeUpdateGameByIdController, makeDeleteGameByIdController, makePatchGameByIdController } from '../controllers/game-controller.js';
import { makeCreateGameLogic, makeGetGameByIdLogic, makeUpdateGameByIdLogic, makePatchGameByIdLogic, makeDeeleteGameByIdLogic } from '../../domain/logic/game-logic.js';
import { createGameDB, getGameByIdDB, updateGameById, deleteGameById, patchGameById } from '../../infrastructure/services/game-db-service.js';
const gameRoutes = Router();

const createGameLogic = makeCreateGameLogic(createGameDB);
const getGameByIdLogic = makeGetGameByIdLogic(getGameByIdDB);
const updateGameByIdLogic = makeUpdateGameByIdLogic(updateGameById);
const deleteGameByIdLogic = makeDeeleteGameByIdLogic(deleteGameById, getGameByIdDB);
const patchGameByIdLogic = makePatchGameByIdLogic(patchGameById, getGameByIdDB);

const createGameController = makeCreateGameController({ createGameLogic });
const getGameByIdController = makeGetGameByIdController({ getGameByIdLogic });
const updateGameByIdController = makeUpdateGameByIdController({ updateGameByIdLogic });
const deleteGameByIdController = makeDeleteGameByIdController({ deleteGameByIdLogic });
const patchGameByIdController = makePatchGameByIdController({ patchGameByIdLogic });

gameRoutes.post('/game', createGameController);
gameRoutes.get('/game/:id', getGameByIdController);
gameRoutes.put('/game/:id', updateGameByIdController);
gameRoutes.delete('/game/:id', deleteGameByIdController);
gameRoutes.patch('/game/:id', patchGameByIdController);

export default gameRoutes;
