import Reveal from "./Reveal";

export default function LocationSection() {
  return (
    <div className="location-grid">
      <Reveal>
        <div>
          <div className="info-row">
            <div className="icon">📍</div>
            <div>
              <h3 style={{ fontSize: "1rem" }}>Address</h3>
              <p style={{ color: "var(--text-soft)" }}>124 Garden Lane, Bandra West, Mumbai, Maharashtra 400050</p>
            </div>
          </div>
          <div className="info-row">
            <div className="icon">🕐</div>
            <div>
              <h3 style={{ fontSize: "1rem" }}>Hours</h3>
              <p style={{ color: "var(--text-soft)" }}>Tuesday – Sunday: 12:00 PM – 11:00 PM<br />Monday: Closed</p>
            </div>
          </div>
          <div className="info-row">
            <div className="icon">📞</div>
            <div>
              <h3 style={{ fontSize: "1rem" }}>Contact</h3>
              <p style={{ color: "var(--text-soft)" }}>+91 98765 43210<br />hello@zestandvine.com</p>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="map-placeholder">Map view goes here</div>
      </Reveal>
    </div>
  );
}
