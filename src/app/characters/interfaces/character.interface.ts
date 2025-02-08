export interface CharacterResponse {
  info: Info
  results: Character[]
}

export interface Info {
  count: number
  pages: number
  next: string
  prev: null
}

export interface Character {
  id: number
  name: string
  status: string
  species: string
  type: string
  gender: Gender
  origin: Location
  location: Location
  image: string
  episode: string[]
  url: string
  created: Date
}

export interface Location {
  name: string
  url: string
}

export enum Gender {
  male = 'male',
  female = 'female',
  genderless = 'genderless',
  unknown = 'unknown'
}

export enum Status {
  alive = 'alive',
  dead = 'dead',
  unknown = 'unknown'
}

export enum ValidTypes {
  status = 'status',
  gender = 'gender'
}
