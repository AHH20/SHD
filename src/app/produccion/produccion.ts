import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrdenService } from '../../services/orden.service';
import { OrdenProduccion } from '../models/orden-produccion.model';

@Component({
  selector: 'app-produccion',
  imports: [CommonModule, FormsModule],
  templateUrl: './produccion.html',
  styleUrl: './produccion.css',
})
export class ProduccionComponent {
  ordenes: OrdenProduccion[] = [];
  nuevaCantidad = 0;

  constructor(private ordenService: OrdenService) {
    this.ordenes = this.ordenService.getOrdenes();
  }

  iniciar(orden: OrdenProduccion) {
    orden.mensaje = '';
    try {
      this.ordenService.iniciarOrden(orden);
      orden.mensaje = 'Orden iniciada correctamente';
    } catch (error: any) {
      orden.mensaje = error.message;
    }
  }

  finalizar(orden: OrdenProduccion) {
    orden.mensaje = '';
    try {
      this.ordenService.finalizarOrden(orden);
      orden.mensaje = 'Orden finalizada correctamente';
    } catch (error: any) {
      orden.mensaje = error.message;
    }
  }

  actualizarCantidad(orden: OrdenProduccion) {
    orden.cantidad = this.nuevaCantidad;
  }
}
