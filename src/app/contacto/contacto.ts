import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contacto',
  imports: [ FormsModule,CommonModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {
  nombre:string="";
  correo:string="";
  asunto:string="";
  mensaje:string="";
  conLista:any[]=[];
  guardar(){
    const nuevoCont={
      nombre:this.nombre,
      correo:this.correo,
      asunto:this.asunto,
      mensaje:this.mensaje
    }
    this.conLista.push(nuevoCont)
    console.log(this.conLista)
    
  }
  cancelar(){
    this.nombre="";
  }
}
