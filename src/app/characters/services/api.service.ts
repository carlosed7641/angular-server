import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Character, CharacterResponse, Gender, Status, ValidTypes } from '../interfaces/character.interface';

@Injectable({ providedIn: 'root' })
export class ApiService {

  private _baseUrl = environment.baseUrl
  private http = inject(HttpClient)

  getAllCharacters(page?: number): Observable<CharacterResponse> {

    return this.http.get<CharacterResponse>(`${this._baseUrl}/character`, {
      params: {
        page: page ? page : 1
      }
    })
  }

  getCharactersByType(type: ValidTypes, value: Gender | Status, page?: number): Observable<CharacterResponse> {

    return this.http.get<CharacterResponse>(`${this._baseUrl}/character`, {
      params: {
        [type]: value,
        page: page ? page : 1
      }
    })
  }

  getCharacterById(id: string) {
    return this.http.get<Character>(`${this._baseUrl}/character/${id}`)
  }

}
