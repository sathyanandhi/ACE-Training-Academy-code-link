export const OFFICE_EMAIL = 'admissions@acetrainingpollachi.in';

const DEFAULT_ENDPOINT = `https://formsubmit.co/ajax/${OFFICE_EMAIL}`;

export function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Sends form submission with a file attachment directly to the admissions office email
 * via FormSubmit AJAX multipart/form-data (or custom VITE_OFFICE_FORM_ENDPOINT).
 * Never navigates away or opens external mail clients.
 */
export async function sendToOfficeEmail({
  subject,
  replyTo,
  fields,
  attachmentName,
  attachmentContent
}) {
  const endpoint = import.meta.env.VITE_OFFICE_FORM_ENDPOINT || DEFAULT_ENDPOINT;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 12000);

  try {
    const formData = new FormData();

    Object.entries(fields).forEach(([key, value]) => {
      formData.append(key, value ?? '');
    });

    if (replyTo) {
      formData.append('email', replyTo);
      formData.append('_replyto', replyTo);
    }

    formData.append('_subject', subject);
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');
    if (typeof window !== 'undefined' && window.location?.href) {
      formData.append('_url', window.location.href);
    }

    if (attachmentName && attachmentContent) {
      const attachmentFile = new File([attachmentContent], attachmentName, {
        type: 'text/plain;charset=utf-8'
      });
      formData.append('attachment', attachmentFile);
    }

    // Omit Content-Type so the browser sets the multipart/form-data boundary automatically
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json'
      },
      body: formData,
      signal: controller.signal
    });

    const data = await response.json().catch(() => ({}));
    const isSuccess = response.ok && (data.success === true || data.success === 'true');
    const rawMessage = typeof data.message === 'string' ? data.message : '';
    const needsActivation = rawMessage.toLowerCase().includes('activation');

    if (isSuccess) {
      return {
        delivered: true,
        needsActivation: false,
        message: attachmentName
          ? `Application and attachment (${attachmentName}) sent directly to ${OFFICE_EMAIL}.`
          : `Application sent directly to ${OFFICE_EMAIL}.`
      };
    }

    return {
      delivered: false,
      needsActivation,
      message: needsActivation
        ? `One-time verification link was sent to ${OFFICE_EMAIL}. Once the admissions team clicks "Activate Form" in that inbox, applications will deliver automatically.`
        : rawMessage || `Unable to deliver right now. Please check your internet connection and click Retry.`
    };
  } catch {
    return {
      delivered: false,
      needsActivation: false,
      message: `Network request timed out or could not reach the mail service. Please check your internet connection and try again.`
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
