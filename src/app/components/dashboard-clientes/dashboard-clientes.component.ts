import { Component, inject, ViewChild, ElementRef } from '@angular/core';
import { DataTableComponent, TableAction, TableColumn } from "../data-table/data-table.component";
import { ClienteService } from '../../service/cliente.service';
import { Cliente } from '../../model/cliente.model';
import { FormsModule } from '@angular/forms';

declare var bootstrap : any;

@Component({
  selector: 'app-dashboard-clientes',
  imports: [DataTableComponent, FormsModule],
  templateUrl: './dashboard-clientes.component.html',
  styleUrl: './dashboard-clientes.component.css'
})
export class DashboardClientesComponent {

  private clienteService = inject(ClienteService);
  registroSeleccionado : any = {};

  abrirModalEditar(registro : any) {
    this.registroSeleccionado = { ...registro };

    const modalElement = document.getElementById('modalEdicion');
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
  }

  guardarCambios() {
    const index = this.clientes.findIndex(c => c.id === this.registroSeleccionado.id);

    if(index !== -1) {
      this.clientes[index] = this.registroSeleccionado;

      console.log(this.clientes[index]);
      this.clienteService.updateCliente(this.clientes[index].id, this.clientes[index]).subscribe();

      this.clientes = { ...this.clientes };
    }

    alert('Registro Actualizado');
  }


  columnas : TableColumn[] = [
    {header: 'N° Documento', field: 'id', type: 'text', editable: true},
    {header: 'Nombres', field: 'nombre', type: 'text', editable: true},
    {header: 'Apellidos', field: 'apellido', type: 'text', editable: true},
    {header: 'Email', field: 'email', type: 'email', editable: true},
    {header: 'N° Celular', field: 'celular', type: 'contact', editable: true},
    {header: 'Acciones', field: 'actions', type: 'actions'},
  ];

  botones : TableAction[] = [
    {action: 'edit', icon: 'bi bi-pencil-square', class: 'btn-light text-primary'},
    {action: 'delete', icon: 'bi bi-trash-fill', class: 'btn-light text-danger'}
  ];

  clientes : Cliente[] = [];

  ngOnInit() {
    this.getClientes();
  }

  getClientes() {
    this.clienteService.getClientes().subscribe({
      next: data => this.clientes = data,
      error: e => console.error('Error:' + e)
    });
  }

  onTableAction(event : {action: String, row: any}) {
      if(event.action == 'edit') this.abrirModalEditar(event.row);
      if(event.action == 'delete') console.log('Eliminando', event.row.id);
  }
}
