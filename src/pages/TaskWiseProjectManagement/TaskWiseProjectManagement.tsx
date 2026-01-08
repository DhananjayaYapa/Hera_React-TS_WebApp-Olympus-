/* eslint-disable @typescript-eslint/no-explicit-any */
import { Alert, Divider, Grid } from '@mui/material'
import React, { useState, useEffect, useCallback } from 'react'
import { AppLayout } from '../../templates'
import { BREAD_CRUB } from '../../utilities/constants'
import ClientSelectionDropdown from '../../components/TaskWiseProjectManagement/ClientProjectFilter/ClientSelectionDropdown'
import TaskSelectionTable from '../../components/TaskWiseProjectManagement/TaskSelectionTable/TaskSelectionTable'
import type {
  UserClientHierarchyDto,
  GetClientHierachyParamDto,
  UserClientHierarchyTeamsDto,
  CategoriesDto,
  UpdateTaskDto,
  UpdateTaskParams,
} from '../../utilities/models'
import { useSelector, useDispatch } from 'react-redux'
import { alertActions, clientAction, taskAction } from '../../redux/actions'

const TaskWiseProjectManagement: React.FC = () => {
  const dispatch = useDispatch()

  const clientHierachy = useSelector((state: any) => state.client.clientHierachy.data)
  const projectTaskList = useSelector((state: any) => state.task.projectTaskList.data)
  const projectTaskListLoading = useSelector((state: any) => state.task.projectTaskList.isLoading)
  const projectTaskListError = useSelector((state: any) => state.task.projectTaskList.error)

  const [clientHierarchyClientList, setClientHierarchyClientList] = useState<
    UserClientHierarchyDto[]
  >([])
  const [clientHierarchyProjectList, setClientHierarchyProjectList] = useState<
    UserClientHierarchyTeamsDto[]
  >([])
  const [allProjectsList, setAllProjectsList] = useState<UserClientHierarchyTeamsDto[]>([])
  const [selectedClient, setSelectedClient] = useState<UserClientHierarchyDto | null>(null)
  const [selectedProject, setSelectedProject] = useState<UserClientHierarchyTeamsDto | null>(null)

  const [combinedTasks, setCombinedTasks] = useState<UpdateTaskDto[]>([])
  const [categories, setCategories] = useState<CategoriesDto[]>([])

  const updateTaskListAlert = useSelector((state: any) => state.alerts.updateTaskList)
  const updateTaskListLoading = useSelector(
    (state: any) => state.task.updateProjectTaskList.isLoading
  )

  useEffect(() => {
    const clientHeirachyParams: GetClientHierachyParamDto = {
      getAll: false,
      getDisabled: false,
    }
    dispatch(clientAction.getAllClientHierchy(clientHeirachyParams))
  }, [dispatch])

  useEffect(() => {
    setClientHierarchyClientList(clientHierachy || [])

    const allProjects: UserClientHierarchyTeamsDto[] = []
    if (clientHierachy) {
      clientHierachy.forEach((client: UserClientHierarchyDto) => {
        if (client.teams) {
          allProjects.push(...client.teams)
        }
      })
    }

    // Sort projects alphabetically by project name
    const sortedProjects = allProjects.sort((a, b) =>
      (a.teamName || '').localeCompare(b.teamName || '', undefined, { sensitivity: 'base' })
    )
    setAllProjectsList(sortedProjects)
    setClientHierarchyProjectList(sortedProjects)
  }, [clientHierachy])

  const getTaskList = useCallback(() => {
    if (selectedProject?.teamId) {
      dispatch(taskAction.getProjectTaskList({ teamId: selectedProject.teamId }))
      setCombinedTasks([])
    } else {
      setCategories([])
    }
  }, [selectedProject?.teamId, dispatch])

  useEffect(() => {
    getTaskList()
  }, [getTaskList])

  useEffect(() => {
    if (projectTaskList) {
      const fetchedCategories: CategoriesDto[] = projectTaskList

      const updatedCategories: CategoriesDto[] = fetchedCategories.map((category) => ({
        ...category,
        taskList: category.taskList.map((task) => ({
          ...task,
        })),
        isExpanded: false,
      }))

      setCategories(updatedCategories)
    }
  }, [projectTaskList])

  // Reset selected/unselected tasks after successful update
  useEffect(() => {
    if (updateTaskListAlert.severity === 'success' && updateTaskListAlert.message) {
      setCombinedTasks([])
    }
  }, [updateTaskListAlert])

  const handleClientChange = (client: UserClientHierarchyDto | null) => {
    setSelectedClient(client)
    setSelectedProject(null)
    setCategories([])
    setCombinedTasks([])

    // Reset client list to show all clients when client selection changes
    setClientHierarchyClientList(clientHierachy || [])

    if (client && client.teams) {
      // Sort client teams alphabetically
      const sortedTeams = [...client.teams].sort((a, b) =>
        (a.teamName || '').localeCompare(b.teamName || '', undefined, { sensitivity: 'base' })
      )
      setClientHierarchyProjectList(sortedTeams)
    } else {
      setClientHierarchyProjectList(allProjectsList)
    }
  }

  const handleProjectChange = (project: UserClientHierarchyTeamsDto | null) => {
    setSelectedProject(project)
    setCombinedTasks([])
    setCategories([])

    if (project) {
      // Find the client related project
      const relatedClient = clientHierachy?.find((client: UserClientHierarchyDto) =>
        client.teams?.some((team) => team.teamId === project.teamId)
      )

      if (relatedClient) {
        // Set the client automatically related project
        setSelectedClient(relatedClient)
        setClientHierarchyClientList([relatedClient])
      }
    } else {
      setSelectedClient(null)
      setClientHierarchyClientList(clientHierachy || [])
    }
  }

  const handleToggleCategory = (categoryId: number) => {
    setCategories((prevCategories) =>
      prevCategories.map((category) =>
        category.categoryId === categoryId
          ? { ...category, isExpanded: !category.isExpanded }
          : category
      )
    )
  }

  const handleTaskManagement = (taskId: number, taskName: string, action: boolean) => {
    const updatedCategories: CategoriesDto[] = categories.map((category: CategoriesDto) => ({
      ...category,
      taskList: category.taskList.map((task) =>
        task.taskId === taskId
          ? {
              ...task,
              taskId: taskId,
              isEnable: action,
            }
          : task
      ),
      isExpanded: category.isExpanded,
    }))

    setCategories(updatedCategories)

    setCombinedTasks((prev) => {
      return [...prev, { taskId: taskId, taskName: taskName, taskValue: action }]
    })
  }

  const onSaveTask = () => {
    if (selectedProject?.teamId) {
      const reverseCombined = combinedTasks.reverse()
      const uniqueCombined = reverseCombined.filter(
        (item, index, self) => index === self.findIndex((t) => t.taskId === item.taskId)
      )

      const updateTaskParams: UpdateTaskParams = {
        assignedTasks: uniqueCombined
          .filter((task: UpdateTaskDto) => task.taskValue === true)
          .map((task: UpdateTaskDto) => ({ taskId: task.taskId, taskName: task.taskName })),
        unassignedTasks: uniqueCombined
          .filter((task: UpdateTaskDto) => task.taskValue === false)
          .map((task: UpdateTaskDto) => ({ taskId: task.taskId, taskName: task.taskName })),
      }
      dispatch(taskAction.updateProjectTaskList(selectedProject.teamId, updateTaskParams))
    }
  }

  const clearUpdateTaskAlertRequest = () => {
    dispatch(alertActions.clearTaskUpdateAlertRequest())
  }

  const onResetTaskList = () => {
    setCombinedTasks([])
    getTaskList()
  }

  return (
    <React.Fragment>
      <AppLayout breadcrumb={BREAD_CRUB.ADD_TASK_MANAGEMENT} componentTitle="Add Task">
        <p
          style={{
            paddingBottom: 7,
            margin: 0,
            fontWeight: 400,
            fontSize: '24px',
          }}
        >
          Add Task
        </p>
        <Divider className="dividerStyle" />
        <br />
        <Grid container spacing={3} sx={{ paddingTop: 3 }}>
          <Grid size={{ md: 3, xs: 12 }} className="sectionTitleHolder">
            <h3>Add Task</h3>
            <p>Add Tasks by selecting the Client and Project</p>
            <br />
            <ClientSelectionDropdown
              clientHierachy={clientHierarchyClientList || []}
              onClientChange={handleClientChange}
              clientValue={selectedClient}
              clientHierarchyProjectList={clientHierarchyProjectList || []}
              onProjectChange={handleProjectChange}
              projectValue={selectedProject}
            />
          </Grid>
          <Grid size={{ md: 9, xs: 12 }}>
            {updateTaskListAlert.message && (
              <Alert
                className="mb-m"
                onClose={clearUpdateTaskAlertRequest}
                severity={updateTaskListAlert.severity}
              >
                {updateTaskListAlert.message}
              </Alert>
            )}
            <TaskSelectionTable
              selectedProject={selectedProject}
              categories={categories}
              taskListIsLoading={projectTaskListLoading}
              error={projectTaskListError}
              onToggleCategory={handleToggleCategory}
              handleTaskManagement={handleTaskManagement}
              onSaveTask={onSaveTask}
              isLoading={updateTaskListLoading}
              onReset={onResetTaskList}
              taskChanges={combinedTasks.length}
            />
          </Grid>
        </Grid>
      </AppLayout>
    </React.Fragment>
  )
}

export default TaskWiseProjectManagement
