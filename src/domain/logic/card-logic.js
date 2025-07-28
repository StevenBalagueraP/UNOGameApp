import {
    createCardDB,
    getCardByIdDB,
    updateCardById,
    deleteCardById,
  } from "../../infrastructure/services/card-service.js";
  
  export async function createCard(data) {
    if (!data.color || !data.value || !data.idGameManager) {
      throw {
        status: 400,
        message: "Missing required card data"
      };
    }
    return await createCardDB(data);
  }
  
  export async function getCardById(id) {
    const card = await getCardByIdDB(id);
    if (!card) {
      throw {
        status: 404,
        message: `Card with id ${id} not found`
      };
    }
    return card;
  }
  
  export async function updateCard(id, data) {
    if (!data.color && !data.value && !data.idGameManager) {
      throw {
        status: 400,
        message: "No data provided to update card"
      };
    }
  
    const updatedCard = await updateCardById(id, data);
    if (!updatedCard) {
      throw {
        status: 404,
        message: `Card with id ${id} not found`
      };
    }
  
    return updatedCard;
  }
  
  export async function deleteCard(id) {
    const card = await getCardByIdDB(id);
    if (!card) {
      throw {
        status: 404,
        message: `Card with id ${id} not found`
      };
    }
  
    await deleteCardById(id);
    return {
      message: `Card with id ${id} deleted successfully`
    };
  }
  