import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DetalleReservacion } from '../model/detalleReservacion.model';

@Injectable({
  providedIn: 'root'
})
export class DetalleReservacionService {

  private http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/restaurante-cevicheria-flores/api/detalle-reservaciones';


  getDetalles() : Observable<DetalleReservacion[]> {
    return this.http.get<DetalleReservacion[]>(this.url);
  }

  createDetalle(detalle : DetalleReservacion) : Observable<DetalleReservacion> {
    return this.http.post<DetalleReservacion>(this.url, detalle);
  }


}
