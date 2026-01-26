import React, { lazy } from 'react'

const HomePage = lazy(() => import('~features/home/components/HomePage'))

export const HomeRoute: React.FC = () => {
  return <HomePage />
}

export default HomeRoute
