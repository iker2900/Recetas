import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Recipe } from '../../core/models/recipe.model';
import { RecipeCardComponent } from '../../molecules/recipe-card/recipe-card';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-recipe-grid',
  standalone: true,
  imports: [CommonModule, RecipeCardComponent, RouterModule],
  templateUrl: './recipe-grid.html',
  styleUrls: ['./recipe-grid.scss']
})
export class RecipeGridComponent {
  recipes = input.required<Recipe[]>();
  onDelete = output<string>();
  onView = output<string>();

  onViewRecipe(recipeId: string) {
    alert(`Viendo receta: ${recipeId}`);
    this.onView.emit(recipeId);
  }
}