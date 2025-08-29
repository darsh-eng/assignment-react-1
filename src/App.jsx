import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './components/Home/Home'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import Portfolio from './components/Portfolio/Portfolio'
import Notfound from './components/Notfound/Notfound'


function App() {
  
  const router = createBrowserRouter([{
    path: '',
    element: <Layout />,children: [
      {
        path: '',
        element: <Home />
      },
      {
        path: 'about',
        element: <About />
      },
      {
        path: 'contact',
        element: <Contact />
      },
      {
        path: 'portfolio',
        element: <Portfolio />
      },
      {
        path: '*',
        element: <Notfound />
      },
    ]
  }])
  return (
    <>
    <RouterProvider router={router}/>
    </>
  )
}

export default App
