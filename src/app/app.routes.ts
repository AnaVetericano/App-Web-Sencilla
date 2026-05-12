import { Routes } from '@angular/router';
import { Aquiinicialamagia } from './aquiinicialamagia/aquiinicialamagia';
import { Citamedica } from './citamedica/citamedica';
import { Cliente } from './cliente/cliente';
import { Empleado } from './empleado/empleado';
import { Estudiante } from './estudiante/estudiante';
import { Libro } from './libro/libro';
import { Mascota } from './mascota/mascota';
import { Pedido } from './pedido/pedido';
import { Producto } from './producto/producto';
import { Usuario } from './usuario/usuario';
import { Contacto } from './contacto/contacto';

export const routes: Routes = [
    {path:'',component:Aquiinicialamagia},
    {path:'citamedica',component:Citamedica},
    {path:'cliente',component:Cliente},
    {path:'contacto',component:Contacto},
    {path:'empleado',component:Empleado},
    {path:'estudiante',component:Estudiante},
    {path:'libro',component:Libro},
    {path:'mascota',component:Mascota},
    {path:'pedido',component:Pedido},
    {path:'producto',component:Producto},
    {path:'usuario',component:Usuario}
];
