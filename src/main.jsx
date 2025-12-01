import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import './index.css'
import { MainLayout } from './layout/mainLayout'
import { BrowserRouter } from 'react-router-dom'
import { Settings } from './pages/Settings';
import { Home } from './pages/Home';



const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,   
    children: [
      { path: "/", element: <Home /> },
      { path: "/settings", element: <Settings /> },
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />
  </StrictMode>
)
