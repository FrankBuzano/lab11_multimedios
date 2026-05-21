class WarningBadge extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  static get observedAttributes() {
    return ["pulsing"];
  }

  attributeChangedCallback(name, oldVal, newVal) {
    console.log(`[WarningBadge] Atributo "${name}": ${oldVal} → ${newVal}`);
  }

  connectedCallback() {
    this.render();
  }

  startPulsing() {
    this.setAttribute("pulsing", "");
  }

  stopPulsing() {
    this.removeAttribute("pulsing");
  }

  togglePulsing() {
    if (this.hasAttribute("pulsing")) {
      this.stopPulsing();
    } else {
      this.startPulsing();
    }
  }

  render() {
    this.shadowRoot.setHTMLUnsafe(/* html */ `
      <style>
        :host {
          display: block;
        }

        .badge {
          background: linear-gradient(135deg, #fef9c3, #fde68a);
          border-radius: 14px;
          padding: 1rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          box-shadow: 0 1px 4px rgba(234, 179, 8, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          box-sizing: border-box;
        }

        .badge:hover {
          transform: translateY(-1px);
          box-shadow: 0 3px 10px rgba(234, 179, 8, 0.15);
        }

        /* Pulsing animation cuando el atributo está presente */
        :host([pulsing]) .badge {
          animation: pulse 1.5s ease-in-out infinite;
          border: 2px solid #f59e0b;
        }

        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.4);
          }
          50% {
            box-shadow: 0 0 0 12px rgba(245, 158, 11, 0);
          }
        }

        .icon {
          font-size: 1.4rem;
        }

        .message {
          font-size: 0.95rem;
          font-weight: 600;
          color: #92400e;
          font-family: 'Inter', sans-serif;
        }
      </style>

      <div class="badge" part="badge">
        <span class="icon">⚠️</span>
        <span class="message" part="message">
          <slot>Advertencia</slot>
        </span>
      </div>
    `);
  }
}

customElements.define("warning-badge", WarningBadge);
