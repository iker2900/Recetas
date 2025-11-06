import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { RecipeManagerComponent } from './pages/recipe-manager/recipe-manager';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'add', component: RecipeManagerComponent },
  { path: '**', redirectTo: '' } // Ruta por defecto
];