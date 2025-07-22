import { sequelize } from './sequelize.js';

export async function connectToDatabase() {
  try {
    await sequelize.authenticate();
    console.log('DB connection successful');
  } catch (error) {
    console.error('DB connection error:', error);
    throw error;
  }
}