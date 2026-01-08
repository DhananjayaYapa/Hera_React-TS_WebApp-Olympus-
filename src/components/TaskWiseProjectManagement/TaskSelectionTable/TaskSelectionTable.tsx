import React from 'react'

import { StyledTableCell, StyledTableRow } from '../../../assets/theme/theme'
import type { CategoriesDto, UserClientHierarchyTeamsDto } from '../../../utilities/models'

import {
  Table,
  TableHead,
  TableBody,
  TableContainer,
  FormControlLabel,
  Checkbox,
  ListItemButton,
  TableRow,
  Button,
  CircularProgress,
  Typography,
  Alert,
} from '@mui/material'
import { ExpandLess, ExpandMore } from '@mui/icons-material'

interface TaskSelectionTableProps {
  selectedProject: UserClientHierarchyTeamsDto | null
  categories: CategoriesDto[]
  taskListIsLoading: boolean
  error: string | null
  onToggleCategory: (categoryId: number) => void
  handleTaskManagement: (taskId: number, taskName: string, action: boolean) => void
  onSaveTask(): void
  isLoading: boolean
  onReset(): void
  taskChanges: number
}

const TaskSelectionTable: React.FC<TaskSelectionTableProps> = ({
  selectedProject,
  categories,
  taskListIsLoading,
  error,
  onToggleCategory,
  handleTaskManagement,
  onSaveTask,
  isLoading,
  onReset,
  taskChanges,
}) => {
  return (
    <TableContainer>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {!selectedProject && !taskListIsLoading && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Please select a project from the dropdown to view and manage available tasks.
        </Alert>
      )}

      {taskListIsLoading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
          <CircularProgress />
        </div>
      ) : (
        <Table>
          <TableHead>
            <StyledTableRow>
              <StyledTableCell align="left">No</StyledTableCell>
              <StyledTableCell align="left">Task Name</StyledTableCell>
              <StyledTableCell align="left" width={70}>
                Select
              </StyledTableCell>
            </StyledTableRow>
          </TableHead>
          <TableBody>
            {categories.map((category, categoryIndex) => (
              <React.Fragment key={category.categoryId}>
                <TableRow sx={{ cursor: 'pointer', backgroundColor: '#f9f9f9' }}>
                  <StyledTableCell align="left">{categoryIndex + 1}</StyledTableCell>
                  <StyledTableCell align="left">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span>{category.categoryName}</span>
                    </div>
                  </StyledTableCell>
                  <StyledTableCell align="left" width={70}>
                    <ListItemButton
                      sx={{
                        padding: '0px 5px 0px 10px',
                        backgroundColor: '#f9f9f9',
                      }}
                      onClick={() => onToggleCategory(category.categoryId)}
                    >
                      {category?.isExpanded ? <ExpandLess /> : <ExpandMore />}
                    </ListItemButton>
                  </StyledTableCell>
                </TableRow>

                {category?.isExpanded &&
                  category.taskList &&
                  category.taskList.length > 0 &&
                  category.taskList.map((task, taskIndex) => (
                    <TableRow key={task.taskId}>
                      <StyledTableCell align="left" sx={{ paddingLeft: 4 }}>
                        {categoryIndex + 1}.{taskIndex + 1}
                      </StyledTableCell>
                      <StyledTableCell align="left" sx={{ paddingLeft: 4 }}>
                        {task.taskName}
                      </StyledTableCell>
                      <StyledTableCell align="right" width={70}>
                        <div className="layout-row">
                          <FormControlLabel
                            control={
                              <Checkbox
                                key={task.taskId}
                                checked={task.isEnable}
                                disabled={task?.hasEntry}
                                onChange={(event) => {
                                  event.stopPropagation()
                                  handleTaskManagement(
                                    task.taskId,
                                    task.taskName,
                                    event.target.checked
                                  )
                                }}
                              />
                            }
                            label=""
                          />
                        </div>
                      </StyledTableCell>
                    </TableRow>
                  ))}
              </React.Fragment>
            ))}

            {categories.length === 0 && selectedProject && !taskListIsLoading && (
              <TableRow>
                <StyledTableCell colSpan={3} align="center">
                  <Typography variant="body2" color="text.secondary">
                    No tasks available for this project.
                  </Typography>
                </StyledTableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '15px' }}>
        <Button
          variant="outlined"
          disabled={isLoading || taskListIsLoading || categories.length === 0 || taskChanges === 0}
          onClick={onReset}
          sx={{ marginX: '15px' }}
        >
          Reset
        </Button>
        <Button
          variant="contained"
          onClick={onSaveTask}
          disabled={isLoading || taskListIsLoading || categories.length === 0 || taskChanges === 0}
        >
          {isLoading && <CircularProgress size="20px" className="loading" />}
          Save
        </Button>
      </div>
    </TableContainer>
  )
}

export default TaskSelectionTable
