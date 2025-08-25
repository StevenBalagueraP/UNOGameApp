import userCardModel from "../models/user-card-model.js";

export async function createUserCardDB(data) {
    return await userCardModel.create(data);
}

export async function getUserCardByIdDB(id) {
    return await userCardModel.findByPk(id);
}

export async function getUserCardByIdPlayerGameManagerDB(idPlayerGameManager) {
    return await userCardModel.findAll({
        where: {
            idPlayerGameManager: idPlayerGameManager
        }
    });
}