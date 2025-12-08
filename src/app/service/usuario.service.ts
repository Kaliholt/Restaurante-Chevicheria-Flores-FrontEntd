import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Usuario } from '../model/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/restaurante-cevicheria-flores/api/usuario'

  getUsuario(username : String) : Observable<Usuario> {
      return this.http.get<Usuario>(`${this.url}/${username}`);
  }
}
