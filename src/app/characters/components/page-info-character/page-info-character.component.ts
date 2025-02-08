import { Component, input } from '@angular/core';

@Component({
  selector: 'page-info-character',
  imports: [],
  templateUrl: './page-info-character.html',
  styles: ``
})
export class PageInfoCharacterComponent {

   title = input.required<string>()
   total = input.required<number>()
}
