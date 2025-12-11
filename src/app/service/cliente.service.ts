import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente } from '../model/cliente.model';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  private http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/restaurante-cevicheria-flores/api/clientes';

  getClientes() : Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.url);
  }

  getCliente(id: String) : Observable<Cliente> {
    return this.http.get<Cliente>(`${this.url}/${id}`);
  } 
  
  createCliente(cliente: Cliente) : Observable<Cliente> {
    return this.http.post<Cliente>(this.url, cliente);
  }

  deleteCliente(id: String) : Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  updateCliente(id: String, cliente: Cliente) : Observable<Cliente> {
    return this.http.put<Cliente>(`${this.url}/${id}`, cliente);
  }
}
