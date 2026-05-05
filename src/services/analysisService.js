import { createWebhookPayload } from './webhookService.js'

export function buildRentalAnalysis(formData) {
  const normalizedAddress = formData.address.trim()
  const ownerName = formData.ownerName.trim()

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ownerName,
    propertyAddress: normalizedAddress,
    estimatedRentRange: '$2,150 - $2,550 / month',
    nextStep: 'Review comparable leases and prepare owner presentation.',
    pdfStatus: 'queued',
    webhookPayload: createWebhookPayload(formData),
  }
}
