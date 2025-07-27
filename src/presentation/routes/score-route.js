import { createScoreController, getScoreByIdController, updateScoreByIdController, deleteScoreByIdController } from "../controllers/score-controller.js";
import { Router } from 'express';

const scoreRoutes = Router();

scoreRoutes.post('/score', createScoreController);
scoreRoutes.get('/score/:id', getScoreByIdController);
scoreRoutes.put('/score/:id', updateScoreByIdController);
scoreRoutes.delete('/score/:id', deleteScoreByIdController);

export default scoreRoutes;