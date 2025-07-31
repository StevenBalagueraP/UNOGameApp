import { makeCreateCardLogic, makeGetCardByIdLogic, makeUpdateCardLogic, makeDeleteCardLogic } from '../../domain/logic/card-logic.js';
import { makeCreateCardController, makeGetCardByIdController, makeUpdateCardController, makeDeleteCardController } from '../controllers/card-controller.js';
import { createCardDB, getCardByIdDB, updateCardById, deleteCardById } from '../../infrastructure/services/card-service.js';

import { Router } from 'express';

const cardRoutes = Router();

const createCardLogic = makeCreateCardLogic({ createCardDB });
const getCardByIdLogic = makeGetCardByIdLogic({ getCardByIdDB });
const updateCardLogic = makeUpdateCardLogic({ updateCardById });
const deleteCardLogic = makeDeleteCardLogic({ deleteCardById, getCardByIdDB });

const createCardController = makeCreateCardController({ createCardLogic });
const getCardByIdController = makeGetCardByIdController({ getCardByIdLogic });
const updateCardController = makeUpdateCardController({ updateCardLogic });
const deleteCardController = makeDeleteCardController({ deleteCardLogic });

cardRoutes.post('/card', createCardController);
cardRoutes.get('/card/:id', getCardByIdController);
cardRoutes.put('/card/:id', updateCardController);
cardRoutes.delete('/card/:id', deleteCardController);



export default cardRoutes;

// import { createCardDB, getCardByIdDB, updateCardById, deleteCardById, } from "../../infrastructure/services/card-service.js";