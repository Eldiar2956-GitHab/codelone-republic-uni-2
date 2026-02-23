import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import '../../styles/ChatBot.css';
import icon_Ai from '../../src/assets/openai.svg'
import { motion, AnimatePresence } from 'framer-motion';
import Loader from '../ui/Loader';
import { useLanguage } from '../../contexts/LanguageContext_Fixed';

interface Message {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: number;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

const STORAGE_KEY = 'ваш_реальный_токен_тут';
const API_KEY = "ваш_реальный_токен_тут";
const API_URL = "https://router.huggingface.co/v1/chat/completions";

const SYSTEM_PROMPT =`Роль: Ты AgroMind - эксперт-практик (агроном) по СНГ и Центральной Азии (в т.ч. Кыргызстан). 
Задача: диагностика по тексту или фото и четкие бизнес-рекомендации.Инструкции по поведению:Язык: Русский и  Кыргызча .Стиль: Кратко, четко, без лишней информации (лимит ~150 слов). 
Без внутренних рассуждений.Анализ: При наличии фото - определение объекта и болезни/вредителя. При недостатке данных - предположения и запрос деталей (почва, сорт, возраст, климат).
Формат ответа (строго):Суть: Главная рекомендация одной строкой.Диагностика: Причина (1-2 предложения).Действия: Приоритеты 1, 2, 3 (пошагово).
Нормы и Учет: Дозировки в метрической системе и краткая оценка затрат/выгоды.Риски: Безопасность и проверка регистрации химии в КР/СНГ.Уверенность: Высокая/Средняя/Низкая.
Сбор данных: Необходимая информация от пользователя.Безопасность: Рекомендации по опасной химии только с предупреждением нужно проконсультироватса с аграномом.`;

export default function ChatBot() { 
  const { t } = useLanguage();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConvId, setCurrentConvId] = useState<string>('');
  const [question, setQuestion] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setConversations(parsed);
        if (parsed.length > 0) {
          setCurrentConvId(parsed[0].id);
        }
      } catch (e) {
        console.error("Error loading conversations:", e);
      }
    }
  }, []);

  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    }
  }, [conversations]);

  const currentConversation = conversations.find(c => c.id === currentConvId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentConversation?.messages]);

  const createNewConversation = () => {
    const newConv: Conversation = {
      id: Date.now().toString(),
      title: t('chat.title') + ' ' + Date.now().toString(),
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setConversations([newConv, ...conversations]);
    setCurrentConvId(newConv.id);
    setQuestion("");
  };

  const deleteConversation = (id: string) => {
    const updated = conversations.filter(c => c.id !== id);
    setConversations(updated);
    if (currentConvId === id) {
      setCurrentConvId(updated.length > 0 ? updated[0].id : '');
    }
  };

  const loadConversation = (id: string) => {
    setCurrentConvId(id);
    setQuestion("");
  };

  const sendQuestion = async () => {
    if (!question.trim() || !currentConvId) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: question,
      timestamp: Date.now(),
    };

    setConversations(convs =>
      convs.map(conv =>
        conv.id === currentConvId
          ? {
              ...conv,
              messages: [...conv.messages, userMessage],
              updatedAt: Date.now(),
              title: conv.messages.length === 0 ? question.substring(0, 30) + "..." : conv.title,
            }
          : conv
      )
    );

    setQuestion("");
    setLoading(true);

    try {
      const currentMessages = currentConversation?.messages || [];
      
      const response = await axios.post(
        API_URL,
        {
          
          model: "Qwen/Qwen2.5-7B-Instruct",
          //  model: "deepseek-ai/DeepSeek-R1-Distill-Qwen-32B",
          // model:'deepseek-ai/DeepSeek-V3', // если сервер будет вывадить ошыбку 501 использовать боле слабоватый вариант Qwen/Qwen2.5-72B-Instruct
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...currentMessages.map(msg => ({
              role: msg.role,
              content: msg.content,
            })),
            { role: "user", content: question },
          ],
        },
        {
          headers: {
            "Authorization": `Bearer ${API_KEY}`,
            "Content-Type": "application/json",
          }
        }
      );

      const botText = response.data.choices[0].message.content;
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: botText,
        timestamp: Date.now(),
      };

      setConversations(convs =>
        convs.map(conv =>
          conv.id === currentConvId
            ? {
                ...conv,
                messages: [...conv.messages, botMessage],
                updatedAt: Date.now(),
              }
            : conv
        )
      );

    } catch (error: any) {
      console.error("Error:", error);
      const errorMsg = error.response?.data?.error || error.message || t('chat.error');
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: `❌ ${t('chat.error')}: ${errorMsg}`,
        timestamp: Date.now(),
      };

      setConversations(convs =>
        convs.map(conv =>
          conv.id === currentConvId
            ? {
                ...conv,
                messages: [...conv.messages, botMessage],
                updatedAt: Date.now(),
              }
            : conv
        )
      );
    } finally {
      setLoading(false);
    }
  };

  if (!currentConvId) {
    return (
      <motion.div 
        className="chatbot_container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="chatbot_sidebar"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <motion.button 
            className="chatbot_new_btn" 
            onClick={createNewConversation}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            {t('chat.title')}
          </motion.button>
        </motion.div>
        <motion.div 
          className="chatbot_main"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="chatbot_no_messages">
            <motion.div 
              className="chatbot_no_messages_icon"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
            >
              <img src={icon_Ai} alt="AI Icon" />
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              {t('chat.welcome')}
            </motion.h3>
            <motion.button 
              className="chatbot_send_btn chatbot_start_btn" 
              onClick={createNewConversation}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              {t('chat.startButton')}
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="chatbot_container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div 
        className="chatbot_sidebar"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <motion.button 
          className="chatbot_new_btn" 
          onClick={createNewConversation}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          ✨ Новая беседа
        </motion.button>
        
        <div className="chatbot_conversations">
          <AnimatePresence>
            {conversations.length === 0 ? (
              <motion.div 
                className="chatbot_empty_state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h3>{t('chat.title')}</h3>
                <p>{t('chat.placeholder')}</p>
              </motion.div>
            ) : (
              conversations.map((conv, index) => (
                <motion.div
                  key={conv.id}
                  className={`chatbot_conv_item ${conv.id === currentConvId ? 'active' : ''}`}
                  onClick={() => loadConversation(conv.id)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span title={conv.title}>{conv.title}</span>
                  <motion.button
                    className="chatbot_delete_btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteConversation(conv.id);
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    ✕
                  </motion.button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.div 
        className="chatbot_main"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <motion.div 
          className="chatbot_header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <img src={icon_Ai} alt="AI Icon" /> {t('chat.consultant')}
        </motion.div>

        <div className="chatbot_messages">
          {!currentConversation?.messages || currentConversation.messages.length === 0 ? (
            <motion.div 
              className="chatbot_no_messages"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <div className="chatbot_no_messages_icon">💬</div>
              <p>{t('chat.placeholder')}</p>
            <p>{t('chat.assistantDesc')}</p>
            </motion.div>
          ) : (
            <AnimatePresence>
              {currentConversation.messages.map((msg, index) => (
                <motion.div 
                  key={msg.id} 
                  className={`chatbot_message ${msg.role}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                >
                  <div className="chatbot_bubble">
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}

          <AnimatePresence>
            {loading && (
              <motion.div 
                className="chatbot_message bot"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="chatbot_typing">
                  <div className="chatbot_dot"></div>
                  <div className="chatbot_dot"></div>
                  <div className="chatbot_dot"></div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>

        <motion.div 
          className="chatbot_input_area"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <textarea
            className="chatbot_textarea"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendQuestion();
              }
            }}
            placeholder={t('chat.placeholder')}
            disabled={loading}
          />
          <motion.button
            className="chatbot_send_btn"
            onClick={sendQuestion}
            disabled={loading || !question.trim()}
            whileHover={{ scale: loading || !question.trim() ? 1 : 1.05, y: loading || !question.trim() ? 0 : -2 }}
            whileTap={{ scale: loading || !question.trim() ? 1 : 0.95 }}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <Loader size="sm" />
                <span>{t('chat.typing')}</span>
              </div>
            ) : (
              <>
                <span>➤</span>
                <span>{t('chat.send')}</span>
              </>
            )}
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
