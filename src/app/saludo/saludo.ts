import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-saludo',
  imports: [RouterLink],
  templateUrl: './saludo.html',
  styleUrl: './saludo.css',
})
export class Saludo implements OnInit{

  ngOnInit(): void {
    if(localStorage.getItem('saludo')) {
      alert("Bienvenido de vuelta");
    } else {
      alert("Hola, que tal estas?")

      localStorage.setItem('saludo','true');
    }
  }
}
