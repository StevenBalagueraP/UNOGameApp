import { createCardController, getCardByIdController, updateCardController, deleteCardController } from "../controllers/card-controller.js";

import { Router } from 'express';

const cardRoutes = Router();

cardRoutes.post('/card', createCardController);
cardRoutes.get('/card/:id', getCardByIdController);
cardRoutes.put('/card/:id', updateCardController);
cardRoutes.delete('/card/:id', deleteCardController);

export default cardRoutes;