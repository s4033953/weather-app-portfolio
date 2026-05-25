import { react } from 'react'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { Weather, weatherApi } from './services/api';



export default function Home() {
  const [name, setName] = useState("");
  const [forecast, setForecast] = useState<Weather[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /*useEffect(() => {
    const fetchData = async () => {
      const data = await weatherApi.getForecast("Melbourne");
      //console.log(data);
      //console.log(data.forecast.forecastday);
    };
    fetchData();
  }, []);*/

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await weatherApi.getForecast("Melbourne");
      //console.log(data);
      //console.log(data.forecast.forecastday);
      setName(data.location.name);
      setForecast(data.forecast.forecastday);
      setError(null);
    } catch (err) {
      setError("Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center p-4">
  <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-8 text-white w-full max-w-md">
    <h1 className="text-3xl font-bold text-center mb-6">{name}</h1>
    
    <div className="bg-white/10 rounded-xl p-6 mb-4">
      <h2 className="text-lg font-semibold mb-2">Today</h2>
      <p className="text-sm opacity-80">{forecast[0]?.date}</p>
      <p className="text-4xl font-bold mt-2">{forecast[0]?.day.avgtemp_c}°C</p>
      <p className="text-sm mt-1">Humidity: {forecast[0]?.day.avghumidity}%</p>
    </div>
    
    <div className="bg-white/10 rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-2">Tomorrow</h2>
      <p className="text-sm opacity-80">{forecast[1]?.date}</p>
      <p className="text-4xl font-bold mt-2">{forecast[1]?.day.avgtemp_c}°C</p>
      <p className="text-sm mt-1">Humidity: {forecast[1]?.day.avghumidity}%</p>
    </div>
  </div>
</div>
  );
}
