"use client";

import { ToastContainer } from "react-toastify";

const ToastProvider = ({ children }) => {
    return (
        <div>
            {children}
            <ToastContainer
                position="top-center"
                autoClose={3000}
                theme="light"
            />
        </div>
    );
};

export default ToastProvider;