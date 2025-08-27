(() => { // webpackBootstrap
"use strict";

;// CONCATENATED MODULE: ./src/index.css
// extracted by css-extract-rspack-plugin

;// CONCATENATED MODULE: ./src/index.ts


const a = /* inlined export .Test.A */ "AAA";
const b = /* inlined export .Test.B.toLowerCase */ "BBB"();
const rootEl = document.querySelector('#root');
if (rootEl) {
    rootEl.innerHTML = `
  <div class="content">
      <p>${a}</p>
      <p>${b}</p>
  </div>
`;
}

})()
;