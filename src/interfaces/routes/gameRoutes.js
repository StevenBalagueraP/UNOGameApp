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
export function updateGameRoutes(updateGameByIdController) {
    const router = express.Router();

    router.put("/game/:idGame", updateGameByIdController);

    return router;
}
export function deleteGameRoutes(deleteGameByIdController) {
    const router = express.Router();

    router.delete("/game/:idGame", deleteGameByIdController);

    return router;
}
export function patchGameRoutes(patchGameByIdController) {
    const router = express.Router();

    router.patch("/game/:idGame", patchGameByIdController);

    return router;
}