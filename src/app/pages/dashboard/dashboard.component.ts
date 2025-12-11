import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';

declare var bootstrap: any;

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, RouterLink, RouterOutlet],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
reservaSeleccionada: any = { id: 0, sede: '', fecha: '', hora: '', cliente: '', dni: '', telefono: '', personas: 0 };

  reservas = [
    { id: 1, sede: 'Sede Ica', fecha: '2025-12-15', hora: '20:00', cliente: 'Juan Pérez', dni: '72345678', telefono: '956123456', personas: 4 },
    { id: 2, sede: 'Sede Pisco', fecha: '2025-12-16', hora: '13:30', cliente: 'Maria Gomez', dni: '45678912', telefono: '987654321', personas: 2 },
    { id: 3, sede: 'Sede Ica', fecha: '2025-12-18', hora: '21:00', cliente: 'Carlos Ruiz', dni: '12345678', telefono: '999888777', personas: 10 }
  ];

  // === CALCULOS PARA LAS TARJETAS (KPIs) ===
  get totalReservas() {
    return this.reservas.length;
  }

  get totalPersonas() {
    // Suma el número de personas de todas las reservas
    return this.reservas.reduce((total, reserva) => total + reserva.personas, 0);
  }

  // === FUNCIONES EXISTENTES ===
  abrirModalEditar(reserva: any) {
    this.reservaSeleccionada = { ...reserva };
    const modal = new bootstrap.Modal(document.getElementById('modalEditar'));
    modal.show();
  }

  guardarCambios() {
    const index = this.reservas.findIndex(r => r.id === this.reservaSeleccionada.id);
    if (index !== -1) {
      this.reservas[index] = this.reservaSeleccionada;
      // Cerrar modal
      const modalElement = document.getElementById('modalEditar');
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      modalInstance.hide();
    }
  }

  eliminarReserva(id: number) {
    if (confirm('¿Estás seguro de eliminar esta reserva?')) {
      this.reservas = this.reservas.filter(r => r.id !== id);
    }
  }

  nuevaReserva() {
    alert('Función de agregar pendiente');
  }
}
