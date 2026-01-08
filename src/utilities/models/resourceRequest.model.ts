import type { Moment } from 'moment'
import type {
  sbuBriefDto,
  UserClientHierarchyDto,
  UserClientHierarchyTeamsDto,
  EmployeeDto,
  InitProjectRoleDto,
  ProposeResourcesListDto,
  TrackDto,
} from '.'

export interface FilterFormDto {
  sbu: {
    value: sbuBriefDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  clientName: {
    value: UserClientHierarchyDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  projectName: {
    value: UserClientHierarchyTeamsDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  employeeName: {
    value: EmployeeDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  resourceRequestDeadline: {
    value: Date
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}

export interface FilterDto {
  sbu: {
    value: sbuBriefDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  clientName: {
    value: UserClientHierarchyDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  projectName: {
    value: UserClientHierarchyTeamsDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  status: {
    value: RmStatus
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}

export interface ResourcesFormDto {
  designation: {
    value: InitProjectRoleDto | null
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  user: {
    value: EmployeeDto | null
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  vacancies: {
    value: number
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  deploymentStartDate: {
    value: Date
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  deploymentEndDate: {
    value: Date
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  isDeploymentExtensionConfirm: {
    value: boolean
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  deploymentExtendPeriod: {
    value: number | null
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  JobDescriptionAndRemarks: {
    value: string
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
  allocationPercentage: {
    value: number
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  index: number
}

export interface ResourcesRequestDto {
  sbuId?: {
    value: number
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  clientName: {
    value: UserClientHierarchyDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  projectName: {
    value: UserClientHierarchyTeamsDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  requestType: {
    value: number
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  resourceRequestDeadline: {
    value: Date
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  resources: [
    value: ResourcesFormDto,
    validator: string,
    isRequired: boolean,
    error: string | null,
    disable: boolean,
  ]
}

export interface CreateResourcesRequestDto {
  sbuId: number | null
  clientId: number | null
  clientName: string | null
  projectId: number | null
  projectName: string | null
  requestType: number
  resourceRequestDeadline: string
  resources: ResourcesDto[]
}
export interface ViewResourcesRequestParams {
  sbuId?: number
  clientName?: string
  projectName?: string
  statusId?: number | null
}

export interface ResourcesDto {
  designationId?: number
  noOfVacancies: number
  deploymentStartDate: string
  deploymentEndDate: string
  isDeploymentExtensionConfirm: boolean
  allocationPercentage?: number
  isBillable?: boolean | null
  // resourceRequestDeadline: string,
  deploymentExtendPeriod: number | null
  JobDescriptionAndRemarks: string
  replacementUsername?: string | null
  index?: number
}

export interface ResourceRequest {
  requestId: number
  sbuId: number
  sbuName: string
  clientId: number | null
  clientName: string
  projectId: number | null
  projectName: string
  statusId: number
  statusName: string
  requestType: number
  resourceRequestDeadline: Date
  resourceRequestExtendedDeadline: Date
  createdBy: string
  createdAt: Date
  modifiedBy: string
  modifiedAt: Date
}

export interface UpdateResourcesDto {
  requestId?: number
  resourceRequestId?: number
  isEnabled?: boolean
  noOfVacancies?: number
  deployementStartDate?: string
  deployementEndDate?: string
  allocationPercentage?: number | null
  isBillable?: boolean | null
  isDeployementExtensionConfirm?: boolean
  deploymentExtendPeriod?: number | null
  jobDescriptionAndRemarks?: string
}

export interface ResourceRequestsCommentFormDto {
  comment: {
    value: string
    validator?: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}

export interface UpdateResourcesFormDto {
  vacancies: {
    value: number
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  deploymentStartDate: {
    value: Date
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  deploymentEndDate: {
    value: Date
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  isDeployementExtensionConfirm: {
    value: boolean
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  deploymentExtendPeriod: {
    value: number | null
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  JobDescriptionAndRemarks: {
    value: string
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
  allocationPercentage: {
    value: number
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  isEnabled: {
    value: boolean
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}

export interface UpdateRequestDto {
  requestId?: number
  resourceRequestExtendedDeadline: string
}
export interface ResourceCommentParamsDto {
  requestId?: number
  resourceId?: number
  comment?: string
}

export interface AllResourceCommentDto {
  id?: number
  allocationId?: number
  comment?: string
  createdBy: string
  createdAt: string
}

export interface ResourceActionDto {
  statusId: number
  rejectionNote: string
}

export interface ResourcesStatus {
  id: number
  name: string
}

export interface ResourceRequestFormUpdateDto {
  resourceRequestExtendedDeadline: {
    value: Date | Moment
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  requestId: {
    value: number
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}

export interface ProposeRequestPayloadDto {
  id?: number
  username?: string
  experience?: number | null
  qualification?: string | null
  skillAndTech?: string | null
  leadTime?: number | null
  attachment?: string
}

export interface ProposedResources {
  proposedResourcesId: number
  username: string
  name: string
  designationId: number
  designation: string
  experience: number
  qualification: string
  skillAndTech: string
  leadTime: number
  salaryExpectation: number
  attachment: string
  status: string
  statusId: number
}

export interface ProposeResourceFilter {
  benchResources: {
    value: string | null
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  // nonBillable: {
  //   value: boolean;
  //   validator: string;
  //   isRequired: boolean;
  //   error: string | null;
  //   disable: boolean;
  // };
  sbu: {
    value: sbuBriefDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  clientName: {
    value: UserClientHierarchyDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  projectName: {
    value: UserClientHierarchyTeamsDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  employeeName: {
    value: ProposeResourcesListDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  experience: {
    value: number
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  position: {
    value: InitProjectRoleDto | null
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  track: {
    value: TrackDto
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
}

export interface ConfirmProposedResourcesDto {
  proposeId: number
}

export interface ProposedResourcesActionDto {
  statusId: number
}

export interface RmStatus {
  id: number
  type: number
  name: string
  title: string
}
