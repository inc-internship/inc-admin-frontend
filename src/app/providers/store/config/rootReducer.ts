import { combineReducers } from '@reduxjs/toolkit'
import { baseApi } from '@/shared/api/baseApi'
import { sessionReducer } from './sessionSlice'
import { userReducer } from '@/entities/user/user.slice'

export const rootReducer = combineReducers({
  session: sessionReducer,
  user: userReducer,
  [baseApi.reducerPath]: baseApi.reducer,
})
