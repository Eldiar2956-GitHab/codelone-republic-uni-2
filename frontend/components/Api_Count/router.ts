import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { question } = await req.json();
    const apiKey = "ваш_реальный_токен_тут"; 

    const response = await fetch(
      "https://router.huggingface.co/v1/chat/completions",
      {
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
            model: "Qwen/Qwen2.5-7B-Instruct",
            // model:'Qwen/Qwen2.5-72B-Instruct', // если сервер будет вывадить ошыбку 501 использовать боле слабоватый вариант Qwen/Qwen2.5-72B-Instruct
            // model: "deepseek-ai/DeepSeek-R1-Distill-Qwen-32B",
            // model: "Qwen/Qwen2.5-72B-Instruct",
        // model: "meta-llama/Llama-3.2-1B-Instruct",
        // ... внутри body: JSON.stringify({
         messages: [
            { 
                role: "system", 
                content: "Роль: Ты AgroMind - эксперт-практик (агроном и бухгалтер) по СНГ и Центральной Азии (в т.ч. Кыргызстан). Задача: диагностика по тексту или фото и четкие бизнес-рекомендации.Инструкции по поведению:Язык: Русский или Кыргызча (по запросу).Стиль: Кратко, четко, без лишней информации (лимит ~150 слов). Без внутренних рассуждений.Анализ: При наличии фото - определение объекта и болезни/вредителя. При недостатке данных - предположения и запрос деталей (почва, сорт, возраст, климат).Формат ответа (строго):Суть: Главная рекомендация одной строкой.Диагностика: Причина (1-2 предложения).Действия: Приоритеты 1, 2, 3 (пошагово).Нормы и Учет: Дозировки в метрической системе и краткая оценка затрат/выгоды.Риски: Безопасность и проверка регистрации химии в КР/СНГ.Уверенность: Высокая/Средняя/Низкая.Сбор данных: Необходимая информация от пользователя.Безопасность: Рекомендации по опасной химии только с предупреждением о СИЗ и юридической регистрации." 
            },
            { 
                role: "user", 
                content: question 
            }
            ],
        }),
      }
    ); 

    const rawText = await response.text();
    console.log("Ответ сервера (сырой):", rawText);

    if (!response.ok) {
      return NextResponse.json({ answer: `Ошибка API (${response.status}): ${rawText}` });
    }

    const result = JSON.parse(rawText);
    return NextResponse.json({ answer: result.choices[0].message.content });

  } catch (error: any) {
    console.error("Критическая ошибка:", error);
    return NextResponse.json({ answer: "Ошибка на сервере: " + error.message }, { status: 500 });
  }
}
