import { Component, DestroyRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../../../../core/services/weather.service';
import { WeatherForecast } from '../../../../core/models/weather.model';
import { CitySelectorComponent } from '../../components/city-selector/city-selector.component';
import { ForecastListComponent } from '../../components/forecast-list/forecast-list.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-weather-page',
  standalone: true,
  imports: [CommonModule, CitySelectorComponent, ForecastListComponent],
  templateUrl: './weather-page.component.html',
  styleUrl: './weather-page.component.scss'
})
export class WeatherPageComponent {
  forecasts: WeatherForecast[] = [];
  loading = false;
  error: string | null = null;
  private destroyRef = inject(DestroyRef);

  constructor(private weatherService: WeatherService) {}

  citySelected(city: string | null) {
    if (!city) {
      this.forecasts = [];
      return;
    }
    this.loading = true;
    this.error = null;
    this.weatherService
      .getFiveDayForecast(city)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.forecasts = data;
          this.loading = false;
        },
        error: () => {
          this.error = 'Failed to load forecast.';
          this.loading = false;
        }
      });
  }
}
