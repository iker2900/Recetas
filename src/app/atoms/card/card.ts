import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  templateUrl: './card.html',
  styleUrls: ['./card.scss']
})
export class CardComponent {
  padding = input<'none' | 'sm' | 'md' | 'lg'>('md');
}