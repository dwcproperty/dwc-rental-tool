import { AtSign, Home, Phone, UserRound, Wand2 } from 'lucide-react'

const fields = [
  {
    id: 'address',
    label: 'Property address',
    placeholder: '123 Main Street, Tampa, FL',
    icon: Home,
    type: 'text',
    autoComplete: 'street-address',
  },
  {
    id: 'ownerName',
    label: 'Owner name',
    placeholder: 'Jordan Smith',
    icon: UserRound,
    type: 'text',
    autoComplete: 'name',
  },
  {
    id: 'email',
    label: 'Email',
    placeholder: 'owner@example.com',
    icon: AtSign,
    type: 'email',
    autoComplete: 'email',
  },
  {
    id: 'phone',
    label: 'Phone',
    placeholder: '(555) 123-4567',
    icon: Phone,
    type: 'tel',
    autoComplete: 'tel',
  },
]

export function RentalAnalysisForm({ formData, isReady, onChange, onSubmit }) {
  return (
    <form className="analysis-form" onSubmit={onSubmit}>
      <div className="section-heading">
        <p className="eyebrow">Property owner details</p>
        <h2>Rental analysis request</h2>
      </div>

      <div className="form-grid">
        {fields.map((field) => {
          const Icon = field.icon

          return (
            <label className="field" key={field.id} htmlFor={field.id}>
              <span>{field.label}</span>
              <div className="input-frame">
                <Icon size={18} aria-hidden="true" />
                <input
                  id={field.id}
                  type={field.type}
                  value={formData[field.id]}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  onChange={(event) => onChange(field.id, event.target.value)}
                  required
                />
              </div>
            </label>
          )
        })}
      </div>

      <button className="primary-action" type="submit" disabled={!isReady}>
        <Wand2 size={19} aria-hidden="true" />
        Generate rental analysis
      </button>
    </form>
  )
}
