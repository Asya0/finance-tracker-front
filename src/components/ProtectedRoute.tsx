import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
   const [isModalOpened, setIsModalOpened] = useState(false);
   const { isAuthenticated, openModal, activeModal, isAuthLoading } = useAuth();

   useEffect(() => {
      if (!isAuthLoading && !isAuthenticated && activeModal === null && !isModalOpened) {
         openModal('login');
         setIsModalOpened(true);
      }
   }, [isAuthenticated, openModal, activeModal, isAuthLoading]);

   if (isAuthLoading) {
      return <p>Проверяем сессию...</p>;
   }

   if (isAuthenticated) {
      return <>{children}</>;
   }

   if (isModalOpened && activeModal === null) {
      return <Navigate to="/dashboard" replace />;
   }

   return null;
};
