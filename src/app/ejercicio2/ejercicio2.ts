import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Post } from '../services/post';

@Component({
  selector: 'app-ejercicio2',
  imports: [ReactiveFormsModule],
  templateUrl: './ejercicio2.html',
  styleUrl: './ejercicio2.css',
})
export class Ejercicio2 {
  formulario = new FormGroup ({
    titulo : new FormControl('', Validators.required),
    contenido : new FormControl('', Validators.required),
    userID : new FormControl('', Validators.required)
  })

  respuesta: any | null;

  constructor(private Post: Post) {}

  enviar() {
    if(this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    } else {
      const nuevoPost = {
        title: this.formulario.value.titulo,
        body: this.formulario.value.contenido,
        userId: this.formulario.value.userID
      }

      this.Post.crearPost(nuevoPost).subscribe(respuesta => {
        this.respuesta = respuesta;
      })
    }
  }
}
