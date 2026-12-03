import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import CommunityListPage from './pages/community/CommunityListPage'
import PostDetailPage from './pages/community/PostDetailPage'
import AdoptionListPage from './pages/adoption/AdoptionListPage'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/community" element={<CommunityListPage />} />
        <Route path="/community/:postId" element={<PostDetailPage />} />
        <Route path="/adoption" element={<AdoptionListPage />} />
      </Route>
    </Routes>
  )
}

export default App
