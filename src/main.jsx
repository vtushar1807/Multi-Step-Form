// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'

import { FormSliceReducer } from './Store/formReducer.js'
import { PersonalSliceReducer } from './Store/personalReducer.js'
import { AddressSliceReducer } from './Store/addressReducer.js'
import { AcademicsSliceReducer } from './Store/academicsReducer.js'


const store = configureStore({
  reducer:{
    currentStepRed:FormSliceReducer.reducer,
    personalRed:PersonalSliceReducer.reducer,
    addressRed:AddressSliceReducer.reducer,
    academicsRed:AcademicsSliceReducer.reducer,
  }
})

createRoot(document.getElementById('root')).render(
  
  <Provider store={store}>
    <App />
    </Provider>
  
)
