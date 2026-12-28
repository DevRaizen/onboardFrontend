export default function Field({ label, type = 'text', wide, ...props }) {
  return (
    <label className={`block text-sm font-medium ${wide ? 'sm:col-span-2' : ''}`}>
      {label}
      {type === 'textarea'
        ? <textarea rows="5" className="field" required {...props} />
        : <input type={type} className="field" required {...props} />}
    </label>
  )
}
