import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Fonction pour rediriger en haut de la page
export function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Fonction pour rediriger en haut de la page immédiatement (sans animation)
export function scrollToTopInstant() {
  window.scrollTo({
    top: 0,
    behavior: 'auto'
  });
}
