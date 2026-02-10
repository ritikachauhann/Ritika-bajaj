import dotenv from "dotenv";
import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/* ---------- Helper Functions ---------- */

function fibonacci(n) {
  let arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  return arr.slice(0, n);
}

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

/* ---------- Routes ---------- */

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "ritika1270.be23@chitkara.edu.in"
  });
});

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;
    const key = Object.keys(body)[0];

    let result;

    if (key === "fibonacci") {
      result = fibonacci(body.fibonacci);
    } 
    else if (key === "prime") {
      result = body.prime.filter(isPrime);
    } 
    else if (key === "lcm") {
      result = body.lcm.reduce((a, b) => lcm(a, b));
    } 
    else if (key === "hcf") {
      result = body.hcf.reduce((a, b) => gcd(a, b));
    } 
    else if (key === "AI") {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

      const strictPrompt = `${body.AI} (Answer in exactly one word, no punctuation)`;

      const result_ai = await model.generateContent(strictPrompt);
      const response = await result_ai.response;
      result = response.text().trim();
    } 
    else {
      return res.status(400).json({
        is_success: false,
        message: "Invalid key"
      });
    }

    res.status(200).json({
      is_success: true,
      official_email: "ritika1270.be23@chitkara.edu.in",
      data: result
    });

  } catch (err) {
    console.error("ERROR:", err.message);

    res.status(500).json({
      is_success: false,
      message: err.message
    });
  }
});

/* ---------- Server ---------- */

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});


