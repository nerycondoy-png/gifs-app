import { Component, Input, input } from '@angular/core';
import { GifListItenComponent } from "../gif-list-iten/gif-list-iten.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'gif-list',
  standalone: true,
  imports: [CommonModule, GifListItenComponent],
  templateUrl: './gif-list.component.html',
})
export class GifListComponent {
  @Input() images: string[] = [];
}
