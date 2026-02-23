import {useState } from "react";
import '../../styles/wikipedia.css'

export default function Wikipedia() {
    const [plantName, setPlantName] = useState("");
    const [wikiData, setWikiData] = useState({
        title: "",
        text: "",
        image: null,
        link: null
    });
    // useEffect(()=>{
    //     async function fetchData() {
    //         try{
    //             const api=`https://ru.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(plantName)}`
    //             const response = await fetch(api);
    //             if(!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    //             const data=await response.json();

    //             return {
    //                 title: data.title,
    //                 text:data.extract,
    //                 image:data.thumbnail ? data.thumbnail.source : null,
    //                 link:data.content_urls.desktop.page 
    //             }
    //         }catch(error){
    //             console.error("Error fetching Wikipedia data:", error);
    //             return {
    //                 title: "Информация не найдена",
    //                 text: "К сожалению, информация о данном растении не была найдена в Википедии.",
    //                 image: null,
    //                 link: null
    //         }
    //     };
    // }
    // },[plantName])

    const fetchData = async () => {
        try {
            const api = `https://ru.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(plantName)}`;
            const response = await fetch(api);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();
            console.log({
                title: data.title,
                text: data.extract,
                image: data.thumbnail ? data.thumbnail.source : null,
                link: data.content_urls.desktop.page
            });
            setWikiData({
                title: data.title,
                text: data.extract,
                image: data.thumbnail ? data.thumbnail.source : null,
                link: data.content_urls.desktop.page
            });
        } catch (error) {
            console.error("Error fetching Wikipedia data:", error);
        }
    };

    return (
    <>
    <div className="boxs_wicibedia">
        <h2>Информация о растении</h2>
        <input
        className="wikipedia_Input"
            type="text"
            placeholder="Введите название растения"
            value={plantName}
            onChange={(e) => setPlantName(e.target.value)}
        />
        <button className="Btn_wik" onClick={() => {fetchData(); setPlantName("");}}>Поиск</button>
        {wikiData.title && (
            <div className="wiki-result">
                <h3 className="title_Wilipedia">{wikiData.title}</h3>
                <p className="text_wiki">{wikiData.text}</p>
                {wikiData.image && <img className="img_wiliImg" src={wikiData.image} alt={wikiData.title} />}
                {wikiData.link && <a href={wikiData.link} target="_blank" rel="noopener noreferrer" className="wiki-link">Подробнее в Википедии</a>}
            </div>
        )}
    </div>
    </>
    )
}