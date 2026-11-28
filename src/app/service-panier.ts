import { computed, Injectable, signal } from '@angular/core';
import { Product } from './product';

@Injectable({ providedIn: 'root' })
export class ServicePanier {
  readonly panier = signal<Product[]>([]);

  readonly nombreArticles = computed(() => this.panier().length);
  readonly total = computed(() => this.panier().reduce((sum, product) => sum + product.price, 0));

  ajouter(product: Product): void {
    this.panier.update((products) => [...products, product]);
  }

  vider(): void {
    this.panier.set([]);
  }
}
