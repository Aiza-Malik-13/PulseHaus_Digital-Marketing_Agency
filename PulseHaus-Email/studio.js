'use strict';
const all = selector => [...document.querySelectorAll(selector)];
function saveText(name, text, type = 'text/plain') {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], {type:type+';charset=utf-8'}));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
function selectButton(button) {
  for (const item of button.parentElement.querySelectorAll('button')) {
    item.setAttribute('aria-pressed', String(item === button));
  }
}
function line(parent, tag, content) {
  const node = document.createElement(tag);
  node.textContent = content;
  parent.append(node);
  return node;
}

// Map each visitor goal to a service and its primary measurement.
const goals = [
  [0,'Compare two offers with the same audience. Track cost per order.'],
  [8,'Test a shorter inquiry form. Track cost per qualified lead.'],
  [1,'Test a series of short demos. Measure reach and video completion.'],
  [2,'Map search terms to key pages. Track organic clicks.'],
  [3,'Start a refill or win-back sequence. Track repeat orders.'],
  [4,'Review cart friction on mobile. Measure checkout completion.'],
  [5,'Define each conversion event. Verify recorded sales against orders.'],
  [6,'Review local listings. Count calls and direction requests.'],
  [7,'Build a topic map around common buyer questions. Track assisted inquiries.']
];
const service = brief.elements.service;
function matchGoal() {
  const [index,reason] = goals[$('#goal').selectedIndex];
  $('#match').replaceChildren();
  line($('#match'),'h3',service.options[index].text);
  line($('#match'),'p',reason);
  $('#choose').onclick = () => { service.selectedIndex = index; };
}
$('#goal').onchange = matchGoal;
matchGoal();
all('#services details').forEach((item,index) => {
  const action = line(item,'a','Request this service');
  action.href = '#contact';
  action.onclick = () => { service.selectedIndex = index; };
});
all('.filters button').forEach((button,index) => {
  button.onclick = () => {
    selectButton(button);
    all('[data-case]').forEach((card,i) => {card.hidden = index !== 0 && index !== i+1;});
  };
});

// Package quotes remain snapshots so later edits cannot silently change a brief.
const tiers = all('.tiers article');
const media = $('#media');
let selected = 1;
let quote = '';
function updatePrice() {
  const tier = tiers[selected];
  const fee = [25000,55000,95000][selected];
  const name = tier.querySelector('h3').textContent;
  tiers.forEach((item,i) => {
    const button = item.querySelector('button');
    button.textContent = (i === selected ? 'Selected · ' : 'Choose ') + item.querySelector('h3').textContent;
    button.setAttribute('aria-pressed',String(i === selected));
  });
  $('#attach').hidden = !media.validity.valid;
  quote = '';
  if (!media.validity.valid) {
    $('#total').textContent = 'Enter a whole amount from 0 to 1,000,000,000.';
    return;
  }
  const total = fee + media.valueAsNumber;
  $('#total').replaceChildren();
  line($('#total'),'b',name + ' · PKR ' + format(total) + ' / month');
  line($('#total'),'div','Sample fee + ad spend');
  quote = name + ' (monthly PKR) · Fee ' + format(fee) + ' + ads ' + format(media.valueAsNumber) + ' = ' + format(total);
}
tiers.forEach((tier,i) => {
  tier.querySelector('button').onclick = () => {selected = i; updatePrice(); $('.cost').scrollIntoView({block:'nearest'});};
});
media.oninput = updatePrice;
updatePrice();
$('#attach').onclick = () => {
  brief.elements.packageDetails.value = quote;
  const info = $('#packageInfo');
  info.textContent = quote + ' ';
  const remove = line(info,'button','Remove package');
  remove.type = 'button';
  remove.onclick = () => {info.replaceChildren();brief.elements.packageDetails.value = '';};
};

all('.switch button').forEach(button => {
  button.onclick = () => {
    selectButton(button);
    all('.tool').forEach(tool => {tool.hidden = tool.id !== button.getAttribute('aria-controls');});
  };
});
const tags = $('#tags');
const tagged = $('#tagged');
tags.oninput = () => {
  $('#copy').hidden = true;
  $('#copied').textContent = '';
  tagged.textContent = 'Build a link to see it here.';
};
tags.onsubmit = event => {
  event.preventDefault();
  const fields = new FormData(tags);
  try {
    const url = new URL(fields.get('url'));
    if (!['https:','http:'].includes(url.protocol) || url.username || url.password) throw Error();
    for (const key of ['source','medium','campaign','content','term']) {
      const value = fields.get(key).trim();
      if (!value && ['source','medium','campaign'].includes(key)) throw Error();
      if (value) url.searchParams.set('utm_'+key,value);
      else url.searchParams.delete('utm_'+key);
    }
    tagged.textContent = url.href;
    $('#copy').hidden = false;
  } catch {
    tagged.textContent = 'Enter an HTTP or HTTPS link without credentials, plus source, medium and campaign.';
  }
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(tagged.textContent);
    $('#copied').textContent = 'Link copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(tagged);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copied').textContent = 'Link selected. Use your device’s Copy command.';
  }
};

const checklist = [
  'Write a unique, descriptive page title.',
  'Add an accurate meta description.',
  'Use a clear main heading and logical subheadings.',
  'Describe meaningful images with alt text.',
  'Link related pages with descriptive link text.',
  'Check that important pages are indexable.',
  'Check mobile readability and tap targets.',
  'Test page speed and compress oversized images.'
];
const boxes = checklist.map(task => {
  const label = document.createElement('label');
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.onchange = refreshAudit;
  label.append(box,task);
  $('#checks').append(label);
  return box;
});
function remaining() {return checklist.filter((_,i) => !boxes[i].checked);}
function refreshAudit() {
  const pending = remaining();
  $('progress').value = boxes.length - pending.length;
  $('#score').textContent = $('progress').value + ' of 8 checked';
  $('#tip').textContent = pending.length ? 'Next step · ' + pending[0] : 'All checks complete. Revisit after your next site update.';
}
refreshAudit();
$('#clear').onclick = () => {boxes.forEach(box => {box.checked=false;});refreshAudit();};
$('#report').onclick = () => saveText('SEO-actions.txt',['PulseHaus | SEO self-check',$('#score').textContent,...remaining()].join('\n'));

const week = $('#week');
const prompts = [
  ['Introduce','Show the problem that {topic} solves.','Ask what feels hardest.'],
  ['Teach','Explain one tip for using {topic}.','Invite saves.'],
  ['Behind the scenes','Show how you prepare {topic}.','Ask for feedback.'],
  ['Compare','Compare two ways to use {topic}.','Ask readers to vote.'],
  ['Answer','Answer a common question about {topic}.','Collect new questions.'],
  ['Demonstrate','Walk through {topic} from start to finish.','Invite shares.'],
  ['Offer','Explain who benefits most from {topic}.','Invite a direct inquiry.']
];
const formats = {
  Instagram:['Reel','Carousel','Story','Story poll','Q&A','Reel','Photo'],
  LinkedIn:['Post','Document','Photo','Poll','Post','Video','Post'],
  TikTok:['Hook video','Tutorial','Day in the life','Split screen','Reply video','Demo','Short pitch']
};
const now = new Date();
week.elements.start.valueAsDate = new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()));
let rows;
function buildWeek() {
  const {start,topic,channel} = week.elements;
  topic.setCustomValidity(topic.value.trim() ? '' : 'Enter a topic.');
  if (!week.reportValidity()) return;
  const date = start.valueAsDate;
  $('#days').replaceChildren();
  rows = prompts.map(([theme,prompt,cta],i) => {
    const day = date.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
    const formatName = formats[channel.value][i];
    const idea = prompt.replace('{topic}',()=>topic.value.trim());
    const card = document.createElement('article');
    line(card,'b',day);
    line(card,'span',formatName);
    line(card,'div',idea);
    line(card,'em',cta);
    $('#days').append(card);
    date.setUTCDate(date.getUTCDate()+1);
    return [day,channel.value,theme,formatName,idea,cta];
  });
  $('#export').hidden = false;
}
week.oninput = () => {
  week.elements.topic.setCustomValidity('');
  $('#days').replaceChildren();
  $('#export').hidden = true;
};
week.onsubmit = event => {event.preventDefault();buildWeek();};
buildWeek();
$('#export').onclick = () => {
  const data = [['Date','Channel','Theme','Format','Idea','Call to action'],...rows];
  const csv = data.map(row=>row.map(cell=>'"'+cell.replaceAll('"','""')+'"').join(',')).join('\r\n');
  saveText('PulseHaus-week.csv','\uFEFF'+csv,'text/csv');
};
const snippet = $('#snippet');
function renderSnippet() {
  const {address,headline,description} = snippet.elements;
  const sample = $('#sample');
  sample.replaceChildren();
  line(sample,'div',address.value);
  line(sample,'h3',headline.value || 'Page title');
  line(sample,'p',description.value || 'Page description');
  $('#count').textContent = 'Title · '+headline.value.length+' characters   /   Description · '+description.value.length+' characters';
}
snippet.onsubmit = event => event.preventDefault();
snippet.oninput = renderSnippet;
renderSnippet();
$('#saveMeta').onclick = () => saveText('Search-preview.txt',$('#sample').innerText);

// Footer shortcuts select a specific tool before the section scrolls into view.
all('[data-tool]').forEach(shortcut => {
  shortcut.onclick = () => {
    const control = document.querySelector('.switch [aria-controls="' + shortcut.dataset.tool + '"]');
    control.click();
    control.focus({preventScroll:true});
  };
});
$('#privacy').onclick = () => $('#notice').showModal();
$('#returnContact').onclick = () => $('#notice').close();
