import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterLink } from '@angular/router';
import { Aquiinicialamagia } from "./aquiinicialamagia/aquiinicialamagia";
import { Citamedica } from "./citamedica/citamedica";
import { Cliente } from "./cliente/cliente";
import { Contacto } from "./contacto/contacto";
import { Empleado } from "./empleado/empleado";
import { Estudiante } from "./estudiante/estudiante";
import { Libro } from "./libro/libro";
import { Mascota } from "./mascota/mascota";
import { Pedido } from "./pedido/pedido";
import { Producto } from "./producto/producto";
import { Usuario } from "./usuario/usuario";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Aquiinicialamagia, Citamedica, Cliente, Contacto, Empleado, Estudiante, Libro, Mascota, Pedido, Producto, Usuario],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AppWebSencilla');
}
