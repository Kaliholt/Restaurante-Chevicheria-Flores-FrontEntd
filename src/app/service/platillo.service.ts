import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Platillo } from '../model/platillo.model';

@Injectable({
  providedIn: 'root'
})
export class PlatilloService {

  private http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/restaurante-cevicheria-flores/api/platillos';


  getPlatillos() : Observable<Platillo[]> {
    return this.http.get<Platillo[]>(this.url);
  } 

  getPlatillo(id: Number) : Observable<Platillo> {
    return this.http.get<Platillo>(`${this.url}/${id}`);
  }

  createPlatillos(platillo : Platillo) : Observable<Platillo> {
    return this.http.post<Platillo>(this.url, platillo);
  }

  deletePlatillo(id : String) : Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  updatePlatillo(id: Number, platillo : Platillo) : Observable<Platillo> {
    return this.http.put<Platillo>(`${this.url}/${id}`, platillo);
  }
}
