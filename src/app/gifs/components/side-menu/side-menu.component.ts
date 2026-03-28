import { Component } from '@angular/core';
import { SideMenuOptionComponent } from "./side-menu-option/side-menu-option.component";
import { SideMenuHeaderComponent } from "./side-menu-header/side-menu-header.component";


@Component({
  selector: 'gifs-side-menu',
  imports: [SideMenuOptionComponent, SideMenuHeaderComponent],
  templateUrl: './side-menu.component.html',
})
export class SideMenuComponent {}
