import { Routes } from '@angular/router';
import { Login } from './core/layout/login/login';
import { Register } from './core/layout/register/register';

export const routes: Routes = [
  //Default route
  //{ path: '', redirectTo: 'register', pathMatch: 'full' },

  //Wildcard route
  { path: 'login', component: Login },
  { path: 'register', component: Register }
];
