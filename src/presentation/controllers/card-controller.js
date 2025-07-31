export function makeCreateCardController({ createCardLogic }) {
    return async function createCardController(req, res, next) {
      try {
        const result = await createCardLogic(req.body);
        res.status(201).json(result);
      } catch (error) {
        next(error);
      }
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


