import { Component, OnInit, inject, computed, signal } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Observable, of, forkJoin } from 'rxjs';
import { PlatilloService } from '../../service/platillo.service';
import { CategoriaService } from '../../service/categoria.service';
import { ReservacionService } from '../../service/reservacion.service';
import { PagoService } from '../../service/pago.service';
import { Categoria } from '../../model/categoria.model';
import { Platillo } from '../../model/platillo.model';
import { DetalleReservacion } from '../../model/detalleReservacion.model';
import { Cliente } from '../../model/cliente.model';
import { Reservacion } from '../../model/reservacion.model';
import { Pago } from '../../model/pago.model';
import { ClienteService } from '../../service/cliente.service';
import { DetalleReservacionService } from '../../service/detalle-reservacion.service';

@Component({
  selector: 'app-reserva-wizard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './nueva-reserva.component.html',
  styleUrl: './nueva-reserva.component.css'
})
export class NuevaReservaComponent implements OnInit {
  // INYECCIÓN DE DEPENDENCIAS
  private fb = inject(FormBuilder);
  private platilloService = inject(PlatilloService);
  private categoriaService = inject(CategoriaService);
  private reservacionService = inject(ReservacionService);
  private pagoService = inject(PagoService);
  private clienteService = inject(ClienteService);
  private detalleService = inject(DetalleReservacionService);

  // ESTADO (Signals)
  step = signal<number>(1);
  categorias = signal<Categoria[]>([]);
  platillos = signal<Platillo[]>([]);
  
  // CARRITO: La fuente de verdad son los Detalles de Reserva
  carrito = signal<DetalleReservacion[]>([]);

  // DATOS LOCALES (SEDES) - Como array dentro de la clase
  sedesLocales = [
    { id: 'ica', nombre: 'Sede Ica' },
    { id: 'pisco', nombre: 'Sede Pisco' }
  ];

  // FORMULARIOS
  reservaForm: FormGroup;
  pagoForm: FormGroup;
  minDate: string = '';

  constructor() {
    this.reservaForm = this.fb.group({
      sedeId: ['', Validators.required],
      fecha: ['', Validators.required],
      hora: ['', [Validators.required, this.validarHorario]],
      nroPersonas: [2, [Validators.required, Validators.min(1)]],
      clienteId: ['', Validators.required],
      clienteNombre: ['', Validators.required],
      clienteApellido: ['', Validators.required],
      clienteEmail: ['', [Validators.required, Validators.email]],
      clienteTelefono: ['', Validators.required]
    });

    this.pagoForm = this.fb.group({
      numeroTarjeta: ['', [Validators.required, Validators.minLength(16)]]
    });

    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }

  ngOnInit(): void {
    forkJoin({
      cats: this.categoriaService.getCategorias(),
      plats: this.platilloService.getPlatillos()
    }).subscribe(({ cats, plats }) => {
      this.categorias.set(cats);
      this.platillos.set(plats);
    });
  }

  // --- Lógica del Carrito (Usando DetalleReservacion) ---

  getCantidad(platilloId: number): number {
    const item = this.carrito().find(d => d.idPlatillo === platilloId);
    return item ? item.cantidad : 0;
  }

  modificarCantidad(platilloId: number, delta: number) {
    // Clonamos el array actual para inmutabilidad
    const currentCart = [...this.carrito()];
    const index = currentCart.findIndex(d => d.idPlatillo === platilloId);

    if (index !== -1) {
        // El item ya existe, actualizamos cantidad
        const newQty = currentCart[index].cantidad + delta;
        if (newQty <= 0) {
            currentCart.splice(index, 1); // Remover si 0
        } else {
            // Actualizamos la referencia del objeto detalle
            currentCart[index] = { ...currentCart[index], cantidad: newQty };
        }
    } else if (delta > 0) {
        // Nuevo item
        currentCart.push({
            idReservacion: 0, // Se asigna al crear
            idPlatillo: platilloId,
            cantidad: delta
        });
    }
    
    this.carrito.set(currentCart);
  }

  // Computed value para el total
  totalPedido = computed(() => {
    return this.carrito().reduce((acc, detalle) => {
      const plato = this.platillos().find(p => p.id === detalle.idPlatillo);
      return acc + (plato ? plato.precio * detalle.cantidad : 0);
    }, 0);
  });

  getPlatillosPorCategoria(catId: number): Platillo[] {
    return this.platillos().filter(p => p.idCategoria === catId);
  }

  // Helpers para la vista
  getNombrePlatillo(id: number): string {
    return this.platillos().find(p => p.id === id)?.nombre || 'Desconocido';
  }

  getSubtotal(detalle: DetalleReservacion): number {
    const plato = this.platillos().find(p => p.id === detalle.idPlatillo);
    return plato ? plato.precio * detalle.cantidad : 0;
  }

  getSedeNombre(id: string): string {
    return this.sedesLocales.find(s => s.id === id)?.nombre || id;
  }

  // --- Validaciones y Navegación ---
  
  validarHorario(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const [h, m] = control.value.split(':').map(Number);
    if (h < 11 || h >= 23) return { horarioInvalido: true };
    return null;
  }

  next() {
    if (this.step() === 1 && this.reservaForm.invalid) {
      this.reservaForm.markAllAsTouched();
      return;
    }
    this.step.update(v => v + 1);
  }

  back() {
    this.step.update(v => v - 1);
  }

  getProgressBarWidth(): string {
      const s = this.step();
      if (s === 1) return '0%';
      if (s === 2) return '50%';
      return '100%';
  }

  // --- Finalización ---

  finalizar() {
    if (this.pagoForm.invalid) return;

    const cliente: Cliente = {
      id: this.reservaForm.value.clienteId,
      nombre: this.reservaForm.value.clienteNombre,
      apellido: this.reservaForm.value.clienteApellido,
      email: this.reservaForm.value.clienteEmail,
      celular: this.reservaForm.value.clienteTelefono
    };

    // Usamos el estado actual del carrito que YA ES DetalleReservacion[]
    const detalles = this.carrito(); 
    const fecha = new Date(this.reservaForm.value.fecha + 'T' + this.reservaForm.value.hora);
    const sedeId = this.reservaForm.value.sedeId; // ID de la sede del array local
    
    const nuevaReservacion : Reservacion = {
      idCliente: cliente.id,
      sede: sedeId,
      fecha: this.reservaForm.value.fecha,
      hora: this.reservaForm.value.hora,
      nroPersonas: this.reservaForm.value.nroPersonas
    }
    console.log(nuevaReservacion.fecha, nuevaReservacion.hora);
    console.log(detalles);
    
    this.clienteService.createCliente(cliente).subscribe(r => {
      
      this.reservacionService.createReservacion(nuevaReservacion)
        .subscribe(res => {
          const pago: Pago = {
            idReservacion: res.id,
            monto: this.totalPedido(),
            metodoPago: 'T',
            estado: 'pagado'
          };
          
          detalles.forEach(detalle => this.detalleService.createDetalle({...detalle, idReservacion: res.id}).subscribe());

          this.pagoService.createPago(pago).subscribe(ok => {
             if(ok) alert('¡Reserva y Pago Exitosos!');
          });
        });
    });

  }
}
