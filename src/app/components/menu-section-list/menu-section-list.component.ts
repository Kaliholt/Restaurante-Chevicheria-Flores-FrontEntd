import { Component, inject } from '@angular/core';
import { Platillo } from '../../model/platillo.model';
import { PlatilloService } from '../../service/platillo.service';
import { Categoria } from '../../model/categoria.model';
import { CategoriaService } from '../../service/categoria.service';

@Component({
  selector: 'app-menu-section-list',
  imports: [],
  templateUrl: './menu-section-list.component.html',
  styleUrl: './menu-section-list.component.css'
})
export class MenuSectionListComponent {
  private platilloService = inject(PlatilloService);
  private categoriaService = inject(CategoriaService);

  categorias : Categoria[] = [];
  platillos : Platillo[] = [];

  bebidas : String[] = ['bebidas de la casa', 'aguas y gaseosas', 'cervezas', 'cócteles y tragos'];

  ngOnInit() : void {
    this.getPlatillos();
    this.getCategorias();
  }

  getPlatillos() {
    this.platilloService.getPlatillos().subscribe({
      next: data => this.platillos = data,
      error: e => console.error(`Error: ${e}`)
    });
  }

  getCategorias() {
    this.categoriaService.getCategorias().subscribe({
      next: data => this.categorias = data,
      error: e => console.error(`Error: ${e}`)
    });
  }
}
