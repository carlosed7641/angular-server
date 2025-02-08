import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'type-tabs',
  imports: [CommonModule],
  templateUrl: './type-tabs.component.html'
})
export class TypeTabsComponent {

  types = input.required<string[]>()
  currentType = input<string>()
  typeChange = output<string>()

  onSelectType(type: string) {
    this.typeChange.emit(type)
  }
}
