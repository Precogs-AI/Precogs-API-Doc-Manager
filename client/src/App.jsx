import React from 'react'
import ApiDocsApp from './API'
import AddApiDocForm from './Form'
import SecurityCategoriesUI from './Overview'
import Navbar from './components/Navbar'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home'

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/overview" element={<SecurityCategoriesUI />} />
          <Route path="/api-reference" element={<ApiDocsApp />} />
          <Route path="/add-api" element={<AddApiDocForm />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
