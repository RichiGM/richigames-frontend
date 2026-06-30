import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IProducto } from '../../interfaces/producto';

@Component({
  selector: 'app-listado-productos',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './listado-productos.html',
  styleUrl: './listado-productos.css',
})
export class ListadoProductos {
  productos = input<IProducto[]>([]);
}
