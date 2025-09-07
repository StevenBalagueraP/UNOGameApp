# Capstone Project Task

## Technologies
- JavaScript
- Node.js
- Express.js
- MySQL
- Sequelize
- Layerd Architecture

## How to run the project?
- Firstly you need to clone the project with the following command: 
    - SSH:
        - `git clone git@gitlab.com:StevenBalaguera/capstoneproject.git`
    - HTTPS:
        - `git clone https://gitlab.com/StevenBalaguera/capstoneproject.git`
- Open the project with an IDE like VS Code
- Then you need to install all the dependencies that requires the project. you can use the following command to install all the dependencies quickly:
    - `npm install`
- Other thing that you can take into account is your database. The project has a .env and that env was ignored by .gitignore you need to create a .env file located in the root
    - you can use the following structure to create your .env file
        ```
        DB_NAME=CapstoneProgramming_4
        DB_USER=your_user
        DB_PASSWORD=your_password
        DB_HOST=localhost
        DB_PORT=3306
        DB_DIALECT=mysql
        PORT=3000
        NODE_ENV=development
        JWT_SECRET=your_secret_token
        JWT_EXPIRES_IN=1h
        ```
- Also you need to run all the migrations, for that reason you can use the following command to make all the migrations:
    - `npx sequelize-cli db:migrate`
- Now, you can run the project. Use the following command to do it quickly:
    - `npm run dev`
- Then you can test all the endpoints with tools like Postman or Insomnia 
- Also you can test "GET" EndPoints in your browser

## How to make a Migration
- Firstly you need to run the following command to generate the migration file 
    - `npx sequelize-cli migration:generate --name create-nameTable-table`
- Then sequelize will generate a file like "20250727194952-create-nameTable-table.js"
- you must modify that file with all the fields that you puted in the model
- when you finish that run the following command: 
    - `npx sequelize-cli db:migrate`    

## How to make and run a seed?
- create seed: `npx sequelize-cli seed:generate --name seed-cards`
- run seed: `npx sequelize-cli db:seed:all`

## How to run unit test?
- `npm test`

## How to run E2E test?
1. firstly you need to migrate all the tables to the `test` database using the following command.
    - `npm run migrate:test`
2. then if you want to run the integration test run the following command
    - `npm run test:integration`

## Project Structure (Layerd Architecture)

```
capstoneproject/
├── documentation
│     └── Uno API.postman_collection.json
├── src
│─── server.js
│   ├── config
│   ├── domain
│   │   └── constants
│   │   └── error
│   │   └── logic
│   ├── infrastructure
│   │   ├── database
│   │   ├── migrations
│   │   ├── models
│   │   └── services
│   └── presentation
│       ├── controllers
│       ├── middlewares
│       └── routes
└── test
    ├── integration
    └── unit
        ├── card-unit-test
        ├── discard-pile-unit-test
        ├── game-manager-unit-test
        ├── game-rule-unit-test
        ├── player-game-manager-unit-test
        ├── player-unit-test
        ├── score-unit-test
        └── user-unit-test
├── .gitignore
├── package-lock.json
├── package.json
├── .env.example
├── .sequelizerc
├── README.md
```

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).

You are free to use, modify, and distribute this software for personal or commercial purposes, provided that the original license and copyright notice are included.