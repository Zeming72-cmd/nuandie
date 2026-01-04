import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { BottomNav } from './components/layout/BottomNav'
import { Home } from './pages/Home'
import { Period } from './pages/Period'
import { Advisor } from './pages/Advisor'
import { Food } from './pages/Food'
import { Settings } from './pages/Settings'
import { BodyInsight } from './pages/BodyInsight'
import { MoodEntry } from './components/entry/MoodEntry'
import { PeriodEntry } from './components/entry/PeriodEntry'
import { LabEntry } from './components/entry/LabEntry'
import { SymptomEntry } from './components/entry/SymptomEntry'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen min-h-dvh pb-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/period" element={<Period />} />
          <Route path="/entry/mood" element={<MoodEntry />} />
          <Route path="/entry/period" element={<PeriodEntry />} />
          <Route path="/entry/symptom" element={<SymptomEntry />} />
          <Route path="/entry/lab" element={<LabEntry />} />
          <Route path="/advisor" element={<Advisor />} />
          <Route path="/food" element={<Food />} />
          <Route path="/summary" element={<BodyInsight />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  )
}

export default App
