import axios from 'axios'
import type {
  GetOrgUtilizationDLParamsDto,
  GetReportParamDto,
  PostOrgUtilParamsDto,
} from '../utilities/models'

const getAllocationForReport = (params: GetReportParamDto) => {
  return axios.get('/hera/api/v1/reports/allocation', { params: params })
}
const getAllocationForFinanceReport = (params: GetReportParamDto) => {
  return axios.get('/hera/api/v1/reports/finance', { params: params })
}

const postOrgUtilizationReport = (params: PostOrgUtilParamsDto) => {
  return axios.post('/hera/api/v1/reports/resource-utilization', params)
}

const getOrgUtilizationListReport = () => {
  return axios.get('/hera/api/v1/reports/resource-utilization')
}

const getOrgUtilizationDownload = (params: GetOrgUtilizationDLParamsDto) => {
  return axios.get(`/hera/api/v1/reports/resource-utilization/${params.id}/download`)
}

export const reportService = {
  getAllocationForReport,
  getAllocationForFinanceReport,
  postOrgUtilizationReport,
  getOrgUtilizationListReport,
  getOrgUtilizationDownload,
}
