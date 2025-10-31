import { Component, input } from '@angular/core';

@Component({
  selector: 'app-title',
  standalone: true,
  templateUrl: './title.html',
  styleUrls: ['./title.scss']
})
export class TitleComponent {
  level = input<'h1' | 'h2' | 'h3' | 'h4'>('h1');
  size = input<'sm' | 'md' | 'lg' | 'xl'>('md');

  getSizeClass() {
    const sizes = {
      sm: 'text-lg fw-semibold',
      md: 'text-xl fw-bold',
      lg: 'text-2xl fw-bold',
      xl: 'text-3xl fw-bold'
    };

    return `text-apple-dark ${sizes[this.size()]}`;
  }
}