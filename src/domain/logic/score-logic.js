import { createScoreDB, getScoreByIdDB, updateScoreById, deleteScoreById } from "../../infrastructure/services/score-service.js";

export async function createScoreLogic(data) {
    if (!data.score || !data.idPlayer || !data.idGameManager) {
        throw new Error("Missing required card data");
    }
    return await createScoreDB(data);
}

export async function getScoreByIdLogic(id) {
    const score = await getScoreByIdDB(id);
    if (!score) {
        throw new Error(`Score with id ${id} not found`);
    }
    return score;
}

export async function updateScoreByIdLogic(id, data) {
    if (!data.score || !data.idPlayer || !data.idGameManager) {
        throw new Error("Missing required card data");
    }
    const updateScore = updateScoreById(id, data);
    if (!updateScore) {
        throw new Error(`Score with id ${id} not found`);
    }
    return updateScore;
}

export async function deleteScoreByIdLogic(id) {
    const score = await getScoreByIdDB(id);
    if (!score) {
        throw new Error(`Score with id ${id} not found`);
    }
    await deleteScoreById(id);
    return { message: `Score with id ${id} deleted successfully` };
}