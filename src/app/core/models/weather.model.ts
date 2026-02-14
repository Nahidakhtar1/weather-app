export interface WeatherForecast {
  date: Date;
  temperature: number;
  windSpeed: number;
  description: string;
  icon: string;
}

export interface OpenWeatherResponse {
  list: OpenWeatherItem[];
}

interface OpenWeatherItem {
  dt_txt: string;
  main: {
    temp: number;
  };
  wind: {
    speed: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
}
