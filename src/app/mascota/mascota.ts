import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mascota',
  imports: [FormsModule,CommonModule],
  templateUrl: './mascota.html',
  styleUrl: './mascota.css',
})
export class Mascota {
  nombrem:string="";
  tipo:string="";
  edad:number=0;
  nombred:string="";
  masLista:any[]=[];
  guardar(){
    const nuevaMas={
      nombrem:this.nombrem,
      tipo:this.tipo,
      edad:this.edad,
      nombred:this.nombred
    }
    this.masLista.push(nuevaMas)
    console.log(this.masLista)
  }
  cancelar(){
    this.nombrem="";
  }
}
