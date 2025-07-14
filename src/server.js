import { sequelize } from './infrastructure/database/sequelize.js';
import express from 'express';
import dotenv from 'dotenv';

dotenv.config({ quiet: true }); 

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.get('/', (req, res) => {
    res.send('Hello World!');
});

try {
  await sequelize.authenticate();
  console.log('The Database Connection was successful!');

  app.listen(PORT, () => {
    console.log(`Server running in http://localhost:${PORT}`);
  });
} catch (error) {
  console.error('Error while connecting the Database', error);
}
