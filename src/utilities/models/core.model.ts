import type { AuthStateDto } from '.'

export interface ApiResponseDto<T> {
  data: T
  message: string
}

export interface AppStateDto {
  auth: AuthStateDto
  [key: string]: any
}
