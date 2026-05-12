import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-estudiante',
  imports: [FormsModule,CommonModule],
  templateUrl: './estudiante.html',
  styleUrl: './estudiante.css',
})
export class Estudiante {
  nombre:string="";
  edad:number=0;
  programa:string="";
  semestre:number=0;
  estLista:any[]=[];
  guardar(){
    const nuevoEst={
      nombre:this.nombre,
      edad:this.edad,
      programa:this.programa,
      semestre:this.semestre
    }
    this.estLista.push(nuevoEst)
    console.log(this.estLista)
  }
  cancelar(){
    this.nombre="";
  }
}
