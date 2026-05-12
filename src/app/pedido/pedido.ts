import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pedido',
  imports: [FormsModule,CommonModule],
  templateUrl: './pedido.html',
  styleUrl: './pedido.css',
})
export class Pedido {
  cliente:string="";
  producto:string="";
  cantidad:number=0;
  direccione:string="";
  pedLista:any[]=[];
  guardar(){
    const nuevoPed={
      cliente:this.cliente,
      producto:this.producto,
      cantidad:this.cantidad,
      direccione:this.direccione
    }
    this.pedLista.push(nuevoPed)
    console.log(this.pedLista)
  }
  cancelar(){
    this.cliente="";
  }
}
