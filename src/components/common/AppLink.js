import { Link, useLocation } from 'react-router-dom'
import NProgress from 'nprogress'

export default function AppLink({ to, onClick, children, ...props }) {
    const location = useLocation()

    const handleClick = (event) => {
        onClick?.(event)

        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) return

        const target = new URL(
            typeof to === 'string' ? to : to.pathname,
            window.location.origin
        )

        const currentUrl =
            location.pathname + location.search + location.hash

        const targetUrl =
            target.pathname + target.search + target.hash

        if (currentUrl === targetUrl) return

        NProgress.start()
    }

    return (
        <Link to={to} onClick={handleClick} {...props}>
            {children}
        </Link>
    )
}