import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as apiLogin, registration as apiRegistration, checkSession, logout as ApiLogout } from '../api/auth';
import { toast } from 'sonner';

interface User {
   id: string;
   email: string;
   name?: string;
}

interface AuthContextType {
   user: User | null;
   isAuthenticated: boolean;
   isAuthLoading: boolean;
   login: (email: string, password: string) => Promise<void>;
   registration: (email: string, password: string) => Promise<void>;
   logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
   const [user, setUser] = useState<User | null>(null);
   const isAuthenticated = user !== null;

   const navigate = useNavigate();

   const [isAuthLoading, setIsAuthLoading] = useState(true);

   useEffect(() => {
      const loadUser = async () => {
         try {
            const user = await checkSession();

            setUser(user);
         } catch (error) {
            setUser(null);
            console.error('Не удалось проверить сессию:', error);
         } finally {
            setIsAuthLoading(false);
         }
      };
      void loadUser();
   }, []);

   const login = useCallback(async (email: string, password: string) => {
      try {
         const response = await apiLogin(email, password);

         setUser(response.user);
      } catch (error) {
         console.error('Ошибка входа:', error);
         toast.error('Не удалось войти. Попробуйте еще раз');

         throw error;
      }
   }, []);
   const registration = useCallback(async (email: string, password: string) => {
      try {
         const response = await apiRegistration(email, password);

         setUser(response.user);
      } catch (error) {
         console.error('Ошибка входа:', error);
         toast.error('Не удалось зарегистрироваться. Попробуйте еще раз');

         throw error;
      }
   }, []);

   const logout = useCallback(async () => {
      try {
         await ApiLogout();

         setUser(null);
         navigate('/');
      } catch (error) {
         console.error('Ошибка входа', error);
         toast.error('Не удалось войти. Попробуйте еще раз');
      }
   }, [navigate]);

   const value = useMemo(
      () => ({
         user,
         isAuthenticated,
         isAuthLoading,
         login,
         registration,
         logout,
      }),
      [user, isAuthenticated, isAuthLoading, login, registration, logout],
   );

   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
export const useAuth = () => {
   const context = useContext(AuthContext);
   if (!context) throw new Error('useAuth должен использоваться внутри AuthProvider');
   return context;
};
