import { useMemo, useState } from 'react'
import { Building2, FileText, Mail, Phone, Send, ShieldCheck } from 'lucide-react'
import { RentalAnalysisForm } from './components/RentalAnalysisForm.jsx'
import { AnalysisPreview } from './components/AnalysisPreview.jsx'
import { StatCard } from './components/StatCard.jsx'
import { buildRentalAnalysis } from './services/analysisService.js'
import './styles/app.css'

const initialFormState = {
  address: '',
  ownerName: '',
  email: '',
  phone: '',
}

function App() {
  const [formData, setFormData] = useState(initialFormState)
  const [analysis, setAnalysis] = useState(null)

  const isReady = useMemo(
    () => Object.values(formData).every((value) => value.trim().length > 0),
    [formData],
  )

  const handleChange = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!isReady) return

    setAnalysis(buildRentalAnalysis(formData))
  }

  return (
    <main className="app-shell">
      <section className="hero-panel" aria-labelledby="page-title">
        <div className="brand-bar">
          <div className="brand-mark" aria-hidden="true">
            <Building2 size={24} />
          </div>
          <div>
            <span className="brand-name">DWC Property Group</span>
            <span className="brand-subtitle">Rental Analysis Tool</span>
          </div>
        </div>

        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">Owner intake and rental strategy</p>
            <h1 id="page-title">Generate a professional rental analysis.</h1>
            <p>
              Capture property owner details, prepare the intake record, and keep
              the workflow ready for PDF export and webhook delivery.
            </p>
          </div>

          <div className="hero-stats" aria-label="Workflow highlights">
            <StatCard icon={FileText} label="PDF-ready" value="Report shell" />
            <StatCard icon={Send} label="Webhook-ready" value="Clean payload" />
            <StatCard icon={ShieldCheck} label="Client-ready" value="DWC style" />
          </div>
        </div>
      </section>

      <section className="workspace" aria-label="Rental analysis workspace">
        <RentalAnalysisForm
          formData={formData}
          isReady={isReady}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />

        <aside className="side-panel" aria-label="Analysis output">
          <div className="contact-strip">
            <span>
              <Mail size={16} aria-hidden="true" />
              intake@dwcpropertygroup.com
            </span>
            <span>
              <Phone size={16} aria-hidden="true" />
              DWC Rental Desk
            </span>
          </div>
          <AnalysisPreview analysis={analysis} formData={formData} />
        </aside>
      </section>
    </main>
  )
}

export default App
