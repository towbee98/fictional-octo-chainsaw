# Backend Task

This is a simple Node.js backend task that uses Express to create a `/me` endpoint.

## Description

This project is a simple Node.js application built with TypeScript and Express. It exposes a `/me` endpoint that returns information about the user, the current timestamp, and a random cat fact fetched from the [Cat Fact Ninja API](https://catfact.ninja/fact).

## Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/Tobiloba-max/backend-task.git
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```

## Usage

1.  Build the project:
    ```bash
    npm run build
    ```
2.  Start the server:
    ```bash
    npm start
    ```
3.  Access the `/me` endpoint:
    ```
    http://localhost:3000/me
    ```

## Scripts

*   `npm run build`: Compiles the TypeScript code to JavaScript.
*   `npm run start`: Starts the server.
*   `npm run dev`: Starts the server in development mode with hot-reloading.

## Procfile

*   `web: npm run build && npm start`: This command is used by Heroku to build and start the application.

## Dependencies

*   [axios](https://www.npmjs.com/package/axios): A promise-based HTTP client for the browser and Node.js.
*   [dotenv](https://www.npmjs.com/package/dotenv): A zero-dependency module that loads environment variables from a `.env` file into `process.env`.
*   [express](https://www.npmjs.com/package/express): A fast, unopinionated, minimalist web framework for Node.js.

## Dev Dependencies

*   [@types/express](https://www.npmjs.com/package/@types/express): Type definitions for Express.
*   [@types/node](https://www.npmjs.com/package/@types/node): Type definitions for Node.js.
*   [nodemon](https://www.npmjs.com/package/nodemon): A tool that helps develop Node.js based applications by automatically restarting the node application when file changes in the directory are detected.
*   [ts-node](https://www.npmjs.com/package/ts-node): A TypeScript execution engine and REPL for Node.js.
*   [typescript](https://www.npmjs.com/package/typescript): A typed superset of JavaScript that compiles to plain JavaScript.