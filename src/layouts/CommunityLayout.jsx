import { Outlet } from 'react-router-dom'
import CommunitySubNav from '../components/CommunitySubNav'

export default function CommunityLayout() {
  return (
    <div>
      <CommunitySubNav />
      <Outlet />
    </div>
  )
}
