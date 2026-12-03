import { Outlet } from 'react-router-dom'
import AdoptionSubNav from '../components/AdoptionSubNav'

export default function AdoptionLayout() {
  return (
    <div>
      <AdoptionSubNav />
      <Outlet />
    </div>
  )
}
