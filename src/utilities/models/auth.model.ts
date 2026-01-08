import type { ApplicationDto, UserRoleDto } from '.'

export interface AuthStateDto {
  userAuthorizing: {
    isAuthorized: boolean
    isLoading: boolean
    error: string | null
  }
  authorizedUser: {
    data: AuthorizedUserInfo
    isLoading: boolean
    isFetched: boolean
    error: string | null
  }
  authorizedUserRoles: {
    data: UserRoleDto[]
    isLoading: boolean
    isFetched: boolean
    error: string | null
  }
  activeUserRole: {
    data: UserRoleDto
    isLoading: boolean
    isFetched: boolean
    error: string | null
  }
}

export interface AuthorizedUser {
  designation: string
  designationId: string
  firstName: string
  lastName: string
  username: string
  isClient: boolean
  isAuthorized: boolean
  applications: ApplicationDto
  authorizedApps?: Application[]
}
export interface AuthorizedUserInfo {
  designation: string
  designationId: string
  firstName: string
  lastName: string
  username: string
  tag: string
  isAuthorized: boolean
  authorizedApps?: Application[]
}
export interface Application {
  applicationId: number
  applicationName: string
}
export interface AuthorizedUserApps {
  applications: ApplicationDto[]
}
