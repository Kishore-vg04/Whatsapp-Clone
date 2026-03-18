import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import reducer, { initialState } from './Components/ContextApi/Reducer.jsx'
import { StateProvider } from './Components/ContextApi/StateProvider.jsx'

createRoot(document.getElementById('root')).render(
    <StateProvider reducer={reducer} initialState={initialState}>
      <App />
    </StateProvider>
)
