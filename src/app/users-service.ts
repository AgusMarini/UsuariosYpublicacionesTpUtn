import { HttpClient } from '@angular/common/http';
import { Injectable, inject} from '@angular/core';
import { Observable } from 'rxjs';
export interface User{
  id:number;
  name: string;
  role: string;
}
@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private http = inject (HttpClient);

  list(){
    return this.http.get<User[]>('http://localhost:3000/users');
  }
  
get(id: number) {
  return this.http.get<User>(`http://localhost:3000/users/${id}`);
}

  create(dto: Partial<User>) {
  return this.http.post<User>('http://localhost:3000/users', dto);
}
  
}
