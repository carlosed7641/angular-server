import { Component, inject, input } from '@angular/core';
import { Character } from '../../interfaces/character.interface';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CharacterStatusDirective } from '../../directives/character-status.directive';

@Component({
  selector: 'character',
  imports: [CommonModule, CharacterStatusDirective],
  templateUrl: './character.component.html',
  styles: ``
})
export class CharacterComponent {

  private router = inject(Router)
  public character = input.required<Character>()

  characterId(id: number) {
    this.router.navigate([`/characters/${id}`])
  }
}
