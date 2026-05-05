export function createWebhookPayload(formData) {
  return {
    source: 'dwc-rental-tool',
    event: 'rental_analysis_requested',
    contact: {
      ownerName: formData.ownerName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
    },
    property: {
      address: formData.address.trim(),
    },
  }
}
