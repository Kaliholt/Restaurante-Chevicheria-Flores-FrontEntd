import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Reservacion } from '../model/reservacion.model';

@Injectable({
  providedIn: 'root'
})
export class ReservacionService {

  private http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/restaurante-cevicheria-flores/api/reservaciones';

  getReservaciones() : Observable<Reservacion[]> {
    return this.http.get<Reservacion[]>(this.url);
  }

  getReservacion(id : Number) : Observable<Reservacion> {
    return this.http.get<Reservacion>(`${this.url}/${id}`);
  }

  getReservacionByCliente(idCliente: String) : Observable<Reservacion[]> {
    return this.http.get<Reservacion[]>(`${this.url}/cliente/${idCliente}`);
  }

  createReservacion(reservacion : Reservacion) : Observable<Reservacion> {
    return this.http.post<Reservacion>(this.url, reservacion);
  }

  updateReservacion(id: Number, reservacion : Reservacion) : Observable<Reservacion> {
    return this.http.put<Reservacion>(`${this.url}/${id}`, reservacion);
  }
}
