import { put, call, takeEvery, delay } from 'redux-saga/effects'
import { ALERT_CONFIGS, COMMON_ACTION_TYPES, REPORT_ACTION_TYPES } from '../../utilities/constants'
import type {
  AlertActionDto,
  GetOrgUtilizationDLParamsDto,
  GetReportParamDto,
  PostOrgUtilParamsDto,
} from '../../utilities/models'
import { reportService } from '../../services'
function* allocationListForReport(action: { type: string; params: GetReportParamDto }) {
  try {
    // @ts-expect-error-ignore
    const allocations = yield call(reportService.getAllocationForReport, action.params)
    yield put({
      type: REPORT_ACTION_TYPES.GET_REPORTS_DATA + COMMON_ACTION_TYPES.SUCCESS,
      data: allocations.data,
    })
  } catch (error) {
    yield put({
      type: REPORT_ACTION_TYPES.GET_REPORTS_DATA + COMMON_ACTION_TYPES.ERROR,
      error: error as string,
    })
  }
}
function* allocationListForFinanceReport(action: { type: string; params: GetReportParamDto }) {
  try {
    // @ts-expect-error-ignore
    const allocations = yield call(reportService.getAllocationForFinanceReport, action.params)
    yield put({
      type: REPORT_ACTION_TYPES.GET_FINANCE_REPORTS_DATA + COMMON_ACTION_TYPES.SUCCESS,
      data: allocations.data,
    })
  } catch (error) {
    yield put({
      type: REPORT_ACTION_TYPES.GET_FINANCE_REPORTS_DATA + COMMON_ACTION_TYPES.ERROR,
      error: error as string,
    })
  }
}

function* organizationUtilizationReport(action: { type: string; params: PostOrgUtilParamsDto }) {
  try {
    // @ts-expect-error-ignore
    const allocations = yield call(reportService.postOrgUtilizationReport, action.params)
    yield put({
      type: REPORT_ACTION_TYPES.POST_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.SUCCESS,
      data: allocations.data,
    })
    const setAlert: AlertActionDto = {
      message: allocations.data.message,
      severity: 'success',
      type: REPORT_ACTION_TYPES.POST_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.SET_ALERT,
    }
    yield put(setAlert)
    yield delay(ALERT_CONFIGS.ASYNC_REPORT_TIMEOUT)
    yield put({
      type: REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.REQUEST,
    })
  } catch (error) {
    const setAlert: AlertActionDto = {
      message: error as string,
      severity: 'error',
      type: REPORT_ACTION_TYPES.POST_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.SET_ALERT,
    }
    yield put({
      type: REPORT_ACTION_TYPES.POST_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.ERROR,
      error: error as string,
    })
    yield put(setAlert)
  } finally {
    yield delay(ALERT_CONFIGS.TIMEOUT)
    yield put({
      type: REPORT_ACTION_TYPES.POST_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.CLEAR_ALERT,
    })
  }
}

function* organizationUtilizationReportList(action: { type: string }) {
  try {
    // @ts-expect-error-ignore
    const reportList = yield call(reportService.getOrgUtilizationListReport, action.params)
    yield put({
      type: REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.SUCCESS,
      data: reportList.data,
    })
  } catch (error) {
    yield put({
      type: REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.ERROR,
      error: error as string,
    })
  }
}

function* organizationUtilizationDownload(action: {
  type: string
  params: GetOrgUtilizationDLParamsDto
}) {
  try {
    // @ts-expect-error-ignore
    const utilization = yield call(reportService.getOrgUtilizationDownload, action.params)
    yield put({
      type: REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_DOWNLOAD + COMMON_ACTION_TYPES.SUCCESS,
      data: utilization.data,
    })
  } catch (error) {
    const setAlert: AlertActionDto = {
      message: error as string,
      severity: 'error',
      type: REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_DOWNLOAD + COMMON_ACTION_TYPES.SET_ALERT,
    }
    yield put({
      type: REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_DOWNLOAD + COMMON_ACTION_TYPES.ERROR,
      error: error as string,
    })
    yield put(setAlert)
  } finally {
    yield delay(ALERT_CONFIGS.TIMEOUT)
    yield put({
      type: REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_DOWNLOAD + COMMON_ACTION_TYPES.CLEAR_ALERT,
    })
  }
}

function* reportSagas() {
  yield takeEvery(
    REPORT_ACTION_TYPES.GET_REPORTS_DATA + COMMON_ACTION_TYPES.REQUEST,
    allocationListForReport
  )
  yield takeEvery(
    REPORT_ACTION_TYPES.GET_FINANCE_REPORTS_DATA + COMMON_ACTION_TYPES.REQUEST,
    allocationListForFinanceReport
  )
  yield takeEvery(
    REPORT_ACTION_TYPES.POST_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.REQUEST,
    organizationUtilizationReport
  )
  yield takeEvery(
    REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.REQUEST,
    organizationUtilizationReportList
  )
  yield takeEvery(
    REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_DOWNLOAD + COMMON_ACTION_TYPES.REQUEST,
    organizationUtilizationDownload
  )
}
export default reportSagas
