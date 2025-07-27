import { createCard, getCardById, updateCard, deleteCard } from "../../domain/logic/card-logic.js";

export async function createCardController(req, res, next) {
    try {
        const result = await createCard(req.body);
        res.status(201).json(result);
    } catch (error) {
        next(error); 
    }
}

export async function getCardByIdController(req, res, next) {
    try {
        const cardId = req.params.id;
        const card = await getCardById(cardId);
        res.status(200).json(card);
    } catch (error) {
        next(error); 
    }
}

export async function updateCardController(req, res, next) {
    try {
        const cardId = req.params.id;
        const updatedCard = await updateCard(cardId, req.body);
        res.status(200).json(updatedCard);
    } catch (error) {
        next(error); 
    }
}

export async function deleteCardController(req, res, next) {
    try {
        const cardId = req.params.id;
        await deleteCard(cardId);
        res.status(204).send(); 
    } catch (error) {
        next(error); 
    }
}

