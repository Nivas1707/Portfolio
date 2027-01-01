const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const menu = $('#menu'), nav = $('nav'), modal = $('dialog');
function showMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.onclick = () => showMenu(!nav.classList.contains('open'));
document.addEventListener('click', e => { if (!menu.contains(e.target)) showMenu(false) });
document.addEventListener('keydown', e => { if (e.key === 'Escape') showMenu(false) });
function highlight() {
  let sec = all('main>section').filter(s => s.getBoundingClientRect().top <= 115).pop();
  if (innerHeight + scrollY >= document.body.offsetHeight - 2) sec = $('#contact');
  for (const a of all('nav a')) a.classList.toggle('current', a.hash === '#' + sec?.id);
}
window.addEventListener('scroll', highlight, { passive: true }); highlight();
function theme(dark) {
  document.body.classList.toggle('dark', dark);
  $('#theme use').setAttribute('href', dark ? '#sun' : '#moon');
  $('#theme').setAttribute('aria-pressed', dark);
  try { localStorage.setItem('dark', dark) } catch { }
}
try { theme(localStorage.getItem('dark') === 'true') } catch { theme(false) }
$('#theme').onclick = () => theme(!document.body.classList.contains('dark'));
const filters = all('.filters button');
filters.forEach((button, i) => button.onclick = () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  all('.card,.projectgroup').forEach(c => c.hidden = !!i && Number(c.dataset.cat) !== i);
  $('.cards').hidden = !$('.card:not([hidden])');
});
function pdf(name, text) {
  return '<a class="btn yellow" href="' + name + '.pdf" download><svg><use href="#down"/></svg>' + text + '</a>';
}
const pages = {
  campus: ['Smart Campus Assistant', `<p class="scope">Full-stack AI · React, Express, Node.js and MongoDB</p>
 <p>I built a study companion that lets students organise course PDFs by subject, ask questions about their notes and generate quizzes.</p>
 <h3>From PDFs to answers</h3>
 <p>LangChain splits the text into passages. Hugging Face embeddings turn those passages into vectors for search. The tutor retrieves passages related to a question and uses them as context for its answer. It can also fall back to general knowledge.</p>
 <h3>Studying across a folder</h3>
 <p>Students can summarise a single document, combine notes into a topic summary or generate a multiple-choice quiz from a folder. The app uses Hugging Face for chat and quizzes, and Groq for topic summaries.</p>
 <a href="https://github.com/Nivas1707/Smart_Campus_Assistant" class="btn yellow" target="_blank" rel="noopener">Open project repository</a>`],
  resume: ['Choose a Resume', '<p>One-page PDF tailored to each career path.</p>' + pdf('Nivas-Pownraj-Analytics', 'Data Analytics & Business Intelligence') + pdf('Nivas-Pownraj-EXIM', 'International Trade & EXIM')],
  vw: ['Volkswagen India sales', '<p>Which models account for regional differences in sales? My five-page Power BI project compares the Virtus, Taigun and Tiguan across markets and dealerships.</p><p>I created a fiscal calendar in Power Query and used DAX to weight prices by units sold. That gives a high-volume variant more influence on the reported price than one with a handful of sales.</p><p>A waterfall chart breaks down the difference between ex-showroom and on-road prices.</p><a class="btn yellow" href="https://github.com/Nivas1707/VW-India-Commercial-Analytics-FY2026" target="_blank" rel="noopener">Open project repository</a>'],
  amazon: ['Amazon sales analysis', '<p>Do the regions with the highest revenue also earn the strongest margins? I built this Power BI project to compare those measures by region and product category.</p><p>I transformed three source tables in Power Query and linked them in a relational model. I wrote 12+ DAX measures to analyse more than 10,000 sales records across 200 SKUs and five regions.</p><p>The dashboard lets a user isolate a low-margin region and check whether the pattern is concentrated in a particular product category.</p><a class="btn yellow" href="https://github.com/Nivas1707/Amazon-Sales-Analytics-Dashboard-using-Power-BI" target="_blank" rel="noopener">Open project repository</a>'],
  cost: ['Export quote calculator', '<p>Practice scenario for a shipment of printed notebooks. Enter your own estimates in Indian rupees.</p><form id="calc">' +
    ['Units shipped', 'Goods per unit (₹)', 'Packing, total (₹)', 'Local costs, total (₹)', 'Ocean freight (₹)', 'Insurance (₹)', 'Markup (%)'].map((l, i) => '<label>' + l + '<input type="number" required min="' + (i ? 0 : 1) + '" max="100000000" step="' + (i ? '0.01' : '1') + '" value="' + [500, 55, 1200, 3500, 7000, 450, 15][i] + '"></label>').join('') +
    '<button type="reset">Reset example</button></form><div class="outputs" aria-live="polite"><div>FOB per unit<output></output></div><div>CIF per unit<output></output></div></div><p>FOB applies the markup to goods, packing and local costs through loading. CIF adds freight and insurance. Both estimates exclude destination duties and taxes.</p>']
};
function work(title, scope, description, detail, link, label = 'View code') {
  return [title, '<p class="scope">' + scope + '</p><p>' + description + '</p><p>' + detail + '</p>' + (link ? '<a class="btn yellow" href="' + link + '" target="_blank" rel="noopener">' + label + '</a>' : '')];
}
Object.assign(pages, {
  fraud: work('Credit card fraud detection', 'CodSoft · Data Science · Jupyter Notebook', 'I built a classifier to flag potentially fraudulent credit card transactions. This was a supervised learning exercise using historical transaction records.', 'A useful way to judge a fraud model is to ask two questions. How many genuine fraud cases did it catch? How many legitimate transactions did it flag by mistake? These correspond to recall and the false positive rate.', 'https://lnkd.in/g-bzUsWP'),
  titanic: work('Titanic survival prediction', 'CodSoft · Data Science · Python', 'I used historical passenger records to predict survival. The target has two possible outcomes, so this is a binary classification problem.', 'The project gave me practice preparing incomplete records for modelling. A prediction based on passenger characteristics describes patterns in the dataset. It cannot establish why an individual survived.', 'https://lnkd.in/gnxZpnfs'),
  iris: work('Iris flower classification', 'CodSoft · Data Science · Python', 'I built a model that assigns an iris flower to one of three species using the length and width of its petals and sepals.', 'This was a useful comparison with my two binary projects. A three-class model can confuse one particular pair of species even if it identifies the third reliably. A confusion matrix makes that pattern visible.', 'https://lnkd.in/gKVmwZQW'),
  upi: work('UPI payments dashboard', 'Excel · Pivot tables · Time series', 'I analysed more than 502,000 UPI records with a combined transaction value of ₹44.25 crore. I used pivot tables and time-based fields to compare payment methods, providers and peak hours.', 'In this dataset, 91% of transactions succeeded and activity peaked between 6 and 9 PM. Person-to-merchant payments accounted for ₹18.88 crore. I tracked 17,089 transactions flagged for suspected fraud separately from payment failures.', 'https://github.com/Nivas1707/UPI-Transactions-Dashboard', 'View project repository'),
  market: work('Sivakasi stationery exports', 'Independent research · In progress', 'I’m comparing printed stationery products from my hometown of Sivakasi. I started with envelopes, writing blocks and correspondence cards because similar-looking products can be grouped differently in trade data.', 'My first check is whether an HS category actually isolates the product. I then compare annual export values and quantities for the same period and unit. My next step is to compare small shipment costs for potential markets including the UAE and Singapore.'),
  vand: work('VAN-D vehicle assistance', 'Web development · HTML, CSS and SQLite', 'I built a web project for vehicle assistance and defect troubleshooting.', 'The project paired HTML and CSS pages with a SQLite database. It was an early opportunity to work with both interface design and structured information.', 'https://github.com/Nivas1707/Mini-Project'),
  jini: work('JINI’s Cake Shop', 'Front-end development · HTML, CSS and JavaScript', 'I built a cake shop and delivery website as a front-end project.', 'I used HTML to organise the storefront, CSS for the visual layout and JavaScript for interaction.', 'https://github.com/Nivas1707/project')
});
for (const key of ['edii', 'iiiem']) pages[key] = [key === 'edii' ? 'EDII-TN · December 2026' : 'iiiEM · December 2026', '<img src="' + key + '.png" alt="Certificate of completion for Nivas P">' + pdf(key, 'Download PDF')];
function calculate() {
  const inputs = all('#calc input');
  const [units, unit, pack, local, ship, insurance, markup] = inputs.map(input => input.valueAsNumber);
  const fob = (units * unit + pack + local) * (1 + markup / 100);
  const valid = inputs.every(i => i.validity.valid);
  all('output').forEach((o, i) => o.value = valid ? ((fob + (i ? ship + insurance : 0)) / units).toLocaleString('en-IN', { style: 'currency', currency: 'INR' }) : 'Check inputs');
}
for (const b of all('[data-open]')) b.onclick = () => {
  const [title, body] = pages[b.dataset.open];
  $('#content').innerHTML = '<h2 id="title">' + title + '</h2>' + body;
  if ($('#calc')) {
    $('#calc').oninput = calculate;
    $('#calc').onreset = () => setTimeout(calculate);
    $('#calc').onsubmit = e => e.preventDefault();
    calculate();
  }
  modal.showModal(); modal.scrollTop = 0; document.body.style.overflow = 'hidden';
};
$('#close').onclick = () => modal.close();
modal.onclose = () => document.body.style.overflow = '';
modal.onclick = e => { if (e.target === modal && !modal.matches(':hover')) modal.close() };
$('#message').onsubmit = e => {
  e.preventDefault();
  const values = new FormData(e.target);
  location.href = 'mailto:nivas654pownraj@gmail.com?subject=' + encodeURIComponent('Portfolio enquiry from ' + values.get('sender')) + '&body=' + encodeURIComponent(values.get('note') + '\n\n' + values.get('sender'));
};
