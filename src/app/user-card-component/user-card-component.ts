import { Component,input, output } from '@angular/core';
import { User } from '../users-service';

@Component({
  selector: 'app-user-card-component',
  imports: [],
  templateUrl: './user-card-component.html',
  styleUrl: './user-card-component.css'
})
export class UserCardComponent {
  user = input.required<User>();
  selected = output<User>();
  
  seleccionarUsuario(){
    this.selected.emit(this.user())
  }
}
