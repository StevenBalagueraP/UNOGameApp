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
      return { ok: false, status: 400, error: "Card ID is required" };
    }
    const card = await getCardByIdDB(id);
    if (!card) {
      return { ok: false, status: 404, error: `Card with id ${id} not found` }
    }
    return { ok: true, value: card };
  };
}

export function makeUpdateCardLogic({ updateCardById }) {
  return async function updateCardLogic(id, data) {
    if (!id || !data) {
      return { ok: false, status: 400, error: "Card ID and data are required" };
    }
    const updatedCard = await updateCardById(id, data);
    if (!updatedCard) {
      return { ok: false, status: 404, error: `Card with id ${id} not found` };
    }
    return { ok: true, value: updatedCard};
  };
  
}

export function makeDeleteCardLogic({ deleteCardById, getCardByIdDB }) {
  return async function deleteCardLogic(id) {
    if (!id) {
      return { ok: false, status: 400, error: "Card ID is required"}
    }
    const card = await getCardByIdDB(id);
    if (!card) {
      return { ok: false, status: 404, error: `Card with id ${id} not found`}
    }
    await deleteCardById(id);
    return { ok: true };
  };
}

