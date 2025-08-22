import { Routes, Route } from 'react-router-dom'
import Editer from './pages/Editer'
import Layout from './Layout'
import _404 from './pages/_404'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Editer />} />
        <Route path="*" element={<_404 />} />
      </Route>
    </Routes>
  )
}

export default App