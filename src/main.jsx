// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import './index.css'
import App from './App.jsx'
import Basic from './pages/Basic.jsx';
import Qwen from './pages/Qwen.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/basic",
    element: <Basic />,
  },
  {
    path: "/qwen",
    element: <Qwen />,
  },
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
