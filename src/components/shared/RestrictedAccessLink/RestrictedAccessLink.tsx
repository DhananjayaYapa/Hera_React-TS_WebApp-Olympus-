import React, { type ReactNode } from 'react'
// import { useSelector } from 'react-redux'
// import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
// import { getLoggedRoleData } from '../../../services'
// import { authService } from '../../../services'
// import { getLoggedRoleId } from '../../../utilities/helpers'

const RestrictedAccessLink: React.FC<{
  allowedRoleId: number[]
  className: string
  route: string
  children: ReactNode
}> = (props) => {
  //  const authorizedUser = useSelector((state: any) => state.auth.authorizedUser)
  // const authorizedUserRoles = authService.getAuthorizedUserRoles()

  // get from local storage
  // const savedObj = sessionStorage.getItem('loggedRole')
  // const loggedUserRoleId = savedObj !== null && JSON.parse(sessionStorage.loggedRole)
  // const loggedUserRoleData = getLoggedRoleData()
  // const loggedRole = useSelector((state: any) => state.auth.fetchLoggedUserRole.data)
  // const loggedUserRoleId = getLoggedRoleId(loggedUserRoleKey)
  // const loggedUserRole = (authorizedUserRoles?.find((role: UserRoleDto) => role.userRoleId === USER_ROLE_ID.EMPLOYEE)) === undefined ? authorizedUserRoles[0] : (authorizedUserRoles.find((role: UserRoleDto) => role.userRoleId === USER_ROLE_ID.EMPLOYEE))
  // React.useEffect(() => {
  //   checkUserLoggedRole()
  // }, [authorizedUser])
  // React.useEffect(() => {
  //   if (savedObj === null || savedObj === undefined) {
  //     loggedUserRoleId = (authorizedUserRoles.find((role: UserRoleDto) => role.userRoleId === USER_ROLE_ID.EMPLOYEE)) === undefined ? authorizedUserRoles[0] : (authorizedUserRoles.find((role: UserRoleDto) => role.userRoleId === USER_ROLE_ID.EMPLOYEE))
  //   } else {
  //     const loggedUserRole = JSON.parse(sessionStorage.loggedRole)
  //     loggedUserRoleId = getLoggedRoleId(loggedUserRole)
  //   }
  // }, [])
  // const checkUserLoggedRole = (): UserRoleDto => {
  //   if (authorizedUserRoles.length > 0) {
  //     loggedUserRole = (authorizedUserRoles.find((role: UserRoleDto) => role.userRoleId === USER_ROLE_ID.EMPLOYEE))
  //     if (loggedUserRole === undefined) {
  //       loggedUserRole = authorizedUserRoles[0]
  //     }
  //   }
  //   return loggedUserRole
  // }
  // const userLoggedRole = checkUserLoggedRole()
  // if (props.allowedRoleId.includes(loggedRole.userRoleId)) {
  //   return (
  //     <Link className={props.className} to={props.route}>
  //       {props.children}
  //     </Link>
  //   )
  // } else {
  //   return null
  // }
  return (
    <Link className={props.className} to={props.route}>
      {props.children}
    </Link>
  )
}

export default RestrictedAccessLink
