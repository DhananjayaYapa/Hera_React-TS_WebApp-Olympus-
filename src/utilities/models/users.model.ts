import type { EntitlementDto } from './entitlement.models'
import type { FeatureDto } from './feature.models'

export interface GetDisabledUsersParamDto {
  getDisabledUsers?: string
}
export interface UserRoleDto {
  userRoleId: number
  userRoleName: string
  userRoleKey: string
  features: FeatureDto[]
  entitlements: EntitlementDto[]
}
export interface LoggedRoleDto {
  userRoleId: number
  userRoleKey: string
}
export interface GetUserListBriefParamsDto {
  userRoleKey?: string
  ignoreApplication?: boolean
  getAll?: boolean
  getDisabled?: boolean
}
export interface UserProfileDto {
  username: string | null
  userId: number | null
  firstName: string | null
  lastName: string | null
  employeeNumber: string | null
  joinDate: string | null
  confirmationDate: string | null
  designationId: number | null
  designation: string | null
  designationShortForm: string | null
  designationEffectiveFrom: string | null
}
