import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Consulta } from '../model/consulta.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ConsultaService {

  private http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/restaurante-cevicheria-flores/api/categorias';

  createConsultas(consulta : Consulta) : Observable<Consulta> {
    return this.http.post<Consulta>(this.url, consulta);
  }
}
