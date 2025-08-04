import { makeGetTopDiscardedCardController } from '../controllers/discard-card-controller.js';
import { makeGetTopDiscardedCardLogic } from '../../domain/logic/discar-pile-logic.js';
import { getTopDiscardedCardDB } from '../../infrastructure/services/discard-pile-db-service.js';
import { Router } from 'express';

const discardPileRoutes = Router();

const getTopDiscardedCardLogic = makeGetTopDiscardedCardLogic(getTopDiscardedCardDB);
const getTopDiscardedCardController = makeGetTopDiscardedCardController({ getTopDiscardedCardLogic });

discardPileRoutes.get('/discard-pile/:id', getTopDiscardedCardController);

export default discardPileRoutes;