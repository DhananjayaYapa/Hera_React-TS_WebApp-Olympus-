/* eslint-disable camelcase */
export interface InitSbuDto {
  sbuId: number
  sbuName: string
  isEnabled: boolean
  sbuDesc: string
}

export interface SbuDto {
  sbuDesc: string
  isEnabled: boolean
  created_by: string
  sbuId: number
  sbuName: string
}

export interface SbuEntryFormDto {
  sbuName: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  sbuDescription: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}
export interface SbuEditEntryFormDto {
  sbuId: {
    value: number
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  sbuName: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  sbuDescription: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  isEnabled: {
    value: boolean
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}

export interface GetSbuListBriefParamDto {
  isBrief: string
}
export interface CreateSbuParamDto {
  sbuName: string
  sbuDesc?: string
}
export interface GetDisabledSbusParamDto {
  getDisabled?: string
  getAll?: boolean
}
export interface UpdateSbuParamDto {
  sbuId: number
  sbuName: string
  sbuDesc?: string
  isEnabled?: boolean
}
