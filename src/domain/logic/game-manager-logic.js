import { createGameManagerDB, getGameManagerByIdDB, updateGameManagerById, deleteGameManagerById } from "../../infrastructure/services/game-manager-db-service.js";

export async function createGameManager(data) {
    if (!data.title || !data.status || !data.maxPlayers) {
        throw new Error("Missing required game manager data");
    }
    return await createGameManagerDB(data);
}

export async function getGameManagerById(id) {
    const gameManager = await getGameManagerByIdDB(id);
    if (!gameManager) {
        throw new Error(`Game Manager with id ${id} not found`);
    }
    return gameManager;
}

export async function updateGameManager(id, data) {
    if (!data.title || !data.status || !data.maxPlayers) {
        throw new Error("No data provided to update game manager");
    }
    const updatedGameManager = await updateGameManagerById(id, data);
    if (!updatedGameManager) {
        throw new Error(`Game Manager with id ${id} not found`);
    }
    return updatedGameManager;
}

export async function deleteGameManager(id) {
    const gameManager = await getGameManagerByIdDB(id);
    if (!gameManager) {
        throw new Error(`Game Manager with id ${id} not found`);
    }
    await deleteGameManagerById(id);
    return { message: `Game Manager with id ${id} deleted successfully` };
}
