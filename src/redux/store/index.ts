import { type Middleware, type Dispatch, type Action } from 'redux'
import createSagaMiddleware from 'redux-saga'
import { createLogger } from 'redux-logger'
import rootReducer from '../reducers'
import rootSaga from '../sagas'

import { configureStore } from '@reduxjs/toolkit'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const logger: Middleware = createLogger() as Middleware<object, any, Dispatch<Action>>
const sagaMiddleware = createSagaMiddleware()

// let _applyMiddleware
const process_env = import.meta.env.VITE_APP_ENV

// if (import.meta.env.VITE_APP_ENV === 'local' || import.meta.env.VITE_APP_ENV === 'dev') {
//   _applyMiddleware = applyMiddleware(logger, sagaMiddleware)
// } else {
//   _applyMiddleware = applyMiddleware(sagaMiddleware)
// }

// const store = configureStore({
//   reducer: rootReducer,
//   middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(sagaMiddleware),
// })

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware: any) => {
    const middleware = getDefaultMiddleware()
    if (process_env === 'dev' || process_env === 'local') {
      middleware.push(logger)
    }

    middleware.push(sagaMiddleware)
    return middleware
  },
  devTools: process_env !== 'production',
})

sagaMiddleware.run(rootSaga)

export default store
