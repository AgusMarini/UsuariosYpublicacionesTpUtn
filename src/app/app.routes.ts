import { Routes } from '@angular/router';
import path from 'path';
import { HomePage } from './home-page/home-page';
import { UsersPage } from './users-page/users-page';
import { PostsService } from './posts-service';

export const routes: Routes = [
    {path: '',component: HomePage},
    {path: 'users',component:UsersPage},
    {path: 'users/:id',component: UsersPage},
    { path: 'users/:userId/posts', component: PostsService },
    { path: 'posts', component: PostsService },   
    {path: '**',redirectTo:''}
];
