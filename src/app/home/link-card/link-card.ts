import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-link-card',
  imports: [],
  templateUrl: './link-card.html',
  styleUrl: './link-card.css',
})
export class LinkCard {

  titulo = input.required<string>();
  descripcion = input('Descripción por defecto');

  ruta = input.required<string>();

  accion = output<void>();

  onBtnClick() {
    console.log('Botón clickeado en el hijo');
    this.accion.emit();
  }

}
