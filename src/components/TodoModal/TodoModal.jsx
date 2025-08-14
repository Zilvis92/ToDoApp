import { useEffect, useState } from 'react';
import './TodoModal.css';

function Modal({ isOpen, onClose, children }) {
  const [showModal, setShowModal] = useState(isOpen);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
        setShowModal(true);
        setClosing(false);
    } else if (showModal) {
        setClosing(true);
        const timer = setTimeout(() => {
            setShowModal(false);
            setClosing(false);
        }, 300);
        return () => clearTimeout(timer);
    }
  }, [isOpen, showModal]);

    if (!showModal) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className={`modal ${closing ? 'modal-close' : 'modal-open'}`} 
        onClick={(e) => e.stopPropagation()}
    >
        {children}
      </div>
    </div>
  );
}

export default Modal;