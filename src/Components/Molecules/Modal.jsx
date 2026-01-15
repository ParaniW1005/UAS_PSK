
import React from 'react';
import { XCircle } from 'lucide-react';
import Card from '../Atoms/Card';
import { cn } from '../../Utils/Helpers/cn';

const Modal = ({ isOpen, onClose, title, children, maxWidth = 'md' }) => {
    if (!isOpen) return null;

    const maxWidthClasses = {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-xl',
        '2xl': 'max-w-2xl'
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <Card className={cn("w-full animate-in zoom-in duration-200", maxWidthClasses[maxWidth])}>
                <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {title}
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                    >
                        <XCircle size={24} />
                    </button>
                </div>
                {children}
            </Card>
        </div>
    );
};

export default Modal;
