import { Component, inject } from '@angular/core';
import { DataTableComponent, TableAction, TableColumn } from '../data-table/data-table.component';
import { ReservacionService } from '../../service/reservacion.service';
import { Reservacion } from '../../model/reservacion.model';
import { FormsModule } from '@angular/forms';

declare var bootstrap : any;
@Component({
  selector: 'app-dashboard-reservas',
  imports: [DataTableComponent, FormsModule],
  templateUrl: './dashboard-reservas.component.html',
  styleUrl: './dashboard-reservas.component.css'
})
export class DashboardReservasComponent {
  private reservasService = inject(ReservacionService);
  registroSeleccionado : any = {};

  abrirModalEditar(registro : any) {
    this.registroSeleccionado = { ...registro };

    const modalElement = document.getElementById('modalEdicion');
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
  }

  guardarCambios() {
    const index = this.reservas.findIndex(c => c.id === this.registroSeleccionado.id);

    if(index !== -1) {
      this.reservas[index] = this.registroSeleccionado;

      const idReserva = this.reservas[index].id || 2;
      this.reservasService.updateReservacion(idReserva, this.reservas[index]).subscribe();

      this.reservas = { ...this.reservas };
    }

    alert('Registro Actualizado');
  }


  columnas : TableColumn[] = [
    {header: 'ID', field: 'id', type: 'double-line'},
    {header: 'ID Cliente', field: 'idCliente', type: 'text', align: 'center'},
    {header: 'Sede', field: 'sede', type: 'badge', align: 'center', editable: true},
    {header: 'Estado', field: 'estado', type: 'text', align: 'center', editable: true},
    {header: 'Fecha', field: 'fecha', type: 'date', align: 'center', editable: true},
    {header: 'Hora', field: 'hora', type: 'text', align: 'center', editable: true},
    {header: 'N° Personas', field: 'nroPersonas', type: 'number', align: 'center', editable: true},
    {header: 'Acciones', field: 'actions', type: 'actions', align: 'right'},
  ];


  botones : TableAction[] = [
    {action: 'edit', icon: 'bi bi-pencil-square', class: 'btn-light text-primary'},
    {action: 'delete', icon: 'bi bi-trash-fill', class: 'btn-light text-danger'}
  ];

  reservas : Reservacion[] = [];

  ngOnInit() {
    this.getReservas();
  }

  getReservas() {
    this.reservasService.getReservaciones().subscribe({
      next: data => this.reservas = data,
      error: e => console.error('Error: ' + e)
    });
  }

  onTableAction(event : {action: String, row: any}) {
      if(event.action == 'edit') this.abrirModalEditar(event.row);
      if(event.action == 'delete') console.log('Eliminando', event.row.id);
  }
}
