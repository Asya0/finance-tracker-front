import { ApiError, request } from './request';

export const login = (email: string, password: string) => {
   return request.post('auth/login', { email, password });
};
export const logout = () => {
   return request.post('session/logout', {});
};
export const registration = (email: string, password: string) => {
   return request.post('auth/registration', { email, password });
};
export const refresh = () => {
   return request.post('auth/refresh', {});
};
export const checkme = () => {
   return request.get('auth/me');
};
export const checkSession = async () => {
   try {
      return await checkme();
   } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
         await refresh();
         return await checkme();
      }
      throw new Error();
   }
};
