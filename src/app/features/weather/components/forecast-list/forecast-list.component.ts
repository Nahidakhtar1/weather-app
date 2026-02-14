import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherForecast } from '../../../../core/models/weather.model';
import { ForecastCardComponent } from '../forecast-card/forecast-card.component';

@Component({
  selector: 'app-forecast-list',
  standalone: true,
  imports: [CommonModule, ForecastCardComponent],
  templateUrl: './forecast-list.component.html',
  styleUrl: './forecast-list.component.scss'
})
export class ForecastListComponent {

  @Input() forecasts: WeatherForecast[] = [];
}
