/* eslint-disable @typescript-eslint/no-explicit-any */
import type { InitialClientDto, sbuBriefDto, ApplicationDataDto } from '.'

export interface ProposeResourcesListDto {
  userId: number
  empId: string
  userName: string
  isEnable: boolean
  employeeName: string
  designation: string
  designationDisplayName: string
  isRequestResign: boolean
  experience: number | null
  qualification: string | null
  skillAndTech: string | null
  projectList: AllocationDto[]
}
export interface EmployeeDto {
  userId: number
  empId: string
  userName: string
  isEnable: boolean
  employeeName: string
  designation: string
  designationDisplayName: string
  isRequestResign: boolean
  projectList: AllocationDto[]
}
export interface GetEmployeeFilterListParams {
  username?: string
  projectId?: number | null
  sbuId?: number
  clientId?: number
  projectRoleId?: number
  isBillable?: boolean | null
  isCritical?: boolean | null
  type?: string
  requestedDate?: string
  getOnAndBefore?: boolean | null | undefined
  trackId?: number
}

export interface AllocationDto {
  projectId: number
  allocationId: number
  projectName: string
  projectRoleDisplayName: string
  client: string
  projectRoleId: number
  projectRoleName: string
  projectStartDate: Date
  projectEndDate: Date
  allocationPercentage: number
  billingStartDate: Date
  billingEndDate: Date
  isBillable: boolean
  isCritical?: boolean | null
  isConfirmed: boolean
  isAllocate: boolean
}

export interface EmployeeAllocationHistoryDto {
  projectName: number
  projectRoleName: string
  projectStartDate: Date
  projectEndDate: Date
  allocationPercentage: number
  isBillable: boolean
  billingEndDate: Date
  billingStartDate: Date
  isAllocate: boolean
  isConfirmed: boolean
}

export interface UpdateEmployeeAllocationParams {
  userId: number
  projectRoleId?: number
  allocationId: number
  applicationKey: string
  isBillable: boolean
  billingStartDate: string | null
  billingEndDate: string | null
  startDate: string
  endDate: string
  allocationPercentage: number | string
  isCritical?: boolean | null
  isCheck?: boolean
}

export interface UpdateEmployeeAllocationDto {
  isBillable: boolean
  startDate: string
  endDate: string
  billingStartDate: string
  billingEndDate: string
  projectId: number
  allocationPercentage: number | string
  projectRoleId: number
  isCritical?: boolean | null
}

export interface AllocateEmployeeParams {
  username: string | undefined
  allocationPercentage: number | string
  isBillable: boolean
  billingStartDate?: string | null
  billingEndDate?: string | null
  applicationKey: string
  startDate: string
  endDate: string
  userEntitilementId: number
  projectRoleId: number
  isCritical?: boolean | null
  isCheck?: boolean
}
export interface AllocateEmployeeDto {
  username: string
  allocationPercentage: number
  isBillable: boolean
  applicationKey: string
  startData: Date | null
  endDate: Date | null
  teamId: number
  projectRoleId: number
  isCritical?: boolean | null
}

export interface DeallocateEmployeeParams {
  userId: number
  allocationId: number
  isConfirmed: boolean
  applicationKey: string
}

export interface FilterAllocationDto {
  userId: number
  projectId: number
  projectRoleId: number
  isBillable: boolean
}

export interface EmployeeAllocationHistoryParams {
  username: string
  getDeallocatedTeams: boolean
  getDisabled: boolean
}
export interface EmployeeDetailsSto {
  applications: string
  getDeallocatedTeams: boolean
  getDisabled: boolean
}
export interface EmployeeDetailsParams {
  getAll?: boolean
  username: string
  getDisabledUsers?: string
}
export interface ProjectListParams {
  isBrief: boolean
}
export interface CreateNewAllocationForm {
  userId: {
    error: boolean
  }
  projectId: {
    error: boolean
  }
  projectRoleId: {
    error: boolean
  }
}
export interface ProjectDetail {
  projectList: Array<string>
  projectRoleList: Array<string>
  totalAllocation: number
}
export interface EmployeeDetailsDto {
  userId: number
  username: string
  firstName: string
  lastName: string
  isEnabled: boolean
  isSuperAdmin: boolean
  joinDate: string
  terminationDate: string
  birthday: string
  employeeNumber: string
  projectList: Array<any>
  designation: string
  applications: ApplicationDataDto[]
}

export interface InitProjectRoleDto {
  projectRoleId: number
  projectRoleName: string
  projectRoleDisplayName?: string
}
export interface InitBriefEmployeeDto {
  id: number
  name: string
  username?: string
}
export interface InitBriefProjectDto {
  id: number
  name: string
}
export interface InitBriefProjectRoleDto {
  id: number
  name: string
  roleName: string
}
export interface InitEmployeeDto {
  userId: number
  firstName: string
  lastName: string
  username: string
  isEnabled: boolean
  designation: string
}
export interface EmployeeEntryFormDto {
  employeeName?: {
    value: InitBriefEmployeeDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  sbu: {
    value: sbuBriefDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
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
  projectRoleName: {
    value: InitBriefProjectRoleDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  startDate: {
    value: Date | null
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  endDate: {
    value: Date | null
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  allocationPercentage: {
    value: number
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  isBillable: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  billingStartDate?: {
    value: Date | null | undefined
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  billingEndDate?: {
    value: Date | null | undefined
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  isCritical?: {
    value: boolean | null
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}
export interface EmployeeEditFormDto {
  projectRoleDisplayName: {
    value: InitBriefProjectRoleDto
    validator?: string
    isRequired?: boolean
    error?: string | null
  }
  startDate: {
    value: Date | null
    validator?: string
    isRequired?: boolean
    error?: string | null
  }
  endDate: {
    value: Date | null
    validator?: string
    isRequired?: boolean
    error?: string | null
  }
  allocationPercentage: {
    value: number | string
    validator?: string
    isRequired?: boolean
    error?: string | null
  }
  isBillable: {
    value: string
    validator?: string
    isRequired?: boolean
    error?: string | null
  }
  billingStartDate?: {
    value: Date | null | undefined
    validator?: string
    isRequired?: boolean
    error?: string | null
  }
  billingEndDate?: {
    value: Date | null | undefined
    validator?: string
    isRequired?: boolean
    error?: string | null
  }
  isCritical?: {
    value: string | null
    validator?: string
    isRequired?: boolean
    error?: string | null
  }
  projectId: {
    value: number
    validator?: string
    isRequired?: boolean
    error?: string | null
  }
}
export interface EmployeeFilterFormDto {
  sbu: {
    value: sbuBriefDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  employeeName: {
    value: InitBriefEmployeeDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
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
  projectRoleName: {
    value: InitBriefProjectRoleDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }

  isBillable: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  isCritical: {
    value: string | null
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  allocationType: {
    value: AllocationTypeDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  requestedDate: {
    value: Date | null | undefined
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}
export interface DefaultProjectDto {
  projectName: string
  projectRoleName: string
  projectStartDate: string
  projectEndDate: string
  allocationPercentage: number
  isDefault: boolean
}
export interface BreadCrubDto {
  id: number
  title: string
  path: string
}
export interface AllocationTypeDto {
  id: number
  name: string
  displayName: string
}

export interface AllocationCommentParamsDto {
  allocationId: number
  comment?: string
}

export interface AllocationCommentDto {
  id: number
  allocationId: number
  comment: string
  createdBy: string
  createdAt: Date
}

export interface AllocationCommentFormDto {
  comment: {
    value: string
    validator?: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}

export interface ResignationDetailsParamDto {
  username: string
}

export interface ResignationCommentsDto {
  commentId: number
  // eslint-disable-next-line camelcase
  resignation_id: number
  comment: string
  createdAt: Date
  createdBy: string
}

export interface ResingationDetailsDto {
  resignationId: number
  userId: number
  statusId: number
  statusName: string
  resignationGivenDate: Date
  resignationDate: Date
  createdAt: Date
  createdBy: string
  modifiedAt: string
  modifiedBy: string
  comments: ResignationCommentsDto[]
}

export interface ResignationCommentParamsDto {
  comment: string
}

export interface ResignationCommentFormDto {
  resignationComment: {
    value: string
    validator?: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}
