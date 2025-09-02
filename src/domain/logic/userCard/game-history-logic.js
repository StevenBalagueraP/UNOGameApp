import { Either } from "../../utils/monad-logic.js";
import { CredentialError } from "../../error/credential-errors.js";
export function makeGameHistoryLogic({ getTurnHistoryByIdGameRule, getUserByIdDB }){
    return async function gameHistoryLogic(data) {
        if (!data.idGameRule){
            return Either.Left(CredentialError(data));
        }
        const idGameRule = data.idGameRule;
        const turnHistoryRaw = await getTurnHistoryByIdGameRule(idGameRule);
        const turnHistory = await Promise.all(
            turnHistoryRaw.map(async (item) => {
              const user = await getUserByIdDB(item.idUser);
              return {
                player: user.userName,
                action: item.action
              };
            })
          );

        return Either.Right({
            history: turnHistory
        });
    }
}