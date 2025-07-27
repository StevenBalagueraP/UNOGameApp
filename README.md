# Capstone Project Task

## Technologies
- JavaScript
- Node.js
- Express.js
- MySQL
- Sequelize
- Clean Architecture

## How to run the project?
- Firstly you need to clone the project with the following command: 
    - SSH:
        - `git clone git@gitlab.com:StevenBalaguera/capstoneproject.git`
    - HTTPS:
        - `git clone https://gitlab.com/StevenBalaguera/capstoneproject.git`
- Create all the tables in your DB manager
- Open the project with an IDE like VS Code
- Then you need to install all the dependencies that requires the project. you can use the following command to install all the dependencies quickly:
    - `npm install`
- Now, you can run the project. Use the following command to do it quickly:
    - `npm run dev`
- Then you can test all the endpoints with tools like Postman or Insomnia 
- Also you can test "GET" EndPoints in your browser


`npx sequelize-cli migration:generate --name create-game-table`
`npx sequelize-cli db:migrate`

## Project Structure (Layerd Architecture)

```
/capstone-project
│
├── .gitignore
├── package-lock.json
├── package.json
├── .env
├── server.js
│
├── /src
│   ├── /config
│   │   └── db.js
│
│   ├── /infrastructure
│   │   ├── /models
│   │   │   └── user-model.js        
│   │   └── /services
│   │       └── user-db.js           
│
│   ├── /domain
│   │   └── /logic
│   │       └── user-logic.js         
│
│   ├── /presentation
│   │   ├── /controllers
│   │   │   └── user-controller.js     
│   │   ├── /routes
│   │   │   └── user-routes.js       
│   │   └── /middlewares
│   │       └── error-handler.js     
```

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).

You are free to use, modify, and distribute this software for personal or commercial purposes, provided that the original license and copyright notice are included.