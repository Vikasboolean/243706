import { audiences, notificationTypes } from '../data/notifications'

function PublisherForm({ form, onChange, onSubmit }) {
  function updateField(field, value) {
    onChange({
      ...form,
      [field]: value,
    })
  }

  return (
    <section className="publisher" id="publisher">
      <div className="section-head compact">
        <div>
          <p className="eyebrow">Admin publisher</p>
          <h2>Create update</h2>
        </div>
      </div>

      <form onSubmit={onSubmit}>
        <label>
          Title
          <input
            value={form.title}
            onChange={(event) => updateField('title', event.target.value)}
            placeholder="Drive venue changed"
          />
        </label>

        <div className="form-row">
          <label>
            Type
            <select
              value={form.type}
              onChange={(event) => updateField('type', event.target.value)}
            >
              {notificationTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <label>
            Audience
            <select
              value={form.audience}
              onChange={(event) => updateField('audience', event.target.value)}
            >
              {audiences.map((audience) => (
                <option key={audience}>{audience}</option>
              ))}
            </select>
          </label>
        </div>

        <label>
          Message
          <textarea
            value={form.body}
            onChange={(event) => updateField('body', event.target.value)}
            placeholder="Add the update students need right now."
            rows="4"
          />
        </label>

        <button className="primary-action full" type="submit">
          Publish notification
        </button>
      </form>
    </section>
  )
}

export default PublisherForm
