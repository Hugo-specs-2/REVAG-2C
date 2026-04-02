import { useState } from 'react'
import './App.css'
import logoGta from './assets/logo-gta.svg'
import { Joystick, Gamepad2, MonitorPlay } from 'lucide-react';

export default function App() {

  return (
    <>
      <main>
        <section>
          <img src={logoGta} alt="" />
        </section>

        <footer>
          <small>@2026 ag2cti.com</small>
          <div id="social">
            <div className="rs"><Joystick className='icone' /></div>
            <div className="rs"><Gamepad2 className='icone'/></div>
            <div className="rs"><MonitorPlay className='icone'/></div>
          </div>
        </footer>
      </main>
    </>
  )
}
