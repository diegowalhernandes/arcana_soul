import { BrowserRouter } from 'react-router'
import { AppErrorBoundary } from './components/ui/AppErrorBoundary.tsx'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import { CurrencyProvider } from './preferences/CurrencyProvider.tsx'
import { AppRoutes } from './routes/AppRoutes.tsx'

export default function App() {
  return (
    <AppErrorBoundary>
      <I18nProvider>
        <CurrencyProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </CurrencyProvider>
      </I18nProvider>
    </AppErrorBoundary>
  )
}
