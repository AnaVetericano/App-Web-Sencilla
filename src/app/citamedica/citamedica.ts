import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-citamedica',
  imports: [ FormsModule,CommonModule],
  templateUrl: './citamedica.html',
  styleUrl: './citamedica.css',
})
export class Citamedica {
  nombre:string="";
  apellido:string="";
  correo:string="";
  telefono:number=0;
  ciLista:any[]=[];
  guardar(){
    const nuevaCi={
    nombre:this.nombre,
    apellido:this.apellido,
    correo:this.correo,
    telefono:this.telefono
    }
    this.ciLista.push(nuevaCi)
    console.log(this.ciLista)
  }
  cancelar(){
    this.nombre="";
  }
  }


