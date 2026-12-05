import { useState } from 'react'
import { XIcon } from './icons'

export default function UploadPrescription({ open, onClose }) {
  const [fileName, setFileName] = useState('')
  const [sent, setSent] = useState(false)
  if (!open) return null

  return (
    <div className="drawer-wrap">
      <div className="drawer-backdrop" onClick={onClose} />
      <div className="modal">
        <div className="drawer-head">
          <h2>Upload Prescription</h2>
          <button onClick={onClose} aria-label="Close"><XIcon /></button>
        </div>
        {sent ? (
          <div className="success">
            <p className="success-title">Prescription received</p>
            <p>Our pharmacist team will review it and call you to confirm your order. This usually takes a few minutes during working hours.</p>
            <button className="checkout-btn" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true) }}
            className="rx-form"
          >
            <label>
              Patient name
              <input required placeholder="e.g. Rahim Uddin" />
            </label>
            <label>
              Mobile number
              <input required placeholder="01XXXXXXXXX" pattern="[0-9+ -]{11,15}" />
            </label>
            <label className="file-box">
              {fileName || 'Tap to choose a photo or PDF of the prescription'}
              <input type="file" accept="image/*,.pdf" hidden onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
            </label>
            <button className="checkout-btn" type="submit" disabled={!fileName}>
              Send to Pharmacist
            </button>
            <p className="hint">Demo only — no file actually leaves your browser.</p>
          </form>
        )}
      </div>
    </div>
  )
}
