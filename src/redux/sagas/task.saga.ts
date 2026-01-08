import { taskService } from '../../services'
import { call, delay, put, takeEvery } from 'redux-saga/effects'
import { ALERT_CONFIGS, COMMON_ACTION_TYPES, TASK_ACTION_TYPES } from '../../utilities/constants'

import type {
  AlertActionDto,
  TaskListParamsDto,
  TimeSheetRequest,
  UpdateTaskParams,
} from '../../utilities/models'

function* getProjectTaskList(action: { type: string; params: TaskListParamsDto }) {
  try {
    // @ts-expect-error-ignore
    const response = yield call(taskService.getProjectTaskList, action.params)
    yield put({
      type: TASK_ACTION_TYPES.GET_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.SUCCESS,
      data: response.data,
    })
  } catch (error) {
    yield put({
      type: TASK_ACTION_TYPES.GET_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.ERROR,
      data: error,
    })
  }
}

function* updateProjectTaskList(action: {
  type: string
  teamId: number
  params: UpdateTaskParams
}) {
  try {
    // @ts-expect-error - ignore
    const updateTasks = yield call(taskService.updateProjectTaskList, action.teamId, action.params)
    const setAlert: AlertActionDto = {
      message: updateTasks.data.message,
      severity: 'success',
      type: TASK_ACTION_TYPES.UPDATE_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.SET_ALERT,
    }
    yield put({ type: TASK_ACTION_TYPES.UPDATE_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.SUCCESS })
    yield put(setAlert)

    const taskListParams: TaskListParamsDto = { teamId: action.teamId }
    yield call(getProjectTaskList, { type: '', params: taskListParams })

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    const setAlert: AlertActionDto = {
      message: error as string,
      severity: 'error',
      type: TASK_ACTION_TYPES.UPDATE_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.SET_ALERT,
    }
    yield put({ type: TASK_ACTION_TYPES.UPDATE_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.ERROR })
    yield put(setAlert)
  } finally {
    yield delay(ALERT_CONFIGS.TIMEOUT)
    yield put({
      type: TASK_ACTION_TYPES.UPDATE_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.CLEAR_ALERT,
    })
  }
}

//time sheet
function* getTimeSheet(action: { type: string; payload: TimeSheetRequest }) {
  try {
    // @ts-expect-error - ignore
    const timeSheet = yield call(taskService.getTimeSheet, action.payload)
    yield put({
      type: TASK_ACTION_TYPES.GET_TIME_SHEET + COMMON_ACTION_TYPES.SUCCESS,
      data: timeSheet.data,
    })
    const setAlert: AlertActionDto = {
      message: timeSheet.data.message,
      severity: 'success',
      type: TASK_ACTION_TYPES.GET_TIME_SHEET + COMMON_ACTION_TYPES.SET_ALERT,
    }
    yield put(setAlert)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    yield put({
      type: TASK_ACTION_TYPES.GET_TIME_SHEET + COMMON_ACTION_TYPES.ERROR,
      data: {
        message: error,
        severity: 'error',
      },
    })
    const setAlert: AlertActionDto = {
      message: error as string,
      severity: 'error',
      type: TASK_ACTION_TYPES.GET_TIME_SHEET + COMMON_ACTION_TYPES.SET_ALERT,
    }
    yield put(setAlert)
  } finally {
    yield delay(ALERT_CONFIGS.TIMEOUT)
    yield put({ type: TASK_ACTION_TYPES.GET_TIME_SHEET + COMMON_ACTION_TYPES.CLEAR_ALERT })
  }
}

function* taskSaga() {
  yield takeEvery(
    TASK_ACTION_TYPES.GET_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.REQUEST,
    getProjectTaskList
  )
  yield takeEvery(
    TASK_ACTION_TYPES.UPDATE_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.REQUEST,
    updateProjectTaskList
  )
  yield takeEvery(TASK_ACTION_TYPES.GET_TIME_SHEET + COMMON_ACTION_TYPES.REQUEST, getTimeSheet)
}

export default taskSaga
