import express from "express";

const app = express();
const PORT = 3000;

let count = 0;
const quotes = [
  "Discipline beats motivation.",
  "Consistency builds legends.",
  "No excuses, only results.",
  "Hard work compounds."
];

app.get("/", (req, res) => {
  count++;
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  res.json({ quote, count });
});

app.listen(PORT, () => console.log("Server running on port 3000"));
