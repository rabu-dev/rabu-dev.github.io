import {
  HeadContent,
  Scripts,
  Link,
  createRootRoute,
  useLocation,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { useState } from 'react'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'TanStack Start Starter',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <nav
          aria-label="Main navigation"
          className="bg-gradient-to-r from-black to-red-600 text-primary-foreground pt-2.5 pb-4 px-4 rounded-3xl sticky top-0 z-20 shadow-lg mt-2.5"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link
              to="/"
              className="text-2xl font-bold hover:underline focus-visible:underline"
            >
              Brand
            </Link>
            <button
              className="sm:hidden flex items-center p-2 rounded hover:bg-primary/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              onClick={() => setIsOpen(!isOpen)}
            >
              ☰
            </button>
            <div
              className={`flex flex-col sm:flex-row gap-4 ${isOpen ? 'block' : 'hidden'} sm:flex`}
            >
              <Link
                to="/"
                className={`text-lg hover:underline focus-visible:underline ${location.pathname === '/' ? 'font-medium underline' : ''}`}
              >
                Home
              </Link>
              <Link
                to="/dashboard"
                className={`text-lg hover:underline focus-visible:underline ${location.pathname === '/dashboard' ? 'font-medium underline' : ''}`}
              >
                Dashboard
              </Link>
              <Link
                to="/profile"
                className={`text-lg hover:underline focus-visible:underline ${location.pathname === '/profile' ? 'font-medium underline' : ''}`}
              >
                Perfil
              </Link>
            </div>
          </div>
        </nav>
        {children}
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
