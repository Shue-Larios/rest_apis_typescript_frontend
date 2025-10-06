import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { router } from './router'
import { RouterProvider } from 'react-router-dom'



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* de esta forma conectamos con el archivo router que creamos */}
    <RouterProvider router={router} />
  </StrictMode>,
)


