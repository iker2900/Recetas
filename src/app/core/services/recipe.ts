import { Injectable, signal } from '@angular/core';
import { Recipe } from '../models/recipe.model';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private recipes = signal<Recipe[]>(this.getInitialRecipes());

  getRecipes() {
    return this.recipes.asReadonly();
  }

  addRecipe(recipe: Omit<Recipe, 'id'>) {
    const newRecipe: Recipe = {
      ...recipe,
      id: Date.now().toString()
    };
    this.recipes.update(current => [...current, newRecipe]);
  }

  deleteRecipe(id: string) {
    this.recipes.update(current => current.filter(recipe => recipe.id !== id));
  }

  private getInitialRecipes(): Recipe[] {
    return [
      {
        id: '1',
        title: 'Ensalada César',
        image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
        ingredients: ['Lechuga romana', 'Pechuga de pollo', 'Queso parmesano', 'Crutones', 'Salsa César', 'Limón'],
        instructions: 'Cocinar el pollo a la plancha y cortar en tiras. Lavar y cortar la lechuga. Mezclar todos los ingredientes en un bol grande. Añadir la salsa César y el jugo de limón. Decorar con crutones y láminas de parmesano.',
        cookingTime: 15,
        difficulty: 'Fácil'
      },
      {
        id: '2',
        title: 'Pasta Carbonara',
        image: 'https://www.foodfromportugal.com/content/uploads/2023/08/bacon-carbonara-10.jpg',
        ingredients: ['400g spaghetti', '200g pancetta', '4 yemas de huevo', '100g queso pecorino', 'Pimienta negra', 'Sal'],
        instructions: 'Cocinar la pasta al dente. Dorar la pancetta en una sartén. Batir las yemas con el queso pecorino. Escurrir la pasta y mezclar con la pancetta caliente. Retirar del fuego y añadir la mezcla de huevo removiendo rápidamente. Servir con pimienta negra recién molida.',
        cookingTime: 20,
        difficulty: 'Medio'
      },
      {
        id: '3',
        title: 'Tortilla de Patatas',
        image: 'https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?w=400',
        ingredients: ['6 huevos', '4 patatas medianas', '1 cebolla grande', 'Aceite de oliva', 'Sal'],
        instructions: 'Pelar y cortar las patatas en rodajas finas. Cortar la cebolla en juliana. Freír las patatas y cebolla en aceite abundante a fuego medio hasta que estén tiernas. Escurrir el exceso de aceite. Batir los huevos con sal y mezclar con las patatas y cebolla. Cuajar la tortilla por ambos lados en una sartén antiadherente.',
        cookingTime: 30,
        difficulty: 'Fácil'
      },
      {
        id: '4',
        title: 'Salmón al Horno',
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
        ingredients: ['4 filetes de salmón', '2 limones', 'Eneldo fresco', 'Aceite de oliva', 'Sal', 'Pimienta'],
        instructions: 'Precalentar el horno a 200°C. Colocar los filetes de salmón en una bandeja de horno. Aliñar con aceite de oliva, sal y pimienta. Cortar un limón en rodajas y colocar sobre el salmón. Espolvorear eneldo fresco. Hornear durante 12-15 minutos. Servir con gajos del limón restante.',
        cookingTime: 20,
        difficulty: 'Fácil'
      }
    ];
  }
}