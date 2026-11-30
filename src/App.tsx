import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/layout/header';
import { Dashboard } from './pages/Dashboard';
import { Operations } from './pages/Operations';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginModal } from './components/ui/modals/LoginModal';
import { RegisterModal } from './components/ui/modals/RegisterModal';
import { Profile } from './pages/Profile';
import { Toaster } from 'sonner';
import { ModalProvider, useModal } from './contexts/ModalContext';

const AppContent = () => {
   const { activeModal, closeModal } = useModal();
   return (
      <>
         <Routes>
            <Route element={<Header />}>
               <Route path="/" element={<Navigate to="/dashboard" replace />} />
               <Route path="/dashboard" element={<Dashboard />} />

               <Route
                  path="/operations"
                  element={
                     <ProtectedRoute>
                        <Operations />
                     </ProtectedRoute>
                  }
               />
               <Route
                  path="/profile"
                  element={
                     <ProtectedRoute>
                        <Profile />
                     </ProtectedRoute>
                  }
               />
            </Route>
         </Routes>

         <Toaster position="top-right" richColors />

         <LoginModal isOpen={activeModal === 'login'} onClose={closeModal} />
         <RegisterModal isOpen={activeModal === 'register'} onClose={closeModal} />
      </>
   );
};

export const App = () => {
   return (
      <ModalProvider>
         <AuthProvider>
            <AppContent />
         </AuthProvider>
      </ModalProvider>
   );
};
