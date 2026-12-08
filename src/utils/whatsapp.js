/**
 * ============================================================================
 * HELPER DE ENLACES A WHATSAPP
 * ============================================================================
 * En Python/Django probablemente usarías `urllib.parse.quote(mensaje)` para
 * construir una URL segura. En JavaScript el equivalente nativo es
 * `encodeURIComponent(mensaje)`.
 *
 * ¿Por qué es importante?
 * Si un mensaje contiene tildes ("Etiopía"), signos de peso ("$11.900"),
 * saltos de línea o espacios, sin `encodeURIComponent()` algunos celulares
 * cortan el texto o abren un enlace roto.
 */

/**
 * Construye una URL oficial `https://wa.me/...` lista para usar en cualquier botón.
 *
 * @param {string} phone - Número en formato internacional sin "+", ej: "56984213390".
 * @param {string} [message=""] - Texto prellenado que aparecerá en el chat del cliente.
 * @returns {string} URL segura hacia WhatsApp.
 */
export function buildWhatsAppUrl(phone, message = '') {
  // Limpiamos cualquier espacio, guion o signo "+" por si el cliente editó el número manualmente.
  const cleanPhone = String(phone ?? '').replace(/\D/g, '');
  const trimmedMessage = String(message ?? '').trim();

  if (!trimmedMessage) {
    return `https://wa.me/${cleanPhone}`;
  }

  const encodedMessage = encodeURIComponent(trimmedMessage);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}
