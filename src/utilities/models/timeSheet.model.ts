import type { TIME_ENTRY_DATE_TYPES, TIME_ENTRY_LEAVE_TYPES } from '../constants'

export interface Task {
  teamTaskId: number
  taskName?: string
  workedHrs: number | null
  comment: string | null
}
export interface TaskTimeSheet {
  date: string
  dateType: TIME_ENTRY_DATE_TYPES // 0 - default, 1 - weekend, 2 - full non working day, 3- half non working day , 4-disabled
  leaveStatus: TIME_ENTRY_LEAVE_TYPES // 0 - default, 1 - full day leave Applied,  2 - full day leave Approved, 3 - half day leave Applied, 4 - half day leave Approved
  taskList: Task[]
}
// export interface TimeSheet {
//   teamId: number
//   teamName: string
//   clientName: string
//   allocationStartDate: string
//   allocationEndDate: string
//   dayAllocation: TaskTimeSheet[]
// }

export interface TimeSheet {
  clientId: number
  clientName: string
  projectDetails: ProjectDetails[]
}

export interface ProjectDetails {
  projectId: number
  projectName: string
  allocationStartDate: string
  allocationEndDate: string
  dayAllocation: TaskTimeSheet[]
}

export interface TimeSheetRequest {
  startDate: string
  endDate: string
  clientId?: number
  projectId?: number
  name?: string
}
