import {
    createScoreDB,
    getScoreByIdDB,
    updateScoreById,
    deleteScoreById
  } from "../../infrastructure/services/score-service.js";
  
  export async function createScoreLogic(data) {
    if (!data.score || !data.idPlayer || !data.idGameManager) {
      const err = new Error("Missing required score data");
      err.status = 400;
      throw err;
    }
    return await createScoreDB(data);
  }
  
  export async function getScoreByIdLogic(id) {
    const score = await getScoreByIdDB(id);
    if (!score) {
      const err = new Error(`Score with id ${id} not found`);
      err.status = 404;
      throw err;
    }
    return score;
  }
  
  export async function updateScoreByIdLogic(id, data) {
    if (!data.score || !data.idPlayer || !data.idGameManager) {
      const err = new Error("Missing required score data");
      err.status = 400;
      throw err;
    }
    const updateScore = await updateScoreById(id, data);
    if (!updateScore) {
      const err = new Error(`Score with id ${id} not found`);
      err.status = 404;
      throw err;
    }
    return updateScore;
  }
  
  export async function deleteScoreByIdLogic(id) {
    const score = await getScoreByIdDB(id);
    if (!score) {
      const err = new Error(`Score with id ${id} not found`);
      err.status = 404;
      throw err;
    }
    await deleteScoreById(id);
    return { message: `Score with id ${id} deleted successfully` };
  }
  