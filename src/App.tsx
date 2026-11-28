import { BrowserRouter } from 'react-router'
import { AppErrorBoundary } from './components/ui/AppErrorBoundary.tsx'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import { AppRoutes } from './routes/AppRoutes.tsx'

export default function App() {
  return (
    <AppErrorBoundary>
      <I18nProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </I18nProvider>
    </AppErrorBoundary>
  )
}
