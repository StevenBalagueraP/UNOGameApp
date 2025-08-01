export function makeCreateCardLogic({ createCardDB }) {
  return async function createCardLogic(data) {
    if (!data.color || !data.value || !data.idGameManager) {
      return { ok: false, status: 400, error: "Missing required card data"}
    }
    const createdCard = await createCardDB(data);
    if (!createdCard) {
      return { ok: false, status: 500, error: "Failed to create card" };
    }
    return { ok: true, value: createdCard };
  };
}

export function makeGetCardByIdLogic({ getCardByIdDB }) {
  return async function getCardByIdLogic(id) {
    if (!id) {
      throw {
        status: 400,
        message: "Card ID is required"
      };
    }
    const card = await getCardByIdDB(id);
    if (!card) {
      throw {
        status: 404,
        message: `Card with id ${id} not found`
      };
    }
    return card;
  };
}

export function makeUpdateCardLogic({ updateCardById }) {
  return async function updateCardLogic(id, data) {
    if (!id || !data) {
      throw {
        status: 400,
        message: "Card ID and data are required"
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
  };
  
}

export function makeDeleteCardLogic({ deleteCardById, getCardByIdDB }) {
  return async function deleteCardLogic(id) {
    if (!id) {
      throw {
        status: 400,
        message: "Card ID is required"
      };
    }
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
  };
}

