import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from './users-service';
import { Observable } from 'rxjs';

export interface Post{
  id: number;
  userId:number;
  title: string;
  content: string;
}
@Injectable({
  providedIn: 'root'
})
export class PostsService {
  private http = inject(HttpClient);

 getAll():Observable<Post[]>{
  return this.http.get<Post[]>('http://localhost:3000/posts')
 }
 getByUserId(id:number):Observable<Post[]>{
  return this.http.get<Post[]>(`http://localhost:3000/posts?userId=${id}`);

 }

}
