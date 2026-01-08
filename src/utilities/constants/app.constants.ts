import type { AllocationTypeDto } from '../models'
import { APP_ROUTES } from './routes.constants'

export const BROWSER_STORAGE_CONFIGS = {
  MAX_COOKIE_SIZE: 4000,
  MAX_LOCAL_STORAGE_SIZE: 4.5e6,
}

export const APPLICATION_IDS = {
  HERA: 4,
  ATHENA: 2,
  HERMES: 1,
  DASHBOARD: 5,
  DEMETER: 6,
}

export const APP_TABLE_CONFIGS = {
  DEFAULT_ROWS_PER_PAGE: 5,
  DEFAULT_ROWS_PER_PAGE_EMP: 10,
  DEFAULT_ROWS_PER_PAGE_OPTIONS: [5, 10, 25, { label: 'All', value: -1 }],
}
export const TIME_COLORED_ALLOWED_DAYS: number = 7

export const ALERT_CONFIGS = {
  TIMEOUT: 6000,
  REPORT_TIMEOUT: 8000,
  ASYNC_REPORT_TIMEOUT: 2000,
  AUTO_CLEAR: true,
}
export const USER_ROLE_ID = {
  SUPER_ADMIN: 1,
  SUPPORT_SUPERVISOR: 2,
  SUPPORT: 3,
  EMPLOYEE: 4,
  HR_PERSONNAL: 5,
  INTERNAL_SUPERVISOR: 6,
  RM_USER: 7,
  RM_SUPERVISOR: 8,
  ALL_USER_ROLES: -1,
}
export const DATE_FORMAT = 'YYYY-MM-DD'
export const DATE_FORMAT_2 = 'DD/MM/YYYY'
export const DATE_FORMAT_3 = 'Do MMM of YYYY'
export const TIME_FORMAT = 'hh:mm'
export const DATE_TIME_FORMAT = 'YYYY-MM-DD - HH:mm:ss'

export const BREAD_CRUB = {
  SBU_MANAGEMENT: [
    {
      id: 1,
      title: 'SBU Management',
      path: APP_ROUTES.SBU_MANAGEMENT,
    },
  ],
  PROJECT_MANAGEMENT: [
    {
      id: 2,
      title: 'Project Management',
      path: APP_ROUTES.PROJECT_MANAGEMENT,
    },
  ],
  CLIENT_MANAGEMENT: [
    {
      id: 3,
      title: 'Client Management',
      path: APP_ROUTES.CLIENT_MANAGEMENT,
    },
  ],
  SUPERVISOR_MANAGEMENT: [
    {
      id: 4,
      title: 'External Supervisor Management',
      path: APP_ROUTES.SUPERVISOR_MANAGEMENT,
    },
  ],
  EMPLOYEE_MANAGEMENT: [
    {
      id: 5,
      title: 'Allocation Management',
      path: APP_ROUTES.ALLOCATION_MANAGEMENT,
    },
  ],
  RM: [
    {
      id: 9,
      title: 'RM',
      path: APP_ROUTES.VIEW_RESOURCE_REQUESTS,
    },
    {
      id: 10,
      title: 'Resource Request',
      path: APP_ROUTES.CREATE_RESOURCE_REQUEST,
    },
  ],
  MANAGE_RESOURCE_REQUESTS: [
    {
      id: 9,
      title: 'RM',
      path: APP_ROUTES.VIEW_RESOURCE_REQUESTS,
    },
    {
      id: 10,
      title: 'Manage Resource Request',
      path: APP_ROUTES.VIEW_RESOURCE_REQUESTS,
    },
  ],
  HERA_REPORT: [
    {
      id: 6,
      title: 'Report',
      path: '#',
    },
    {
      id: 7,
      title: 'Allocation Detail Report',
      path: APP_ROUTES.HERA_REPORT,
    },
  ],
  HERA_FINANCE_REPORT: [
    {
      id: 6,
      title: 'Report',
      path: '#',
    },
    {
      id: 7,
      title: 'Project Detail Report',
      path: APP_ROUTES.HERA_FINANCE_REPORT,
    },
  ],
  HERA_RESOURCE_UTILIZATION_REPORT: [
    {
      id: 6,
      title: 'Report',
      path: '#',
    },
    {
      id: 7,
      title: 'Resource Utilization Report',
      path: APP_ROUTES.HERA_RESOURCE_UTILIZATION_REPORT,
    },
  ],
  DASHBOARD: [
    {
      id: 8,
      title: 'Dashboard',
      path: APP_ROUTES.DASHBOARD,
    },
  ],
  ADD_TASK_MANAGEMENT: [
    {
      id: 10,
      title: 'Task Management',
      path: '#',
    },
    {
      id: 11,
      title: 'Add Task',
      path: APP_ROUTES.ADD_TASK,
    },
  ],
  REVIEW_TASK_MANAGEMENT: [
    {
      id: 10,
      title: 'Task Management',
      path: '#',
    },
    {
      id: 12,
      title: 'Review Task',
      path: APP_ROUTES.REVIEW_TASK,
    },
  ],
}

export const ALLOCATION_TYPES: AllocationTypeDto[] = [
  {
    id: 1,
    name: 'nonAllocated',
    displayName: 'Non Allocated',
  },
  {
    id: 2,
    name: 'overAllocated',
    displayName: 'Over Allocated',
  },
  {
    id: 3,
    name: 'partiallyAllocated',
    displayName: 'Partially Allocated',
  },
]

export const APP_FEATURE_KEYS = {
  // allocation related
  VIEW_ALL_ALLOCATION: 'FE001',
  CREATE_NEW_ALLOCATION: 'FE002',
  UPDATE_ALLOCATION: 'FE003',
  DEALLOCATION: 'FE004',
  VIEW_OWN_ALLOCATION: 'FE005',
  // sbu related
  VIEW_ALL_SBU: 'FE006',
  CRETTE_NEW_SBU: 'FE007',
  UPDATE_SBU: 'FE008',
  // client related
  VIEW_ALL_CLIENT: 'FE009',
  CREATE_NEW_CLIENT: 'FE010',
  UPDATE_CLIENT: 'FE011',
  // project related
  VIEW_ALL_PROJECT: 'FE012',
  CREATE_NEW_PROJECT: 'FE013',
  UPDATE_PROJECT: 'FE014',
  // supervisor related
  VIEW_ALL_EXTERNAL_SUPERVISOR: 'FE015',
  CREATE_NEW_EXTERNAL_SUPERVISOR: 'FE016',
  UPDATE_EXTERNAL_SUPERVISOR: 'FE017',
  HERA_ALLOCATION_DETAIL_REPORT: 'FE018',
  HERA_PROJECT_DETAIL_REPORT: 'FE019',
  // dashboard
  HERA_DASHBOARD: 'FE059',
  PROFILE: 'FE061',
  CREATE_RESOURCE_REQUEST: 'FE093',
  UPDATE_RESOURCE_REQUEST: 'FE094',
  VIEW_RESOURCE_REQUESTS: 'FE095',
  UPDATE_RESOURCES: 'FE096',
  BU_RESOURCE_REQUEST_ACTION: 'FE097',
  RM_RESOURCE_REQUEST_ACTTION: 'FE098',
  PROPOSE_RESOURCE: 'FE099',
  DELETE_PROPOSED_RESOURCE: 'FE100',
  CONFIRM_PROPOSED_RESOURCES: 'FE101',
  PROPOSED_RESOURCE_ACTION: 'FE102',
  CLOSE_RESOURCE_REQUEST: 'FE103',
  HERA_RESOURCE_UTILIZATION_REPORT: 'FE131',
  VIEW_PROJECT_TASKS: 'FE135',
  MANAGE_PROJECT_TASKS: 'FE136',
  REVIEW_PROJECT_TASKS: 'FE137',
}

export const RESOURCE_STATUS_TYPES = {
  PENDING_STATUS: 1,
  ACCEPT_STATUS: 2,
  REJECT_STATUS: 3,
  REVIEW_ACCEPT_STATUS: 4,
  REVIEW_REJECT_STATUS: 5,
}

export const EXCELL_CELLS = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
]

export const EXCEPTION_REPORT_STATUS = {
  COMPLETED: 'COMPLETED',
  INPROGRESS: 'IN-PROGRESS',
  ERROR: 'ERROR',
}

export enum TIME_ENTRY_DATE_TYPES {
  DEFAULT = 0,
  WEEKEND = 1,
  FULL_NON_WORKING = 2,
  HALF_NON_WORKING = 3,
  DISABLED = 4,
  FUTURE_DATE,
}

export enum TIME_ENTRY_LEAVE_TYPES {
  DEFAULT = 0,
  FULL_DAY_APPLIED = 1,
  FULL_DAY_APPROVED = 2,
  HALF_DAY_APPLIED = 3,
  HALF_DAY_APPROVED = 4,
}
