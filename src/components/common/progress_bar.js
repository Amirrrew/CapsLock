import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

NProgress.configure({
    showSpinner: false,
    trickleSpeed: 150,
    minimum: 0.1,
})

export default function ProgressBar() {
    const location = useLocation()

    useEffect(() => {
        NProgress.done()
    }, [location.pathname])

    return null
}