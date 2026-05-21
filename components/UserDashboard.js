class UserDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();

    this.addEventListener("saludar", (e) => {
      console.log(`[UserDashboard] ¡Saludo recibido de: ${e.detail.name}!`);

      const badge = this.querySelector("warning-badge");
      if (badge) {
        badge.togglePulsing();
      }
    });
  }

  render() {
    this.shadowRoot.setHTMLUnsafe(/* html */ `
      <style>
        :host {
          display: block;
        }

        .dashboard {
          background: linear-gradient(145deg, #fc93aefb, #e2e0f0);
          border-radius: 20px;
          padding: 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: auto auto;
          gap: 1.5rem;
          max-width: 580px;
          margin: 2rem auto;
          box-shadow: 0 2px 8px rgba(100, 80, 160, 0.08);
        }

        /* warning-badge ocupa las 2 columnas */
        ::slotted(warning-badge) {
          grid-column: 1 / -1;
        }

        @media (max-width: 500px) {
          .dashboard {
            grid-template-columns: 1fr;
            padding: 1.2rem;
            gap: 1rem;
            margin: 1rem auto;
          }

          ::slotted(warning-badge) {
            grid-column: auto;
          }
        }
      </style>

      <div class="dashboard">
        <slot></slot>
      </div>
    `);
  }
}

customElements.define("user-dashboard", UserDashboard);
