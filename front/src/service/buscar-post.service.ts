import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post } from '../app/models/post';

@Injectable({
  providedIn: 'root',
})
export class BuscarPostService {
  private readonly url = 'http://localhost:4000/posts';

  constructor(private http: HttpClient) {}

  criarPost(post: Post): Observable<Post> {
    return this.http.post<Post>(this.url, post);
  }

  listarPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.url);
  }

 buscarPorId(id: number | string): Observable<Post> {
  return this.http.get<Post>(`${this.url}/${id}`);
}

 atualizarPost(id: string | number, post: Post): Observable<Post> {
  return this.http.put<Post>(`${this.url}/${id}`, post);
}

 deletarPost(id: string | number): Observable<void> {
  return this.http.delete<void>(`${this.url}/${id}`);
}

}
