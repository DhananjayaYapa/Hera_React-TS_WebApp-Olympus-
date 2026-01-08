/* eslint-disable camelcase */
export interface InitSupervisorDto {
  teamId: number
  teamName: string
  email: string
  isEnabled: boolean
}

export interface InitSupervisorsDto {
  relId: number
  teamId: number
  teamName: string
  email: string
  isEnabled: boolean
}
export interface SupervisorSearchDto {
  project: {
    value: InitProjectDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}

export interface SupervisorDto {
  teamId: number
  teamName: string
  isEnabled: boolean
  emails: InitSupervisorsDto
}

export interface InitProjectDto {
  teamId: number
  teamName: string
  isEnabled: boolean
}
export interface GetProjectsListParamDto {
  isBrief: string
}
export interface GetSupervisorsListParamDto {
  getDisabledEmails: string
}
export interface SupervisorEntryFormDto {
  supervisorEmail: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  project: {
    value: InitProjectDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}

export interface GetSupervisorListBriefParamDto {
  isBrief: string
}

export interface CreateSupervisorParamDto {
  teamId: number
  emails: [string]
  isEnabled: boolean
}
export interface UnassignSupervisorParamDto {
  data: [
    {
      relId: number
      isEnabled: boolean
    },
  ]
}
