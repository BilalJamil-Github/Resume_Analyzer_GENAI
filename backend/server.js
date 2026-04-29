require("dotenv").config();
const connectToDB = require("./src/config/database");
const app = require("./src/app");
const { generateInterviewReport } = require("./src/services/ai.service.js");

connectToDB();

app.listen(3000, () => {
  console.log("API KEY =", process.env.GEMINI_API_KEY);
  console.log("Server is running on port 3000");
});
