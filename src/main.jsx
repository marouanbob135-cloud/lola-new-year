import React from 'react'
import {createRoot} from 'react-dom/client'
import {MotionConfig} from 'framer-motion'
import '@fontsource/caveat/400.css'
import '@fontsource/caveat/600.css'
import '@fontsource/cormorant-garamond/500.css'
import './index.css'
import App from './App'
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><App/></MotionConfig>)
