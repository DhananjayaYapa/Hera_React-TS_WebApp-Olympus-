import { COMMON_ACTION_TYPES, REPORT_ACTION_TYPES } from '../../utilities/constants'
import type { OrgUtilizationResponseDto } from '../../utilities/models'

const INITIAL_STATE = {
  reportDataList: {
    isLoading: false,
    data: [],
  },
  financeReportDataList: {
    isLoading: false,
    data: [],
  },
  orgUtilizationReport: {
    isLoading: false,
    error: null,
  },
  orgUtilizationReportDataList: {
    isLoading: false,
    data: [],
    error: null,
  },
  orgUtilizationReportDownload: {
    isLoading: false,
    data: {} as OrgUtilizationResponseDto,
    error: null,
  },
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const reportReducer = (state = INITIAL_STATE, action: any) => {
  switch (action.type) {
    case REPORT_ACTION_TYPES.GET_REPORTS_DATA + COMMON_ACTION_TYPES.REQUEST:
      return {
        ...state,
        reportDataList: {
          ...state.reportDataList,
          isLoading: true,
        },
      }
    case REPORT_ACTION_TYPES.GET_REPORTS_DATA + COMMON_ACTION_TYPES.SUCCESS:
      return {
        ...state,
        reportDataList: {
          ...state.reportDataList,
          isLoading: false,
          data: action.data,
        },
      }
    case REPORT_ACTION_TYPES.GET_REPORTS_DATA + COMMON_ACTION_TYPES.ERROR:
      return {
        ...state,
        reportDataList: {
          ...state.reportDataList,
          isLoading: false,
          data: [],
        },
      }
    case REPORT_ACTION_TYPES.GET_FINANCE_REPORTS_DATA + COMMON_ACTION_TYPES.REQUEST:
      return {
        ...state,
        financeReportDataList: {
          ...state.financeReportDataList,
          isLoading: true,
        },
      }
    case REPORT_ACTION_TYPES.GET_FINANCE_REPORTS_DATA + COMMON_ACTION_TYPES.SUCCESS:
      return {
        ...state,
        financeReportDataList: {
          ...state.financeReportDataList,
          isLoading: false,
          data: action.data,
        },
      }
    case REPORT_ACTION_TYPES.GET_FINANCE_REPORTS_DATA + COMMON_ACTION_TYPES.ERROR:
      return {
        ...state,
        financeReportDataList: {
          ...state.financeReportDataList,
          isLoading: false,
          data: [],
        },
      }
    case REPORT_ACTION_TYPES.GET_REPORTS_DATA + COMMON_ACTION_TYPES.CLEAR:
      return {
        ...state,
        reportDataList: {
          ...state.reportDataList,
          isLoading: false,
          data: [],
        },
      }
    case REPORT_ACTION_TYPES.GET_FINANCE_REPORTS_DATA + COMMON_ACTION_TYPES.CLEAR:
      return {
        ...state,
        financeReportDataList: {
          ...state.financeReportDataList,
          isLoading: false,
          data: [],
        },
      }
    case REPORT_ACTION_TYPES.POST_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.REQUEST:
      return {
        ...state,
        orgUtilizationReport: {
          ...state.orgUtilizationReport,
          isLoading: true,
        },
      }
    case REPORT_ACTION_TYPES.POST_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.SUCCESS:
      return {
        ...state,
        orgUtilizationReport: {
          ...state.orgUtilizationReport,
          isLoading: false,
        },
      }
    case REPORT_ACTION_TYPES.POST_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.ERROR:
      return {
        ...state,
        orgUtilizationReport: {
          ...state.orgUtilizationReport,
          isLoading: false,
          error: action.data,
        },
      }
    case REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.REQUEST:
      return {
        ...state,
        orgUtilizationReportDataList: {
          ...state.orgUtilizationReportDataList,
          isLoading: true,
        },
      }
    case REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.SUCCESS:
      return {
        ...state,
        orgUtilizationReportDataList: {
          ...state.orgUtilizationReportDataList,
          isLoading: false,
          data: action.data,
        },
      }
    case REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_REPORT + COMMON_ACTION_TYPES.ERROR:
      return {
        ...state,
        orgUtilizationReportDataList: {
          ...state.orgUtilizationReportDataList,
          isLoading: false,
          error: action.data,
        },
      }
    case REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_DOWNLOAD + COMMON_ACTION_TYPES.REQUEST:
      return {
        ...state,
        orgUtilizationReportDownload: {
          ...state.orgUtilizationReportDownload,
          isLoading: true,
        },
      }
    case REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_DOWNLOAD + COMMON_ACTION_TYPES.SUCCESS:
      return {
        ...state,
        orgUtilizationReportDownload: {
          ...state.orgUtilizationReportDownload,
          isLoading: false,
          data: action.data,
        },
      }
    case REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_DOWNLOAD + COMMON_ACTION_TYPES.ERROR:
      return {
        ...state,
        orgUtilizationReportDownload: {
          ...state.orgUtilizationReportDownload,
          isLoading: false,
          error: action.data,
        },
      }
    case REPORT_ACTION_TYPES.GET_ORG_UTILIZATION_DOWNLOAD + COMMON_ACTION_TYPES.CLEAR:
      return {
        ...state,
        orgUtilizationReportDownload: INITIAL_STATE.orgUtilizationReportDownload,
      }
    default:
      return state
  }
}

export default reportReducer
