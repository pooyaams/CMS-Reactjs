import React from 'react';
import {FaTimes} from "react-icons/fa";

function Modal({isOpen, title, children, onClose, onSubmit}) {
    if (!isOpen) return;

    return (
        <div className="modal-screen ">
            <div className="modal">
                <header className="modal-header">
                    <h3>{title}</h3>
                    <button className="close-modal" onClick={onClose}>
                        <FaTimes />
                    </button>
                </header>
                <main className="modal-content">
                    {children}
                </main>
                <footer className="modal-footer">
                    <button className="cancel" onClick={onClose}>انصراف</button>
                    <button className="submit" onClick={onSubmit}>تائید</button>
                </footer>
            </div>
        </div>
    );
}

export default Modal;