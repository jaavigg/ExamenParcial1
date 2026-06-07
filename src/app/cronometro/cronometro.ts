import { Component } from '@angular/core';
import { Lapso } from '../lapso/lapso';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-cronometro',
  imports: [Lapso, CommonModule, MatButtonModule],
  templateUrl: './cronometro.html',
  styleUrl: './cronometro.css',
})
export class Cronometro {

  contador = 0;

  activo = false;

  lapsos: number[] = [];

  ultimoRecord = 0;

  async play() {
    if (this.activo) return;
    this.activo = true;

    while (this.activo) {
      await new Promise (f => setTimeout(f, 1000));

      if (this.activo) {
        this.contador++;
      }
    }
  }

  pausa () {
    this.activo = false;
  }

  record () {
    const lapso = this.contador - this.ultimoRecord;
    this.lapsos.push(lapso);
    this.ultimoRecord = this.contador;
  }

  formatearTiempo(seg: number): string {
  const horas = Math.floor(seg / 3600);
  const minutos = Math.floor((seg % 3600) / 60);
  const segundos = seg % 60;

  return `${horas}:${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
  }
}




