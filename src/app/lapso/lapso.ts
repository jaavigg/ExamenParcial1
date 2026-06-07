import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-lapso',
  imports: [],
  templateUrl: './lapso.html',
  styleUrl: './lapso.css',
})
export class Lapso {
@Input() segundos = 0;

formatearTiempo(seg: number): string {

  const horas = Math.floor(seg / 3600);
  const minutos = Math.floor((seg % 3600) / 60);
  const segundos = seg % 60;

  return `${horas}:${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
}

}
