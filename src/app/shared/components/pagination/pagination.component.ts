import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { ChevronComponent } from '../chevron/chevron.component';

@Component({
  selector: 'pagination',
  imports: [CommonModule, ChevronComponent],
  templateUrl: './pagination.component.html',
  styles: ``
})
export class PaginationComponent {

   pageNumber = input.required<number>()
   totalPages = input.required<number>()

   pageChange = output<number>()

   goToPage(page: number) {
    this.pageChange.emit(page)
   }
}
