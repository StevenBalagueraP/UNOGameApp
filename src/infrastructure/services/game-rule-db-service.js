import gameRuleModel from '../models/game-rules-model.js';

export async function createGameRuleDB(data) {
    return await gameRuleModel.create(data);
}

export async function getGameRuleByIdDB(id) {
    return await gameRuleModel.findByPk(id);
}
