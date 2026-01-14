import { Component } from '@angular/core';
import { input } from '@angular/core';

@Component({
  selector: 'app-wind-card',
  imports: [],
  templateUrl: './wind-card.html',
  styleUrl: './wind-card.css',
})
export class WindCard {
  titulo = input.required<string>();
  velocidad = input.required<string>();
  direccion = input.required<string>();

}
