const OpenAI = require('openai');
require('dotenv').config({ path: '../.env' }); // Ensure .env is loaded from the backend directory

const openaiApiKey = process.env.OPENAI_API_KEY;

if (!openaiApiKey) {
  throw new Error("OpenAI API Key is missing. Check your .env file.");
}

const openai = new OpenAI({
  apiKey: openaiApiKey,
});

module.exports = openai;
