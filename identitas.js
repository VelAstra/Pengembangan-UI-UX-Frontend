class Identitas extends HTMLElement {
  constructor() {
    super();

   
    const shadow = this.attachShadow({ mode: 'open' });

    const nama = this.getAttribute('nama') || 'Rayhan Haldi Hermawan';
    const nim = this.getAttribute('nim') || '24/545406/PA/23176';

    const style = document.createElement('style');
    style.textContent = `
      .card {
        border: 2px solid #333;
        border-radius: 10px;
        padding: 10px 20px;
        background-color: #f3f3f3;
        text-align: center;
        font-size: 16px;
      }
      .card b {
        color: #222;
      }
    `;

    const wrapper = document.createElement('div');
    wrapper.classList.add('card');
    wrapper.innerHTML = `
      <p><b>Nama:</b> ${nama} <br> <b>NIM:</b> ${nim}</p>
    `;

    shadow.appendChild(style);
    shadow.appendChild(wrapper);
  }
}

customElements.define('identitas-saya', Identitas);
