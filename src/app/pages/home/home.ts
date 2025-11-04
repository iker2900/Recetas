import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RecipeService } from '../../core/services/recipe';
import { Recipe } from '../../core/models/recipe.model';
import { RecipeGridComponent } from '../../organisms/recipe-grid/recipe-grid';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RecipeGridComponent, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent {
  private recipeService = inject(RecipeService);
  recipes = this.recipeService.getRecipes();

  deleteRecipe(recipeId: string) {
    if (confirm('¿Estás seguro de que quieres eliminar esta receta?')) {
      this.recipeService.deleteRecipe(recipeId);
    }
  }

  getRecipesByDifficulty(difficulty: string): number {
    return this.recipes().filter((recipe: Recipe) => recipe.difficulty === difficulty).length;
  }
}