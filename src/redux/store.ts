import { configureStore } from '@reduxjs/toolkit'
import characterReducer from './slices/charactersSlice'
import authReducer from './slices/authSlice'

export const store = configureStore({
  reducer: {
    characters: characterReducer,
    auth: authReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch