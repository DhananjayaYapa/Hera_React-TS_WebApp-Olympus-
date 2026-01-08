import React, { type ReactNode } from 'react'
import styles from './OrgUtilizeReportTable.module.scss'
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  Tooltip,
} from '@mui/material'
import { StyledTableCell, StyledTableRow } from '../../../assets/theme/theme'
import type { InitialSbuDto, OrgUtilizationReportDto, SbuTeamsDto } from '../../../utilities/models'
import {
  DATE_FORMAT,
  DATE_TIME_FORMAT,
  EXCEPTION_REPORT_STATUS,
} from '../../../utilities/constants'
import moment from 'moment'
import RefreshIcon from '@mui/icons-material/Refresh'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import DownloadForOfflineOutlinedIcon from '@mui/icons-material/DownloadForOfflineOutlined'

const OrgUtilizeReportTable: React.FC<{
  filterRows: OrgUtilizationReportDto[]
  reportsIsLoading: boolean
  page: number
  rowsPerPage: number
  sbuList: InitialSbuDto[]
  sbuTeamList: SbuTeamsDto[]
  downloadReport: (reportId: number, startDate: string) => void
  refreshGrid: () => void
  downloading: boolean
  reportId: number
  children: ReactNode
}> = (props) => {
  return (
    <Grid container spacing={2}>
      <Grid size={{ md: 12 }}>
        <Box display="flex" justifyContent="flex-end" sx={{ marginTop: '10px' }}>
          <Button variant="contained" color="primary" onClick={() => props.refreshGrid()}>
            <RefreshIcon />
            Refresh
          </Button>
          <Tooltip
            style={{ marginLeft: '5px', marginTop: '5px' }}
            title="Click this to refresh the grid."
            placement="top"
          >
            <InfoOutlinedIcon fontSize="small"></InfoOutlinedIcon>
          </Tooltip>
        </Box>
      </Grid>
      <Grid size={{ md: 3 }} className="sectionTitleHolder">
        <h3>Manage Reports</h3>
        <p>Click the download icon under Action to download Resource Utilization Report. </p>
      </Grid>
      <Grid size={{ md: 9 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <StyledTableRow>
                <StyledTableCell align="left" width={180}>
                  Created At
                </StyledTableCell>
                <StyledTableCell align="left" width={150}>
                  SBU
                </StyledTableCell>
                <StyledTableCell align="left" width={150}>
                  Project
                </StyledTableCell>
                <StyledTableCell align="left" width={150}>
                  Start Date
                </StyledTableCell>
                <StyledTableCell align="left" width={150}>
                  End Date
                </StyledTableCell>
                <StyledTableCell align="center" width={150}>
                  Status
                </StyledTableCell>
                <StyledTableCell align="center" width={150}>
                  Action
                </StyledTableCell>
              </StyledTableRow>
            </TableHead>
            <TableBody>
              {!props.reportsIsLoading &&
                props.filterRows.length > 0 &&
                (props.rowsPerPage > 0
                  ? props.filterRows.slice(
                      props.page * props.rowsPerPage,
                      props.page * props.rowsPerPage + props.rowsPerPage
                    )
                  : props.filterRows
                ).map((row: OrgUtilizationReportDto) => (
                  <StyledTableRow key={row.reportId}>
                    <StyledTableCell align="left">
                      {moment(row.createdAt).format(DATE_TIME_FORMAT)}
                    </StyledTableCell>
                    <StyledTableCell align="left">
                      {row.filters.sbuName ? row.filters.sbuName : '-'}
                    </StyledTableCell>
                    <StyledTableCell align="left">
                      {row.filters.projectName ? row.filters.projectName : '-'}
                    </StyledTableCell>
                    <StyledTableCell align="left">
                      {moment(row.filters.startDate).format(DATE_FORMAT)}
                    </StyledTableCell>
                    <StyledTableCell align="left">
                      {moment(row.filters.endDate).format(DATE_FORMAT)}
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      <span className={`${styles.status} ${styles[row.status?.toLowerCase()]}`}>
                        {' '}
                        {row.status}{' '}
                      </span>
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      {!row.hasReportData ? (
                        row.status === EXCEPTION_REPORT_STATUS.COMPLETED ? (
                          'No Data Found'
                        ) : (
                          '-'
                        )
                      ) : (
                        <Tooltip title="Download File">
                          {row.reportId === props.reportId && props.downloading ? (
                            <CircularProgress color="inherit" size={20} />
                          ) : (
                            <DownloadForOfflineOutlinedIcon
                              color="inherit"
                              onClick={() => props.downloadReport(row.reportId, row.createdAt)}
                            ></DownloadForOfflineOutlinedIcon>
                          )}
                        </Tooltip>
                      )}
                    </StyledTableCell>
                  </StyledTableRow>
                ))}
              {!props.reportsIsLoading && props.filterRows.length === 0 && (
                <StyledTableRow>
                  <StyledTableCell colSpan={8} align="left">
                    No Records To Display.
                  </StyledTableCell>
                </StyledTableRow>
              )}
              {props.reportsIsLoading && (
                <StyledTableRow>
                  <StyledTableCell colSpan={8} align="center">
                    <CircularProgress color="primary" size={20} /> Loading...
                  </StyledTableCell>
                </StyledTableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {props.children}
      </Grid>
    </Grid>
  )
}

export default OrgUtilizeReportTable
