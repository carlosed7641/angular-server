import { AfterContentChecked, Directive, ElementRef, inject, Input, OnInit } from '@angular/core';
import { Status } from '../interfaces/character.interface';

@Directive({
  selector: '[characterStatus]'
})
export class CharacterStatusDirective implements AfterContentChecked {

  private el = inject(ElementRef)

  @Input({ required: true})
  public characterStatus!: string

  ngAfterContentChecked() {

    switch(this.characterStatus.toLowerCase()) {
      case Status.alive:
        this.el.nativeElement.className = 'text-green-600'
        break
      case Status.dead:
        this.el.nativeElement.className = 'text-red-600'
        break
      default:
        this.el.nativeElement.className = 'text-gray-600'
    }
  }

}
