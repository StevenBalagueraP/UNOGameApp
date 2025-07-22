import gameModel from '../models/game-model.js';

export async function createGameDB(data) {
  return await gameModel.create(data);
}
export async function getGameByIdDB(id) {
  return await gameModel.findByPk(id);
}
export async function updateGameById(id, data) {
  await gameModel.update(data, { where: { idGame: id } });
  return await getGameByIdDB(id);
}

export async function deleteGameById(id) {
  await gameModel.destroy({ where: { idGame: id } });
}
