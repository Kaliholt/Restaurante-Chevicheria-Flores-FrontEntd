import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  
  imports: [RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  mostrarError: boolean = false;

  private router = inject(Router);

  // Función que se ejecuta al dar click en INGRESAR
  validarLogin(usuario: string, contrasenia: string) {
    
    // AQUÍ DEFINES TU USUARIO Y CONTRASEÑA FIJOS
    const usuarioCorrecto = 'admin';
    const passCorrecto = '123456';

    if (usuario === usuarioCorrecto && contrasenia === passCorrecto) {
      console.log('Login Exitoso');
      this.mostrarError = false;
      
      // Aquí redirigiremos al Dashboard (CRUD) cuando lo crees
      // this.router.navigate(['/admin/dashboard']); 
      alert("¡Bienvenido Administrador! (Aquí iremos al CRUD)");
      
      this.router.navigate(['/dashboard']);

    } else {
      this.mostrarError = true; // Esto hace aparecer la alerta roja en el HTML
    }
  }
}
