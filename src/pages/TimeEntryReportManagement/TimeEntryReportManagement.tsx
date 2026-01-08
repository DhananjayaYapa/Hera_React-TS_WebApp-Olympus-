/* eslint-disable @typescript-eslint/no-explicit-any */
import { Alert, Divider } from '@mui/material'
import React, { useCallback, useEffect, useState } from 'react'
import { AppLayout } from '../../templates'
import moment from 'moment'
import { getWeekRangeForDate } from '../../utilities/helpers/commonFunctions'
import { useDispatch, useSelector } from 'react-redux'
import { alertActions, clientAction, taskAction } from '../../redux/actions'
import type {
  GetClientHierachyParamDto,
  TimeSheetRequest,
  UserClientHierarchyDto,
  UserClientHierarchyTeamsDto,
  UserClientHierarchyUserDto,
} from '../../utilities/models'
import { TaskReviewForm, TimeSheetTable } from '../../components'
import { BREAD_CRUB } from '../../utilities/constants'
import { useHoverPopover } from '../../components/time-entry-report-management/TimeSheetTable/UseHoverPopover'

const TimeEntryReportManagement = () => {
  const dispatch = useDispatch()
  const clientHierachy = useSelector((state: any) => state.client.clientHierachy.data)
  const getTimeSheetAlert = useSelector((state: any) => state.alerts.getTimeSheet)

  const timeSheet = useSelector((state: any) => state.task.timeSheet.data)
  const timeSheetLoading = useSelector((state: any) => state.task.timeSheet.isLoading)
  const timeSheetFetched = useSelector((state: any) => state.task.timeSheet.isFetched)

  const [clientHierarchyClientList, setClientHierarchyClientList] = useState<
    UserClientHierarchyDto[]
  >([])
  const [clientHierarchyProjectList, setClientHierarchyProjectList] = useState<
    UserClientHierarchyTeamsDto[]
  >([])
  const [clientHierarchyUsersList, setClientHierarchyUsersList] = useState<
    UserClientHierarchyUserDto[]
  >([])
  const [allProjectsList, setAllProjectsList] = useState<UserClientHierarchyTeamsDto[]>([])
  const [selectedClient, setSelectedClient] = useState<UserClientHierarchyDto | null>(null)
  const [selectedProject, setSelectedProject] = useState<UserClientHierarchyTeamsDto | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date())
  const [selectedEmployee, setSelectedEmployee] = useState<UserClientHierarchyUserDto | null>(null)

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

  // Reset selected/unselected tasks after successful update
  const handleClientChange = (client: UserClientHierarchyDto | null) => {
    setSelectedClient(client)
    setSelectedProject(null)

    dispatch(taskAction.clearTimeSheet())

    if (client) {
      setSelectedDate(new Date())
    }
    // setCategories([])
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
    setSelectedEmployee(null)
    dispatch(taskAction.clearTimeSheet())

    if (project) {
      setSelectedDate(new Date())
    }

    if (project) {
      const relatedClient = clientHierachy?.find((client: UserClientHierarchyDto) =>
        client.teams?.some((team) => team.teamId === project.teamId)
      )

      if (relatedClient) {
        setSelectedClient(relatedClient)
        setClientHierarchyClientList([relatedClient])
      }

      const selectedTeam = relatedClient?.teams?.find((team: any) => team.teamId === project.teamId)

      setClientHierarchyUsersList(selectedTeam?.users ?? []) 
    } else {
      setSelectedClient(null)
      setClientHierarchyClientList(clientHierachy || [])
      setClientHierarchyUsersList([]) 
    }
  }

  const handleEmployeeChange = (employee: UserClientHierarchyUserDto | null) => {
    setSelectedEmployee(employee)
    if (employee) setSelectedDate(new Date())
    dispatch(taskAction.clearTimeSheet())
  }

const getTimeSheetDetails = () => {
  if (selectedDate && (selectedClient || selectedProject)) {
    const initialTimeSheetParams: TimeSheetRequest = {
      startDate: getWeekRangeForDate(selectedDate).startOfWeek,
      endDate: getWeekRangeForDate(selectedDate).endOfWeek,
      clientId: selectedClient?.clientId,
      projectId: selectedProject?.teamId,
      name: selectedEmployee?.username,
    }
    dispatch(taskAction.getTimeSheet(initialTimeSheetParams))
  }
}

  const handleOnNextWeek = useCallback(() => {
    if (selectedDate) {
      const endOfWeekMoment = moment(getWeekRangeForDate(selectedDate).endOfWeek, 'YYYY-MM-DD')
      const nextDay = endOfWeekMoment.clone().add(1, 'day')
      setSelectedDate(nextDay.toDate())
    }
  }, [selectedDate])

  const handleOnPreviousWeek = useCallback(() => {
    if (selectedDate) {
      const endOfWeekMoment = moment(getWeekRangeForDate(selectedDate).startOfWeek, 'YYYY-MM-DD')
      const prevDay = endOfWeekMoment.clone().subtract(1, 'day')
      setSelectedDate(prevDay.toDate())
    }
  }, [selectedDate])

  const onRefresh = useCallback(() => {
    setSelectedDate(new Date())
  }, [])

  const clearTimeSheetAlertRequest = () => {
    dispatch(alertActions.clearGetTimeSheetRequest())
  }

useEffect(() => {
  if (selectedEmployee && !timeSheetLoading) {
    getTimeSheetDetails()
  }
  else if (timeSheetFetched && (selectedClient || selectedProject) && !timeSheetLoading) {
    getTimeSheetDetails()
  }
}, [selectedDate])

  const onReset = () => {
    setSelectedDate(new Date())
    setSelectedClient(null)
    setSelectedProject(null)
    setSelectedEmployee(null)
    dispatch(taskAction.clearTimeSheet())
  }

  const { openPopover, closePopover, element: PopoverElement } = useHoverPopover()

  const memoOpenPopover = useCallback(openPopover, [])
  const memoClosePopover = useCallback(closePopover, [])

  return (
    <React.Fragment>
      <AppLayout breadcrumb={BREAD_CRUB.REVIEW_TASK_MANAGEMENT} componentTitle="Review Task">
        <p
          style={{
            paddingBottom: 7,
            margin: 0,
            fontWeight: 400,
            fontSize: '24px',
          }}
        >
          Review Task
        </p>
        <Divider className="dividerStyle" />
        <br />
        {getTimeSheetAlert.message && (
          <Alert
            className="mb-m"
            onClose={clearTimeSheetAlertRequest}
            severity={getTimeSheetAlert.severity}
          >
            {getTimeSheetAlert.message}
          </Alert>
        )}
        <TaskReviewForm
          clientHierachy={clientHierarchyClientList || []}
          onClientChange={handleClientChange}
          clientValue={selectedClient}
          clientHierarchyProjectList={clientHierarchyProjectList || []}
          onProjectChange={handleProjectChange}
          projectValue={selectedProject}
          clientHierarchyUsersList={clientHierarchyUsersList || []}
          onReset={onReset}
          onEmployeeChange={handleEmployeeChange}
          employeeValue={selectedEmployee}
          isLoading={timeSheetLoading}
          isFetched={timeSheetFetched}
          onViewTimeSheet={getTimeSheetDetails}
        />
        {!selectedClient && !selectedProject && !selectedEmployee && (
          <Alert severity="info" sx={{ mb: 2, mt: 2 }}>
            Please select a client, project or employee and click on <strong>View</strong> to get
            the time sheet.
          </Alert>
        )}
        {!timeSheetLoading && timeSheetFetched && timeSheet.length === 0 && (
          <Alert severity="warning" sx={{ mb: 2, mt: 2 }}>
            No data found!
          </Alert>
        )}

        {timeSheet.length > 0 && (
          <TimeSheetTable
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            handleOnPreviousWeek={handleOnPreviousWeek}
            handleOnNextWeek={handleOnNextWeek}
            timeSheet={timeSheet}
            handleOnRefresh={onRefresh}
            isLoading={timeSheetLoading}
            selectedEmployee={selectedEmployee}
            openPopover={memoOpenPopover}
            closePopover={memoClosePopover}
          />
        )}
        {PopoverElement}
      </AppLayout>
    </React.Fragment>
  )
}

export default TimeEntryReportManagement
