// Central API client for Nexacy Technologies.
// This is pre-wired to call an ASP.NET Core Web API backend.
// Point VITE_API_BASE_URL (in a .env file) at your API, e.g.:
//   VITE_API_BASE_URL=https://api.nexacytech.com/api

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:5001/api'

/**
 * Submits the contact form to the ASP.NET Core Web API.
 * Expected backend endpoint: POST {API_BASE_URL}/contact
 *
 * Suggested ASP.NET Core DTO:
 *   public class ContactRequestDto {
 *     public string FullName { get; set; }
 *     public string CompanyName { get; set; }
 *     public string Email { get; set; }
 *     public string PhoneNumber { get; set; }
 *     public string Country { get; set; }
 *     public string ServiceRequired { get; set; }
 *     public string Budget { get; set; }
 *     public string ProjectDescription { get; set; }
 *   }
 *
 * @param {Object} payload - form data matching the DTO above
 * @returns {Promise<{ ok: boolean, message: string }>}
 */
export async function submitContactForm(payload) {
  try {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      const errorBody = await safeParseJson(response)
      throw new Error(errorBody?.message || `Request failed with status ${response.status}`)
    }

    const data = await safeParseJson(response)
    return { ok: true, message: data?.message || 'Your message has been sent successfully.' }
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : 'Something went wrong while sending your message. Please try again.',
    }
  }
}

async function safeParseJson(response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}
