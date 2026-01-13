import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import React from 'react'

// Capacitor Plugins
import { App as CapApp } from '@capacitor/app'
import { StatusBar, Style } from '@capacitor/status-bar'

// Components
import { BottomNav } from './components/layout/BottomNav'
import { Home } from './pages/Home'
import { Period } from './pages/Period'
import { Advisor } from './pages/Advisor'
import { Diet } from './pages/Diet'
import { AvatarMall } from './pages/AvatarMall'
import { Settings } from './pages/Settings'
import { BodyInsight } from './pages/BodyInsight'
import { MedicationSettings } from './pages/MedicationSettings'
import { MoodEntry } from './components/entry/MoodEntry'
import { PeriodEntry } from './components/entry/PeriodEntry'
import { LabEntry } from './components/entry/LabEntry'
import { SymptomEntry } from './components/entry/SymptomEntry'
import { NewLogin } from './pages/NewLogin'
import { Onboarding } from './pages/Onboarding'
import { OpeningAnimation } from './components/common/OpeningAnimation'
import { ErrorBoundary } from './components/common/ErrorBoundary'

// Services & Stores
import { initLeanCloud } from './services/leancloud'
import { useAppStore } from './stores/useAppStore'

/**
 * Android 路由与硬件交互处理器
 * 必须放在 BrowserRouter 内部以使用 Router hooks
 */
function AndroidNativeHandler() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // 1. 初始化安卓状态栏
    const setupStatusBar = async () => {
      try {
        // 设置状态栏为浅色文字（如果背景是深色的，请改为 Style.Dark）
        await StatusBar.setStyle({ style: Style.Light });
        // 如果想要真正的沉浸式（内容延伸到状态栏下方），取消下面注释
        // await StatusBar.setOverlaysWebView({ overlay: true });
      } catch (e) {
        console.warn('Native StatusBar not available');
      }
    };
    setupStatusBar();

    // 2. 监听硬件返回键
    const backListener = CapApp.addListener('backButton', () => {
      // 定义首页路径，如果在这些路径下按返回键，则执行退出逻辑
      const isRootPage = ['/', '/login', '/onboarding'].includes(location.pathname);

      if (isRootPage) {
        // 如果是根目录，则关闭应用
        CapApp.exitApp();
      } else {
        // 如果在子页面，则回退路由
        navigate(-1);
      }
    });

    return () => {
      backListener.then(l => l.remove());
    };
  }, [location, navigate]);

  return null;
}

// 自动滚动到顶部
function ScrollToTop() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])
  return null
}

// 登录保护
function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isLoggedIn } = useAppStore()
  const location = useLocation()

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

// 布局包装（含底部导航栏）
function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen min-h-dvh flex flex-col bg-background">
      <main className="flex-1 pb-[calc(64px+env(safe-area-inset-bottom))]">
        {children}
      </main>
      <BottomNav />
    </div>
  )
}

function App() {
  const hasLaunchedBefore = localStorage.getItem('nuandie_has_launched')
  const [showSplash, setShowSplash] = useState(!hasLaunchedBefore)
  const { isLoggedIn, syncToCloud, syncFromCloud } = useAppStore()

  // 初始化
  useEffect(() => {
    initLeanCloud();
    if (!hasLaunchedBefore) {
      localStorage.setItem('nuandie_has_launched', 'true')
    }
  }, [hasLaunchedBefore])

  // 登录后同步
  useEffect(() => {
    if (isLoggedIn) {
      syncFromCloud().catch(console.error)
    }
  }, [isLoggedIn, syncFromCloud])

  /**
   * 强化同步逻辑
   * 同时监听定时器、页面卸载以及安卓应用切到后台的事件
   */
  useEffect(() => {
    if (!isLoggedIn) return

    // 1. 定时自动保存 (5分钟)
    const interval = setInterval(() => {
      syncToCloud().catch(console.error)
    }, 5 * 60 * 1000)

    // 2. 监听 Web 卸载
    const handleBeforeUnload = () => syncToCloud().catch(console.error)
    window.addEventListener('beforeunload', handleBeforeUnload)

    // 3. 监听安卓原生状态切换 (进入后台时保存)
    const appStateListener = CapApp.addListener('appStateChange', ({ isActive }) => {
      if (!isActive) {
        console.log('App moving to background, syncing...');
        syncToCloud().catch(console.error)
      }
    })

    return () => {
      clearInterval(interval)
      window.removeEventListener('beforeunload', handleBeforeUnload)
      appStateListener.then(l => l.remove())
    }
  }, [isLoggedIn, syncToCloud])

  return (
    <ErrorBoundary>
      {showSplash && (
        <OpeningAnimation onAnimationComplete={() => setShowSplash(false)} />
      )}

      <BrowserRouter>
        {/* 安卓原生特性处理 */}
        <AndroidNativeHandler />
        <ScrollToTop />

        <Routes>
          {/* 公共路由 */}
          <Route path="/login" element={<NewLogin />} />

          {/* 新人引导 */}
          <Route path="/onboarding" element={
            <AuthGuard>
              <Onboarding />
            </AuthGuard>
          } />

          {/* 主导航 Tab 页面 (带 BottomNav) */}
          <Route path="/" element={
            <AuthGuard>
              <AppLayout><Home /></AppLayout>
            </AuthGuard>
          } />

          <Route path="/period" element={
            <AuthGuard>
              <AppLayout><Period /></AppLayout>
            </AuthGuard>
          } />

          <Route path="/advisor" element={
            <AuthGuard>
              <AppLayout><Advisor /></AppLayout>
            </AuthGuard>
          } />

          <Route path="/summary" element={
            <AuthGuard>
              <AppLayout><BodyInsight /></AppLayout>
            </AuthGuard>
          } />

          {/* 功能子页面 (Stack View - 通常不带底部 Tab) */}
          <Route path="/entry/mood" element={<AuthGuard><MoodEntry /></AuthGuard>} />
          <Route path="/entry/period" element={<AuthGuard><PeriodEntry /></AuthGuard>} />
          <Route path="/entry/symptom" element={<AuthGuard><SymptomEntry /></AuthGuard>} />
          <Route path="/entry/lab" element={<AuthGuard><LabEntry /></AuthGuard>} />

          <Route path="/diet" element={<AuthGuard><Diet /></AuthGuard>} />
          <Route path="/mall" element={<AuthGuard><AvatarMall /></AuthGuard>} />

          <Route path="/settings" element={<AuthGuard><Settings /></AuthGuard>} />
          <Route path="/settings/medications" element={<AuthGuard><MedicationSettings /></AuthGuard>} />

          {/* 兜底路由 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  )
}

export default App
