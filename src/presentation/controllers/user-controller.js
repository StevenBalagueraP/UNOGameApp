export function makeCreateUserController({ createUserLogic }) {
    return async function createUserController(req, res, next) {
        const createdUser = await createUserLogic(req.body);
        if (createdUser.isLeft) {
            const error = createdUser.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        return res.status(201).json({message: "User Registered Successfully"});
    }
}

export function makeLoginUserController({ loginUserLogic }) {
    return async function loginUserController(req, res, next) {
        const token = await loginUserLogic(req.body);
        if (token.isLeft) {
            const error = token.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        return res.status(200).json(token.value);
    }
}

export function makeLogoutController({ logoutUserLogic }) {
    return async function(req, res, next) {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];
        const logOutUserLogic = await logoutUserLogic(token);
        if (logOutUserLogic.isLeft) {
            const error = logOutUserLogic.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        return res.status(200).json({ message: "Logout successful" });
    }
}

export function makeGetUserProfileController({ getUserByIdLogic }) {
    return async function getUserProfileController(req, res, next) {
        const userId = req.user.idUser; 
        const userProfile = await getUserByIdLogic(userId);
        if (userProfile.isLeft) {
            const error = userProfile.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        return res.status(200).json(userProfile.value);
    }
}
