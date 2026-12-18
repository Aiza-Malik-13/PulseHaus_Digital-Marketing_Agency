'use strict';
const $ = selector => document.querySelector(selector);
const menu = $('#menu');
const nav = $('#nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '×' : '☰';
  nav.classList.toggle('open', open);
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (event.target !== menu) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const links = [...nav.querySelectorAll('a')];
function highlight() {
  const current = $('#contact').getBoundingClientRect().top <= 150 ? null : links.filter(link => $(link.hash).getBoundingClientRect().top <= 150).pop();
  links.forEach(link => link.classList.toggle('active', link === current));
}
window.addEventListener('scroll', highlight, {passive:true});
highlight();

const campaigns = [
  ['Fizz Club','Introduce a citrus soda to first-time buyers.', 'Compare a taste-test reel with a product close-up on Instagram. Retarget engaged viewers with a sampler pack.', 'A PKR 20,000 test generating 80 orders would cost PKR 250 per order.',0],
  ['Tempo Run','Reach runners looking for a first pair of road shoes.', 'Build a beginner shoe guide around specific search terms. Link each surface and distance to a filtered collection.', 'Growing from 800 to 1,120 organic visits per month would be a 40% lift.',2],
  ['Muse Skin','Bring first-time customers back for a refill.', 'Send a product care email after delivery, followed by a refill reminder based on the expected usage period.', 'If 60 of 500 recipients reorder, the repeat purchase rate is 12%.',3]
];
const modal = $('dialog');
document.querySelectorAll('[data-case]').forEach(button => {
  button.onclick = () => {
    const [title,goal,plan,result,service] = campaigns[button.dataset.case];
    $('#caseTitle').textContent = title;
    $('#story').replaceChildren();
    [goal,plan,result].forEach((text,index) => {
      const heading = document.createElement('b');
      heading.textContent = ['Goal','Strategy','Example outcome'][index];
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      $('#story').append(heading,paragraph);
    });
    $('dialog a').onclick = () => {
      $('#brief select[name=service]').selectedIndex = service;
      modal.close();
    };
    modal.showModal();
  };
});
$('#close').onclick = () => modal.close();

const calc = $('#calc');
const format = value => value.toLocaleString('en-US',{maximumFractionDigits:2});
let projection = '';
function calculate() {
  const output = $('#numbers');
  const {budget,cpc,rate,order,margin} = Object.fromEntries(
    [...new FormData(calc)].map(([key,value]) => [key,Number(value)])
  );
  const clicks = budget / cpc;
  const orders = clicks * rate / 100;
  const revenue = orders * order;
  const roi = (revenue * margin / 100 - budget) / budget * 100;
  const valid = calc.checkValidity() && Number.isFinite(roi) && revenue <= Number.MAX_SAFE_INTEGER;
  $('#use').style.display = valid ? '' : 'none';
  if (!valid) {
    projection = '';
    output.textContent = 'Check the values. Use positive amounts and percentages from 0 to 100.';
    return;
  }
  const rows = [
    ['Clicks',format(clicks)],['Expected orders',format(orders)],
    ['Revenue','PKR ' + format(revenue)],['Cost per order',orders ? 'PKR ' + format(budget/orders) : 'No orders'],
    ['Break-even ROAS',margin ? format(100/margin)+'×' : 'No margin'],
    ['Return on ad spend',format(revenue / budget) + '×'],
    ['Marketing ROI',format(roi) + '%']
  ];
  output.replaceChildren();
  for (const [label,value] of rows) {
    const row = document.createElement('div');
    const number = document.createElement('strong');
    number.textContent = value;
    row.append(label,number);
    output.append(row);
  }
  projection = ['Monthly estimate (PKR)', 'Spend ' + format(budget), 'Cost per click ' + cpc,
    'Conversion ' + rate + '%', 'Order value ' + order, 'Gross margin ' + margin + '%',
    ...rows.map(row => row.join(' '))].join('\n');
}
calc.oninput = calculate;
calc.onreset = () => requestAnimationFrame(calculate);
calc.onsubmit = event => event.preventDefault();
calculate();

let snapshot = '';
$('#use').onclick = () => {
  snapshot = projection;
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.textContent = 'Remove estimate';
  remove.onclick = () => {
    snapshot = '';
    $('#estimate').replaceChildren();
  };
  $('#estimate').replaceChildren(snapshot + '\n',remove);
};
const brief = $('#brief');
brief.oninput = () => {
  brief.elements.goals.setCustomValidity('');
  $('#status').textContent = '';
};
brief.onsubmit = event => {
  const {person,email,service,goals} = Object.fromEntries(new FormData(brief));
  if (!goals.trim()) {
    event.preventDefault();
    brief.elements.goals.setCustomValidity('Please describe your goal.');
    brief.reportValidity();
    return;
  }
  if (event.submitter?.id !== 'download') {
    if (location.protocol === 'file:') {
      event.preventDefault();
      $('#status').textContent = 'Open the hosted website to send your inquiry. You can still download your brief here.';
      return;
    }
    brief.elements.estimateDetails.value = snapshot;
    $('#status').textContent = 'Continue to FormSubmit to finish sending your inquiry.';
    return;
  }
  event.preventDefault();
  const content = ['PulseHaus | Project brief',person.trim(),email,brief.elements.business.value,brief.elements.website.value,service,brief.elements.timeline.value,goals.trim(),brief.elements.packageDetails.value,snapshot].filter(Boolean).join('\n\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([content], {type:'text/plain;charset=utf-8'}));
  link.download = 'PulseHaus-Brief.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href),30000);
  $('#status').textContent = 'Brief prepared. Check your downloads. No information was sent.';
};
document.querySelector('#download').disabled = false;
