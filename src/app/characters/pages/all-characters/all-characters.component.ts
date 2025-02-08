import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Character } from '../../interfaces/character.interface';
import { PageInfoCharacterComponent } from '../../components/page-info-character/page-info-character.component';
import { GridCharactersComponent } from '../../components/grid-characters/grid-characters.component';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';

@Component({
  imports: [CommonModule, PageInfoCharacterComponent, GridCharactersComponent, PaginationComponent],
  templateUrl: './all-characters.component.html',
  styles: ``
})
export default class AllCharactersPage implements OnInit {

  private apiService = inject(ApiService)
  private router = inject(Router)
  private actiivatedRoute = inject(ActivatedRoute)

  public characters: Character[] = []
  public pageNumber = 1
  public total = signal<number>(0)
  public totalPages = signal<number>(1)

  ngOnInit() {
    this.actiivatedRoute.queryParams.subscribe(({ page }) => {
      this.pageNumber = page ? Number(page) : 1
      this.getPaginatedCharacters()
    });
  }

  getPaginatedCharacters() {

    if (this.pageNumber < 1) {
      this.router.navigate(['/'], { replaceUrl: true })
      return
    }

    this.apiService.getAllCharacters(this.pageNumber)
      .pipe(
        catchError(() => {
          this.router.navigate(['/'], { replaceUrl: true })
          return of()
        })
      )
      .subscribe(({ results, info }) => {
        this.characters = results
        this.total.set(info.count)
        this.totalPages.set(info.pages)
      })
  }


  goToPage(page: number) {
    if (page === this.pageNumber || page < 1) return
    this.router.navigate(['/characters/all'], { queryParams: { page } }
    )
  }
}
