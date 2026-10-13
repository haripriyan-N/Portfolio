import emailjs from '@emailjs/browser';

/**
 * Service to manage EmailJS message dispatching.
 * Uses Vite environment variables for public configuration.
 */

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/**
 * Verifies if EmailJS has been configured with real public keys.
 */
export function isEmailJSConfigured() {
  return (
    Boolean(SERVICE_ID) &&
    Boolean(TEMPLATE_ID) &&
    Boolean(PUBLIC_KEY) &&
    SERVICE_ID !== 'your_emailjs_service_id' &&
    TEMPLATE_ID !== 'your_emailjs_template_id' &&
    PUBLIC_KEY !== 'your_emailjs_public_key'
  );
}

/**
 * Dispatches contact form data to EmailJS.
 *
 * @param {Object} payload
 * @param {string} payload.name
 * @param {string} payload.email
 * @param {string} payload.subject
 * @param {string} payload.message
 * @param {string} [payload.purpose]
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export async function sendContactEmail({ name, email, subject, message, purpose = 'Opportunity' }) {
  if (!isEmailJSConfigured()) {
    console.warn(
      '[EmailJS Service] Environment variables VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, or VITE_EMAILJS_PUBLIC_KEY are missing or set to placeholder values. Refer to README.md for setup.'
    );
    return {
      success: false,
      isConfigMissing: true,
      message:
        'Contact form is currently in setup mode. Please configure your EmailJS credentials in .env to enable email sending.',
    };
  }

  try {
    const templateParams = {
      from_name: name.trim(),
      from_email: email.trim(),
      reply_to: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      purpose: purpose,
    };

    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
      publicKey: PUBLIC_KEY,
    });

    if (response.status === 200) {
      return {
        success: true,
        message: 'Thank you! Your message has been sent successfully.',
      };
    } else {
      return {
        success: false,
        message: `Sending failed with status code ${response.status}. Please try again later.`,
      };
    }
  } catch (error) {
    console.error('[EmailJS Service Error]', error);
    return {
      success: false,
      message:
        error?.text ||
        error?.message ||
        'Unable to send your message right now due to a network error. Please try again later.',
    };
  }
}
