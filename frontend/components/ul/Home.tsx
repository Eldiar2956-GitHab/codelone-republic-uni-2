// import { useEffect, useState } from "react";

// export default function Home() {

//     const [newsList, setNewsList] = useState<{ title: string; link: string; image: string, description: string }[]>([]);

//     useEffect(() => {
//         // 1. Ссылка на новости агрономии КР
//         const rssTarget = 'https://news.google.com';
        
//         // 2. Используем специальный прокси, чтобы обойти ошибку CORS
//         const api = `https://api.allorigins.win/raw?url=${encodeURIComponent(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssTarget)}`)}`;

//         fetch(api)
//             .then((res) => res.json())
//             .then((data) => {
//                 // AllOrigins возвращает данные в поле contents
//                 const jsonData = JSON.parse(data.contents);
                
//                 if (jsonData.items) {
//                     const formatted = jsonData.items.map((item: any) => ({
//                         title: item.title,
//                         link: item.link,
//                         image: item.thumbnail || "https://via.placeholder.com",
//                         description: item.description.replace(/<[^>]*>?/gm, '').slice(0, 150) + "..."
//                     }));
//                     setNewsList(formatted);
//                 }
//             })
//             .catch((err) => console.error("Ошибка:", err));
//     }, []);

//     return (
//         <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial' }}>
//             <h1 style={{ color: '#2e7d32' }}>🌾 Агрономия Кыргызстана</h1>
//             {newsList.length === 0 && <p>Загрузка свежих новостей...</p>}
            
//             <div>
//                 {newsList.map((news, index) => (
//                     <div key={index} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '10px' }}>
//                         <h3 style={{ margin: '0 0 10px' }}>{news.title}</h3>
//                         <p style={{ fontSize: '14px', color: '#555' }}>{news.description}</p>
//                         <a href={news.link} target="_blank" rel="noreferrer" style={{ color: '#2e7d32', fontWeight: 'bold' }}>Читать полностью</a>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }
