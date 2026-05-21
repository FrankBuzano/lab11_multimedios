const L = "liberia+guanacaste";
const API_URL = `https://goweather.xyz/v2/weather/${L}`;

class WeatherTime extends HTMLElement {
  data = {};

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.init();
  }

  async init() {
    try {
      const response = await fetch(API_URL);
      const json = await response.json();
      setTimeout(() => {
        this.data = json;
        this.render();
      }, 2000);
    } catch (e) {
      setTimeout(() => {
        this.data = {
          temperature: "+31 °C",
          wind: "10 km/h",
          description: "Sunny",
        };
        this.render();
      }, 2000);
    }
  }

  connectedCallback() {
    this.render();
  }

  get temperature() {
    return this.data?.temperature;
  }

  get description() {
    return this.data?.description;
  }

  get weatherIcon() {
    const desc = (this.description ?? "").toLowerCase();
    if (desc.includes("sun") || desc.includes("clear")) return "☀️";
    if (desc.includes("cloud") || desc.includes("overcast")) return "☁️";
    if (desc.includes("rain")) return "🌧️";
    if (desc.includes("storm") || desc.includes("thunder")) return "⛈️";
    return "🌤️";
  }

  render() {
    const styles = /* html */ `
      <style>
        :host {
          display: block;
        }

        .weather-card {
          background: linear-gradient(135deg, #a7f3d0, #6ee7b7);
          border-radius: 14px;
          padding: 1.2rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          height: auto;
          min-height: 0;
          box-sizing: border-box;
          box-shadow: 0 1px 4px rgba(52, 211, 153, 0.12);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .weather-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(52, 211, 153, 0.15);
        }

        .location {
          margin: 0;
          font-size: clamp(0.85rem, 2.5vw, 1.1rem);
          font-weight: 700;
          color: #064e3b;
          font-family: 'Inter', sans-serif;
        }

        .temperature {
          font-size: clamp(1.4rem, 5vw, 2.2rem);
          font-weight: 800;
          color: #065f46;
          font-family: 'Inter', sans-serif;
          margin: 0;
        }

        .description {
          font-size: clamp(0.75rem, 2vw, 0.95rem);
          font-weight: 500;
          color: #047857;
          font-family: 'Inter', sans-serif;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .weather-icon {
          font-size: clamp(1rem, 3vw, 1.5rem);
        }

        .loading-container {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          align-items: center;
          padding: 2rem 0;
        }

        .loading {
          --size: 14px;
          width: var(--size);
          height: var(--size);
          background: #065f46;
          border-radius: 50%;
          animation: bounce 0.6s infinite alternate;
        }

        .loading:nth-child(2) { animation-delay: 0.15s; }
        .loading:nth-child(3) { animation-delay: 0.3s; }

        @keyframes bounce {
          0% { translate: 0 -8px; }
          100% { translate: 0 4px; }
        }
      </style>
    `;

    if (!this.temperature) {
      this.shadowRoot.setHTMLUnsafe(/* html */ `
        ${styles}
        <div class="weather-card">
          <div class="loading-container">
            <div class="loading"></div>
            <div class="loading"></div>
            <div class="loading"></div>
          </div>
        </div>
      `);
      return;
    }

    this.shadowRoot.setHTMLUnsafe(/* html */ `
      ${styles}
      <div class="weather-card">
        <p class="location" part="location">
          <slot name="location">Liberia</slot>
        </p>
        <p class="temperature" part="temperature">${this.temperature}</p>
        <span class="description" part="description">
          <span class="weather-icon">${this.weatherIcon}</span>
          ${this.description}
        </span>
      </div>
    `);
  }
}

customElements.define("weather-time", WeatherTime);
