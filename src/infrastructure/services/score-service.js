import scoreModel from "../models/score-model.js";

export async function createScoreDB(data) {
    return await scoreModel.create(data);
}

export async function getScoreByIdDB(id) {
    return await scoreModel.findByPk(id);
}

export async function updateScoreById(id, data) {
    await scoreModel.update(data, { where: { idScore: id } });
    return await getScoreByIdDB(id);
}

export async function deleteScoreById(id) {
    await scoreModel.destroy({ where: { idScore: id } });
}

export async function getScoresByIdGameRule(idGameRule) {
    return await scoreModel.findAll({
        where: { idGameRule: idGameRule },
        order: [['score', 'DESC']]
    });
}