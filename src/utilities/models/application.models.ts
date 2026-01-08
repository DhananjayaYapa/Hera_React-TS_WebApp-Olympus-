import type { UserRoleDto } from '.'

export interface ApplicationDto {
  applicationId: number
  userRoles: UserRoleDto[]
}
export interface ApplicationDataDto {
  applicationId: number
  userRoles: UserRoleDto[]
  applicationName: string
  applicationKey: string
  userAppIsEnabled: number
}
