import { Component,inject,OnInit } from '@angular/core';
import { UsersService,User} from '../users-service';
import{toSignal} from '@angular/core/rxjs-interop'
import { UserCardComponent } from '../user-card-component/user-card-component';
import { log } from 'console';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [UserCardComponent],
  templateUrl: './users-page.html',
  styleUrl: './users-page.css'
})
export class UsersPage{
  private route = inject(ActivatedRoute)
  private usersService = inject (UsersService);
  listaUsuario = toSignal<User[]>(this.usersService.list());

  private id = Number(this.route.snapshot.paramMap.get('id'));

  onUserSelected(u:User){
    console.log('Seleccionaste: ', u);
  }
}
