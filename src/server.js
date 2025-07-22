import express from 'express';
import dotenv from 'dotenv';
import gameRoutes from './presentation/routes/game-route.js';
import errorHandler from './presentation/middlewares/error-handler.js';
dotenv.config();

import { connectToDatabase } from './infrastructure/database/connect-database.js';

const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api', gameRoutes);
app.use(errorHandler);


try {
  await connectToDatabase();

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
} catch (error) {
  console.error('Failed to start server:', error);
  process.exit(1); 
}
