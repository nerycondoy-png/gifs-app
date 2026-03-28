import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface menuOptions {
  label: string;
  route: string
  sublabel: string;
  icon: string;
}

@Component({
  selector: 'gifs-side-menu-option',
  imports: [RouterLink],
  templateUrl: './side-menu-option.component.html',
})
export class SideMenuOptionComponent {
  menuOptions: menuOptions[] =[
    {
      label: 'Trending',
      sublabel: 'Gifs Populares',
      route: '/dashboard/trending',
      icon: 'fa-solid fa-chart-line'
    },
    {
      label: 'Buscador',
      sublabel: 'Buscador Gifs',
      route: '/dashboard/search',
      icon: 'fa-solid fa-magnifying-glass'
    },
]
}
