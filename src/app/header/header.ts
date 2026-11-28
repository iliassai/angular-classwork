import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ServicePanier } from '../service-panier';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  readonly panier = inject(ServicePanier);
}
