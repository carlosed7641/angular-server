import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Character, Gender, Status, ValidTypes } from '../../interfaces/character.interface';
import { PageInfoCharacterComponent } from '../../components/page-info-character/page-info-character.component';
import { GridCharactersComponent } from '../../components/grid-characters/grid-characters.component';
import { TypeTabsComponent } from '../../components/type-tabs/type-tabs.component';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';

@Component({
  imports: [CommonModule, PageInfoCharacterComponent, GridCharactersComponent, TypeTabsComponent, PaginationComponent],
  templateUrl: './by-type.component.html'
})
export default class ByTypePage implements OnInit {

  // Dependecies
  private apiService = inject(ApiService)
  private activedRoute = inject(ActivatedRoute)
  private router = inject(Router)
  // Attributes
  public characters: Character[] = []
  public pageNumber = 1
  public total = signal<number>(0)
  public totalPages = signal<number>(1)
  public type!: ValidTypes
  public selectedTypeValue!: Gender | Status
  public typeValues!: Gender[] | Status[]
  public title = ``

  ngOnInit() {

    this.activedRoute.queryParams.subscribe(({ status, gender, page }) => {

      this.activedRoute.url.pipe(map(r => r[0])).
        subscribe(
          ({ path }) => {

            const formatedPath = path.split('-')[1].toLocaleLowerCase()
            const validTypes = Object.values(ValidTypes) as string[]

            if (validTypes.includes(formatedPath)) {

              if (!this.type && !this.typeValues && !this.selectedTypeValue) {

                this.type = formatedPath as ValidTypes // status || alive
                this.title = `Characters by ${this.type}`

                const enumMap: Record<ValidTypes, typeof Gender | typeof Status> = {
                  [ValidTypes.gender]: Gender,
                  [ValidTypes.status]: Status
                } // { gender: { male: 'male', female: 'female'}, {...}}

                const selectedEnum = enumMap[this.type] // { male: 'male', female: 'female'}
                this.typeValues = Object.values(selectedEnum) // ['male'. 'female']

                // this.selectedTypeValue = localStorage.getItem(`${this.type}`) as Gender | Status ?? this.typeValues[0]
                this.selectedTypeValue = this.typeValues[0]
              }

              if (status && this.type === ValidTypes.status) {
                this.selectedTypeValue = status
                this.pageNumber = Number(page) || 1
              }

              if (gender && this.type === ValidTypes.gender) {
                this.selectedTypeValue = gender
                this.pageNumber = Number(page) || 1
              }

              this.getCharactersByType()
              return
            }

            this.router.navigate(['/'])
          }
        )
    });
  }

  getCharactersByType() {

    const redirect = () => {
      const route = this.router.url.split('?')[0]
      this.router.navigate([route], {
        replaceUrl: true, queryParams: {
          [this.type]: this.selectedTypeValue
        }
      })
    }

    if (this.pageNumber < 1) {
      redirect()
      return
    }

    this.apiService.getCharactersByType(this.type, this.selectedTypeValue, this.pageNumber)
      .pipe(
        catchError(() => {
          redirect()
          return of()
        })
      )
      .subscribe(({ results, info }) => {
        this.characters = results
        this.total.set(info.count)
        this.totalPages.set(info.pages)
      })
  }

  onSelectTab(value: string) {
    if (value === this.selectedTypeValue) return
    this.selectedTypeValue = value as Gender | Status
    this.pageNumber = 1
    // localStorage.setItem(`${this.type}`, this.selectedTypeValue)
    const route = this.router.url.split('?')[0]
    this.router.navigate([route], { queryParams: { [this.type]: this.selectedTypeValue } })
  }

  goToPage(page: number) {
    if (page === this.pageNumber || page < 1) return
    const route = this.router.url.split('?')[0]
    this.router.navigate([route], {
      queryParams: {
        [this.type]: this.selectedTypeValue,
        page
      }
    }
    )
  }
}
