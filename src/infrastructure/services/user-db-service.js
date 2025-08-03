import userModel from "../models/user-model.js";

export async function createUserDB(data){
    return await userModel.create(data);
}

export async function getUserByIdDB(id) {
    return await userModel.findByPk(id, {
        attributes: { exclude: ['password', 'createdAt', 'updatedAt'] } 
    });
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

export async function getUsersByIdsDB(ids) {
    return await userModel.findAll({
        where: { idUser: ids },
        attributes: { exclude: ['password', 'createdAt', 'updatedAt'] } 
    });
}