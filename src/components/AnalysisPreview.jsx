import { CheckCircle2, Clock3, FileDown, SendHorizontal } from 'lucide-react'

export function AnalysisPreview({ analysis, formData }) {
  const displayAddress = formData.address || 'Property address pending'
  const displayOwner = formData.ownerName || 'Owner pending'

  return (
    <div className="analysis-preview">
      <div className="section-heading">
        <p className="eyebrow">Output preview</p>
        <h2>{analysis ? 'Analysis generated' : 'Ready for intake'}</h2>
      </div>

      <div className="preview-card">
        <div>
          <span className="preview-label">Property</span>
          <strong>{displayAddress}</strong>
        </div>
        <div>
          <span className="preview-label">Owner</span>
          <strong>{displayOwner}</strong>
        </div>

        {analysis ? (
          <div className="analysis-results">
            <div>
              <span>Estimated rent range</span>
              <strong>{analysis.estimatedRentRange}</strong>
            </div>
            <div>
              <span>Recommended next step</span>
              <strong>{analysis.nextStep}</strong>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <Clock3 size={20} aria-hidden="true" />
            <span>Complete the form to create the first analysis record.</span>
          </div>
        )}
      </div>

      <div className="integration-list">
        <div>
          <FileDown size={18} aria-hidden="true" />
          <span>PDF export placeholder</span>
          <CheckCircle2 size={17} aria-hidden="true" />
        </div>
        <div>
          <SendHorizontal size={18} aria-hidden="true" />
          <span>Webhook payload placeholder</span>
          <CheckCircle2 size={17} aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
