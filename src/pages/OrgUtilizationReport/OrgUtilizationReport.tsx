/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react'
import { AppLayout } from '../../templates'
import {
  APP_TABLE_CONFIGS,
  BREAD_CRUB,
  DATE_FORMAT,
  DATE_TIME_FORMAT,
} from '../../utilities/constants'
import { Alert, Divider, Grid, Tooltip } from '@mui/material'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import { AppTablePagination, OrgUtilizeReportForm, OrgUtilizeReportTable } from '../../components'
import type {
  AlertDto,
  GetClientHierachyParamDto,
  GetDisabledSbusParamDto,
  GetOrgUtilizationDLParamsDto,
  InitBriefProjectDto,
  OrgUtilizationFilterFormDto,
  OrgUtilizationReportDto,
  PostOrgUtilParamsDto,
  sbuBriefDto,
  SbuTeamsDto,
} from '../../utilities/models'
import { useDispatch, useSelector } from 'react-redux'
import { alertActions, clientAction, reportAction, sbuAction } from '../../redux/actions'
import { validateFormData } from '../../utilities/helpers'
import moment from 'moment'

const OrgUtilizationReport = () => {
  const INITIAL_FILTER_STATE: OrgUtilizationFilterFormDto = {
    sbu: {
      value: {} as sbuBriefDto,
      validator: 'object',
      isRequired: false,
      error: null,
      disable: false,
    },
    project: {
      value: {} as InitBriefProjectDto,
      validator: 'object',
      isRequired: false,
      error: null,
      disable: true,
    },
    startDate: { value: null, validator: 'date', isRequired: true, error: null, disable: false },
    endDate: { value: null, validator: 'date', isRequired: true, error: null, disable: false },
  }

  const dispatch = useDispatch()
  const allSbuList = useSelector((state: any) => state.sbu.allSbuList.data)
  const clientHierarchy = useSelector((state: any) => state.client.clientHierachy.data)
  const requestReportAlert: AlertDto = useSelector((state: any) => state.alerts.postOrgUtilReport)
  const reportsDataList = useSelector((state: any) => state.report.orgUtilizationReportDataList)
  const reportsIsLoading = useSelector(
    (state: any) => state.report.orgUtilizationReportDataList.isLoading
  )
  const reportFileKey = useSelector((state: any) => state.report.orgUtilizationReportDownload.data)
  const requestReportIsLoading = useSelector(
    (state: any) => state.report.orgUtilizationReport.isLoading
  )
  const downloadReportAlert: AlertDto = useSelector(
    (state: any) => state.alerts.orgUtilizationDownload
  )

  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(APP_TABLE_CONFIGS.DEFAULT_ROWS_PER_PAGE)
  const [reportFilterFormData, setReportFilterFormData] =
    useState<OrgUtilizationFilterFormDto>(INITIAL_FILTER_STATE)
  const [sbuTeamList, setSbuTeamList] = useState<SbuTeamsDto[]>([])
  const [allocationList, setAllocationList] = useState<OrgUtilizationReportDto[]>([])
  const [downloading, setDownloading] = useState<boolean>(false)
  const [reportId, setReportId] = useState(-1)
  const [fileNameDate, setFileNameDate] = useState<string>('')

  const getSBUList = () => {
    const sbuListParams: GetDisabledSbusParamDto = {
      getDisabled: 'false',
      getAll: true,
    }
    dispatch(sbuAction.allSbuList(sbuListParams))
  }

  const getClientHierarchy = () => {
    const clientHierarchyParams: GetClientHierachyParamDto = {
      getDisabled: false,
      getAll: true,
    }
    dispatch(clientAction.getAllClientHierchy(clientHierarchyParams))
  }

  const getReportList = () => {
    dispatch(reportAction.getOrgUtilizationReport())
  }

  const setDownloadInitState = () => {
    setDownloading(false)
    setFileNameDate('')
    setReportId(-1)
  }

  useEffect(() => {
    getSBUList()
    getClientHierarchy()
    getReportList()

    return () => {
      dispatch(reportAction.getOrgUtilizationDownloadClear())
    }
  }, [])

  useEffect(() => {
    setAllocationList(reportsDataList.data)
  }, [reportsDataList])

  const downloadURI = async (uri: string, name: string) => {
    try {
      const response = await fetch(uri)
      if (!response.ok) {
        throw new Error(`Failed to fetch file: ${response.status} ${response.statusText}`)
      }
      const blob = await response.blob()

      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', name)

      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (e) {
      console.error(e)
    } finally {
      setDownloadInitState()
    }
  }

  useEffect(() => {
    if (reportFileKey.url) {
      downloadURI(
        reportFileKey.url,
        `Resource Utilization Report - ${moment(fileNameDate).format(DATE_TIME_FORMAT)}.xlsx`
      )
    }
  }, [reportFileKey])

  useEffect(() => {
    if (downloadReportAlert.message) {
      setDownloadInitState()
    }
  }, [downloadReportAlert])

  const onRefreshGrid = () => {
    getReportList()
  }

  const onFilterHandleChange = (property: string, value: any) => {
    switch (property) {
      case 'sbu':
        setReportFilterFormData({
          ...reportFilterFormData,
          sbu: {
            ...reportFilterFormData.sbu,
            value: value === null ? INITIAL_FILTER_STATE.sbu.value : value,
            error: null,
          },
          project: {
            ...reportFilterFormData.project,
            value: INITIAL_FILTER_STATE.project.value,
            disable: false,
            error: null,
          },
        })
        if (value) {
          setSbuTeamList(filterTeamsByClientHierarchy(value.id))
        }
        break
      case 'project':
        setReportFilterFormData({
          ...reportFilterFormData,
          project: {
            ...reportFilterFormData.project,
            value: value === null ? INITIAL_FILTER_STATE.project.value : value,
            error: null,
          },
        })
        break
      case 'startDate':
        setReportFilterFormData({
          ...reportFilterFormData,
          startDate: {
            ...reportFilterFormData.startDate,
            value: value,
            error: null,
          },
          endDate: {
            ...reportFilterFormData.endDate,
            value: INITIAL_FILTER_STATE.endDate.value,
            error: null,
          },
        })
        break
      default:
        setReportFilterFormData({
          ...reportFilterFormData,
          [property]: {
            ...reportFilterFormData[property as keyof typeof reportFilterFormData],
            value,
            error: null,
          },
        })
    }
  }

  const filterTeamsByClientHierarchy = (id: number): SbuTeamsDto[] => {
    const projectList: SbuTeamsDto[] = []
    const clients = clientHierarchy.filter((item: any) => item.sbuId === id)
    if (clients?.length > 0) {
      for (const client of clients) {
        for (const teams of client.teams) {
          projectList.push({
            teamId: teams.teamId,
            teamName: teams.teamName,
          })
        }
      }
    }
    return projectList
  }

  const handleInputFocus = (property: string) => {
    setReportFilterFormData({
      ...reportFilterFormData,
      [property]: {
        ...reportFilterFormData[property as keyof typeof reportFilterFormData],
        error: null,
      },
    })
  }

  const clearFilters = (): void => {
    setReportFilterFormData(INITIAL_FILTER_STATE)
  }

  const requestForReport = async () => {
    const [validateData, isValid] = await validateFormData(reportFilterFormData)
    setReportFilterFormData(validateData)
    if (isValid) {
      const filterFormParamsDto: PostOrgUtilParamsDto = {
        sbuId: reportFilterFormData.sbu.value.id,
        projectId: reportFilterFormData.project.value.id,
        startDate: moment(reportFilterFormData.startDate.value).format(DATE_FORMAT),
        endDate: moment(reportFilterFormData.endDate.value).format(DATE_FORMAT),
      }
      dispatch(reportAction.postOrgUtilizationReport(filterFormParamsDto))
    }
  }

  const closePostOrgUtilReportAlert = () => {
    dispatch(alertActions.clearPostOrgUtilReport())
  }

  const closeOrgUtilizationDownloadAlert = () => {
    dispatch(alertActions.clearOrgUtilizationDownloadClear())
  }

  const handleChangePage = (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const downloadOrgUtilReport = (reportId: number, startDate: string) => {
    const params: GetOrgUtilizationDLParamsDto = {
      id: reportId,
    }
    setDownloading(true)
    dispatch(reportAction.getOrgUtilizationDownload(params))
    setFileNameDate(startDate)
    setReportId(reportId)
  }

  return (
    <React.Fragment>
      <AppLayout
        breadcrumb={BREAD_CRUB.HERA_RESOURCE_UTILIZATION_REPORT}
        componentTitle="Resource Utilization Report"
      >
        <p
          style={{
            paddingBottom: 7,
            margin: 0,
            fontWeight: 400,
            fontSize: '24px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          Resource Utilization Report
          <Tooltip
            style={{ marginLeft: '5px', marginTop: '3px' }}
            title="Resource Utilization Report data is displayed based on your entitlements"
          >
            <InfoOutlinedIcon fontSize="small"></InfoOutlinedIcon>
          </Tooltip>
        </p>
        <Divider className="dividerStyle" />
        <br />
        <Grid container spacing={2} direction="row">
          <Grid size={{ md: 3 }} direction="column" className="sectionTitleHolder">
            <h3 className="font-weight-bold">Generate Resource Utilization Report</h3>
            <p>
              Project and Allocation End Date fields are disabled until after SBU and Allocation
              Start Date selection.
            </p>
            <p>The start and end date fields are mandatory, while other fields are optional.</p>
          </Grid>
          <Grid size={{ md: 7 }} direction="column" spacing={5} alignItems="center">
            <OrgUtilizeReportForm
              onFilterHandleChange={onFilterHandleChange}
              reportFilterFormData={reportFilterFormData}
              sbuList={allSbuList?.data || []}
              sbuTeamList={sbuTeamList || []}
              handleInputFocus={handleInputFocus}
              clearFilters={clearFilters}
              requestForReport={requestForReport}
              requestReportIsLoading={requestReportIsLoading}
            />
          </Grid>
        </Grid>
        <Divider className="dividerStyle" />
        <br />
        {requestReportAlert.message && (
          <Alert onClose={closePostOrgUtilReportAlert} severity={requestReportAlert.severity}>
            {requestReportAlert.message}
          </Alert>
        )}
        {downloadReportAlert.message && (
          <Alert onClose={closeOrgUtilizationDownloadAlert} severity={downloadReportAlert.severity}>
            {downloadReportAlert.message}
          </Alert>
        )}
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <OrgUtilizeReportTable
              page={page}
              rowsPerPage={rowsPerPage}
              filterRows={allocationList || []}
              reportsIsLoading={reportsIsLoading}
              sbuList={allSbuList?.data || []}
              sbuTeamList={sbuTeamList || []}
              downloadReport={downloadOrgUtilReport}
              refreshGrid={onRefreshGrid}
              downloading={downloading}
              reportId={reportId}
            >
              <AppTablePagination
                data={allocationList || []}
                page={page}
                rowsPerPage={rowsPerPage}
                handleChangePage={handleChangePage}
                handleChangeRowsPerPage={handleChangeRowsPerPage}
              />
            </OrgUtilizeReportTable>
          </Grid>
        </Grid>
      </AppLayout>
    </React.Fragment>
  )
}

export default OrgUtilizationReport
