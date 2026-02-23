import { useEffect, useState } from "react";
import '../../styles/API_Wizard.css';

import Clear from '../../src/assets/sun.svg';
import Cloudy from '../../src/assets/cloud.svg';
import Fog from '../../src/assets/cloud-fog.svg';
import Drizzle from '../../src/assets/cloud-drizzle.svg';
import Rain from '../../src/assets/cloud-rain.svg';
import Snow from '../../src/assets/cloud-snow.svg';
import Lightning from '../../src/assets/cloud-lightning.svg';
import Sleet from '../../src/cloud-sleet.svg';
import Wind from '../../src/assets/wind.svg';

import AOS from 'aos';
import { useLanguage } from '../../contexts/LanguageContext_Fixed';

type DayForecast = {
  date: string;
  weatherStatus: string;
  max: number;
  min: number;
  precip: number;
  windSpeed: number;
  windDirection: number;
};
interface WeatherProps {
  onForecastLoad: (data: DayForecast[]) => void;
}

export default function Weather({ onForecastLoad }: WeatherProps) {
  const { t } = useLanguage();
  const [forecast, setForecast] = useState<DayForecast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', {
      weekday: 'short',
      day: 'numeric',
    });
  };

  const getWeatherClass = (status: string): string => {
    if (status.includes('Ясно') || status.includes('Преимущественно')) return 'clear';
    if (status.includes('Облачно') || status.includes('Пасмурно') || status.includes('Переменная')) return 'cloudy';
    if (status.includes('Туман') || status.includes('Иней')) return 'fog';
    if (status.includes('Морось')) return 'drizzle';
    if (status.includes('ливень') || status.includes('Дождь')) return 'rain';
    if (status.includes('Снег') || status.includes('зерна') || status.includes('снегопад')) return 'snow';
    if (status.includes('Гроза')) return 'lightning';
    if (status.includes('Ледяной')) return 'sleet';
    return 'cloudy';
  };

  const getAgroAdvice = (day: DayForecast): string => {
    const advices: string[] = [];
    if (day.min <= 0) {
      advices.push(t('agro.frost'));
    }
    if (day.precip > 5) {
      advices.push(t('agro.heavy_rain'));
    } else if (day.precip > 0) {
      advices.push(t('agro.rain'));
    }
    if (day.windSpeed > 15) {
      advices.push(t('agro.wind'));
    }
    if (advices.length > 0) {
      return advices.join(', ');
    }
    if (day.max > 15 && day.max < 28) {
      return t('agro.ideal');
    }
    return t('agro.ok');
  };

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;

          const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max,winddirection_10m_dominant&timezone=auto`;

          const response = await fetch(url);
          if (!response.ok) throw new Error();

          const data = await response.json();

          const weatherMap: Record<number, string> = {
            0: 'Ясно',
            1: 'Преимущественно ясно',
            2: 'Переменная облачность',
            3: 'Пасмурно',
            45: 'Туман',
            48: 'Иней',
            51: 'Легкая морось',
            53: 'Умеренная морось',
            55: 'Плотная морось',
            56: 'Ледяная морось',
            57: 'Сильная ледяная морось',
            61: 'Небольшой дождь',
            63: 'Умеренный дождь',
            65: 'Сильный дождь',
            66: 'Ледяной дождь',
            67: 'Сильный ледяной дождь',
            71: 'Небольшой снег',
            73: 'Умеренный снег',
            75: 'Сильный снег',
            77: 'Снежные зерна',
            80: 'Слабый ливень',
            81: 'Умеренный ливень',
            82: 'Сильный ливень',
            85: 'Небольшой снегопад',
            86: 'Сильный снегопад',
            95: 'Гроза',
            96: 'Гроза с градом',
            99: 'Сильная гроза с градом',
          };

          const days: DayForecast[] = data.daily.time.map(
            (date: string, index: number) => ({
              date,
              weatherStatus: weatherMap[data.daily.weathercode[index]] || 'Пасмурно',
              max: Math.round(data.daily.temperature_2m_max[index]),
              min: Math.round(data.daily.temperature_2m_min[index]),
              precip: data.daily.precipitation_sum[index],
              windSpeed: Math.round(data.daily.windspeed_10m_max[index]),
              windDirection: data.daily.winddirection_10m_dominant[index],
            })
          );

          setForecast(days);
          onForecastLoad(days);
          setTimeout(() => AOS.refresh(), 100);
        } catch {
          setError(t('weather.error'));
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError(t('weather.error'));
        setLoading(false);
      }
    );
  }, [onForecastLoad, t]);

  if (loading) {
    return (
      <div className="main_wizar loading">
        <h2>{t('weather.loading')}</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="main_wizar error">
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <>
      <h2 id="infoWizard">{t('weather.title')}: Open-Meteo</h2>

      <div className="main_wizar">
        {forecast.map((day) => (
          <div
            key={day.date}
            className={`block_wizar ${getWeatherClass(day.weatherStatus)}`}
          >
            <h3>{formatDate(day.date)}</h3>

            <div className="weather_icon_container">
              {day.weatherStatus.includes('Ясно') ? (
                <img src={Clear} alt="" />
              ) : day.weatherStatus.includes('Облачно') ||
                day.weatherStatus.includes('Пасмурно') ? (
                <img src={Cloudy} alt="" />
              ) : day.weatherStatus.includes('Туман') ? (
                <img src={Fog} alt="" />
              ) : day.weatherStatus.includes('Морось') ? (
                <img src={Drizzle} alt="" />
              ) : day.weatherStatus.includes('Дождь') ? (
                <img src={Rain} alt="" />
              ) : day.weatherStatus.includes('Снег') ? (
                <img src={Snow} alt="" />
              ) : day.weatherStatus.includes('Гроза') ? (
                <img src={Lightning} alt="" />
              ) : day.weatherStatus.includes('Ледяной') ? (
                <img src={Sleet} alt="" />
              ) : (
                <img src={Clear} alt="" />
              )}
            </div>

            <div className="weather_temp">
              {Math.round((day.max + day.min) / 2)}°
            </div>

            <div className="weather_temp_range">
              ↑ {day.max}° ↓ {day.min}°
            </div>

            <span>{day.weatherStatus}</span>

            {day.precip > 0 && <p>💧 {day.precip} мм</p>}

            {day.windSpeed > 0 && (
              <p>
                <img src={Wind} alt="" /> {day.windSpeed} км/ч
              </p>
            )}

            <div className="agro-advice">
              {getAgroAdvice(day)}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
