// Configuración de EmailJS para la notificación silenciosa cuando se completen
// todos los mensajes del ciclo.

export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_np6zlf4',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_nflprdt',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '0Qjca1BMuleEkEA03',
  recipientEmail: 'paul.alexander.rc17@gmail.com',
};
