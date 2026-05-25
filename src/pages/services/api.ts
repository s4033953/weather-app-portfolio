import axios from "axios";

export const api = axios.create({
  baseURL: "https://api.weatherapi.com/v1", // Adjust this to match your backend URL
});

export interface Weather{
    date: string;
    day: {
        avgtemp_c: number;
        avghumidity: number;
    }
}

export const weatherApi = {
  getForecast: async (city: string) => {
    const response = await api.get("/forecast.json", {
      params: {
        key: process.env.NEXT_PUBLIC_WEATHER_API_KEY,
        q: city,
        days: 2,
      },
    });
    return response.data;
  },
};

