import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CartaComponent } from './pages/carta/carta.component';
import { EstacionComponent } from './pages/estacion/estacion.component';
import { ReservaComponent } from './pages/reserva/reserva.component';
import { NuevaReservaComponent } from './pages/nueva-reserva/nueva-reserva.component';


export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'carta', component: CartaComponent},
    {path: 'estacion', component: EstacionComponent},
    {path: 'reserva', component: ReservaComponent},
    {path: 'nueva-reservacion', component: NuevaReservaComponent}
];
