export interface InitialSbuDto {
  sbuId: number
  sbuName: string
}
export interface sbuBriefDto {
  id: number
  name: string
}
export interface InitialClientDto {
  id: number
  name: string
  sbuId: number
  teams?: UserClientHierarchyTeamsDto[]
}
export interface ClientDto {
  clientId: number
  clientName: string
  clientDesc: string
  isEnabled: boolean
  createdBy: string
  sbuId: number
  sbuName: string
}
export interface ClientStatusChangeDto {
  isEnabled: boolean
}
export interface ClientEntryFormDto {
  clientName: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  strategicBusinessUnit: {
    value: sbuBriefDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  clientDescription: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
}

export interface ClientEditEntryFormDto {
  clientId: {
    value: number
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  clientName: {
    value: string
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  strategicBusinessUnit: {
    value: sbuBriefDto
    validator: string
    isRequired: boolean
    error: string | null
    disable: boolean
  }
  clientDescription: {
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

export interface GetClientListParamDto {
  requestedBy: string
}

export interface GetSBUListParamDto {
  isBrief: String
}
export interface CreateClientParamDto {
  clientName: string
  clientDesc?: string
  isEnabled: boolean
  sbuId: number
}
export interface UpdateClientParamDto {
  clientId: number
  clientName: string
  clientDesc?: string
  isEnabled: boolean
  sbuId: number
}
export interface StatusChangeClientParamDto {
  clientId: number
}

export interface GetDisabledClientParamDto {
  getDisabledClients?: string
}
export interface GetClientHierachyParamDto {
  getAll?: boolean
  getDisabled?: boolean
}
export interface AllClientHierachyDto {
  // sbus: InitSbuDto []
  teams: UserClientHierarchyTeamsDto[]
  users: UserClientHierarchyUserDto[]
}
export interface UserClientHierarchyDto {
  sbuId: number
  clientId: number
  clientName: string
  teams?: UserClientHierarchyTeamsDto[]
}

export interface UserClientHierarchyTeamsDto {
  teamId: number
  teamName: string
  users?: UserClientHierarchyUserDto[]
}

export interface UserClientHierarchyUserDto {
  userId: number
  username: string
  firstName: string
  lastName: string
}
