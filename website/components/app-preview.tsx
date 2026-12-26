export function AppPreview() {
  return (
    <figure className="app-preview" aria-labelledby="app-preview-caption">
      <figcaption className="app-preview-caption" id="app-preview-caption">
        <span>Prototype preview</span>
        <span>Illustrative UI mockups · not app screenshots</span>
      </figcaption>
      <div className="app-preview-devices">
        <div className="app-phone app-phone-idle" role="img" aria-label="Illustrative Awaaz idle screen mockup, not a real screenshot">
          <div className="app-phone-screen">
            <div className="app-phone-status"><span>9:41</span><span aria-hidden="true">●  ▮▮▮</span></div>
            <div className="app-phone-brand">Awaaz</div>
            <p className="app-phone-subtitle">A foreground assistant foundation</p>
            <div className="app-phone-card">
              <span className="app-phone-overline">Session</span>
              <strong className="app-phone-state">Idle</strong>
              <p>Start Hindi voice input only when you tap.</p>
              <span className="app-phone-button">Start voice input</span>
            </div>
            <div className="app-phone-card app-phone-request">
              <span className="app-phone-overline">Call request</span>
              <span className="app-phone-input">Type a call request</span>
              <span className="app-phone-button app-phone-button-light">Understand request</span>
            </div>
            <p className="app-phone-note">No wake word · foreground only</p>
          </div>
        </div>

        <div className="app-phone app-phone-review" role="img" aria-label="Illustrative Awaaz request review screen mockup, not a real screenshot">
          <div className="app-phone-screen">
            <div className="app-phone-status"><span>9:41</span><span aria-hidden="true">●  ▮▮▮</span></div>
            <div className="app-phone-brand">Awaaz</div>
            <p className="app-phone-subtitle">A foreground assistant foundation</p>
            <div className="app-phone-card">
              <span className="app-phone-overline">Session</span>
              <strong className="app-phone-state">Request review</strong>
              <p>Review or edit the request before processing.</p>
            </div>
            <div className="app-phone-card app-phone-request">
              <span className="app-phone-overline">Call request</span>
              <span className="app-phone-input">Betu ko call kar do</span>
              <span className="app-phone-button">Understand call request</span>
            </div>
            <p className="app-phone-note">Example text · no real contact data</p>
          </div>
        </div>

        <div className="app-phone app-phone-confirm" role="img" aria-label="Illustrative Awaaz confirmation screen mockup, not a real screenshot">
          <div className="app-phone-screen">
            <div className="app-phone-status"><span>9:41</span><span aria-hidden="true">●  ▮▮▮</span></div>
            <div className="app-phone-brand">Awaaz</div>
            <p className="app-phone-subtitle">A foreground assistant foundation</p>
            <div className="app-phone-card app-phone-confirmation">
              <span className="app-phone-overline">Confirmation required</span>
              <strong>Confirm call handoff</strong>
              <p>Open the Android dialer for Betu?</p>
              <span className="app-phone-input">•••• ••••</span>
              <span className="app-phone-button">Open dialer</span>
              <span className="app-phone-button app-phone-button-light">Cancel</span>
            </div>
            <p className="app-phone-note">Awaaz does not place or verify calls</p>
          </div>
        </div>
      </div>
    </figure>
  );
}
