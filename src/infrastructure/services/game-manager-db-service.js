import gameManagerModel from "../models/game-Manager-model.js";

export async function createGameManagerDB(data) {
    return await gameManagerModel.create(data);
}

export async function getGameManagerByIdDB(id) {
    return await gameManagerModel.findByPk(id);
}

export async function updateGameManagerById(id, data) {
    await gameManagerModel.update(data, { where: { idGameManager: id } });
    return await getGameManagerByIdDB(id);
}

export async function deleteGameManagerById(id) {
    await gameManagerModel.destroy({ where: { idGameManager: id } });
}
