import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-city-selector',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './city-selector.component.html',
  styleUrl: './city-selector.component.scss'
})
export class CitySelectorComponent {

  @Output() citySelected = new EventEmitter<string | null>();

  selectedCity: string | null = null;

  cities: string[] = ['Birmingham', 'London', 'Cardiff'];

  onChange() {
    this.citySelected.emit(this.selectedCity);
  }
}
