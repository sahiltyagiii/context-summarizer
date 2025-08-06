# Context Summarizer

This project is a simple command-line tool for summarizing text using the `@juspay/neurolink` library with Google's Gemini model. It reads text from a file, prompts the user for a word limit, and generates a summary of the text.

## Features

-   Summarizes text from a file (`input.txt`).
-   Uses `@juspay/neurolink` to interact with AI models.
-   Integrates with Google Vertex AI's Gemini 2.5 Flash model.
-   Allows users to specify a word limit for the summary.
-   Handles errors gracefully.

## Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/context-summarizer.git
    cd context-summarizer
    ```

2.  Install the dependencies:
    ```bash
    npm install
    ```

## Configuration

1.  Create a `.env` file in the root of the project by copying the example file:
    ```bash
    cp .env.example .env
    ```

2.  Open the `.env` file and add your Google Vertex AI credentials. The specific variables required will depend on the `@juspay/neurolink` library's requirements for the `googlevertex` provider.

## Usage

1.  Place the text you want to summarize in the `input.txt` file in the root of the project.

2.  Run the application:
    ```bash
    npm start
    ```

3.  The application will compile the TypeScript code, run the script, and prompt you to enter a word limit for the summary.

4.  After you provide the word limit, the script will generate and display the summary in the console.

## Dependencies

-   `@juspay/neurolink`: For connecting to and using AI models.
-   `dotenv`: For managing environment variables.
-   `readline-sync`: For reading user input from the command line.
-   `typescript`: For writing the application in TypeScript.
-   `@types/node`: TypeScript definitions for Node.js.
-   `@types/readline-sync`: TypeScript definitions for `readline-sync`.
