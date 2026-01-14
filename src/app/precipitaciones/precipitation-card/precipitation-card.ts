import { Component, input } from '@angular/core';

@Component({
  selector: 'app-precipitation-card',
  imports: [],
  templateUrl: './precipitation-card.html',
  styleUrl: './precipitation-card.css',
})
export class PrecipitationCard {
  titulo = input.required<string>();
  probabilidad = input.required<string>();
  intensidad = input.required<string>();
  litrosPorMetroCuadrado = input.required<string>();

}
