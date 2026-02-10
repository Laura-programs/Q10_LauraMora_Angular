import { Component, OnInit } from '@angular/core';
import { RickandmortyService } from '../services/rickandmorty.service';

@Component({
  selector: 'app-ejercicio1',
  imports: [],
  templateUrl: './ejercicio1.html',
  styleUrl: './ejercicio1.css',
})
export class Ejercicio1 implements OnInit{
  loading = true;
  error: string | null = null;
  rickData1: any | null;
  rickData2: any | null;
  rickData3: any | null;
  rickData4: any | null;
  rickData5: any | null;

  constructor(private  RickandmortyService:  RickandmortyService) {

  }

  ngOnInit(): void {
    
    this.RickandmortyService.getPersonaje(1).subscribe({
      next: (data => {
        this.rickData1 = data;
        this.loading = false;
      })
    })

    this.RickandmortyService.getPersonaje(2).subscribe({
      next: (data => {
        this.rickData2 = data;
        this.loading = false;
      })
    })

    this.RickandmortyService.getPersonaje(3).subscribe({
      next: (data => {
        this.rickData3 = data;
        this.loading = false;
      })
    })

    this.RickandmortyService.getPersonaje(4).subscribe({
      next: (data => {
        this.rickData4 = data;
        this.loading = false;
      })
    })

    this.RickandmortyService.getPersonaje(5).subscribe({
      next: (data => {
        this.rickData5 = data;
        this.loading = false;
      })
    })
  }
}
