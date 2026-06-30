import { Component, input, output } from '@angular/core';
import { ICategoria } from '../../interfaces/categoria';

@Component({
  selector: 'app-buscador',
  imports: [],
  templateUrl: './buscador.html',
  styleUrl: './buscador.css',
})
export class Buscador {
  categorias = input<ICategoria[]>([]);
  categoriaActiva = input<number>(0);

  buscar = output<string>();
  filtrarCategoria = output<number>();

  onInput(event: Event) {
    const valor = (event.target as HTMLInputElement).value;
    this.buscar.emit(valor);
  }

  seleccionar(id: number) {
    this.filtrarCategoria.emit(id);
  }
}
