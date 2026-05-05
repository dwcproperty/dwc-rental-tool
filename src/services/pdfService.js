export function queuePdfExport(analysis) {
  return {
    status: 'queued',
    analysisId: analysis.id,
  }
}
