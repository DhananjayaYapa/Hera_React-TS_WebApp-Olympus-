/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  Grid,
  Stack,
  Switch,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import React from 'react'
import type {
  AllocationTypeDto,
  ReportsFilterFormDto,
  InitialSbuDto,
  InitProjectRoleDto,
  UserClientHierarchyDto,
  UserClientHierarchyTeamsDto,
  UserClientHierarchyUserDto,
} from '../../../utilities/models'
import { v4 as uuid } from 'uuid'
import styles from './EmpHistoryAndUtilizeReportForm.module.scss'
import { DATE_FORMAT } from '../../../utilities/constants'
import { DesktopDatePicker, LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment'
import moment from 'moment'

const EmpHistoryAndUtilizationReportForm: React.FC<{
  reportFilterFormData: ReportsFilterFormDto
  onFilterHandleChange(property: string, value: any): void
  onReportTypeHandleChange(property: string, value: any): void
  clearFilters(): void
  isAdvancedFilterOnclick(event: React.ChangeEvent<HTMLInputElement>): void
  userList: UserClientHierarchyUserDto[]
  designationList: InitProjectRoleDto[]
  clientHierachy: UserClientHierarchyDto[]
  clientHierarchyProjectList: UserClientHierarchyTeamsDto[]
  allocationTypes: AllocationTypeDto[]
  sbuList: InitialSbuDto[]
  searchCriticalList: string[]
  getFilteredAllocationList(): void
  handleInputFocus(property: string): void
  isHistoricalData: boolean
  reportsIsloading: boolean
  clientHierachyIsloading: boolean
  isAdvancedFilter: boolean
}> = (props) => {
  return (
    <div>
      <Grid container spacing={3}>
        {/* <Grid size={{ }} md={3} className="sectionTitleHolder">
          <h3>Generate Reports</h3>
          <p>Select type of report need to generate.</p>
          <Grid size={{ }} md={12}>
            <FormControl>
              <RadioGroup
                onChange={(event, value) => props.onReportTypeHandleChange('reportType', value)}
                aria-labelledby="demo-radio-buttons-group-label"
                defaultValue="utilization"
                name="radio-buttons-group"
              >
                <FormControlLabel value="history" control={<Radio size='small' />} label="Employee History Report" />
                <FormControlLabel value="utilization" control={<Radio size='small' />} label="Utilization Report" />

              </RadioGroup>
            </FormControl>
          </Grid>

        </Grid> */}
        <Grid size={{ md: 12, xs: 12, sm: 12 }}>
          <Grid container spacing={2}>
            <Grid size={{ md: 2.4, xs: 12, sm: 12 }}>
              <Autocomplete
                value={props.reportFilterFormData.sbu.value}
                fullWidth
                size="small"
                options={props.sbuList.map((sbu) => {
                  return { name: sbu.sbuName, id: sbu.sbuId }
                })}
                disabled={props.clientHierachyIsloading}
                renderOption={(props, option) => {
                  return (
                    <li {...props} key={option.id}>
                      {option.name}
                    </li>
                  )
                }}
                getOptionLabel={(option) => option.name || ''}
                onChange={(event, value) => props.onFilterHandleChange('sbu', value)}
                renderInput={(params) => <TextField {...params} label="SBU" color="primary" />}
              />
            </Grid>
            <Grid size={{ md: 2.4, xs: 12, sm: 12 }}>
              <Autocomplete
                color="primary"
                size="small"
                // disableClearable
                disabled={props.clientHierachyIsloading}
                value={props.reportFilterFormData.clientName.value}
                options={
                  props.clientHierachy.map((client: UserClientHierarchyDto) => ({
                    id: client.clientId,
                    sbuId: client.sbuId,
                    name: client.clientName,
                    teams: client.teams,
                  })) || []
                }
                renderOption={(props, option) => {
                  return (
                    <li {...props} key={uuid()}>
                      {option.name}
                    </li>
                  )
                }}
                onChange={(event, value) => props.onFilterHandleChange('clientName', value)}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                getOptionLabel={(option: any) => option.name || ''}
                renderInput={(params) => <TextField {...params} label="Client" />}
              />
            </Grid>

            <Grid size={{ md: 2.4, xs: 12, sm: 12 }}>
              <Autocomplete
                fullWidth
                size="small"
                disabled={props.clientHierachyIsloading}
                value={props.reportFilterFormData.projectName.value}
                options={
                  props.clientHierarchyProjectList?.map((project) => ({
                    id: project.teamId,
                    name: project.teamName,
                    users: project.users,
                  })) || []
                }
                renderOption={(props, option) => {
                  return (
                    <li {...props} key={option.id}>
                      {option.name}
                    </li>
                  )
                }}
                getOptionLabel={(option) => option.name || ''}
                onChange={(event, value) => props.onFilterHandleChange('projectName', value)}
                renderInput={(params) => <TextField {...params} label="Project" color="primary" />}
              />
            </Grid>
            <Grid size={{ md: 2.4, xs: 12, sm: 12 }}>
              <Autocomplete
                fullWidth
                size="small"
                value={props.reportFilterFormData.employeeName.value}
                disabled={props.clientHierachyIsloading}
                options={props.userList.map((emp) => {
                  return {
                    name: emp.firstName + ' ' + emp.lastName,
                    id: emp.userId,
                    username: emp.username,
                  }
                })}
                renderOption={(props, option) => {
                  return (
                    <li {...props} key={option.id}>
                      {option.name}
                    </li>
                  )
                }}
                getOptionLabel={(option) => option.name || ''}
                onChange={(event, value) => props.onFilterHandleChange('employeeName', value)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Employee"
                    color="primary"
                    required={props.reportFilterFormData.employeeName.isRequired}
                    error={props.reportFilterFormData.employeeName.error !== null}
                    helperText={props.reportFilterFormData.employeeName.error}
                    onFocus={() => props.handleInputFocus('employeeName')}
                  />
                )}
              />
            </Grid>
            <Grid size={{ md: 2.4, xs: 12, sm: 12 }}>
              <Autocomplete
                fullWidth
                size="small"
                options={
                  props.designationList.map((desig: any) => ({
                    id: desig.projectRoleId,
                    name: desig.projectRoleDisplayName,
                    roleName: desig.projectRoleName,
                  })) || []
                }
                value={props.reportFilterFormData.projectRoleName.value}
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                renderOption={(props, option, state) => {
                  return (
                    <Box component={'li'} {...props} key={option.id}>
                      <Tooltip placement="right" title={`${option.roleName}`}>
                        <Typography
                          style={{ textAlign: 'left', paddingLeft: '6px', paddingBottom: '6px' }}
                        >
                          {`${option.name}`}
                        </Typography>
                      </Tooltip>
                    </Box>
                  )
                }}
                getOptionLabel={(option) => option.name || ''}
                onChange={(event, value) => props.onFilterHandleChange('projectRoleName', value)}
                renderInput={(params) => (
                  <TextField {...params} label="Project Role" color="primary" />
                )}
              />
            </Grid>
            <Grid size={{ md: 2.4, xs: 12, sm: 12 }}>
              <Autocomplete
                fullWidth
                size="small"
                options={['Billable', 'Non-billable']}
                value={props.reportFilterFormData.isBillable.value}
                onChange={(event, value) => props.onFilterHandleChange('isBillable', value)}
                renderInput={(params) => <TextField {...params} label="Billable" color="primary" />}
              />
            </Grid>
            <Grid size={{ md: 2.4, xs: 12, sm: 12 }}>
              <Autocomplete
                fullWidth
                size="small"
                options={props.searchCriticalList}
                value={props.reportFilterFormData.isCritical.value}
                onChange={(_event, value) => props.onFilterHandleChange('isCritical', value)}
                disabled={props.reportFilterFormData.isBillable.value === 'Billable'}
                renderInput={(params) => <TextField {...params} label="Critical" color="primary" />}
              />
            </Grid>
            {props.isAdvancedFilter === false ? (
              <Grid size={{ md: 2.4 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      onChange={(event, value) =>
                        props.onReportTypeHandleChange('reportType', value)
                      }
                      size="small"
                      checked={props.isHistoricalData}
                    />
                  }
                  label="Include History"
                />
              </Grid>
            ) : null}

            {
              props.isAdvancedFilter ? (
                <React.Fragment>
                  <Grid size={{ md: 2.4, xs: 12, sm: 12 }}>
                    <LocalizationProvider dateAdapter={AdapterMoment}>
                      <DesktopDatePicker
                        label="Allocation Start"
                        views={['year', 'month', 'day']}
                        enableAccessibleFieldDOMStructure={false}
                        // maxDate={ props.createEmployeeFormData.endDate.value ? moment(props.createEmployeeFormData.endDate.value) : undefined }
                        value={
                          props.reportFilterFormData.projectStart.value
                            ? moment(props.reportFilterFormData.projectStart.value)
                            : null
                        }
                        format={DATE_FORMAT}
                        onChange={(value) => props.onFilterHandleChange('projectStart', value)}
                        slots={{ textField: TextField }}
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            color: 'primary',
                            size: 'small',
                            error: !!props.reportFilterFormData.projectStart.error,
                            helperText: props.reportFilterFormData.projectStart.error,
                            onFocus: () => props.handleInputFocus('projectStart'),
                          },
                        }}
                      />
                    </LocalizationProvider>
                  </Grid>
                  <Grid size={{ md: 2.4, xs: 12, sm: 12 }}>
                    <LocalizationProvider dateAdapter={AdapterMoment}>
                      <DesktopDatePicker
                        label="Allocation End"
                        views={['year', 'month', 'day']}
                        enableAccessibleFieldDOMStructure={false}
                        // maxDate={ props.createEmployeeFormData.endDate.value ? moment(props.createEmployeeFormData.endDate.value) : undefined }
                        value={
                          props.reportFilterFormData.projectEnd.value
                            ? moment(props.reportFilterFormData.projectEnd.value)
                            : null
                        }
                        format={DATE_FORMAT}
                        onChange={(value) => props.onFilterHandleChange('projectEnd', value)}
                        slots={{ textField: TextField }}
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            color: 'primary',
                            size: 'small',
                            error: !!props.reportFilterFormData.projectEnd.error,
                            helperText: props.reportFilterFormData.projectEnd.error,
                            onFocus: () => props.handleInputFocus('projectEnd'),
                          },
                        }}
                      />
                    </LocalizationProvider>
                  </Grid>
                  <Grid size={{ md: 2.4, xs: 12, sm: 12 }}>
                    <Autocomplete
                      fullWidth
                      size="small"
                      options={
                        props.designationList.map((desig: any) => ({
                          id: desig.projectRoleId,
                          name: desig.projectRoleDisplayName,
                          roleName: desig.projectRoleName,
                        })) || []
                      }
                      disabled={props.reportFilterFormData.designation.disable}
                      value={props.reportFilterFormData.designation.value}
                      // eslint-disable-next-line @typescript-eslint/no-unused-vars
                      renderOption={(props, option, state) => {
                        return (
                          <Box component={'li'} {...props} key={option.id}>
                            <Tooltip placement="right" title={`${option.roleName}`}>
                              <Typography
                                style={{
                                  textAlign: 'left',
                                  paddingLeft: '6px',
                                  paddingBottom: '6px',
                                }}
                              >
                                {`${option.name}`}
                              </Typography>
                            </Tooltip>
                          </Box>
                        )
                      }}
                      getOptionLabel={(option) => option.name || ''}
                      onChange={(event, value) => props.onFilterHandleChange('designation', value)}
                      renderInput={(params) => (
                        <TextField {...params} label="Designation" color="primary" />
                      )}
                    />
                  </Grid>

                  <Grid size={{ md: 2.4, xs: 12, sm: 12 }}>
                    <Autocomplete
                      value={props.reportFilterFormData.allocationType.value}
                      fullWidth
                      size="small"
                      options={
                        props.allocationTypes?.map((type: any) => {
                          return {
                            name: type.name,
                            id: type.id,
                            displayName: type.displayName,
                          }
                        }) || []
                      }
                      // disabled={props.isHistoryReport}
                      getOptionLabel={(option: any) => {
                        return option.displayName || ''
                      }}
                      onChange={(event, value) =>
                        props.onFilterHandleChange('allocationType', value)
                      }
                      renderInput={(params) => (
                        <TextField {...params} label="Allocation Status" color="primary" />
                      )}
                    />
                  </Grid>
                  <Grid size={{ md: 2.4, xs: 12, sm: 12 }}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          onChange={(event, value) =>
                            props.onReportTypeHandleChange('reportType', value)
                          }
                          size="small"
                          checked={props.isHistoricalData}
                        />
                      }
                      label="Include History"
                    />
                  </Grid>
                  <Grid size={{ md: 2.4 }}></Grid>
                </React.Fragment>
              ) : null
              //   <Grid size={{ }} xs={4.8} sm={4.8}>
              // </Grid>
            }
            <Grid size={{ md: 12, xs: 12, sm: 12 }}>
              <Stack style={{ float: 'right' }} direction={'row'}>
                <FormControlLabel
                  value="start"
                  className={styles.switchStyle}
                  control={
                    <Switch size="small" color="primary" onChange={props.isAdvancedFilterOnclick} />
                  }
                  label="Advanced Filter"
                  labelPlacement="start"
                  checked={props.isAdvancedFilter}
                />
                <Button
                  variant="contained"
                  className={'btnStyle'}
                  onClick={props.getFilteredAllocationList}
                  // disabled={props.isChangedForm}
                >
                  {props.reportsIsloading && (
                    <CircularProgress size="13px" className={styles.loading} />
                  )}
                  View Report
                </Button>
                <Button
                  variant="contained"
                  color="inherit"
                  className={'btnStyle'}
                  onClick={props.clearFilters}
                  // disabled={props.authLoading}
                >
                  Reset
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </div>
  )
}

export default EmpHistoryAndUtilizationReportForm
