export interface Reservacion {
    id?: number,
    idCliente: string,
    sede: string,
    nroPersonas: number,
    estado?: string | 'pendiente',
    fecha: string,
    hora: string,
}