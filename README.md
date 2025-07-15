# Capstone Project Taks

## Technologies
- JavaScript
- Node.js
- Express.js
- MySQL
- Sequelize
- Clean Architecture
- Swagger (OpenAPI)


## Project Structure (Clean Architecture)

```
├── config/                           
│   └── index.js                    
├── src/                             
│   ├── application/                 
│   │   ├── DTOs/                     
│   │   ├── use-cases/                             
│   ├── domain/                      
│   │   ├── entities/                
│   │   └── repositories/            
│   ├── infrastructure/             
│   │   ├── database/
│   │   │   ├── models                
│   │   │   ├── migrations/          
│   │   │   └── seeders/                            
│   │   └── repositories/             
│   ├── interfaces/                  
│   │   ├── controllers/              
│   │   ├── docs/
│   │   │   └── swagger/             
│   │   ├── middlewares/             
│   │   └── routes/  
│   └── app.js                 
│   └── server.js
├── tests/                           
│   ├── unit/
│   └── integration/
├── .env                         
├── .sequelizerc 
├── .jest.config.js                         
├── .gitignore
├── LICENCE
├── package.json
├── package-lock.json  
├── tsconfig.json                   
├── README.md
```

## Installation and Setup Instructions
1. Pending. I'm busy with another issues :)

## How to make a Migration?

1. Run the following command on the terminal:
    - `npx sequelize-cli migration:generate --name name-Migration`
    - that command will generate a file on: src/infrastructure/database/migrations
    - change the extension .js with cjs because sequelize when you make a migration only accepts commonjs 
    - however that file you need to modify it monually.
    - When you modify the file with all the information about the fields keep to the step 2.
2. Execute the Migration: execute the following command on the terminal:
   - `npx sequelize-cli db:migrate`
   - that command will generate the model on the database using sequelize
3. Check if everything is Ok in your Database manager like workbench:
   - Open you db manager
   - check if the model was created successfully

## How to Make and Run a Seed?

1. Run de following command on the terminal:
    - `npx sequelize-cli seed:generate --name demo-games`
    - that command will generate a file on: src/infrastructure/database/seeders
    - change the extension .js with cjs because sequelize when you make a seeder only accepts commonjs 
    - however that file you need to modify it monually.
    - When you modify the file with all the information about the insertions keep to the step 2.
2. Execute the Seeders: Execute the following command on the terminal:
    - `npx sequelize-cli db:seed:all` 
    - that command will populate the model with all the information that you putted on that seeder
3. Check if Everything is Ok:
    - OPen your DB manager like MySQL Workbench
    - Use the Database with `use database`
    - Make a query like `Select * from table`

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).

You are free to use, modify, and distribute this software for personal or commercial purposes, provided that the original license and copyright notice are included.