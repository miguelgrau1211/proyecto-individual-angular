import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { LinkCard } from './link-card/link-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, LinkCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  constructor(private router: Router) {}

  irRuta(ruta: string) {
    this.router.navigate([ruta]);
  }

}
