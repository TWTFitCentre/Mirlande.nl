/* Banner webinar Sport & Voeding, dinsdag 12 januari 2027.
   Staat direct onder het menu. Homepage: <script src="/webinar-banner.js" data-groot></script>, andere pagina's zonder data-groot.
   Verdwijnt vanzelf na afloop (zelfde moment als waarop het aanmeldformulier sluit). Daarna mag alles hiervan weg. */
(function () {
  'use strict';
  var BEGIN = new Date('2027-01-01T00:00:00+01:00'); // tot en met 31 december staat de 10-day challenge er
  var EINDE = new Date('2027-01-12T21:30:00+01:00');
  var hier = document.currentScript;
  if (!hier || new Date() < BEGIN || new Date() >= EINDE) return;
  var groot = hier.hasAttribute('data-groot');
  var css =
    '.wb{background:#142836;color:#fff;font-size:16px;line-height:1.45}' +
    '.wb-in{max-width:1160px;margin:0 auto;padding:14px clamp(16px,4vw,40px);display:flex;flex-wrap:wrap;gap:12px 28px;align-items:center;justify-content:space-between;box-sizing:border-box}' +
    '.wb-tekst{flex:1 1 420px;min-width:0}' +
    '.wb p{margin:0}' +
    '.wb-titel{font-family:Anton,Poppins,system-ui,sans-serif;font-size:22px;line-height:1.2;text-transform:uppercase;letter-spacing:.01em}' +
    '.wb-wanneer{margin-top:4px!important;font-weight:600;color:#fff8c2}' +
    '.wb-tip{margin-top:4px!important;font-size:14px}' +
    '.wb-knop{flex:none;display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:10px 26px;box-sizing:border-box;border-radius:999px;background:#fff8c2;color:#142836;font-weight:700}' +
    '.wb-knop:focus-visible{outline:3px solid #fff;outline-offset:3px}' +
    '.wb-groot .wb-in{padding-top:22px;padding-bottom:22px;justify-content:flex-start}' +
    '.wb-groot .wb-titel{font-size:clamp(28px,3.4vw,40px);line-height:1.1}' +
    '.wb-groot .wb-wanneer{margin-top:8px!important;font-size:18px}' +
    '.wb-groot .wb-uitleg{margin-top:6px}' +
    '.wb-foto{flex:none;display:block;width:250px;height:168px;object-fit:cover;border-radius:18px}' +
    '@media (max-width:760px){.wb-foto,.wb-groot .wb-uitleg{display:none}.wb-groot .wb-in{padding-top:14px;padding-bottom:14px}.wb-groot .wb-titel{font-size:22px}.wb-groot .wb-wanneer{font-size:16px;margin-top:4px!important}.wb-tekst{flex-basis:100%}.wb-knop{width:100%}}';
  hier.insertAdjacentHTML('afterend',
    '<style>' + css + '</style>' +
    '<aside class="wb' + (groot ? ' wb-groot' : '') + '" aria-label="Aankondiging webinar"><div class="wb-in">' +
    (groot ? '<img class="wb-foto" src="/img/webinar-sport-voeding.jpg" alt="" width="720" height="486">' : '') +
    '<div class="wb-tekst">' +
    '<p class="wb-titel">Gratis webinar Sport &amp; Voeding</p>' +
    '<p class="wb-wanneer">Dinsdag 12 januari, 21:00 tot 21:30 uur, online</p>' +
    (groot ? '<p class="wb-uitleg">In een half uur hoor je hoe sport en voeding bij elkaar horen. Gewoon vanaf je eigen bank.</p>' : '') +
    '<p class="wb-tip">Vul bij je aanmelding mijn naam in, dan weet ik dat je via mij komt.</p>' +
    '</div>' +
    '<a class="wb-knop" href="https://mijnfitcentre.nl/sport-en-voeding/" target="_blank" rel="noopener">Meld je gratis aan</a>' +
    '</div></aside>');
})();
