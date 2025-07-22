import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { sequelize } from '../sequelize.js'; 
import { Sequelize } from 'sequelize';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const basename = path.basename(__filename);
const db = {};

const modelFiles = fs.readdirSync(__dirname)
  .filter(file => file.endsWith('.js') && file !== basename);

await Promise.all(
  modelFiles.map(async (file) => {
    const { default: model } = await import(path.join(__dirname, file));
    db[model.name] = model;
  })
);

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
