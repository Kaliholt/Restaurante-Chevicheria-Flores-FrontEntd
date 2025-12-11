import { Component, inject } from '@angular/core';
import { PlatilloService } from '../../service/platillo.service';
import { DataTableComponent, TableAction, TableColumn } from '../data-table/data-table.component';
import { Platillo } from '../../model/platillo.model';
import { FormsModule } from '@angular/forms';

declare var bootstrap : any;
@Component({
  selector: 'app-dashboard-platillos',
  imports: [DataTableComponent, FormsModule],
  templateUrl: './dashboard-platillos.component.html',
  styleUrl: './dashboard-platillos.component.css'
})
export class DashboardPlatillosComponent {
  private platilloService = inject(PlatilloService);

  registroSeleccionado : any = {};

  abrirModalEditar(registro : any) {
    this.registroSeleccionado = { ...registro };

    const modalElement = document.getElementById('modalEdicion');
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
  }

  guardarCambios() {
    const index = this.platillos.findIndex(c => c.id === this.registroSeleccionado.id);

    if(index !== -1) {
      this.platillos[index] = this.registroSeleccionado;

      this.platilloService.updatePlatillo(this.platillos[index].id, this.platillos[index]).subscribe();

      this.platillos = { ...this.platillos };
    }

    alert('Registro Actualizado');
  }

  columnas : TableColumn[] = [
    {header: 'ID', field: 'id', type: 'text'},
    {header: 'ID Categoria', field: 'idCategoria', type: 'text', align: 'center', editable: true},
    {header: 'Nombre', field: 'nombre', type: 'text', align: 'center', editable: true},
    {header: 'Descripcion', field: 'descripcion', type: 'text', align: 'center', editable: true},
    {header: 'Url', field: 'url', type: 'text', align: 'center', editable: true},
    {header: 'Disponible', field: 'estaDisponible', type: 'text', align: 'center', editable: true},
    {header: 'Precio', field: 'precio', type: 'currency', align: 'center', editable: true},
    {header: 'Acciones', field: 'actions', type: 'actions', align: 'right'},
  ];

  botones : TableAction[] = [
    {action: 'edit', icon: 'bi bi-pencil-square', class: 'btn-light text-primary'},
    {action: 'delete', icon: 'bi bi-trash-fill', class: 'btn-light text-danger'}
  ];

  platillos : Platillo[] = [];
  
  ngOnInit() {
    this.getPlatillos();
  }

  getPlatillos() {
    this.platilloService.getPlatillos().subscribe({
      next: data => this.platillos = data,
      error: e => console.log('Error: ' + e)
    });
  }

  onTableAction(event : {action: String, row: any}) {
      if(event.action == 'edit') this.abrirModalEditar(event.row);
      if(event.action == 'delete') console.log('Eliminando', event.row.id);
  }
}
