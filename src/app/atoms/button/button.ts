import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  templateUrl: './button.html',
  styleUrls: ['./button.scss']
})
export class ButtonComponent {
  variant = input<'primary' | 'danger' | 'secondary'>('primary');
  type = input<'button' | 'submit'>('button');
  disabled = input<boolean>(false);
  onClick = output<Event>();
}