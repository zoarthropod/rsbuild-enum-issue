import './index.css';
import { Test } from './enum';

const a = Test.A;
const b = Test.B.toLowerCase();

const rootEl = document.querySelector('#root');
if (rootEl) {
  rootEl.innerHTML = `
  <div class="content">
      <p>${a}</p>
      <p>${b}</p>
  </div>
`;
}
