import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Post {
  private url = "https://jsonplaceholder.typicode.com/posts";

  constructor(private http: HttpClient){}

  crearPost(post: any) {
    return this.http.post(this.url, post);
  }
}
