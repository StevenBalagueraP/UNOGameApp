import bcrypt from 'bcrypt';

export async function makeHashPasswordLogic(password) {
    const saltRounds = 10; 
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    return hashedPassword;
}

export async function comparePassword(dataPassword, userPassword) {
    return await bcrypt.compare(dataPassword, userPassword);
}