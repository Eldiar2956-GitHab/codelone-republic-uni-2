import { useState } from 'react';
import axios from 'axios';
import '../../styles/AgroScaner.css'
import {DiseaseFinder} from '../DiseaseFinder';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from '../ui/Loader';
import { useLanguage } from '../../contexts/LanguageContext_Fixed';

type DayForecast = {
  date: string;
  weatherStatus: string;
  max: number;
  min: number;
};

export default function AgroScanner({ forecast }: { forecast: DayForecast[] }) {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [chatResponse, setChatResponse] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [nameProblem, setNameProblem] = useState<string>('');

  const HF_API_KEY = "ваш_реальный_токен_тут";
  const PLANT_ID_KEY = "ваш_реальный_токен_тут".replace(/[^a-zA-Z0-9]/g, '');

  const handleProcessImage = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const lastRequestTime = localStorage.getItem('lastAgroScannerRequest');
    const now = Date.now();
    const cooldown = 60000; 

    if (lastRequestTime && (now - parseInt(lastRequestTime)) < cooldown) {
      const timeLeft = Math.ceil((cooldown - (now - parseInt(lastRequestTime))) / 1000);
      setChatResponse(t('agro.waitMessage'));
      return;
    }

    // 2. Подготовка UI
    setImagePreview(URL.createObjectURL(file));
    setLoading(true);
    setNameProblem('');
    setChatResponse(t('agro.scanning'));

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64 = (reader.result as string).split(',')[1];

        // ШАГ 1: Распознавание болезни (Plant.id)
        const plantRes = await axios.post(
          "https://api.plant.id/v3/identification",
          { images: [base64], health: "all", similar_images: true },
          { headers: { "Api-Key": PLANT_ID_KEY, "Content-Type": "application/json" } }
        );

        const result = plantRes.data.result;
        const isHealthy = result.is_healthy?.probability > 0.7;
        const disease = result.disease?.suggestions?.[0];
        const plantName = result.classification?.suggestions?.[0]?.name || "Растение";

        // ШАГ 2: Формирование промпта для ИИ
        const weatherContext = forecast.length > 0 
          ? `Прогноз в КР: ${forecast.slice(0, 3).map(d => `${d.weatherStatus}, ${d.min}-${d.max}°C`).join("; ")}.`
          : "Данные о погоде недоступны.";

        const aiPrompt = `
          Растение: ${plantName}. 
          Состояние: ${isHealthy ? "Здорово" : "Болезнь - " + (disease?.name || "Не определена")}.
          Контекст погоды в Кыргызстане: ${weatherContext}.
          
          Дай краткие рекомендации фермеру. Если растение больно, скажи, можно ли лечить сейчас (учитывая ветер/дождь). 
          Если здорово — дай совет по уходу.
        `;

        if (!isHealthy && disease) setNameProblem(disease.name);

        // ШАГ 3: Запрос к нейросети (Hugging Face)
        const hfRes = await axios.post(
          "https://router.huggingface.co/v1/chat/completions",
          {
            model: "Qwen/Qwen2.5-7B-Instruct",
            messages: [
              { 
                role: "system", 
                content:`Ты — ведущий агроном-эксперт Кыргызстана. Твоя задача — анализировать состояние растений и давать четкие инструкции фермерам.
                ПРАВИЛА ЯЗЫКА:
                1. Пиши ТОЛЬКО на русском языке.
                2. КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО использовать китайские, японские, корейские иероглифы.
                3. Название болезни можно дублировать на английском в скобках.
                4. Весь остальной текст на английском ЗАПРЕЩЕН.
                ИНСТРУКЦИИ ПО ОТВЕТУ:
                1. ДИАГНОЗ: Четко назови проблему.
                2. ПОГОДА В КР: Обязательно соотнеси диагноз с переданным прогнозом погоды в Кыргызстане.
                3. ЛЕЧЕНИЕ: Напиши эффективные методы борьбы (препараты или народные средства, доступные в нашем регионе).
                4. КРАТКОСТЬ: Пиши по существу, примерно 200-250 слов.
                Стиль: Профессиональный, понятный простому дехканину.`
              },
              { role: "user", content: aiPrompt }
            ],
            max_tokens: 500
          },
          { headers: { "Authorization": `Bearer ${HF_API_KEY}`, "Content-Type": "application/json" } }
        );

        setChatResponse(hfRes.data.choices[0].message.content);
        
        localStorage.setItem('lastAgroScannerRequest', Date.now().toString());

      } catch (error: any) {
        console.error("AgroScanner Error Details:", error.response?.data || error.message);
        
        if (error.response?.status === 429) {
          setChatResponse(t('agro.error429'));
        } else if (error.response?.status === 403 || error.response?.status === 401) {
          setChatResponse(t('agro.error401'));
        } else {
          setChatResponse(t('agro.errorDefault'));
        }
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <motion.div 
      className="boxs_agroScan"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="title_agro">{t('agro.title')}</h2>
      
      <motion.label 
        className={`label_agro ${loading ? 'disabled' : ''}`}
        whileHover={!loading ? { scale: 1.02 } : {}}
        whileTap={!loading ? { scale: 0.98 } : {}}
      >
        {loading ? (
          <div className="flex items-center gap-2">
            <Loader size="sm" /> <span>{t('agro.analyzing')}</span>
          </div>
        ) : (
          <span>{t('agro.uploadButton')}</span>
        )}
        <input 
        placeholder='.'
          type="file" 
          className="hidden" 
          accept="image/*" 
          onChange={handleProcessImage} 
          disabled={loading} 
        />
      </motion.label>

      <AnimatePresence>
        {imagePreview && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4">
            <img src={imagePreview} alt="Превью" className="img_agro" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {chatResponse && (
          <motion.div 
            className="boxs_agroScan_response"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="ai_header">
              <small>{t('agro.aiHeader')}</small>
              <strong>{t('agro.aiResponse')}</strong>  
              <br />
            </div>        
            <p className="otvet_text otvet-text-prewrap">
              {chatResponse}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
        
      {!loading && nameProblem && (
        <DiseaseFinder detectedDisease={nameProblem} />
      )}
    </motion.div>
  );
}
