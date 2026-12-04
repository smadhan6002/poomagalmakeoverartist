import React from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check} from 'lucide-react';
import {useStore} from '../context/StoreContext';

export const ToastFeedback: React.FC = () => {
  const {toastMessage} = useStore();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-18 right-5 z-50 pointer-events-none"
    >
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 12}}
            transition={{duration: 0.2}}
            className="bg-[#302522] text-[#FFFCF8] border border-[#C6A16B]/40 px-4 py-3 shadow-lg flex items-center gap-2.5 text-xs font-medium"
          >
            <Check className="w-4 h-4 text-[#C6A16B] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
