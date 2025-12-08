import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../../service/usuario.service';
import { Usuario } from '../../model/usuario.model';

@Component({
  selector: 'app-login',
  
  imports: [RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  mostrarError: boolean = false;

  private usuarioService = inject(UsuarioService);
  private router = inject(Router);


  
  validarLogin(nombreUsuario: string, contrasenia: string) {
  

    this.usuarioService.getUsuario('admin').subscribe({
      next: user => {
        if(nombreUsuario == user.username && contrasenia == user.password) {
          this.mostrarError = false;
          alert('¡Bienvenido Aministrador!');
          this.router.navigate(['/dashboard']);
        } else {
          this.mostrarError = true;
        }
      },
      error: e => console.error('Error: ' + e)
    });

  }
}
