import { Component, computed, inject, signal } from '@angular/core';
import { Producto } from '../../services/producto';
import { Categoria } from '../../services/categoria';
import { IProducto } from '../../interfaces/producto';
import { ICategoria } from '../../interfaces/categoria';
import { Buscador } from '../buscador/buscador';
import { ListadoProductos } from '../listado-productos/listado-productos';

@Component({
  selector: 'app-productos',
  imports: [Buscador, ListadoProductos],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  private productoService = inject(Producto);
  private categoriaService = inject(Categoria);

  productos = signal<IProducto[]>([]);
  categorias = signal<ICategoria[]>([]);
  textoBusqueda = signal<string>('');
  categoriaSeleccionada = signal<number>(0); // 0 = todas

  // Filtra por nombre (mientras escribes) y por categoría
  productosFiltrados = computed(() => {
    const texto = this.textoBusqueda().toLowerCase().trim();
    const cat = this.categoriaSeleccionada();
    return this.productos().filter((p) => {
      const coincideTexto = p.nombre.toLowerCase().includes(texto);
      const coincideCat = cat === 0 || p.idCategoria === cat;
      return coincideTexto && coincideCat;
    });
  });

  constructor() {
    this.cargarProductos();
    this.cargarCategorias();
  }

  cargarProductos() {
    this.productoService.getList().subscribe({
      next: (data) => this.productos.set(data),
      error: (e) => console.log(e),
    });
  }

  cargarCategorias() {
    this.categoriaService.getList().subscribe({
      next: (data) => this.categorias.set(data),
      error: (e) => console.log(e),
    });
  }

  onBuscar(texto: string) {
    this.textoBusqueda.set(texto);
  }
  onFiltrarCategoria(id: number) {
    this.categoriaSeleccionada.set(id);
  }
}
