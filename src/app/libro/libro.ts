import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-libro',
  imports: [FormsModule,CommonModule],
  templateUrl: './libro.html',
  styleUrl: './libro.css',
})
export class Libro {
  titulo:string="";
  autor:string="";
  ano:number=0;
  editorial:string="";
  libLista:any[]=[];
  guardar(){
    const nuevoLib={
      titulo:this.titulo,
      autor:this.autor,
      ano:this.ano,
      ditorial:this.editorial
    }
    this.libLista.push(nuevoLib)
    console.log(this.libLista)
  }
  cancelar(){
    this.titulo="";
  }
}
