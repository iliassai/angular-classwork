import { computed, Service, signal } from '@angular/core';
import { Product } from '../product';

@Service()
export class Panier {
  products = signal<Product[]>([
    { id: 1, name: 'Clavier', price: 49 },
    { id: 2, name: 'Souris', price: 24 },
    { id: 3, name: 'Écran', price: 199 },
  ]);

  panier = signal<Product[]>([]);

  nombreArticles = computed(() => this.panier().length);
  total = computed(() => this.panier().reduce((sum, product) => sum + product.price, 0));

  ajouter(product: Product): void {
    this.panier.update((items) => [...items, product]);
  }

  vider(): void {
    this.panier.set([]);
  }
}
