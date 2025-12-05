import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Categoria } from '../model/categoria.model';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  private http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/restaurante-cevicheria-flores/api/categorias';

  getCategorias() : Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.url);
  }

  createCategoria(categoria : Categoria) : Observable<Categoria> {
    return this.http.post<Categoria>(this.url, categoria);
  }
}
