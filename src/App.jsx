import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Header from './components/Header'
import { AuthProvider } from './context/AuthContext'
import { RequireAuth } from './context/RequireAuth'

export default function App(){
    return (
        <BrowserRouter>
            <AuthProvider>
                <Header />
                <div className="app-container">
                    <Routes>
                        <Route path='/' element={<Login/>} />
                        <Route path='/dashboard' element={<RequireAuth><Dashboard/></RequireAuth>} />
                    </Routes>
                </div>
            </AuthProvider>
        </BrowserRouter>
    )
}
