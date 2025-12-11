import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface TableColumn {
  header: string;       
  field: string;        
  subField?: string;    
  type: 'text' | 'badge' | 'double-line' | 'contact' | 'actions' | 'number' | 'currency' | 'date' | 'email';
  align?: 'left' | 'center' | 'right';
  width?: string;       
  badgeColorFn?: (value: any) => string
  editable?: boolean;         
  inputType?: 'text' | 'number' | 'date' | 'time' | 'email';
}

export interface TableAction {
  action: string;       
  icon: string;         
  class: string;        
}

@Component({
  selector: 'app-data-table',
  imports: [CommonModule, FormsModule],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.css'
})

export class DataTableComponent {
  @Input() data: any[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() actions: TableAction[] = []; 
  
  @Output() onAction = new EventEmitter<{action: string, row: any}>();

  
  handleAction(action: string, row: any) {
    this.onAction.emit({ action, row });
  }

  getBadgeClass(value: string): string {
    return value === 'Sede Ica' ? 'bg-primary' : 'bg-info text-dark';
  }

  searchText: string = '';
  filteredData: any[] = []; 
  
  listData: any[] = []; 

ngOnChanges(changes: SimpleChanges): void {
  if (changes['data']) {
    
    if (Array.isArray(this.data)) {
      this.listData = [...this.data];
    } 

    else if (this.data && typeof this.data === 'object') {
      this.listData = Object.values(this.data);
    }

    else {
      console.warn('Formato desconocido, se inicia vacío.');
      this.listData = [];
    }

    this.filteredData = [...this.listData];
    this.filterData(); 
  }
}
  
filterData(): void {
    if (!this.searchText) {
      this.filteredData = [...this.listData]; 
      return;
    }

    const searchLower = this.searchText.toLowerCase();

    this.filteredData = this.listData.filter(row => {
      return this.columns.some(col => {
        const cellValue = row[col.field];
        return (cellValue !== null && cellValue !== undefined) 
          ? cellValue.toString().toLowerCase().includes(searchLower)
          : false;
      });
    });
  }
}