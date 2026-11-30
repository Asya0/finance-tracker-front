import { createContext, useState, useContext } from 'react';

type ModalType = 'login' | 'register' | null;

interface ModalContextType {
   activeModal: ModalType;
   openModal: (modal: Exclude<ModalType, null>) => void;
   closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
   const [activeModal, setActiveModal] = useState<ModalType>(null);
   const openModal = (modal: Exclude<ModalType, null>) => {
      setActiveModal(modal);
   };
   const closeModal = () => setActiveModal(null);

   return (
      <ModalContext.Provider value={{ activeModal, openModal, closeModal }}>
         {children}
      </ModalContext.Provider>
   );
};

export const useModal = () => {
   const context = useContext(ModalContext);

   if (context === undefined) {
      throw new Error('useMdal не используется внутри ModalProvider');
   }
   return context;
};
