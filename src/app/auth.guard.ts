import { inject } from "@angular/core";
import { CanActivateFn, RedirectCommand } from "@angular/router";
import { AuthService } from "./auth.service";
import { Router } from '@angular/router';

export const authGuard : CanActivateFn = () =>{
    const auth = inject(AuthService)
    const router = inject(Router);

    if(auth.isLogged()){
        return true;
    }

    return router.createUrlTree(['/users'])
}