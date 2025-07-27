import { createPlayerDB, getPlayerByIdDB, updatePlayerById, deletePlayerById } from "../../infrastructure/services/player-db-service.js";

export async function createPlayer(data) {
    if (!data.name || !data.age || !data.email) {
        throw new Error("Missing required player data");
    }
    return await createPlayerDB(data);
}

export async function getPlayerById(id) {
    const player = await getPlayerByIdDB(id);
    if (!player) {
        throw new Error(`Player with id ${id} not found`);
    }
    return player;
}

export async function updatePlayer(id, data) {
    if (!data.name && !data.age && !data.email) {
        throw new Error("No data provided to update player");
    }
    const updatedPlayer = await updatePlayerById(id, data);
    if (!updatedPlayer) {
        throw new Error(`Player with id ${id} not found`);
    }
    return updatedPlayer;
}

export async function deletePlayer(id) {
    const player = await getPlayerByIdDB(id);
    if (!player) {
        throw new Error(`Player with id ${id} not found`);
    }
    await deletePlayerById(id);
    return { message: `Player with id ${id} deleted successfully` };
}