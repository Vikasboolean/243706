import { deliveryChannels } from '../data/notifications'

function DeliveryRouting({ channel, onChannelChange }) {
  return (
    <section className="delivery" id="settings">
      <div>
        <p className="eyebrow">Channels</p>
        <h2>Delivery routing</h2>
      </div>
      <div className="channel-switch" role="group" aria-label="Delivery channel">
        {deliveryChannels.map((item) => (
          <button
            className={channel === item ? 'selected' : ''}
            key={item}
            type="button"
            onClick={() => onChannelChange(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="routing-row">
        <span>Current route</span>
        <strong>{channel}</strong>
      </div>
      <div className="routing-row">
        <span>Escalation delay</span>
        <strong>15 min</strong>
      </div>
    </section>
  )
}

export default DeliveryRouting
