import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'gif-list-item',
  standalone: true,
  templateUrl: './gif-list-iten.component.html',
})
export class GifListItenComponent {
  @Input() imageUrl: string = '';
}
