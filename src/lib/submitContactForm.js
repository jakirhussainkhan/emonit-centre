const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export async function submitContactForm(payload) {
  const key = import.meta.env.VITE_WEB3FORMS_KEY

  if (!key) {
    return {
      success: false,
      message:
        'The contact form is not configured yet. Please email us directly instead.',
    }
  }

  const { subject, ...rest } = payload
  const body = {
    access_key: key,
    subject,
    from_name: rest.name,
    name: rest.name,
    email: rest.email,
    company: rest.company,
    budget: rest.budget,
    message: rest.message,
    botcheck: rest.botcheck,
  }

  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    })

    const json = await res.json().catch(() => ({}))

    if (json.success === true) {
      return { success: true }
    }

    return {
      success: false,
      message:
        json.message ||
        'Submission failed. Please try again, or email us directly.',
    }
  } catch {
    return {
      success: false,
      message:
        'Network error. Please check your connection and try again, or email us directly.',
    }
  }
}
