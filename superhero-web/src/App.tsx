import Navbar from './components/layout/Navbar'
import AppRouter from './routes/AppRouter'
import ErrorBoundary from './components/common/ErrorBoundary'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 py-6">
        <ErrorBoundary>
          <AppRouter />
        </ErrorBoundary>
      </div>
    </div>
  )
}

export default App
