import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import gsap from 'gsap';

const cursorInner = document.querySelector('.cursor-inner');
const cursorOuter = document.querySelector('.cursor-outer');

document.addEventListener('mousemove', (e) => {
  gsap.to(cursorInner, {
    x: e.clientX,
    y: e.clientY,
    duration: 0,
    overwrite: 'auto',
    ease: "back.out(2)"
  })
  gsap.to(cursorOuter, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.7,
    overwrite: 'auto',
  })
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
