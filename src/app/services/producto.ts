import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { IProducto } from '../interfaces/producto';

@Injectable({ providedIn: 'root' })
export class Producto {
  private endPoint: string = environment.endPoint;
  private apiUrl: string = this.endPoint + 'Producto/';

  constructor(private http: HttpClient) {}

  getList(): Observable<IProducto[]> {
    return this.http.get<IProducto[]>(`${this.apiUrl}ListaProductos`);
  }

  getById(id: number): Observable<IProducto> {
    return this.http.get<IProducto>(`${this.apiUrl}Obtener/${id}`);
  }

  add(request: IProducto): Observable<any> {
    return this.http.post(`${this.apiUrl}Agregar`, request);
  }

  update(request: IProducto): Observable<any> {
    return this.http.put(`${this.apiUrl}Modificar/${request.idProducto}`, request);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}Eliminar/${id}`);
  }
}
