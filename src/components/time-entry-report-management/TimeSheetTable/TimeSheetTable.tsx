import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Popper,
  Table,
  TableBody,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
} from '@mui/material'
import React, { useRef } from 'react'
import {
  StyledTimeSheetTableCell,
  StyledTimeSheetTableRow,
  StyledTableBoldCell,
} from '../../../assets/theme/theme'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import {
  getColumnColor,
  getMondayToSundayRange,
  getWeekDaysMondayToSunday,
  getWeekRangeForDate,
  isCellDisabled,
  isFutureAllocatedDate,
} from '../../../utilities/helpers/commonFunctions'
import { ArrowLeft, ArrowRight, CalendarToday, InfoOutlined } from '@mui/icons-material'
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment'
import { LocalizationProvider } from '@mui/x-date-pickers'
import moment from 'moment'
import { Box, Stack, Typography } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import RefreshOutlined from '@mui/icons-material/RefreshOutlined'

import { legends, TIME_ENTRY_COLORS } from '../../../utilities/constants/colors.constants'
import type { TimeSheet } from '../../../utilities/models/timeSheet.model'

moment.updateLocale('en-gb', {
  week: {
    dow: 1,
    doy: 4,
  },
})

const TimeSheetTable: React.FC<{
  selectedDate: Date | null
  setSelectedDate: (value: Date | null) => void
  handleOnPreviousWeek: () => void
  handleOnNextWeek: () => void
  timeSheet: TimeSheet[]
  handleOnRefresh: () => void
  isLoading: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  selectedEmployee: any
  openPopover: (
    e: React.MouseEvent<HTMLElement>,
    comment?: string | null,
    task?: string | null
  ) => void
  closePopover: () => void
}> = (props) => {
  const { setSelectedDate, selectedDate, timeSheet, handleOnPreviousWeek, handleOnNextWeek } = props

  const [open, setOpen] = React.useState(false)

  const buttonRef = useRef<HTMLButtonElement | null>(null)

  const DAYS = selectedDate ? getWeekDaysMondayToSunday(selectedDate) : []

  const { selectedEmployee } = props

  interface EllipsisCellProps {
    text: string
    taskName: string
    onShowMore: (text: string, taskName: string) => void
  }

  const EllipsisCell = ({ text, taskName, onShowMore }: EllipsisCellProps) => {
    const textRef = React.useRef<HTMLSpanElement>(null)
    const containerRef = React.useRef<HTMLDivElement>(null)
    const [showMore, setShowMore] = React.useState(false)

    React.useEffect(() => {
      const checkOverflow = () => {
        const textElement = textRef.current
        const container = containerRef.current

        if (!textElement || !container) return

        // Create a temporary span to measure the actual text width
        const tempSpan = document.createElement('span')
        tempSpan.style.visibility = 'hidden'
        tempSpan.style.position = 'absolute'
        tempSpan.style.whiteSpace = 'nowrap'
        tempSpan.style.font = window.getComputedStyle(textElement).font
        tempSpan.textContent = text

        document.body.appendChild(tempSpan)
        const textWidth = tempSpan.offsetWidth
        document.body.removeChild(tempSpan)

        // Get available width (container width minus some padding for the "more" button)
        const availableWidth = container.offsetWidth - 60 // Reserve space for "more" button

        // Show "more" button if text width exceeds available width
        setShowMore(textWidth > availableWidth)
      }

      checkOverflow()
      window.addEventListener('resize', checkOverflow)
      return () => window.removeEventListener('resize', checkOverflow)
    }, [text])

    return (
      <StyledTimeSheetTableCell
        sx={{
          border: '1px solid #060606ff',
          width: '220px',
          maxWidth: '220px',
        }}
      >
        <Box ref={containerRef} sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <Typography
            ref={textRef}
            component="span"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              flexGrow: 1,
              minWidth: 0,
              fontSize: '0.7rem',
            }}
          >
            {text}
          </Typography>

          {showMore && (
            <Button
              size="small"
              onClick={() => onShowMore(text, taskName)}
              sx={{
                flexShrink: 0,
                ml: 1,
                p: 0,
                minWidth: 'auto',
                fontSize: '0.75rem',
                textTransform: 'none',
              }}
            >
              more
            </Button>
          )}
        </Box>
      </StyledTimeSheetTableCell>
    )
  }

  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [dialogText, setDialogText] = React.useState('')
  const [dialogTaskName, setDialogTaskName] = React.useState('')

  const handleShowMore = (text: string, taskName: string) => {
    setDialogText(text)
    setDialogTaskName(taskName)
    setDialogOpen(true)
  }

  interface TextDialogProps {
    open: boolean
    onClose: () => void
    text: string
    taskName: string
  }

  const SummaryDialog = ({ open, onClose, text, taskName }: TextDialogProps) => {
    return (
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="h6" fontWeight={700}>
              Comment Summary of{' '}
              {selectedDate &&
                `${moment(getMondayToSundayRange(selectedDate).startOfWeek).format('MMM DD')} -
                ${moment(getMondayToSundayRange(selectedDate).endOfWeek).format('MMM DD')}`}
            </Typography>

            <IconButton
              aria-label="close"
              sx={{
                position: 'absolute',
                right: 8,
                top: 8,
              }}
            >
              <CloseIcon onClick={onClose} />
            </IconButton>
          </Box>
          <Typography fontSize={18} fontWeight={500}>
            Task Name : {taskName}
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          {text.split(/(?=\d{4}-\d{2}-\d{2})/).map((line, i, arr) => {
            let cleaned = line.trim()
            if (arr.length === 1 || i === arr.length - 1) {
              cleaned = cleaned.replace(/,\s*$/, '')
            }
            const [date, ...rest] = cleaned.split(' - ')
            const comment = rest.join(' - ')
            return (
              <Typography key={i}>
                <strong>{date}</strong>
                {comment && ` - ${comment}`}
              </Typography>
            )
          })}
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} variant="text" color={'inherit'}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    )
  }
  return (
    <>
      {/* Legend Row */}
      <Stack direction="row" spacing={4} sx={{ my: 2 }}>
        {legends
          .filter((legend) => {
            if (!selectedEmployee) {
              return legend.label !== 'Full day Leave' && legend.label !== 'Half day Leave'
            }
            return true
          })
          .map(({ color, label }) => (
            <Stack key={label} direction="row" spacing={1} alignItems="center">
              <Box sx={{ width: 16, height: 16, bgcolor: color, border: '1px solid #000' }} />
              <Typography variant="body2">{label}</Typography>
            </Stack>
          ))}
      </Stack>

      <Table>
        <TableHead style={{ border: '1px solid #060606ff ' }}>
          <TableRow>
            <StyledTimeSheetTableCell
              rowSpan={2}
              style={{
                border: '1px solid #060606ff ',
                verticalAlign: 'middle',
                textAlign: 'center',
                width: '90px',
                backgroundColor: TIME_ENTRY_COLORS.DEFAULT,
                fontWeight: 700,
              }}
            >
              Client
            </StyledTimeSheetTableCell>
            <StyledTimeSheetTableCell
              style={{
                minWidth: '270px',
                border: '1px solid #060606ff ',
                textAlign: 'center',
                backgroundColor: TIME_ENTRY_COLORS.DEFAULT,
                fontWeight: 400,
              }}
            >
              <IconButton onClick={handleOnPreviousWeek}>
                <ArrowLeft />
              </IconButton>
              {selectedDate && getMondayToSundayRange(selectedDate).startOfWeek} to {` `}
              {selectedDate && getMondayToSundayRange(selectedDate).endOfWeek}
              <IconButton
                onClick={handleOnNextWeek}
                disabled={
                  selectedDate !== null &&
                  getWeekRangeForDate(selectedDate).endOfWeek >
                    moment(new Date()).format('YYYY-MM-DD')
                }
              >
                <ArrowRight />
              </IconButton>
              <Box sx={{ alignItem: 'center' }}>
                <LocalizationProvider dateAdapter={AdapterMoment} adapterLocale="en-gb">
                  <DatePicker
                    open={open}
                    value={selectedDate ? moment(selectedDate) : null}
                    onChange={(newValue) => {
                      setSelectedDate(newValue as Date | null)
                    }}
                    onAccept={(newValue) => {
                      setSelectedDate(newValue as Date | null)
                      setOpen(false)
                    }}
                    onClose={() => {
                      setOpen(false)
                    }}
                    maxDate={moment(new Date())}
                    slotProps={{
                      actionBar: {
                        actions: ['cancel', 'accept'],
                      },
                    }}
                    slots={{
                      field: () => null,
                      popper: (props) => (
                        <Popper
                          {...props}
                          open={open}
                          anchorEl={buttonRef.current}
                          placement="bottom-start"
                        />
                      ),
                    }}
                  />
                  <IconButton
                    size="small"
                    ref={buttonRef}
                    disabled={props.isLoading}
                    onClick={() => setOpen(true)}
                  >
                    <CalendarToday />
                  </IconButton>
                </LocalizationProvider>

                <IconButton
                  onClick={() => {
                    props.closePopover()
                    props.handleOnRefresh()
                  }}
                  disabled={props.isLoading}
                  size="small"
                >
                  <RefreshOutlined />
                </IconButton>
              </Box>
            </StyledTimeSheetTableCell>
            {selectedDate &&
              DAYS?.map((day, idx) => (
                <StyledTimeSheetTableCell
                  key={idx}
                  style={{
                    border: '1px solid #060606ff ',
                    verticalAlign: 'top',
                    backgroundColor: TIME_ENTRY_COLORS.DEFAULT,
                    width: '40px',
                    minWidth: '40px',
                    maxWidth: '40px',
                    textAlign: 'center',
                    fontWeight: 400,
                  }}
                >
                  {day.month} <br /> {day.date} <br />
                </StyledTimeSheetTableCell>
              ))}
            <StyledTimeSheetTableCell
              rowSpan={2}
              style={{
                border: '1px solid #060606ff ',
                verticalAlign: 'middle',
                textAlign: 'center',
                width: '45px',
                backgroundColor: TIME_ENTRY_COLORS.DEFAULT,
              }}
            >
              Weekly Total
            </StyledTimeSheetTableCell>
            <StyledTableBoldCell
              rowSpan={2}
              style={{
                border: '1px solid #060606ff ',
                verticalAlign: 'middle',
                textAlign: 'center',
                width: '100px !important',
                backgroundColor: TIME_ENTRY_COLORS.DEFAULT,
              }}
            >
              Comments
            </StyledTableBoldCell>
          </TableRow>
          <TableRow>
            <StyledTimeSheetTableCell
              style={{
                border: '1px solid #060606ff ',
                backgroundColor: TIME_ENTRY_COLORS.DEFAULT,
                width: '280px',
              }}
            >
              Project Detail
            </StyledTimeSheetTableCell>

            {selectedDate &&
              DAYS?.map((day, idx) => (
                <StyledTimeSheetTableCell
                  key={`${day.fullDate}-${idx}`}
                  style={{
                    border: '1px solid #060606ff',
                    verticalAlign: 'top',
                    textAlign: 'center',
                    backgroundColor: TIME_ENTRY_COLORS.DEFAULT,
                  }}
                >
                  {day.day}
                </StyledTimeSheetTableCell>
              ))}
          </TableRow>
        </TableHead>
        <TableBody sx={{ border: '1px solid #060606ff' }}>
          {timeSheet?.map((client) => {
            // Calculate total rows for this client
            const totalRowsForClient = client.projectDetails.reduce((sum, project) => {
              const taskCount = project.dayAllocation[0]?.taskList?.length || 0
              return sum + 1 + taskCount // 1 for project bar + all its tasks
            }, 0)

            let isFirstRowForClient = true

            return client.projectDetails.map((project) => {
              const tasks = project.dayAllocation[0]?.taskList || []
              return (
                <React.Fragment key={project.projectId}>
                  {/* 🟩 Project Header Row */}
                  <StyledTimeSheetTableRow>
                    {isFirstRowForClient && (
                      <StyledTableBoldCell
                        key={client.clientId}
                        rowSpan={totalRowsForClient}
                        sx={{
                          border: '1px solid #060606ff',
                          verticalAlign: 'middle',
                          textAlign: 'center',
                          fontWeight: 700,
                          fontSize: '0.9rem',
                        }}
                      >
                        {client.clientName}
                      </StyledTableBoldCell>
                    )}
                    {(() => {
                      isFirstRowForClient = false
                      return null
                    })()}

                    {/* 🟦 Project Bar */}
                    <StyledTableBoldCell colSpan={10} sx={{ border: '1px solid #060606ff' }}>
                      {project.projectName}
                      <Tooltip
                        title={
                          <>
                            Allocation Start: {project.allocationStartDate}
                            <br />
                            Allocation End: {project.allocationEndDate}
                          </>
                        }
                      >
                        <InfoOutlined sx={{ fontSize: 14, ml: 1, verticalAlign: 'middle' }} />
                      </Tooltip>
                    </StyledTableBoldCell>
                  </StyledTimeSheetTableRow>

                  {tasks.map((task) => (
                    <TableRow key={task.teamTaskId ?? task.teamTaskId}>
                      <StyledTimeSheetTableCell
                        sx={{
                          minWidth: '375px',
                          fontSize: '0.4rem',
                          border: '1px solid #060606ff',
                        }}
                      >
                        {task.taskName}
                      </StyledTimeSheetTableCell>

                      {DAYS.map((day, dayIdx) => {
                        const dayEntry = project.dayAllocation.find((d) => d.date === day.fullDate)

                        if (!dayEntry) {
                          return (
                            <StyledTimeSheetTableCell
                              key={`empty-${task.teamTaskId}-${day.fullDate}`}
                              sx={{
                                backgroundColor: TIME_ENTRY_COLORS.DISABLED,
                                border: '1px solid #060606ff',
                              }}
                            />
                          )
                        }

                        const taskEntry = dayEntry.taskList.find(
                          (t) => t.teamTaskId === task.teamTaskId
                        )

                        const disabled = isCellDisabled(
                          project.allocationEndDate,
                          project.allocationStartDate,
                          dayEntry.date
                        )

                        const isFutureAllocated = isFutureAllocatedDate(
                          project.allocationEndDate,
                          project.allocationStartDate,
                          dayEntry.date
                        )

                        return (
                          <StyledTimeSheetTableCell
                            key={`${task.teamTaskId}-${dayIdx}-popover`}
                            sx={{
                              border: '1px solid #060606ff',
                              backgroundColor: getColumnColor(
                                dayEntry.leaveStatus,
                                dayEntry.dateType,
                                disabled,
                                isFutureAllocated
                              ),
                            }}
                            onMouseEnter={(e) => {
                              if (taskEntry?.workedHrs && taskEntry.workedHrs > 0) {
                                // Anchor to the CELL, not the TextField
                                props.openPopover(e, taskEntry?.comment, taskEntry?.taskName)
                              }
                            }}
                            onMouseLeave={props.closePopover} // now delayed via hook
                          >
                            <TextField
                              variant="standard"
                              value={taskEntry?.workedHrs === 0 ? '' : (taskEntry?.workedHrs ?? '')}
                              InputProps={{
                                readOnly: true,
                                disableUnderline: true,
                                sx: {
                                  textAlign: 'center',
                                  '& input': {
                                    textAlign: 'center',
                                    fontSize: '0.85rem',
                                    p: 0,
                                    height: '28px',
                                  },
                                  cursor: 'default',
                                  width: '40px',
                                },
                              }}
                            />
                          </StyledTimeSheetTableCell>
                        )
                      })}

                      {/* Total Hours */}
                      <StyledTimeSheetTableCell
                        sx={{
                          border: '1px solid #060606ff',
                          textAlign: 'center',
                          fontWeight: 'bold',
                          fontSize: '0.75rem',
                        }}
                      >
                        {(() => {
                          const taskTotal = project.dayAllocation.reduce((total, day) => {
                            const entry = day.taskList.find((t) => {
                              const dayIds = [t.teamTaskId, t.teamTaskId].filter(Boolean)
                              const currentTaskId = task.teamTaskId ?? task.teamTaskId
                              if (Array.isArray(currentTaskId)) {
                                return currentTaskId.some((id) => dayIds.includes(id))
                              }
                              return dayIds.includes(currentTaskId)
                            })
                            return total + (entry?.workedHrs ?? 0)
                          }, 0)
                          return taskTotal > 0 ? taskTotal.toFixed(2) : ''
                        })()}
                      </StyledTimeSheetTableCell>

                      {/* Comments */}
                      {(() => {
                        const combinedComment = project.dayAllocation
                          .map((day) => {
                            const entry = day.taskList.find((t) => {
                              const dayIds = [t.teamTaskId, t.teamTaskId].filter(Boolean)
                              const currentTaskId = task.teamTaskId ?? task.teamTaskId
                              if (Array.isArray(currentTaskId)) {
                                return currentTaskId.some((id) => dayIds.includes(id))
                              }
                              return dayIds.includes(currentTaskId)
                            })
                            return entry?.comment ? `${day.date} - ${entry.comment}` : null
                          })
                          .filter(Boolean)
                          .join(', ')

                        return (
                          <EllipsisCell
                            text={combinedComment}
                            taskName={task.taskName ?? ''}
                            onShowMore={handleShowMore}
                          />
                        )
                      })()}
                    </TableRow>
                  ))}
                </React.Fragment>
              )
            })
          })}
          <StyledTimeSheetTableRow>
            <StyledTableBoldCell
              colSpan={2}
              sx={{
                border: '1px solid #060606ff',
                textAlign: 'left',
                fontWeight: 700,
                paddingLeft: '8px',
                backgroundColor: TIME_ENTRY_COLORS.DEFAULT,
              }}
            >
              Summary
            </StyledTableBoldCell>

            {DAYS.map((day) => {
              const dayTotal = timeSheet?.reduce((dayAcc, client) => {
                client.projectDetails.forEach((project) => {
                  const dayEntry = project.dayAllocation.find((d) => d.date === day.fullDate)
                  if (dayEntry) {
                    dayEntry.taskList.forEach((t) => {
                      dayAcc += Number(t.workedHrs ?? 0)
                    })
                  }
                })
                return dayAcc
              }, 0 as number)

              return (
                <StyledTimeSheetTableCell
                  key={`summary-${day.fullDate}`}
                  sx={{
                    border: '1px solid #060606ff',
                    textAlign: 'center',
                    fontWeight: 'bold',
                    backgroundColor: TIME_ENTRY_COLORS.DEFAULT,
                  }}
                >
                  {dayTotal > 0 ? dayTotal.toFixed(2) : ''}
                </StyledTimeSheetTableCell>
              )
            })}

            {/* Weekly total (sum of day totals) */}
            <StyledTimeSheetTableCell
              sx={{
                border: '1px solid #060606ff',
                textAlign: 'center',
                fontWeight: 'bold',
                backgroundColor: TIME_ENTRY_COLORS.DEFAULT,
              }}
            >
              {(() => {
                const weekly = DAYS.reduce((wAcc, day) => {
                  const dTotal = timeSheet?.reduce((dayAcc, client) => {
                    client.projectDetails.forEach((project) => {
                      const dayEntry = project.dayAllocation.find((d) => d.date === day.fullDate)
                      if (dayEntry) {
                        dayEntry.taskList.forEach((t) => {
                          dayAcc += Number(t.workedHrs ?? 0)
                        })
                      }
                    })
                    return dayAcc
                  }, 0 as number)
                  return wAcc + (dTotal ?? 0)
                }, 0 as number)

                return weekly > 0 ? weekly.toFixed(2) : ''
              })()}
            </StyledTimeSheetTableCell>
            <StyledTimeSheetTableCell
              sx={{ border: '1px solid #060606ff', backgroundColor: TIME_ENTRY_COLORS.DEFAULT }}
            />
          </StyledTimeSheetTableRow>
        </TableBody>
      </Table>

      <SummaryDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        text={dialogText}
        taskName={dialogTaskName}
      />
    </>
  )
}
export default React.memo(TimeSheetTable)
