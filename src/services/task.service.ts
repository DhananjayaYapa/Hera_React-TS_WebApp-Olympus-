import axios from 'axios'
import type { TaskListParamsDto, UpdateTaskParams } from '../utilities/models/taskManagement.model'
import type { TimeSheetRequest } from '../utilities/models'

const getProjectTaskList = (params: TaskListParamsDto) => {
  return axios.get(`/core/api/v2/teams/${params.teamId}/tasks`)
}

const updateProjectTaskList = (teamId: number, params: UpdateTaskParams) => {
  return axios.post(`/core/api/v2/teams/${teamId}/tasks`, params)
}

// const newInstance = axios.create({
//   baseURL: '',
// })

const getTimeSheet = async (params: TimeSheetRequest) => {
  const queryString = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null)
    ?.map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&')
  return axios.get(`/hera/api/v1/reports/timeEntry?${queryString}`)
  // return newInstance.get('timeSheet.json')
}

export const taskService = {
  getProjectTaskList,
  updateProjectTaskList,
  getTimeSheet,
}
