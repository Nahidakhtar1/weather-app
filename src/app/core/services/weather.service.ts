import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { OpenWeatherResponse, WeatherForecast } from '../models/weather.model';
import { environment } from './../../../environmen';


@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private readonly baseUrl = environment.weatherApi.baseUrl;
  private readonly apiKey = environment.weatherApi.apiKey;

  constructor(private http: HttpClient) {}

  getFiveDayForecast(city: string): Observable<WeatherForecast[]> {
    return this.http.get<OpenWeatherResponse>
    (`${this.baseUrl}?q=${city}&appid=${this.apiKey}&units=metric`).
    pipe(map(response => this.mapToDailyForecast(response)));
  }

  private mapToDailyForecast(response: OpenWeatherResponse): WeatherForecast[] {
    const dailyItems = response.list.filter(item =>item.dt_txt.includes('12:00:00'));
    return dailyItems.slice(0, 5).map(item => ({
      date: new Date(item.dt_txt),
      temperature: Math.round(item.main.temp),
      windSpeed: item.wind.speed,
      description: item.weather[0].description,
      icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`
    }));
  }
}
