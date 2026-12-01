import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(

  // There is NO HTML in react, it is callled JSX in react, JavaScriptXtension

  // in jsx render, we can't pass more than 1 html(jsx) element so we use : <> </>

  // <></> are called "React fragments"

  <>
    {/* <h2>Yoyooooo</h2>
    <p>meowwwwwwww</p> */}
  </>
)
