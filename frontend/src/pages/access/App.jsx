import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Room from './pages/Room';

function App() {
  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gray-50 flex flex-col pt-10 relative">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1920&q=80')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}></div>
      <div className="relative z-10 flex flex-col flex-1 w-full">
        <Routes>
          <Route path="" element={<Dashboard />} />
          <Route path="room/:id" element={<Room />} />
          {/* Catch all route - redirect to home */}
          <Route path="*" element={<Navigate to="" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
