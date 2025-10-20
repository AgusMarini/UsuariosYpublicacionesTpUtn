import { Injectable,signal } from "@angular/core";

@Injectable({providedIn: 'root'})
export class AuthService{
    isLogged = signal<boolean> (false);
    //cambia el valor entre true y false
    toggle(){
        this.isLogged.update(v => !v)
    }
}