export function makeCreateCardController({ createCardLogic }) {
  return async function createCardController(req, res, next) {
    const result = await createCardLogic(req.body);

    if (!result.ok) {
      return next({
        status: result.status,
        message: result.error || result.message || "Unknown error"
      });
    }

    return res.status(201).json(result.value);
  };
}

  
export function makeGetCardByIdController({ getCardByIdLogic }) {
    return async function getCardByIdController(req, res, next) {
      try {
        const cardId = req.params.id;
        const card = await getCardByIdLogic(cardId);
        res.status(200).json(card);
      } catch (error) {
        next(error);
      }
    };
  }

export function makeUpdateCardController({ updateCardLogic }) {
    return async function updateCardController(req, res, next) {
      try {
        const cardId = req.params.id;
        const updatedCard = await updateCardLogic(cardId, req.body);
        res.status(200).json(updatedCard);
      } catch (error) {
        next(error);
      }
    };
}

export function makeDeleteCardController({ deleteCardLogic }) {
    return async function deleteCardController(req, res, next) {
      try {
        const cardId = req.params.id;
        await deleteCardLogic(cardId);
        res.status(204).send(); 
      } catch (error) {
        next(error); 
      }
    };
}


