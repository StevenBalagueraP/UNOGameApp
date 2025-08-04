import { createPlayerDB, getPlayerByIdDB, updatePlayerById, deletePlayerById } from '../../infrastructure/services/player-db-service.js'
import { makeCreatePlayerLogic, makeGetPlayerByIdLogic, makeUpdatePlayerLogic, makeDeletePlayerLogic } from '../../domain/logic/player-logic.js';
import { makeCreatePlayerController, makeGetPlayerByIdController, makeUpdatePlayerController, makeDeletePlayerController } from '../controllers/player-controller.js';
import { Router } from 'express';

const playerRoutes = Router();

const createPlayerLogic = makeCreatePlayerLogic({ createPlayerDB });
const getPlayerByIdLogic = makeGetPlayerByIdLogic({ getPlayerByIdDB });
const updatePlayerLogic = makeUpdatePlayerLogic({ updatePlayerById });
const deletePlayerLogic = makeDeletePlayerLogic({ deletePlayerById, getPlayerByIdDB });

const createPlayerController = makeCreatePlayerController({ createPlayerLogic });
const getPlayerByIdController = makeGetPlayerByIdController({ getPlayerByIdLogic });
const updatePlayerController = makeUpdatePlayerController({ updatePlayerLogic });
const deletePlayerController = makeDeletePlayerController({ deletePlayerLogic });

playerRoutes.post('/player', createPlayerController);
playerRoutes.get('/player/:id', getPlayerByIdController);
playerRoutes.put('/player/:id', updatePlayerController);
playerRoutes.delete('/player/:id', deletePlayerController);

export default playerRoutes;