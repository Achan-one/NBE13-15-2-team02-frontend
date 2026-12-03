import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import CommunityLayout from './layouts/CommunityLayout'
import AdoptionLayout from './layouts/AdoptionLayout'
import ProtectedRoute from './components/ProtectedRoute'

import HomePage from './pages/HomePage'
import PublicProfilePage from './pages/PublicProfilePage'
import LoginPage from './pages/auth/LoginPage'
import SignupPage from './pages/auth/SignupPage'

import MyPage from './pages/mypage/MyPage'
import MyInfoEditPage from './pages/mypage/MyInfoEditPage'
import PreferredTagsPage from './pages/mypage/PreferredTagsPage'

import CommunityListPage from './pages/community/CommunityListPage'
import PostWritePage from './pages/community/PostWritePage'
import PostEditPage from './pages/community/PostEditPage'
import PostDetailPage from './pages/community/PostDetailPage'
import MyPostsPage from './pages/community/MyPostsPage'

import AdoptionListPage from './pages/adoption/AdoptionListPage'
import RecommendationsPage from './pages/adoption/RecommendationsPage'
import CatRegisterPage from './pages/adoption/CatRegisterPage'
import CatDetailPage from './pages/adoption/CatDetailPage'
import CatEditPage from './pages/adoption/CatEditPage'
import MyCatsPage from './pages/adoption/MyCatsPage'
import MyAdoptionRequestsPage from './pages/adoption/MyAdoptionRequestsPage'
import ReceivedAdoptionRequestsPage from './pages/adoption/ReceivedAdoptionRequestsPage'
import AdoptionRequestDetailPage from './pages/adoption/AdoptionRequestDetailPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/members/:memberId" element={<PublicProfilePage />} />

        <Route path="/mypage" element={<ProtectedRoute><MyPage /></ProtectedRoute>} />
        <Route path="/mypage/edit" element={<ProtectedRoute><MyInfoEditPage /></ProtectedRoute>} />
        <Route path="/mypage/preferred-tags" element={<ProtectedRoute><PreferredTagsPage /></ProtectedRoute>} />

        <Route path="/community" element={<CommunityLayout />}>
          <Route index element={<CommunityListPage />} />
          <Route path="new" element={<ProtectedRoute><PostWritePage /></ProtectedRoute>} />
          <Route path="my" element={<ProtectedRoute><MyPostsPage /></ProtectedRoute>} />
          <Route path=":postId" element={<PostDetailPage />} />
          <Route path=":postId/edit" element={<ProtectedRoute><PostEditPage /></ProtectedRoute>} />
        </Route>

        <Route path="/adoption" element={<AdoptionLayout />}>
          <Route index element={<AdoptionListPage />} />
          <Route path="recommendations" element={<ProtectedRoute><RecommendationsPage /></ProtectedRoute>} />
          <Route path="new" element={<ProtectedRoute><CatRegisterPage /></ProtectedRoute>} />
          <Route path="my-cats" element={<ProtectedRoute><MyCatsPage /></ProtectedRoute>} />
          <Route path="my-requests" element={<ProtectedRoute><MyAdoptionRequestsPage /></ProtectedRoute>} />
          <Route path="received-requests" element={<ProtectedRoute><ReceivedAdoptionRequestsPage /></ProtectedRoute>} />
          <Route path="requests/:adoptionId" element={<ProtectedRoute><AdoptionRequestDetailPage /></ProtectedRoute>} />
          <Route path=":catId" element={<CatDetailPage />} />
          <Route path=":catId/edit" element={<ProtectedRoute><CatEditPage /></ProtectedRoute>} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
