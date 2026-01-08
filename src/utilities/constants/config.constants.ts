export const APP_CONFIGS = {
  APP_OWNER: 'Acentura Inc',
  APP_ENV: import.meta.env.VITE_APP_ENV,
  API_BASE: import.meta.env.VITE_API_BASE,
  // AD Authentication
  AUTHORITY: import.meta.env.VITE_AUTHORITY,
  CLIENT_ID: import.meta.env.VITE_CLIENT_ID,
  REDIRECT_URL: import.meta.env.VITE_REDIRECT_URL,
  POS_REDIRECT_URL: import.meta.env.VITE_POST_REDIRECT_URL,
  APP_SCOPES: [import.meta.env.VITE_APP_SCOPE],
  // APP Client Urls
  ATHENA_CLIENT: import.meta.env.VITE_ATHENA_CLIENT,
  HERMES_CLIENT: import.meta.env.VITE_HERMES_CLIENT,
  DASHBOARD_CLIENT: import.meta.env.VITE_DASHBOARD_CLIENT,
  HERA_CLIENT: import.meta.env.VITE_HERA_CLIENT,
  DEMETER_CLIENT: import.meta.env.VITE_DEMETER_CLIENT,

  // User CookieADLOlympus
  USER_INFO_COOKIE: 'OlympusHeraUserInfoCookie',
  USER_AUTHORIZED_ROLES: 'OlympusHeraUserAuthorizedRoles',
  USER_ACTIVE_ROLE: 'OlympusHeraUserActiveRole',

  DATA_ENC_SECRET: 'b27aaef8e3a57d858c50956465405f89',
  // APP ID
  HERA_APPLICATION_ID: import.meta.env.VITE_APPLICATION_ID,
  APPLICATION_ID: import.meta.env.VITE_APPLICATION_ID,
  ATHENA_APPLICATION_ID: import.meta.env.VITE_ATHENA_APPLICATION_ID,
  // HERMES_APPLICATION_ID: import.meta.env.VITE_HERMES_CLIENT,
  // DASHBOARD_APPLICATION_ID: import.meta.env.VITE_DASHBOARD_CLIENT,
  DEMETER_APPLICATION_ID: import.meta.env.VITE_DEMETER_APPLICATION_ID,
}

export const CONFIG_KEYS = {
  RESOURCE_REQUEST_WITHDRAWN_ENABLE_STATUS_IDS: 'resource_request_withdrawn_enable_status_ids',
  RESOURCE_REQUEST_WITHDRAWN_STATUS_IDS: 'resource_request_withdrawn_status_ids',
  RESOURCE_REQUEST_ENDING_STATUS_IDS: 'resource_request_ending_status_ids',
}
