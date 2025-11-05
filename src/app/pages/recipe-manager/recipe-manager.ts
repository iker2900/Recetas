import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { RecipeService } from '../../core/services/recipe';
import { RecipeFormComponent } from '../../molecules/recipe-form/recipe-form';

@Component({
  selector: 'app-recipe-manager',
  standalone: true,
  imports: [RecipeFormComponent],
  templateUrl: './recipe-manager.html',
  styleUrls: ['./recipe-manager.scss']
})
export class RecipeManagerComponent {
  private recipeService = inject(RecipeService);
  private router = inject(Router);

  addRecipe(recipeData: any) {
    this.recipeService.addRecipe(recipeData);
    
    // Mostrar mensaje de éxito y redirigir
    setTimeout(() => {
      alert('¡Receta añadida correctamente! 🎉');
      this.router.navigate(['/']);
    }, 100);
  }
}