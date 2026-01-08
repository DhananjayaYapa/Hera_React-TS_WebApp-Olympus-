export interface CategoriesDto {
  categoryId: number
  categoryName: string
  taskList: TaskDto[]
  isExpanded?: boolean
}

export interface TaskDto {
  taskId: number
  taskName: string
  isEnable: boolean
  hasEntry?: boolean
}

export interface TaskListParamsDto {
  teamId: number
}

export interface UpdateTaskDto {
  taskId: number
  taskName: string
  taskValue?: boolean
}

export interface UpdateTaskParams {
  assignedTasks: UpdateTaskDto[]
  unassignedTasks: UpdateTaskDto[]
}
