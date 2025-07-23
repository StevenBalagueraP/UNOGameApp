import userModel from "../models/user-model.js";

export async function createUserDB(data){
    return await userModel.create(data);
}

export async function getUserByIdDB(id) {
    return await userModel.findByPk(id);
}

export async function getUserByEmailDB(email) {
    return await userModel.findOne({
        where: { email } 
    });
}

export async function getUserByUserNameDB(userName) {
    return await userModel.findOne({
        where: { userName } 
    });
}
