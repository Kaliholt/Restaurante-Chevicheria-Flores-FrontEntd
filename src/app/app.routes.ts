import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CartaComponent } from './pages/carta/carta.component';
import { EstacionComponent } from './pages/estacion/estacion.component';
import { ReservaComponent } from './pages/reserva/reserva.component';
import { NuevaReservaComponent } from './pages/nueva-reserva/nueva-reserva.component';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component'
import { MainLayoutComponent } from './components/main-layout/main-layout.component';
import { DashboardClientesComponent } from './components/dashboard-clientes/dashboard-clientes.component';
import { DashboardPlatillosComponent } from './components/dashboard-platillos/dashboard-platillos.component';
import { DashboardReservasComponent } from './components/dashboard-reservas/dashboard-reservas.component';

export const routes: Routes = [
    {
        path: '', 
        component: MainLayoutComponent,
        children: [
            {path: '', redirectTo: 'home', pathMatch: 'full'},
            {path: 'home', component: HomeComponent},
            {path: 'carta', component: CartaComponent},
            {path: 'reserva', component: ReservaComponent},
            {path: 'nueva-reservacion', component: NuevaReservaComponent},
        ]
    },
    {path: 'estacion', component: EstacionComponent},
    {path: 'login', component: LoginComponent},
    {
        path: 'dashboard', 
        component: DashboardComponent,
        children: [
            {path: 'clientes', component: DashboardClientesComponent},
            {path: 'reservas', component: DashboardReservasComponent},
            {path: 'platillos', component: DashboardPlatillosComponent},
            {path: '', redirectTo: 'clientes', pathMatch: 'full'}
        ]
    }
];
