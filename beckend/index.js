import express from "express";
import fetch from "node-fetch"; // если нет, установи: npm install node-fetch

const app = express();
app.use(express.json());

const HF_TOKEN = "ваш_реальный_токен_тут"; 

app.post("/chat", async (req, res) => {
  const { question } = req.body;

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/google/flan-t5-small",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${HF_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ inputs: question })
      }
    );

    const data = await response.json();
    res.json({ answer: data[0]?.generated_text || "Извини, ответа нет" });
  } catch (error) {
    console.error(error);
    res.json({ answer: "Ошибка при получении ответа" });
  }
});

app.listen(3000, () => console.log("Сервер запущен на http://localhost:3000"));

