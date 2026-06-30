import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Producto } from '../../services/producto';
import { IProducto } from '../../interfaces/producto';

@Component({
  selector: 'app-detalle-producto',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './detalle-producto.html',
  styleUrl: './detalle-producto.css',
})
export class DetalleProducto {
  private route = inject(ActivatedRoute);
  private productoService = inject(Producto);

  producto = signal<IProducto | null>(null);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productoService.getById(id).subscribe({
      next: (data) => this.producto.set(data),
      error: (e) => console.log(e),
    });
  }
}
