import type { TimeSheet } from '../models/timeSheet.model'
import { TIME_ENTRY_DATE_TYPES, TIME_ENTRY_LEAVE_TYPES } from '../constants'
import moment from 'moment'

/**
 * Generates mock timesheet data for a given week
 * @param startDate - The start date of the week (Monday)
 * @returns Array of TimeSheet objects
 */
export const generateMockTimeSheetData = (startDate: Date): TimeSheet[] => {
  // Generate 7 days from the start date (Monday to Sunday)
  const generateWeekDates = () => {
    const dates = []
    for (let i = 0; i < 7; i++) {
      const date = moment(startDate).add(i, 'days')
      const dayOfWeek = date.day() // 0 = Sunday, 1 = Monday, ..., 6 = Saturday

      dates.push({
        date: date.format('YYYY-MM-DD'),
        dateType:
          dayOfWeek === 0 || dayOfWeek === 6
            ? TIME_ENTRY_DATE_TYPES.WEEKEND
            : TIME_ENTRY_DATE_TYPES.DEFAULT,
        leaveStatus: TIME_ENTRY_LEAVE_TYPES.DEFAULT,
      })
    }
    return dates
  }

  const weekDates = generateWeekDates()

  return [
    {
      teamId: 1,
      teamName: 'Project Alpha - Development Team',
      clientName: 'Acme Corporation',
      allocationStartDate: moment(startDate).subtract(2, 'months').format('YYYY-MM-DD'),
      allocationEndDate: moment(startDate).add(2, 'months').format('YYYY-MM-DD'),
      dayAllocation: weekDates.map((day) => ({
        ...day,
        taskList: [
          {
            taskId: 101,
            taskName: 'Frontend Development - User Dashboard',
            workedHrs: day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND ? null : 4.5,
            comment:
              day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND
                ? null
                : 'Implemented user profile component',
          },
          {
            taskId: 102,
            taskName: 'Backend API Integration',
            workedHrs: day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND ? null : 3.5,
            comment:
              day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND
                ? null
                : 'Integrated authentication endpoints',
          },
        ],
      })),
    },
    {
      teamId: 2,
      teamName: 'Project Beta - Testing & QA',
      clientName: 'Acme Corporation',
      allocationStartDate: moment(startDate).subtract(1, 'month').format('YYYY-MM-DD'),
      allocationEndDate: moment(startDate).add(3, 'months').format('YYYY-MM-DD'),
      dayAllocation: weekDates.map((day, index) => ({
        ...day,
        // Add a leave on Wednesday
        leaveStatus:
          index === 2 && day.dateType === TIME_ENTRY_DATE_TYPES.DEFAULT
            ? TIME_ENTRY_LEAVE_TYPES.FULL_DAY_APPROVED
            : day.leaveStatus,
        taskList: [
          {
            taskId: 201,
            taskName: 'Unit Testing - Payment Module',
            workedHrs: index === 2 || day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND ? null : 5.0,
            comment:
              index === 2 || day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND
                ? null
                : 'Completed test cases for payment gateway',
          },
          {
            taskId: 202,
            taskName: 'Integration Testing',
            workedHrs: index === 2 || day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND ? null : 3.0,
            comment:
              index === 2 || day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND
                ? null
                : 'Testing API integrations',
          },
        ],
      })),
    },
    {
      teamId: 3,
      teamName: 'Project Gamma - Database Optimization',
      clientName: 'GlobalTech Solutions',
      allocationStartDate: moment(startDate).subtract(3, 'weeks').format('YYYY-MM-DD'),
      allocationEndDate: moment(startDate).add(1, 'month').format('YYYY-MM-DD'),
      dayAllocation: weekDates.map((day, index) => ({
        ...day,
        // Add half-day leave on Friday
        leaveStatus:
          index === 4 && day.dateType === TIME_ENTRY_DATE_TYPES.DEFAULT
            ? TIME_ENTRY_LEAVE_TYPES.HALF_DAY_APPROVED
            : day.leaveStatus,
        taskList: [
          {
            taskId: 301,
            taskName: 'Database Schema Design',
            workedHrs:
              day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND ? null : index === 4 ? 2.0 : 4.0,
            comment:
              day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND
                ? null
                : index === 4
                  ? 'Half day - Schema review meeting'
                  : 'Working on indexing strategies',
          },
          {
            taskId: 302,
            taskName: 'Query Performance Tuning',
            workedHrs:
              day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND ? null : index === 4 ? 2.0 : 4.0,
            comment:
              day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND
                ? null
                : 'Optimized slow running queries',
          },
        ],
      })),
    },
    {
      teamId: 4,
      teamName: 'Project Delta - Mobile App Development',
      clientName: 'TechStart Industries',
      allocationStartDate: moment(startDate).subtract(1, 'week').format('YYYY-MM-DD'),
      allocationEndDate: moment(startDate).add(6, 'weeks').format('YYYY-MM-DD'),
      dayAllocation: weekDates.map((day, index) => ({
        ...day,
        taskList: [
          {
            taskId: 401,
            taskName: 'React Native - Login Screen',
            workedHrs:
              day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND ? null : index % 2 === 0 ? 5.0 : 3.0,
            comment:
              day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND
                ? null
                : 'Implemented biometric authentication',
          },
          {
            taskId: 402,
            taskName: 'API Integration - User Service',
            workedHrs:
              day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND ? null : index % 2 === 0 ? 3.0 : 5.0,
            comment:
              day.dateType === TIME_ENTRY_DATE_TYPES.WEEKEND
                ? null
                : 'Connected user profile endpoints with proper error handling and loading states',
          },
        ],
      })),
    },
  ]
}

// Default mock data for current week
export const mockTimeSheetData: TimeSheet[] = generateMockTimeSheetData(
  moment().startOf('isoWeek').toDate()
)
