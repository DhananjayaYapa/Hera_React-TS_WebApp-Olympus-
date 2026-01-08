/* eslint-disable camelcase */

export interface InitClientDto {
  id: number
  name: string
}
export interface ClientBriefDto {
  clientId: number
  relId?: number
  clentName: string
}
export interface ClientBriefEditDto {
  clientId: number
  clientName: string
}

export interface ProjectDto {
  teamId: number
  teamName: string
  teamDesc: string
  isEnabled: boolean
  clientName: string
  clientId: number
  applications: [
    {
      applicationId: number
    },
  ]
}

export interface ProjectEntryFormDto {
  projectName: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  clientName: {
    value: InitClientDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  projectDescription: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}
export interface ProjectEditEntryFormDto {
  projectId: {
    value: number
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  projectName: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  clientName: {
    value: InitClientDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  projectDescription: {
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

export interface GetClientListBriefParamDto {
  isBrief: string
  getDisabledClients?: string
}
export interface GetProjectListParamDto {
  getAllAppTeams?: boolean
  getAllTeams?: boolean
  getDisabledTeams?: boolean
}

export interface application {
  applicationKey: string
}
export interface CreateProjectParamDto {
  teamName: string
  isEnabled: boolean
  teamDesc?: string
  clientId: number
  applications: application[]
}
export interface UpdateProjectParamDto {
  teamId: number
  teamName: string
  isEnabled: boolean
  teamDesc?: string
  clientId: number
  applications: application[]
}
export interface AllProjectDetailsDto {
  totalAllocation: number
  projectRoleList: string[]
  projectList: string[]
}
