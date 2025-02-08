import { Component, input } from '@angular/core';
import { Character } from '../../interfaces/character.interface';
import { CharacterComponent } from '../character/character.component';

@Component({
  selector: 'grid-characters',
  imports: [CharacterComponent],
  templateUrl: './grid-characters.component.html',
  styles: ``
})
export class GridCharactersComponent {
  characters = input.required<Character[]>()
}
