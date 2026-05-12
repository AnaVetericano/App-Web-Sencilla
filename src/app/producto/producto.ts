import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-producto',
  imports: [FormsModule,CommonModule],
  templateUrl: './producto.html',
  styleUrl: './producto.css',
})
export class Producto {
  nombrep:string="";
  precio:number=0;
  cantidad:number=0;
  categoria:string="";
  proLista:any[]=[];
  guardar(){
    const nuevoPro={
      nombrep:this.nombrep,
      precio:this.precio,
      cantidad:this.cantidad,
      categoria:this.categoria
    }
    this.proLista.push(nuevoPro)
    console.log(this.precio)
  }
  cancelar(){
    this.nombrep="";
  }
}
