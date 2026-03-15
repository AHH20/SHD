import { SalaReunion } from './sala-reunion.model';

export class Reserva {
  mensaje: string = '';

  constructor(
    public idReserva: number,
    public nombreUsuario: string,
    public sala: SalaReunion,
    public fecha: string, // formato YYYY-MM-DD
    public horaInicio: string, // formato HH:MM
    public horaFin: string // formato HH:MM
  ) {
    this.validarReserva();
  }

  // Validaciones y reglas de negocio
  private validarReserva(): void {
    // Regla 1: La hora de inicio debe ser anterior a la de fin
    if (this.horaInicio >= this.horaFin) {
      throw new Error('La hora de inicio debe ser anterior a la hora de fin.');
    }

    // Regla 2: No se permiten reservas fuera del horario laboral (08:00 - 18:00)
    const horaInicioNum = this.convertirHoraANumero(this.horaInicio);
    const horaFinNum = this.convertirHoraANumero(this.horaFin);
    if (horaInicioNum < 8 || horaFinNum > 18) {
      throw new Error('Las reservas solo se permiten entre 08:00 y 18:00.');
    }

    // Regla 3: No se puede registrar una reserva si la sala no está disponible
    if (!this.sala.puedeReservar()) {
      throw new Error('La sala no está disponible para reservas.');
    }
  }

  private convertirHoraANumero(hora: string): number {
    const [horas, minutos] = hora.split(':').map(Number);
    return horas + minutos / 60;
  }

  // Método para verificar si hay conflicto con otra reserva
  conflictoCon(otraReserva: Reserva): boolean {
    if (this.sala.idSala !== otraReserva.sala.idSala || this.fecha !== otraReserva.fecha) {
      return false;
    }
    const inicio1 = this.convertirHoraANumero(this.horaInicio);
    const fin1 = this.convertirHoraANumero(this.horaFin);
    const inicio2 = this.convertirHoraANumero(otraReserva.horaInicio);
    const fin2 = this.convertirHoraANumero(otraReserva.horaFin);
    return !(fin1 <= inicio2 || fin2 <= inicio1);
  }
}