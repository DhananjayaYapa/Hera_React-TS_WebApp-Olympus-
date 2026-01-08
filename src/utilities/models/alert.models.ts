import type { AnyAction } from 'redux-saga'

export interface AlertActionDto extends AnyAction {
  type: string
  message: string
  severity: 'error' | 'warning' | 'info' | 'success'
  autoClear?: boolean
  timeout?: number
}

export interface AlertDto {
  message: string
  severity: 'error' | 'warning' | 'info' | 'success'
}
