import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Clock, Phone, Route } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import '../style/dist/leaflet.css';
import '../styles/LocationMap.css';

// Fix for default markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface Store {
  id: string;
  name: string;
  lat: number;
  lng: number;
  address: string;
  phone: string;
  hours: string;
  distance?: number;
}

const mockStores: Store[] = [
  {
    id: '1',
    name: '🏪 Зеленый Мир - Центральный',
    lat: 42.8746,
    lng: 74.5698,
    address: 'ул. Абдрахманова 123',
    phone: '+996 (312) 123-456',
    hours: 'Пн-Сб 09:00–19:00, Вс 09:00–16:00'
  },
  {
    id: '2',
    name: '🏪 Зеленый Мир - Восточный',
    lat: 42.8646,
    lng: 74.5798,
    address: 'ул. Жибек Жолу 45',
    phone: '+996 (312) 789-012',
    hours: 'Пн-Сб 08:00–20:00, Вс 09:00–18:00'
  },
  {
    id: '3',
    name: '🏪 Зеленый Мир - Южный',
    lat: 42.8846,
    lng: 74.5598,
    address: 'ул. Ахунбаева 78',
    phone: '+996 (312) 345-678',
    hours: 'Пн-Сб 09:00–19:00, Вс 10:00–15:00'
  }
];

export const LocationMap: React.FC = () => {
  const [userLocation, setUserLocation] = useState<L.LatLng | null>(null);
  const [stores, setStores] = useState<Store[]>(mockStores);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [route, setRoute] = useState<[number, number][]>([]);

  useEffect(() => {
    // Получаем геолокацию пользователя
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;
          const userPos = new L.LatLng(userLat, userLng);
          setUserLocation(userPos);
          
          // Рассчитываем расстояния до магазинов
          const storesWithDistance = stores.map(store => ({
            ...store,
            distance: calculateDistance(userLat, userLng, store.lat, store.lng)
          })).sort((a, b) => (a.distance || 0) - (b.distance || 0));
          
          setStores(storesWithDistance);
        },
        (error) => {
          console.error('Error getting location:', error);
          // Используем Бишкек как локацию по умолчанию
          const defaultLocation = new L.LatLng(42.8746, 74.5698);
          setUserLocation(defaultLocation);
        }
      );

      // Начинаем отслеживание в реальном времени
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;
          const userPos = new L.LatLng(userLat, userLng);
          setUserLocation(userPos);
          
          // Обновляем расстояния
          const storesWithDistance = stores.map(store => ({
            ...store,
            distance: calculateDistance(userLat, userLng, store.lat, store.lng)
          })).sort((a, b) => (a.distance || 0) - (b.distance || 0));
          
          setStores(storesWithDistance);
        },
        (error) => console.error('Error watching location:', error),
        { enableHighAccuracy: true, maximumAge: 0, timeout: 5000 }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 6371; // Радиус Земли в км
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const buildRoute = (store: Store) => {
    if (userLocation) {
      setSelectedStore(store);
      // Создаем простой маршрут (прямая линия)
      const routePoints: [number, number][] = [
        [userLocation.lat, userLocation.lng],
        [store.lat, store.lng]
      ];
      setRoute(routePoints);
    }
  };

  const startTracking = () => {
    setIsTracking(true);
  };

  const stopTracking = () => {
    setIsTracking(false);
  };

  return (
    <motion.div 
      className="location-map-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="map-header"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <h2 className="map-title">
          <Navigation className="map-icon" />
          Мое местоположение
        </h2>
        <div className="tracking-controls">
          <motion.button
            className={`tracking-btn ${isTracking ? 'tracking' : ''}`}
            onClick={isTracking ? stopTracking : startTracking}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isTracking ? (
              <>
                <Navigation className="animate-spin" />
                Остановить отслеживание
              </>
            ) : (
              <>
                <Navigation />
                Начать отслеживание
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

      <div className="map-content">
        <motion.div 
          className="map-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {userLocation && (
            <MapContainer
              center={[userLocation.lat, userLocation.lng]}
              zoom={13}
              className="leaflet-map"
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* Маркер пользователя */}
              <Marker position={[userLocation.lat, userLocation.lng]}>
                <Popup>
                  <div className="user-popup">
                    <strong>Ваше местоположение</strong>
                    <p>Текущая позиция</p>
                  </div>
                </Popup>
              </Marker>

              {/* Маркеры магазинов */}
              {stores.map((store) => (
                <Marker key={store.id} position={[store.lat, store.lng]}>
                  <Popup>
                    <div className="store-popup">
                      <h3>{store.name}</h3>
                      <p><MapPin size={16} /> {store.address}</p>
                      <p><Phone size={16} /> {store.phone}</p>
                      <p><Clock size={16} /> {store.hours}</p>
                      {store.distance && (
                        <p><strong>Расстояние: {store.distance.toFixed(1)} км</strong></p>
                      )}
                      <motion.button
                        className="route-btn"
                        onClick={() => buildRoute(store)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Route size={16} />
                        Построить маршрут
                      </motion.button>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* Маршрут */}
              {route.length > 0 && (
                <Polyline
                  positions={route}
                  pathOptions={{ color: 'red', weight: 3, opacity: 0.7 }}
                />
              )}
            </MapContainer>
          )}
        </motion.div>

        <motion.div 
          className="stores-list"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <h3 className="stores-title">Ближайшие магазины</h3>
          <AnimatePresence>
            {stores.map((store, index) => (
              <motion.div
                key={store.id}
                className="store-card"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                whileHover={{ scale: 1.02, x: 4 }}
              >
                <div className="store-info">
                  <h4>{store.name}</h4>
                  <p><MapPin size={16} /> {store.address}</p>
                  <p><Phone size={16} /> {store.phone}</p>
                  <p><Clock size={16} /> {store.hours}</p>
                  {store.distance && (
                    <p className="distance"><strong>{store.distance.toFixed(1)} км</strong></p>
                  )}
                </div>
                <motion.button
                  className="store-route-btn"
                  onClick={() => buildRoute(store)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Route size={16} />
                  Маршрут
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LocationMap;
