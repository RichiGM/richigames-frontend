import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producto } from '../../services/producto';
import { IProducto } from '../../interfaces/producto';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  private productoService = inject(Producto);
  destacados = signal<IProducto[]>([]);

  constructor() {
    this.productoService.getList().subscribe({
      next: (data) => this.destacados.set(data.slice(0, 3)),
      error: (e) => console.log(e),
    });
  }
}
