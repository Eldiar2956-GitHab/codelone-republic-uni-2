import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Route, X } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';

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
  price: number;
  distance?: number;
  transport?: string[];
}

const greenWorldStores: Store[] = [
  {
    id: '1',
    name: '🏪 Зеленый Мир - Центральный',
    lat: 42.8746,
    lng: 74.5698,
    address: 'ул. Абдрахманова 123',
    phone: '+996 (312) 123-456',
    hours: 'Пн-Сб 09:00–19:00, Вс 09:00–16:00',
    transport: ['Автобус: 2, 10, 15', 'Маршрутка: 125, 156', 'Троллейбус: 1, 8'],
    price: 320
  },
  {
    id: '2',
    name: '🏪 Зеленый Мир - Восточный',
    lat: 42.8646,
    lng: 74.5798,
    address: 'ул. Жибек Жолу 45',
    phone: '+996 (312) 789-012',
    hours: 'Пн-Сб 08:00–20:00, Вс 09:00–18:00',
    transport: ['Автобус: 3, 12, 19', 'Маршрутка: 101, 112', 'Троллейбус: 3, 9'],
    price: 320
  },
  {
    id: '3',
    name: '🏪 Зеленый Мир - Южный',
    lat: 42.8846,
    lng: 74.5598,
    address: 'ул. Ахунбаева 78',
    phone: '+996 (312) 345-678',
    hours: 'Пн-Сб 09:00–19:00, Вс 10:00–15:00',
    transport: ['Автобус: 5, 8, 22', 'Маршрутка: 95, 108', 'Троллейбус: 4, 7'],
    price: 320
  }
];

interface StoreMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeName?: string;
  price?: number;
}

export const StoreMapModal: React.FC<StoreMapModalProps> = ({ 
  isOpen, 
  onClose, 
  storeName = '🏪 Зеленый Мир',
  price = 320 
}) => {
  const [userLocation, setUserLocation] = useState<L.LatLng | null>(null);
  const [stores, setStores] = useState<Store[]>(greenWorldStores);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [route, setRoute] = useState<[number, number][]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [mapKey, setMapKey] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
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
            setIsLoading(false);
            setMapKey(prev => prev + 1); // Обновляем ключ для перерисовки карты
          },
          (error) => {
            console.error('Error getting location:', error);
            // Используем Бишкек как локацию по умолчанию
            const defaultLocation = new L.LatLng(42.8746, 74.5698);
            setUserLocation(defaultLocation);
            setIsLoading(false);
            setMapKey(prev => prev + 1); // Обновляем ключ для перерисовки карты
          }
        );
      }
    }
  }, [isOpen]);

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
      const routePoints: [number, number][] = [
        [userLocation.lat, userLocation.lng],
        [store.lat, store.lng]
      ];
      setRoute(routePoints);
      
      const centerLat = (userLocation.lat + store.lat) / 2;
      const centerLng = (userLocation.lng + store.lng) / 2;
      
      // Обновляем ключ для перерисовки карты с новым центром
      setMapKey(prev => prev + 1);
      
      setTimeout(() => {
        const mapContainer = document.querySelector('.leaflet-container');
        if (mapContainer) {
          const map = (mapContainer as any)._leaflet_map;
          if (map) {
            map.setView([centerLat, centerLng], 13);
          }
        }
      }, 100);
    }
  };

  const closeModal = () => {
    onClose();
    setSelectedStore(null);
    setRoute([]);
  };

  if (!isOpen) return null;

  return (
    <div className="store-map-modal-overlay" onClick={closeModal}>
      <motion.div 
        className="store-map-modal-content"
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 50 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
            <h2 className="modal-title">
              <MapPin className="title-icon" />
              {storeName} — {price} сом
            </h2>
            <motion.button 
              className="close-btn"
              onClick={closeModal}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={24} />
            </motion.button>
          </div>

          <div className="modal-content">
            <div className="map-section">
              {isLoading ? (
                <div className="map-loading">
                  <div className="loading-spinner"></div>
                  <p>Загрузка карты...</p>
                </div>
              ) : !isLoading && userLocation ? (
                <div style={{ 
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  width: '350px',
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(15px)',
                  WebkitBackdropFilter: 'blur(15px)',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  borderRadius: '16px',
                  boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
                  zIndex: 1000,
                  padding: '20px',
                  maxHeight: '400px',
                  overflowY: 'auto'
                }}>
                  <div style={{ textAlign: 'center', marginBottom: '15px' }}>
                    <h3 style={{ color: '#22c55e', margin: '0 0 10px 0', fontSize: '16px', fontWeight: 'bold' }}>🗺️ ИНФОРМАЦИЯ О МАРШРУТЕ</h3>
                    <p style={{ color: '#374151', margin: '0', fontSize: '12px' }}>Ваше местоположение определено</p>
                  </div>
                  
                  <div style={{ borderBottom: '1px solid rgba(34, 197, 94, 0.2)', marginBottom: '15px' }}></div>
                  
                  {stores.map((store) => (
                    <div key={store.id} style={{ 
                      background: 'rgba(255, 255, 255, 0.8)', 
                      padding: '12px', 
                      borderRadius: '8px', 
                      border: '1px solid rgba(34, 197, 94, 0.2)',
                      marginBottom: '10px'
                    }}>
                      <h4 style={{ color: '#16a34a', margin: '0 0 8px 0', fontSize: '14px', fontWeight: 'bold' }}>{store.name}</h4>
                      <p style={{ margin: '4px 0', fontSize: '11px', color: '#374151' }}>📍 {store.address}</p>
                      <p style={{ margin: '4px 0', fontSize: '11px', color: '#374151' }}>📏 Расстояние: {store.distance?.toFixed(1)} км</p>
                      
                      {store.transport && (
                        <div style={{ margin: '8px 0', fontSize: '10px' }}>
                          <p style={{ margin: '0 0 4px 0', fontWeight: 'bold', color: '#059669' }}>🚌 Как добраться:</p>
                          {store.transport.map((transport, index) => (
                            <p key={index} style={{ margin: '2px 0', color: '#374151', paddingLeft: '8px' }}>• {transport}</p>
                          ))}
                        </div>
                      )}
                      
                      <button
                        onClick={() => buildRoute(store)}
                        style={{
                          background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                          color: 'white',
                          border: 'none',
                          padding: '8px 16px',
                          borderRadius: '8px',
                          fontSize: '12px',
                          cursor: 'pointer',
                          width: '100%',
                          marginTop: '10px',
                          fontWeight: '600',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 6px 20px rgba(34, 197, 94, 0.4)';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = '0 4px 12px rgba(34, 197, 94, 0.3)';
                        }}
                      >
                        🗺️ Показать маршрут
                      </button>
                    </div>
                  ))}
                  
                  {route.length > 0 && (
                    <div style={{ 
                      background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)', 
                      padding: '12px', 
                      borderRadius: '8px', 
                      border: '1px solid #22c55e',
                      marginTop: '10px',
                      textAlign: 'center'
                    }}>
                      <p style={{ color: '#16a34a', fontWeight: 'bold', margin: '0 0 5px 0' }}>✅ МАРШРУТ ПОСТРОЕН!</p>
                      <p style={{ color: '#374151', fontSize: '11px', margin: '0' }}>
                        Расстояние: {calculateDistance(userLocation.lat, userLocation.lng, route[1][0], route[1][1]).toFixed(1)} км
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="map-error">
                  <p>Не удалось определить ваше местоположение</p>
                  <p>Пожалуйста, разрешите доступ к геолокации</p>
                </div>
              )}
            </div>

            <div className="stores-list-section">
              <h3 className="stores-title">Ближайшие магазины</h3>
              <div className="stores-grid">
                {stores.map((store, index) => (
                  <motion.div
                    key={store.id}
                    className="store-card"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    whileHover={{ scale: 1.02 }}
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
              </div>
            </div>
          </div>
        </motion.div>
    </div>
  );
};

export default StoreMapModal;
