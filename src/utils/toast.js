import toast from 'react-hot-toast';

export const showSuccess = (message, opts = {}) =>
  toast.success(message, { duration: 3000, position: 'top-center', ...opts });

export const showError = (message, opts = {}) =>
  toast.error(message, { duration: 5000, position: 'top-center', ...opts });

export const show = (message, opts = {}) =>
  toast(message, { duration: 3000, position: 'top-center', ...opts });

export const showInfo = (message, opts = {}) =>
  toast(message, { icon: 'ℹ️', duration: 3000, position: 'top-center', ...opts });

export const showWarning = (message, opts = {}) =>
  toast(message, {
    icon: '⚠️',
    duration: 4000,
    position: 'top-center',
    style: { background: '#FFF7ED', color: '#7A4B00' },
    ...opts,
  });

export default { showSuccess, showError, show, showInfo, showWarning };
