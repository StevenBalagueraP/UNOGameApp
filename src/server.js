// server.js
import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import { connectToDatabase } from './infrastructure/database/connectDatabase.js';

const PORT = process.env.PORT || 3000;

try {
  await connectToDatabase();

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
} catch (error) {
  console.error('Failed to start server:', error);
  process.exit(1); 
}
