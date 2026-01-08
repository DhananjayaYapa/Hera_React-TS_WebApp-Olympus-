import { COMMON_ACTION_TYPES, REPORT_ACTION_TYPES } from '../../utilities/constants'
import type {
  GetOrgUtilizationDLParamsDto,
  GetReportParamDto,
  PostOrgUtilParamsDto,
} from '../../utilities/models'

const getAllocationListForReport = (params: GetReportParamDto) => {
  return {
    type: REPORT_ACTION_TYPES.GET_REPORTS_DATA + COMMON_ACTION_TYPES.REQUEST,
    params: params,
  }
}
const getAllocationListForFinanceReport = (params: GetReportParamDto) => {
  return {
    type: REPORT_ACTION_TYPES.GET_FINANCE_REPORTS_DATA + COMMON_ACTION_TYPES.REQUEST,
    params: params,
  }
}
const clearAllocationListForReport = () => {
  return {
    type: REPORT_ACTION_TYPES.GET_REPORTS_DATA + COMMON_ACTION_TYPES.CLEAR,
  }
}
const clearAllocationListForFinanceReport = () => {
  return {
    type: REPORT_ACTION_TYPES.GET_FINANCE_REPORTS_DATA + COMMON_ACTION_TYPES.CLEAR,
  }
}

const postOrgUtilizationReport = (params: PostOrgUtilParamsDto) => {
  return {
    type: REPORT_ACTION_TYPES.POST_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.REQUEST,
    params: params,
  }
}

const getOrgUtilizationReport = () => {
  return {
    type: REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.REQUEST,
  }
}

const getOrgUtilizationDownload = (params: GetOrgUtilizationDLParamsDto) => {
  return {
    type: REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_DOWNLOAD + COMMON_ACTION_TYPES.REQUEST,
    params: params,
  }
}

const getOrgUtilizationDownloadClear = () => {
  return {
    type: REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_DOWNLOAD + COMMON_ACTION_TYPES.CLEAR,
  }
}

export const reportAction = {
  getAllocationListForReport,
  clearAllocationListForReport,
  getAllocationListForFinanceReport,
  clearAllocationListForFinanceReport,
  postOrgUtilizationReport,
  getOrgUtilizationReport,
  getOrgUtilizationDownload,
  getOrgUtilizationDownloadClear,
}
