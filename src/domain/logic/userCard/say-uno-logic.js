import { CredentialError } from "../../error/credential-errors.js";
import { Either } from "../../utils/monad-logic.js";
import { validateData } from "../../utils/validate-data.js";
import { NotFoundError } from "../../error/general-errors.js";

import { getCountCardsByUser } from "../../utils/get-count-cards-by-user.js"

export function makeSayUNOLogic({ getUserCardsByIdGameRule, getUserByUserNameDB, addTurnHistoryDB, getTurnHistoryByActionDB, getUserByIdDB }){
    return async function sayUNOLogic(data) {
        if (!validateData(data, ["idGameRule", "player", "action"])){
            return Either.Left(CredentialError(data));
        }
        const userName = data.player;
        const action = data.action;
        const userByUserName = await getUserByUserNameDB(userName);
        if (!userByUserName){
            return Either.Left(NotFoundError("User", data.player));
        }
        const idGameRule = data.idGameRule;
        const userCards = await getUserCardsByIdGameRule(idGameRule);
        const userCardOccurrences = getCountCardsByUser(userCards);
        console.log(userCardOccurrences)
        let unoMessage = null; // arrancamos sin mensaje

        for (const [idUser, count] of Object.entries(userCardOccurrences)) {
            console.log(`Usuario ${idUser} tiene ${count} cartas`);

            if (count === 1) {
                const hasTheCardOwner = Number(userByUserName.idUser) === Number(idUser);
                const saidUno = action === "Say UNO";

                console.log("saidUno:", saidUno);
                console.log("hasTheCardOwner:", hasTheCardOwner);

                if (hasTheCardOwner) {
                    const alreadySaidUno = await getTurnHistoryByActionDB(
                        userByUserName.idUser,
                        idGameRule,
                        action
                    );

                    if (saidUno && !alreadySaidUno) {
                        unoMessage = `${userByUserName.userName} said UNO successfully.`;
                        await addTurnHistoryDB({ idCard: null, idUser: userByUserName.idUser, idGameRule: idGameRule, action: action });
                    } else if (!saidUno) {
                        unoMessage = `${userByUserName.userName} must to say: UNO`;
                    } else {
                        unoMessage = `${userByUserName.userName} already said UNO.`;
                    }
                } else {
                    const userOwnerCard = await getUserByIdDB(idUser);
                    unoMessage = `${userOwnerCard.userName} must say UNO.`;
                }
            }
        }

        // Si nunca entró en el if de count === 1
        if (!unoMessage) {
            unoMessage = "There are no people with 1 card";
        }   
          
        return Either.Right({ message: unoMessage });
    }
}