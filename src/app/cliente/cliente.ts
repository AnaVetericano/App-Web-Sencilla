import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-cliente',
  imports: [ FormsModule, CommonModule],
  templateUrl: './cliente.html',
  styleUrl: './cliente.css',
})
export class Cliente {
  nombre:string="";
  cedula:number=0;
  direccion:string="";
  telefono:number=0;
  cliLista:any[]=[];
  guardar(){
    const nuevoCli={
      nombre:this.nombre,
      cedula:this.cedula,
      direccion:this.direccion,
      telefono:this.telefono
    }
    this.cliLista.push(nuevoCli)
    console.log(this.cliLista)
  }
  cancelar(){
    this.nombre="";
  }
}
