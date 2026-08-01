import { AppRoutes } from './routes/AppRoutes';
import { AppHeader } from './shared/components/layout/AppHeader/AppHeader';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-8">
        <AppRoutes />
      </main>
    </div>
  );
}
