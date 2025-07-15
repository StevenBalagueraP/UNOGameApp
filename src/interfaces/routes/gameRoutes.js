import express from 'express';

export function createGameRoutes(gameController) {
    const router = express.Router();

    router.post("/game", gameController);

    return router;
}