# Project Description
This is a web application built with Node.js and Express.js that integrates a public API to generate jokes dynamically in real time.

The application uses the JokeAPI to fetch jokes. Users can personalize their experience by entering their name, selecting one or multiple categories, choosing a language, and applying content filters using blacklist flags.

## Features
- Real-time joke generation
- Personalized jokes using the user's name
- Multiple category selection
- "Any" option with exclusion logic
- Language selection
- Content filtering (blacklist flags: NSFW, religious, political, etc.)
- Support for single and two-part jokes
- Random visual elements (images)

## Technologies Used
- Node.js
- Express.js
- Axios
- EJS
- HTML / CSS
- JavaScript

## Installation & Usage
1. Position yourself in the project folder.
2. Enter in the console:
  - npm init -y
  - nmp i express body-parser axios ejs nodemon
  - nodemon index.js
3. Open in your browser: http://localhost:3000

## Error Handling
- Handles API request failures
- Prevents invalid input combinations from the frontend
- Uses default values when necessary (e.g., "Any" category)

## Author
Developed by Santiago Ribon
