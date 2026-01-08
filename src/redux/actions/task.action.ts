import { COMMON_ACTION_TYPES, TASK_ACTION_TYPES } from '../../utilities/constants'
import type { TaskListParamsDto, TimeSheetRequest, UpdateTaskParams } from '../../utilities/models'

const getProjectTaskList = (params: TaskListParamsDto) => {
  return {
    type: TASK_ACTION_TYPES.GET_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.REQUEST,
    params: params,
  }
}

const updateProjectTaskList = (teamId: number, params: UpdateTaskParams) => {
  return {
    type: TASK_ACTION_TYPES.UPDATE_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.REQUEST,
    teamId: teamId,
    params: params,
  }
}

const getTimeSheet = (params: TimeSheetRequest) => {
  return {
    type: TASK_ACTION_TYPES.GET_TIME_SHEET + COMMON_ACTION_TYPES.REQUEST,
    payload: params,
  }
}

const clearTimeSheet = () => {
  return {
    type: TASK_ACTION_TYPES.GET_TIME_SHEET + COMMON_ACTION_TYPES.CLEAR,
  }
}

export const taskAction = {
  getProjectTaskList,
  updateProjectTaskList,
  getTimeSheet,
  clearTimeSheet,
}
