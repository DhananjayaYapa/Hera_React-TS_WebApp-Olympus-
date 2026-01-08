import { COMMON_ACTION_TYPES, TASK_ACTION_TYPES } from '../../utilities/constants'

const INITIAL_STATE = {
  projectTaskList: {
    isLoading: false, // GET
    error: null,
    data: [],
  },
  updateProjectTaskList: {
    isLoading: false,
    error: null,
    data: [],
  },
  timeSheet: {
    isLoading: false,
    isFetched: false,
    error: null,
    data: [],
  },
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const taskReducer = (state = INITIAL_STATE, action: any) => {
  switch (action.type) {
    case TASK_ACTION_TYPES.GET_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.REQUEST:
      return {
        ...state,
        projectTaskList: {
          ...state.projectTaskList,
          isLoading: true,
        },
      }
    case TASK_ACTION_TYPES.GET_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.SUCCESS:
      return {
        ...state,
        projectTaskList: {
          ...state.projectTaskList,
          isLoading: false,
          data: action.data,
        },
      }
    case TASK_ACTION_TYPES.GET_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.ERROR:
      return {
        ...state,
        projectTaskList: {
          ...state.projectTaskList,
          isLoading: false,
          data: [],
        },
      }
    case TASK_ACTION_TYPES.UPDATE_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.REQUEST:
      return {
        ...state,
        updateProjectTaskList: {
          ...state.updateProjectTaskList,
          isLoading: true,
        },
      }
    case TASK_ACTION_TYPES.UPDATE_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.SUCCESS:
      return {
        ...state,
        updateProjectTaskList: {
          ...state.updateProjectTaskList,
          isLoading: false,
          data: action.data,
        },
      }
    case TASK_ACTION_TYPES.UPDATE_PROJECT_TASK_LIST + COMMON_ACTION_TYPES.ERROR:
      return {
        ...state,
        updateProjectTaskList: {
          ...state.updateProjectTaskList,
          isLoading: false,
          data: [],
        },
      }
    case TASK_ACTION_TYPES.GET_TIME_SHEET + COMMON_ACTION_TYPES.REQUEST:
      return {
        ...state,
        timeSheet: {
          ...state.timeSheet,
          isLoading: true,
        },
      }
    case TASK_ACTION_TYPES.GET_TIME_SHEET + COMMON_ACTION_TYPES.SUCCESS:
      return {
        ...state,
        timeSheet: {
          isLoading: false,
          isFetched: true,
          data: action.data,
          error: null,
        },
      }
    case TASK_ACTION_TYPES.GET_TIME_SHEET + COMMON_ACTION_TYPES.ERROR:
      return {
        ...state,
        timeSheet: {
          isLoading: false,
          isFetched: false,
          data: [],
          error: action.data,
        },
      }
    case TASK_ACTION_TYPES.GET_TIME_SHEET + COMMON_ACTION_TYPES.CLEAR:
      return {
        ...state,
        timeSheet: {
          isLoading: false,
          isFetched: false,
          data: [],
          error: null,
        },
      }
    default:
      return state
  }
}
export default taskReducer
