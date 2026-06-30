import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { ICategoria } from '../interfaces/categoria';

@Injectable({ providedIn: 'root' })
export class Categoria {
  private endPoint: string = environment.endPoint;
  private apiUrl: string = this.endPoint + 'Categoria/';

  constructor(private http: HttpClient) {}

  getList(): Observable<ICategoria[]> {
    return this.http.get<ICategoria[]>(`${this.apiUrl}ListaCategorias`);
  }
}
