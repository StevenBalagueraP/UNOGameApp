export function makeCreateCardController({ createCardLogic }) {
  return async function createCardController(req, res, next) {
    const result = await createCardLogic(req.body);
    if (result.isLeft) {
      const error = result.value;
      return next({
        status: error.status || 500,
        message: error.error || error.message || "Unknown error"
      });
    }
    return res.status(201).json(result.value);
  };
}

export function makeGetCardByIdController({ getCardByIdLogic }) {
    return async function getCardByIdController(req, res, next) {
        const cardId = req.params.id;
        const card = await getCardByIdLogic(cardId);
        if (card.isLeft) {
            const error = card.value;
            return next({
                status: error.status || 500,
                message: error.error || error.message || "Unknown error"
            });
        }
      return res.status(200).json(card.value);
  }
}

export function makeUpdateCardController({ updateCardLogic }) {
    return async function updateCardController(req, res, next) {
        const cardId = req.params.id;
        const updatedCard = await updateCardLogic(cardId, req.body);
        if (updatedCard.isLeft) {
            const error = updatedCard.value;
            return next({
                status: error.status || 500,
                message: error.error || error.message || "Unknown error"
            });
        }
        return res.status(200).json(updatedCard.value);
    }
}


export function makeDeleteCardController({ deleteCardLogic }) {
    return async function deleteCardController(req, res, next) {
      const cardId = req.params.id;
      const deletedCard = await deleteCardLogic(cardId);
      if (deletedCard.isLeft) {
        const error = deletedCard.value;
        return next({
          status: error.status || 500,
          message: error.error || error.message || "Unknown error"
        });
      }
      return res.status(204).send(); 
    };
}


