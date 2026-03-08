import { BrowserRouter } from 'react-router'
import './App.css'
import AllRoutes from './components/route'

function App() {

  return (
    <BrowserRouter>
      <AllRoutes />
    </BrowserRouter>
  )
}

export default App
