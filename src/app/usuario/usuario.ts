import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-usuario',
  imports: [FormsModule,CommonModule],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css',
})
export class Usuario {
  nombre:string="";
  apellido:string="";
  correo:string="";
  telefono:number=0;
  usuLista:any[]=[];
  guardar(){
    const nuevoUsu={
      nombre:this.nombre,
      apellido:this.apellido,
      correo:this.correo,
      telefono:this.telefono
    }
    this.usuLista.push(nuevoUsu)
  }
  cancelar(){
    this.nombre="";  }
}
