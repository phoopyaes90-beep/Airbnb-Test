import { useEffect, useState } from 'react'
import { Outlet, createRootRoute } from '@tanstack/react-router'
import Navbar from '../components/layout/navbar'
import Footer from '../components/layout/footer'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className='flex min-h-screen flex-col'>
      <Navbar isLoading={isLoading} />
      <main className='flex-1'>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
