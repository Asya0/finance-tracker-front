import { CredentialsForm } from '@/components/domain/credentials-form';
import { Modal } from './Modal';
import { useAuth } from '@/contexts/AuthContext';
import { useModal } from '@/contexts/ModalContext';

export const LoginModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
   const { login } = useAuth();
   const {openModal, closeModal} = useModal();

   const handleSubmit = async (email: string, password: string) => {
      try {
         await login(email, password);
         closeModal()
      } catch (error) {
         console.error('Ошибка входа', error);
      }
   };

   return (
      <Modal isOpen={isOpen} onClose={onClose}>
         <CredentialsForm
            title="Вход в систему"
            description="Введите ваш email для доступа к Finance Tracker"
            buttonText="Войти"
            question="Нет аккаунта?"
            actionText="Зарегистрироваться"
            onSubmit={handleSubmit}
            onSwitch={() => {
               openModal('register');
            }}
         />
      </Modal>
   );
};
