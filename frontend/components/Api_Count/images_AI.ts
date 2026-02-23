import axios from 'axios';

const PLANT_ID_KEY = "bHgWjhiKNneOSMfDNg0xppGhCBkw0P26nY0mnMYJk1qVpmRKho"; // Тот, что AgroMind_AI
const PLANT_ID_URL = "https://api.plant.id/v3/identification";

// Функция для конвертации файла в Base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
  });
};

export const analyzePlantHealth = async (imageFile: File) => {
  try {
    const base64Image = await fileToBase64(imageFile);

    const response = await axios.post(
      PLANT_ID_URL,
      {
        images: [base64Image],
        health: "all", // Чтобы получить диагноз болезни
        language: "ru"
      },
      {
        headers: {
          "Api-Key": PLANT_ID_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error("Ошибка Plant.id:", error);
    throw error;
  }
};

