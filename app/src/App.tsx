import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { InterviewsProvider } from './lib/useInterviews'
import { Dashboard } from './pages/Dashboard'
import { InterviewDetail } from './pages/InterviewDetail'
import { InterviewList } from './pages/InterviewList'
import { MarketTrends } from './pages/MarketTrends'
import { NewInterview } from './pages/NewInterview'

function App() {
  return (
    <InterviewsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="new" element={<NewInterview />} />
            <Route path="interviews" element={<InterviewList />} />
            <Route path="interviews/:id" element={<InterviewDetail />} />
            <Route path="trends" element={<MarketTrends />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </InterviewsProvider>
  )
}

export default App
