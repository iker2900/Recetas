export interface Recipe {
  id: string;
  title: string;
  image: string;
  ingredients: string[];
  instructions: string;
  cookingTime: number;
  difficulty: 'Fácil' | 'Medio' | 'Difícil';
}