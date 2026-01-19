import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Admin from "./pages/Admin"
import PublicLayout from "./layouts/PublicLayout"
import AdmLogin from "./pages/AdminLogin"
import DetailArticle from './pages/DetailArticle'
import Armada from "./pages/Armada"

function App() {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/armada" element={<Armada/>}></Route>
        <Route path="/artikel/:slug" element={<DetailArticle />} />
      </Route>

      {/* ADMIN */}
      <Route path="/admin" element={<Admin />} />
      <Route path="/admin/login" element={<AdmLogin/>}></Route>
    </Routes>
  )
}

export default App
