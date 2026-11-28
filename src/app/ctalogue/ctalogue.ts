import { Component, inject, signal } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Product } from '../product';
import { ServicePanier } from '../service-panier';

@Component({
  imports: [ProductCard],
  selector: 'app-ctalogue',
  styleUrl: './ctalogue.css',
  templateUrl: './ctalogue.html',
})
export class Ctalogue {
  private readonly panier = inject(ServicePanier);
  readonly products = signal<Product[]>([
    { id: 1, name: 'Clavier', price: 49 },
    { id: 2, name: 'Souris', price: 24 },
    { id: 3, name: 'Écran', price: 199 },
  ]);
  add(product: Product): void {
    this.panier.ajouter(product);
  }

}
