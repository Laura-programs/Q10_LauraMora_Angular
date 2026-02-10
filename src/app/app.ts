import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Cabecera } from "./cabecera/cabecera";
import { Pie } from './pie/pie';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Cabecera, Pie],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'quincena10';
}
