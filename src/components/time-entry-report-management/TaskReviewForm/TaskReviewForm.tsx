import {
  Autocomplete,
  Button,
  CircularProgress,
  FormControlLabel,
  Grid,
  IconButton,
  Stack,
  Switch,
  TextField,
} from '@mui/material'
import { useCallback, useEffect, useState } from 'react'
import type {
  UserClientHierarchyDto,
  UserClientHierarchyTeamsDto,
  UserClientHierarchyUserDto,
} from '../../../utilities/models'
import styles from './TaskReviewForm.module.scss'
import { KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material'

const TaskReviewForm: React.FC<{
  clientHierachy: UserClientHierarchyDto[]
  onClientChange?: (client: UserClientHierarchyDto | null) => void
  clientValue?: UserClientHierarchyDto | null
  clientHierarchyProjectList: UserClientHierarchyTeamsDto[]
  onProjectChange?: (project: UserClientHierarchyTeamsDto | null) => void
  projectValue?: UserClientHierarchyTeamsDto | null
  clientHierarchyUsersList: UserClientHierarchyUserDto[]
  onReset: () => void
  isLoading: boolean
  isFetched: boolean
  onEmployeeChange?: (employee: UserClientHierarchyUserDto | null) => void
  employeeValue?: UserClientHierarchyUserDto | null
  onViewTimeSheet: () => void
}> = (props) => {
  const handleReset = useCallback(() => {
    props.onClientChange?.(null)
    props.onProjectChange?.(null)
    props.onEmployeeChange?.(null)
    props.onReset?.()
  }, [props])
  const [showEmployees, setShowEmployees] = useState(false)
  const [page, setPage] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const rowsPerPage = 5

  useEffect(() => {
    setShowEmployees(false)
    setSelectedIndex(null)
    setPage(0)
    props.onEmployeeChange?.(null)
  }, [props.projectValue])

  useEffect(() => {
    if (props.employeeValue && props.clientValue) {
      props.onViewTimeSheet?.()
    }
  }, [props.employeeValue, props.clientValue])

  return (
    <Grid container spacing={2} alignItems="center" sx={{ pb: 2, pt: 2 }}>
      <Grid size={{ md: 3 }}>
        <Autocomplete
          size={'small'}
          fullWidth
          value={props.clientValue || null}
          onChange={(_, newValue) => {
            props.onClientChange?.(newValue)
            if (newValue === null) {
              handleReset()
            }
          }}
          options={props.clientHierachy}
          getOptionLabel={(option) => option.clientName || ''}
          renderInput={(params) => <TextField {...params} label="Client" />}
        />
      </Grid>
      <Grid size={{ md: 3 }}>
        <Autocomplete
          size={'small'}
          fullWidth
          value={props.projectValue || null}
          onChange={(_, newValue) => {
            props.onProjectChange?.(newValue)
            if (newValue === null) {
              handleReset()
            }
          }}
          options={props.clientHierarchyProjectList}
          getOptionLabel={(option) => option.teamName || ''}
          renderInput={(params) => <TextField {...params} label="Project" />}
        />
      </Grid>
      <Grid size={{ md: 6 }}>
        <Stack style={{ float: 'right' }} direction={'row'}>
          <FormControlLabel
            value="start"
            className={styles.switchStyle}
            control={
              <Switch
                size="small"
                color="primary"
                checked={showEmployees}
                onChange={(e) => {
                  const checked = e.target.checked
                  setShowEmployees(checked)
                  if (!checked) {
                    setSelectedIndex(null)
                    props.onEmployeeChange?.(null)
                    setPage(0)
                  }
                }}
              />
            }
            label="Show Employee"
            labelPlacement="start"
            disabled={
              (!props.clientValue && !props.projectValue) ||
              !props.clientHierarchyUsersList ||
              props.clientHierarchyUsersList.length === 0
            }
            checked={showEmployees}
          />
          <Button
            className="filterBtn"
            color="primary"
            variant="contained"
            disabled={!props.clientValue && !props.projectValue && !props.employeeValue}
            disableFocusRipple
            onClick={props.onViewTimeSheet}
          >
            {!props.isFetched && props.isLoading && (
              <CircularProgress size="20px" className="loading" />
            )}
            View
          </Button>
          <Button
            className={styles.clearBtnStyle}
            color="inherit"
            variant="contained"
            onClick={() => {
              setShowEmployees(false)
              setSelectedIndex(null)
              setPage(0)
              props.onEmployeeChange?.(null)
              handleReset()
            }}
            disabled={!props.clientValue}
          >
            Reset
          </Button>
        </Stack>
      </Grid>

      {showEmployees && props.clientHierarchyUsersList?.length > 0 && (
        <Grid size={{ xs: 12 }}>
          {/* Employee Buttons */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              marginTop: '10px',
              justifyContent: 'flex-start',
            }}
          >
            {props.clientHierarchyUsersList
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((user, index) => {
                const absoluteIndex = page * rowsPerPage + index
                return (
                  <Button
                    key={user.username}
                    variant="outlined"
                    color={selectedIndex === absoluteIndex ? 'primary' : 'secondary'}
                    onClick={() => {
                      setSelectedIndex(absoluteIndex)
                      props.onEmployeeChange?.(user.username ? user : null)
                    }}
                    style={{
                      textTransform: 'none',
                      minWidth: '200px',
                      borderWidth: selectedIndex === absoluteIndex ? '2px' : '1px',
                      margin: '4px',
                    }}
                  >
                    {`${user.firstName} ${user.lastName}`}
                  </Button>
                )
              })}
          </div>
          {/* Pagination Controls */}
          {showEmployees && props.clientHierarchyUsersList?.length > 0 && (
            <Grid
              size={{ md: 12 }}
              sx={{
                display: 'flex',
                width: '100%',
                justifyContent: 'flex-end',
                alignItems: 'center',
                mt: '10px',
                gap: '10px',
              }}
            >
              <IconButton
                onClick={() => setPage(page - 1)}
                disabled={page === 0}
                aria-label="previous page"
                size="small"
              >
                <KeyboardArrowLeft />
              </IconButton>

              <span>
                {selectedIndex !== null
                  ? `${selectedIndex + 1}/${props.clientHierarchyUsersList.length}`
                  : `${page * rowsPerPage + 1}–${Math.min(
                      (page + 1) * rowsPerPage,
                      props.clientHierarchyUsersList.length
                    )} / ${props.clientHierarchyUsersList.length}`}
              </span>

              <IconButton
                onClick={() => setPage(page + 1)}
                disabled={(page + 1) * rowsPerPage >= props.clientHierarchyUsersList.length}
                aria-label="next page"
                size="small"
              >
                <KeyboardArrowRight />
              </IconButton>
            </Grid>
          )}     
        </Grid>
      )}
    </Grid>
  )
}
export default TaskReviewForm
