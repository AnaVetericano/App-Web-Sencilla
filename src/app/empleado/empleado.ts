import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empleado',
  imports: [FormsModule,CommonModule],
  templateUrl: './empleado.html',
  styleUrl: './empleado.css',
})
export class Empleado {
  nombre:string="";
  documento:number=0;
  cargo:string="";
  salario:number=0;
  empLista:any[]=[];
  guardar(){
    const nuevoEmp={
    nombre:this.nombre,
    documento:this.documento,
    cargo:this.cargo,
    salario:this.salario
  }
  this.empLista.push(nuevoEmp)
  console.log(this.empLista)
}
cancelar(){
  this.nombre="";
}
}
