class UserCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.name = this.getAttribute("name") ?? "Usuario";
    this.role = this.getAttribute("role") ?? "Rol";
    this.render();
    this.setupEvents();
  }

  setupEvents() {
    const btn = this.shadowRoot.querySelector(".btn-saludar");
    btn.addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("saludar", {
          bubbles: true,
          composed: true,
          detail: { name: this.name },
        })
      );
    });
  }

  render() {
    this.shadowRoot.setHTMLUnsafe(/* html */ `
      <style>
        :host {
          display: block;
        }

        .card {
          background: linear-gradient(135deg, #dbeafe, #bfdbfe);
          border-radius: 14px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          height: 100%;
          box-sizing: border-box;
          box-shadow: 0 1px 4px rgba(96, 165, 250, 0.12);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(96, 165, 250, 0.15);
        }

        .avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #93c5fd;
          background: #e0ecff;
          transition: transform 0.3s ease;
        }

        .card:hover .avatar {
          transform: scale(1.04);
        }

        .name {
          margin: 0;
          font-size: 1.25rem;
          font-weight: 700;
          color: #1e3a5f;
          font-family: 'Inter', sans-serif;
        }

        .role {
          margin: 0;
          font-size: 0.9rem;
          color: #3b6fa0;
          font-family: 'Inter', sans-serif;
        }

        .btn-saludar {
          margin-top: 0.5rem;
          padding: 0.5rem 1.5rem;
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 0.9rem;
          font-weight: 600;
          font-family: 'Inter', sans-serif;
          cursor: pointer;
          transition: background 0.3s ease, transform 0.15s ease, box-shadow 0.3s ease;
        }

        .btn-saludar:hover {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);
        }

        .btn-saludar:active {
          transform: scale(0.97);
        }
      </style>

      <div class="card">
        <img
          part="avatar"
          class="avatar"
          src="https://ui-avatars.com/api/?name=${encodeURIComponent(this.name)}&background=93c5fd&color=1e3a5f&size=128&bold=true"
          alt="${this.name}"
        />
        <h2 class="name" part="name">
          <slot name="name">${this.name}</slot>
        </h2>
        <p class="role" part="role">
          <slot name="role">${this.role}</slot>
        </p>
        <button class="btn-saludar" part="button">
          <slot name="action">Saludar</slot>
        </button>
      </div>
    `);
  }
}

customElements.define("user-card", UserCard);
