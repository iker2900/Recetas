import { Component, output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../atoms/button/button';
import { CardComponent } from '../../atoms/card/card';

@Component({
  selector: 'app-recipe-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent, CardComponent],
  templateUrl: './recipe-form.html',
  styleUrls: ['./recipe-form.scss']
})
export class RecipeFormComponent {
  recipeAdded = output<any>();
  
  recipeForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.recipeForm = this.fb.group({
      title: ['', Validators.required],
      image: ['', Validators.required],
      ingredientsText: ['', Validators.required],
      cookingTime: [30, [Validators.required, Validators.min(1)]],
      difficulty: ['Fácil', Validators.required],
      instructions: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.recipeForm.valid) {
      const formValue = this.recipeForm.value;
      const newRecipe = {
        title: formValue.title,
        image: formValue.image,
        ingredients: formValue.ingredientsText.split('\n').filter((ing: string) => ing.trim()),
        cookingTime: formValue.cookingTime,
        difficulty: formValue.difficulty,
        instructions: formValue.instructions
      };
      
      this.recipeAdded.emit(newRecipe);
      this.recipeForm.reset({
        cookingTime: 30,
        difficulty: 'Fácil'
      });
    }
  }
}