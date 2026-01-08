import type { InitBriefProjectDto, InitialClientDto } from '.'
export interface DashboardFilterDto {
  clientName: {
    value: InitialClientDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  projectName: {
    value: InitBriefProjectDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}
export interface ResourceAllocationDataDto {
  clientCount: number[]
  clientNames: string[]
}
export interface ResourceUtilizationDataDto {
  trackWiseEmpCount: number[]
  trackNames: string[]
}

export interface EmployeeBreakdownDataDto {
  count: number[]
  types: string[]
  type01: EmpBreakdownCountDto
  type02: EmpBreakdownCountDto
  type03: EmpBreakdownCountDto
  type04: EmpBreakdownCountDto
}
export interface TierPhyramidDataDto {
  tier01: TierWiseEmpCountDto
  tier02: TierWiseEmpCountDto
  tier03: TierWiseEmpCountDto
  tier04: TierWiseEmpCountDto
}
export interface ClientWiseEmpCountDto {
  clientId: number
  clientName: string
  count: number
}
export interface EmpBreakdownCountDto {
  type: string
  count: number
}
export interface TrackWiseEmpCountDto {
  trackName: string
  trackId: number
  count: number
}
export interface TierWiseEmpCountDto {
  tierId: number
  tierName: string
  totalCount: number
  designationList: DesignationWiseEmpCountDto[]
}
export interface DesignationWiseEmpCountDto {
  designationName: string
  designationId: number
  count: number
}
export interface DashboardEmpCountParamsDto {
  clientId?: number
  projectId?: number
}

export interface DashboardResourceAllocationDto {
  data: ClientWiseEmpCountDto[]
  isLoading: boolean
  error: string
}
export interface EmpBreakdownDto {
  data: {
    totalEmployees: number
    teamData: EmpBreakdownCountDto[]
  }

  isLoading: boolean
  error: string
}
export interface DashboardUtilizationDto {
  data: TrackWiseEmpCountDto[]
  isLoading: boolean
  error: string
}
export interface TierwiseDataDto {
  data: TierWiseEmpCountDto[]
  isLoading: boolean
  error: string
}
