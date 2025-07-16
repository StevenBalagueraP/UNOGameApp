import express from 'express';

export function createGameRoutes(gameController) {
    const router = express.Router();

    router.post("/game", gameController);

    return router;
}
export function getGameRoutes(getGameByIdController) {
    const router = express.Router();

    router.get("/game/:idGame", getGameByIdController);

    return router;
}