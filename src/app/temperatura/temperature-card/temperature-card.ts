import { Component } from '@angular/core';
import { input } from '@angular/core';

@Component({
  selector: 'app-temperature-card',
  imports: [],
  templateUrl: './temperature-card.html',
  styleUrl: './temperature-card.css',
})
export class TemperatureCard {
  titulo = input.required<string>();
  temperaturaMedia = input.required<string>();
  temperaturaMaxima = input.required<string>();
  temperaturaMinima = input.required<string>();


}
