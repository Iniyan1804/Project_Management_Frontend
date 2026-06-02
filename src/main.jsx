import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import Login from './Login.jsx'
import Dashboard from './Dashboard.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import ForgotPassword from './ForgotPassword.jsx'
import Signup  from './Signup.jsx'
import Projects from './Projects.jsx'
import Tasks from './Task'
import Team from './Team'
const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/dashboard",
    element: <Dashboard />
  },
  {
    path:"/forgotPassword",
    element:<ForgotPassword/>
  },
  {
    path:"/signup",
    element:<Signup/>
  },
  {
    path: "/projects",
    element: <Projects />
  },
  {
    path: "/tasks",
    element: <Tasks />
  },
  {
    path: "/team",
    element: <Team />
  }

])
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router} />
  </StrictMode>,
)
