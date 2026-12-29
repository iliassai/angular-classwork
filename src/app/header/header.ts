import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Panier } from '../services/panier';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  panier = inject(Panier);
}
