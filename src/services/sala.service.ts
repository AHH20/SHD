import { Injectable } from '@angular/core';
import { SalaReunion } from '../app/models/sala-reunion.model';
import { Reserva } from '../app/models/reserva.model';

@Injectable({
  providedIn: 'root',
})
export class SalaService {
  private salas: SalaReunion[] = [
    new SalaReunion(1, 'Sala A', 10, 'Piso 1', true, false),
    new SalaReunion(2, 'Sala B', 20, 'Piso 2', true, false),
    new SalaReunion(3, 'Sala C', 5, 'Piso 1', false, true), // en mantenimiento
  ];

  private reservas: Reserva[] = [];

  getSalas(): SalaReunion[] {
    return this.salas;
  }

  getReservas(): Reserva[] {
    return this.reservas;
  }

  agregarReserva(reserva: Reserva): void {
    // Verificar conflictos con reservas existentes
    for (const r of this.reservas) {
      if (reserva.conflictoCon(r)) {
        throw new Error('Conflicto de horario: La sala ya está reservada en ese horario.');
      }
    }
    this.reservas.push(reserva);
  }

  // Método para crear reserva con validaciones
  crearReserva(idReserva: number, nombreUsuario: string, sala: SalaReunion, fecha: string, horaInicio: string, horaFin: string): Reserva {
    const nuevaReserva = new Reserva(idReserva, nombreUsuario, sala, fecha, horaInicio, horaFin);
    this.agregarReserva(nuevaReserva);
    return nuevaReserva;
  }

  // Método para cambiar estado de sala
  cambiarEstadoSala(sala: SalaReunion, enMantenimiento: boolean): void {
    sala.setEnMantenimiento(enMantenimiento);
  }

  // Método para agregar una nueva sala
  agregarSala(sala: SalaReunion): void {
    this.salas.push(sala);
  }
}