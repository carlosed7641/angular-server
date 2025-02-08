import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideMenuComponent } from '../../shared/components/side-menu/side-menu.component';

@Component({
  imports: [RouterOutlet, SideMenuComponent],
  templateUrl: './layout.component.html',
  styles: ``
})
export class LayoutComponent {

}
