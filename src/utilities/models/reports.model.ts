import type {
  InitialClientDto,
  sbuBriefDto,
  AllocationTypeDto,
  InitBriefEmployeeDto,
  InitBriefProjectDto,
  InitBriefProjectRoleDto,
} from '.'

export interface GetReportParamDto {
  username?: string
  projectId?: number
  designationId?: number
  projectRoleId?: number
  clientId?: number
  sbuId?: number
  isBillable?: boolean
  isCritical?: boolean
  type?: string
  getDeallocatedTeams?: boolean
  requestStartDate?: string
  requestEndDate?: string
}
export interface ReportsFilterFormDto {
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
  employeeName: {
    value: InitBriefEmployeeDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  designation: {
    value: InitBriefProjectRoleDto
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
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  // projectStatus: {
  //   value: ProjectStatusDto;
  //   validator: string;
  //   isRequired: boolean;
  //   error: string | null;
  //   disable: boolean;
  // };
  allocationType: {
    value: AllocationTypeDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  projectStart: {
    value: Date | null
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  projectEnd: {
    value: Date | null
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}

export interface ReportsCustomizedTableHeaderDto {
  id: number
  displayName: string
  key: string
}
export interface ReportsTableColumnDto {
  empId: boolean
  empName: boolean
  email: boolean
  designation: boolean
  joinDate: boolean
  // designationEffectiveDate: boolean;
  sbu: boolean
  client: boolean
  project: boolean
  billing: boolean
  critical: boolean
  role: boolean
  billingStart: boolean
  billingEnd: boolean
  allocation: boolean
  startDate: boolean
  endDate: boolean
  projectStatus: boolean
  comments: boolean
}

export interface ReportsTableHeaderDto {
  id: number
  displayName: string
  key: string
  width: number
  header: string
  dataType: string
  style?: { numFmt: string }
}
export interface ReportsTabDto {
  displayName: string
  jsonKey: string
  range: number
}

export interface ReportsDataDto {
  empId: string
  empName: string
  email: string
  designation: string | null
  joinDate: string | null | Date
  projectRoleDisplayName?: string | null
  designationDisplayName?: string | null
  // designationEffectiveDate: string;
  sbu: string | null
  client: string | null
  project: string | null
  billing: string | null
  critical: string | null
  role: string | null
  billingStart: string | null | Date
  billingEnd: string | null | Date
  allocation: number | null
  startDate: string | null | Date
  endDate: string | null | Date
  projectStatus: string | null
  comments: string | null
}

export interface ReportsCellWidthDto {
  wch: number
}

export interface ProjectStatusDto {
  id: number
  name: string
  displayName: string
}

export interface OrgUtilizationFilterFormDto {
  sbu: {
    value: sbuBriefDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  project: {
    value: InitBriefProjectDto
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
}

export interface SbuTeamsDto {
  teamId: number
  teamIsEnabled?: true
  teamName: string
  users?: SbuTeamUsersDto[]
}

export interface SbuTeamUsersDto {
  userId: number
  username: string
  firstName: string
  lastName: string
}

export interface PostOrgUtilParamsDto {
  sbuId?: number
  projectId?: number
  startDate: string
  endDate: string
}

export interface OrgUtilizationReportDto {
  reportId: number
  status: string
  hasReportData: boolean
  createdBy: string
  createdAt: string
  filters: OrgUtilizationReportFiltersDto
}

export interface OrgUtilizationReportFiltersDto {
  startDate: string
  endDate: string
  projectName: string | null
  sbuName: string | null
}

export interface GetOrgUtilizationDLParamsDto {
  id: number
}

export interface OrgUtilizationResponseDto {
  url: string
  expireTime: number
}
