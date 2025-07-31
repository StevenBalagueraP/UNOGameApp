import { createUserDB, getUserByUserNameDB, getUserByIdDB } from "../../infrastructure/services/user-db-service.js";
import { generateToken } from "../../infrastructure/services/jwt-service.js"
import bcrypt from 'bcrypt';

export async function createUserLogic(data) {
    if (!data.userName || !data.password || !data.email) {
        throw { status: 400, message: "Missing required fields: username, password or email" };
    }
    const saltRounds = 10; 
    const hashedPassword = await bcrypt.hash(data.password, saltRounds);
    const userData = { 
        ...data,
        password: hashedPassword
    }
    const existingUser = await getUserByEmailDB(data.email);
    if (existingUser) {
        throw { status: 400, message: "User Already Exist" };
    }
    return await createUserDB(userData);
}

export async function loginUserLogic(data) {
    if (!data.userName || !data.password){
        throw { status: 400, message: "Missing required fields: username or password" };
    }
    const user = await getUserByUserNameDB(data.userName);
    if (!user) {
        throw { status: 404, message: "User not found" };
    }
    const isValidPassword = await bcrypt.compare(data.password, user.password);
    if (!isValidPassword) {
        throw { status: 401, message: "Invalid password" };
    }
    const token = generateToken(user.idUser, user.userName, user.email);
    return { access_token: token };
}


export async function getUserByIdLogic(id) {
    if (!id) {
        throw { status: 400, message: "Missing required field: id" };
    }
    const user = await getUserByIdDB(id);
    if (!user) {
        throw { status: 404, message: "User not found" };
    }
    return user;
}