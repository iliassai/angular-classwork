import { Component, inject } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Product } from '../product';
import { Panier } from '../services/panier';

@Component({
  imports: [ProductCard],
  selector: 'app-ctalogue',
  styleUrl: './ctalogue.css',
  templateUrl: './ctalogue.html',
})
export class Ctalogue {
  panierService = inject(Panier);

  add(product: Product): void {
    this.panierService.panier.update((items) => [...items, product]);  }
}
