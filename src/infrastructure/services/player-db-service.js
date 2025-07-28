import playerModel from "../models/player-model.js";

export async function createPlayerDB(data) {
  return await playerModel.create(data);
}

export async function getPlayerByIdDB(id) {
  return await playerModel.findByPk(id);
}

export async function updatePlayerById(id, data) {
  await playerModel.update(data, { where: { idPlayer: id } });
  return await getPlayerByIdDB(id);
}

export async function deletePlayerById(id) {
  await playerModel.destroy({ where: { idPlayer: id } });
}
