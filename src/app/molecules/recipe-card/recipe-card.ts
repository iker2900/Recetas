import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Recipe } from '../../core/models/recipe.model';

@Component({
  selector: 'app-recipe-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recipe-card.html',
  styleUrls: ['./recipe-card.scss']
})
export class RecipeCardComponent {
  recipe = input.required<Recipe>();
  onView = output<string>();
  onDelete = output<string>();

  getDifficultyClass() {
    const difficulty = this.recipe().difficulty;
    return {
      'badge-easy': difficulty === 'Fácil',
      'badge-medium': difficulty === 'Medio',
      'badge-hard': difficulty === 'Difícil'
    };
  }

  getFirstIngredients(count: number): string[] {
    return this.recipe().ingredients.slice(0, count);
  }
}