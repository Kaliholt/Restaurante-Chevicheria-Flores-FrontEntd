import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Pago } from '../model/pago.model';

@Injectable({
  providedIn: 'root'
})
export class PagoService {

  private http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/restaurante-cevicheria-flores/api/pagos';

  createPago(pago : Pago) : Observable<Pago> {
    return this.http.post<Pago>(this.url, pago);
  }
}
