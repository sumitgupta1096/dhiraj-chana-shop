import React from 'react';

interface WhatsAppButtonProps {
  message?: string;
  className?: string;
  variant?: 'primary' | 'outline' | 'ghost';
  children?: React.ReactNode;
}

export function WhatsAppButton({
  message = "Hi, I have an inquiry.",
  className = "",
  variant = 'primary',
  children = "WhatsApp Order"
}: WhatsAppButtonProps) {
  const url = `https://wa.me/917021175392?text=${encodeURIComponent(message)}`;

  const baseStyles = "inline-flex items-center justify-center font-bold uppercase tracking-wider rounded-xl transition-all active:scale-95 text-xs";
  const variants = {
    primary: "bg-green-600 hover:bg-green-700 text-white shadow-md",
    outline: "bg-transparent border border-neutral-700 text-white hover:bg-neutral-800",
    ghost: "text-green-600 hover:text-green-700"
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
