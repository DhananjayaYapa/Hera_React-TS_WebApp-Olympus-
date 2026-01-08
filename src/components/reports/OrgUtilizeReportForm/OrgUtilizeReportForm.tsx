/* eslint-disable @typescript-eslint/no-explicit-any */
import { Autocomplete, Button, CircularProgress, Grid, Paper, TextField } from '@mui/material'
import React from 'react'
import type {
  InitialSbuDto,
  OrgUtilizationFilterFormDto,
  SbuTeamsDto,
} from '../../../utilities/models'
import { DesktopDatePicker, LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment'
import { DATE_FORMAT } from '../../../utilities/constants'
import styles from './OrgUtilizeReportForm.module.scss'
import moment from 'moment'

const OrgUtilizeReportForm: React.FC<{
  reportFilterFormData: OrgUtilizationFilterFormDto
  onFilterHandleChange: (property: string, value: any) => void
  sbuList: InitialSbuDto[]
  sbuTeamList: SbuTeamsDto[]
  handleInputFocus(property: string): void
  clearFilters(): void
  requestForReport(): void
  requestReportIsLoading: boolean
}> = (props) => {
  const sbuListOptions = props.sbuList.map((sbu) => ({ name: sbu.sbuName, id: sbu.sbuId }))
  const sbuTeamsListOptions = props.sbuTeamList.map((sbu) => ({
    name: sbu.teamName,
    id: sbu.teamId,
  }))
  return (
    <Paper style={{ padding: 10 }} square elevation={0}>
      <Grid container direction="row" spacing={2}>
        <Grid size={{ xs: 6, sm: 6 }}>
          <LocalizationProvider dateAdapter={AdapterMoment}>
            <DesktopDatePicker
              label="Allocation Start"
              enableAccessibleFieldDOMStructure={false}
              views={['year', 'month', 'day']}
              value={
                props.reportFilterFormData.startDate.value
                  ? moment(props.reportFilterFormData.startDate.value)
                  : null
              }
              format={DATE_FORMAT}
              onChange={(value) => props.onFilterHandleChange('startDate', value)}
              slots={{ textField: TextField }}
              slotProps={{
                textField: {
                  fullWidth: true,
                  color: 'primary',
                  size: 'small',
                  error: !!props.reportFilterFormData.startDate.error,
                  helperText: props.reportFilterFormData.startDate.error,
                  onFocus: () => props.handleInputFocus('startDate'),
                  required: props.reportFilterFormData.startDate.isRequired,
                },
              }}
            />
          </LocalizationProvider>
        </Grid>
        <Grid size={{ xs: 6, sm: 6 }}>
          <LocalizationProvider dateAdapter={AdapterMoment}>
            <DesktopDatePicker
              label="Allocation End"
              enableAccessibleFieldDOMStructure={false}
              views={['year', 'month', 'day']}
              value={
                props.reportFilterFormData.endDate.value
                  ? moment(props.reportFilterFormData.endDate.value)
                  : null
              }
              minDate={
                props.reportFilterFormData.startDate.value
                  ? moment(props.reportFilterFormData.startDate.value)
                  : undefined
              }
              maxDate={
                props.reportFilterFormData.startDate.value
                  ? moment(props.reportFilterFormData.startDate.value).add(1, 'year')
                  : undefined
              }
              format={DATE_FORMAT}
              onChange={(value) => props.onFilterHandleChange('endDate', value)}
              disabled={!props.reportFilterFormData.startDate.value}
              slots={{ textField: TextField }}
              slotProps={{
                textField: {
                  fullWidth: true,
                  color: 'primary',
                  size: 'small',
                  error: !!props.reportFilterFormData.endDate.error,
                  helperText: props.reportFilterFormData.endDate.error,
                  onFocus: () => props.handleInputFocus('endDate'),
                  required: props.reportFilterFormData.endDate.isRequired,
                },
              }}
            />
          </LocalizationProvider>
        </Grid>
        <Grid size={{ xs: 6, sm: 6 }}>
          <Autocomplete
            value={props.reportFilterFormData.sbu.value}
            fullWidth
            size="small"
            options={sbuListOptions}
            renderOption={(props, option) => {
              return (
                <li {...props} key={option.id}>
                  {option.name}
                </li>
              )
            }}
            getOptionLabel={(option) => option.name || ''}
            onChange={(event, value) => props.onFilterHandleChange('sbu', value)}
            isOptionEqualToValue={(option, value) => option.name === value.name}
            renderInput={(params) => (
              <TextField
                {...params}
                label="SBU"
                color="primary"
                required={props.reportFilterFormData.sbu.isRequired}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 6 }}>
          <Autocomplete
            color="primary"
            size="small"
            disabled={props.reportFilterFormData.project.disable}
            value={props.reportFilterFormData.project.value}
            options={sbuTeamsListOptions}
            renderOption={(props, option) => {
              return (
                <li {...props} key={option.id}>
                  {option.name}
                </li>
              )
            }}
            onChange={(event, value) => props.onFilterHandleChange('project', value)}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option: any) => option.name || ''}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Project"
                required={props.reportFilterFormData.project.isRequired}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 12 }} />
      </Grid>
      <Grid container size={{ xs: 12 }}>
        <Grid size={{ xs: 12 }}>
          <div>
            <Button
              type="submit"
              style={{ marginRight: 5 }}
              variant="contained"
              color="primary"
              onClick={props.requestForReport}
            >
              {props.requestReportIsLoading && (
                <CircularProgress size="13px" className={styles.loading} />
              )}
              View Report
            </Button>
            <Button variant="contained" color="primary" onClick={props.clearFilters}>
              Reset
            </Button>
          </div>
        </Grid>
      </Grid>
    </Paper>
  )
}

export default OrgUtilizeReportForm
