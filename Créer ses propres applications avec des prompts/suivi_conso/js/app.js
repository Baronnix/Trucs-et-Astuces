var { getData, getAll, put, remove } = window.DatabaseAPI;
var { createDefaultFilters, setPeriod, toggleCategory } = window.FiltersAPI;
var { formatNumber, formatDate, getCategoryMetrics, filterReadings, readingsWithConsumption } = window.StatisticsAPI;
var { renderChart } = window.ChartAPI;
var { exportBackup, importBackup, validateBackup } = window.BackupAPI;

const defaults = [
  { id: 'electricite', name: 'Électricité', unit: 'kWh', color: '#ffb020', active: true },
  { id: 'gaz', name: 'Gaz', unit: 'kWh', color: '#398bff', active: true },
  { id: 'eau', name: 'Eau', unit: 'm³', color: '#00d6d6', active: true }
];
const icons = {
  'layout-dashboard':'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  activity:'<path d="M3 12h4l3-8 4 16 3-8h4"/>', layers:'<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
  database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', plus:'<path d="M12 5v14M5 12h14"/>', 'rotate-ccw':'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>', download:'<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M5 21h14"/>',
  upload:'<path d="M12 15V3m0 0 4 4m-4-4-4 4"/><path d="M5 21h14"/>', edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  trash:'<path d="M3 6h18M8 6V4h8v2m-9 0 1 15h8l1-15"/>', zap:'<path d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z"/>',
  droplet:'<path d="M12 2s7 7 7 13a7 7 0 0 1-14 0c0-6 7-13 7-13Z"/>', flame:'<path d="M12 22c4 0 7-3 7-7 0-4-3-7-5-10 0 3-2 5-4 6 0-3-2-5-2-5-2 3-3 6-3 9 0 4 3 7 7 7Z"/>'
};
function hydrateIcons(root=document) {
  root.querySelectorAll('[data-icon]').forEach(node => {
    const name=node.dataset.icon;
    node.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name]||icons.activity}</svg>`;
  });
}

let categories=[], readings=[], filters={from:'',to:'',categoryIds:[],period:'all'}, hiddenCategories=[], importDataCache=null;
let filteredReadings=[], renderedReadingCount=0, readingsObserver=null, readingHistoryByCategory=null;
const readingChunkSize=25;
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];

async function init() {
  hydrateIcons();
  let data=await getData();
  if (!data.categories.length) {
    await Promise.all(defaults.map(c=>put('categories',c)));
    data=await getData();
  }
  categories=data.categories.sort((a,b)=>a.name.localeCompare(b.name));
  readings=data.readings;
  filters=createDefaultFilters(categories);
  bindEvents();
  renderAll();
}

function bindEvents() {
  $$('.nav-link').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();navigate(a.dataset.view);}));
  $('#menuBtn').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
  $('#addReadingBtn').addEventListener('click',()=>openReadingModal());
  $('#addCategoryBtn').addEventListener('click',()=>openCategoryModal());
  $('#resetFilters').addEventListener('click',()=>{filters=createDefaultFilters(categories);syncFilterUI();renderAll();});
  $('#dateFrom').addEventListener('change',e=>{const value=parseDisplayDate(e.target.value);if(value){filters={...filters,from:value,period:'custom'};e.target.value=toDisplayDate(value);}else{e.target.value=filters.from?toDisplayDate(filters.from):'';toast('Date invalide. Utilisez jj/mm/aaaa.',true);}renderAll();});
  $('#dateTo').addEventListener('change',e=>{const value=parseDisplayDate(e.target.value);if(value){filters={...filters,to:value,period:'custom'};e.target.value=toDisplayDate(value);}else{e.target.value=filters.to?toDisplayDate(filters.to):'';toast('Date invalide. Utilisez jj/mm/aaaa.',true);}renderAll();});
  $('#periodShortcuts').addEventListener('click',e=>{if(e.target.dataset.period){filters=setPeriod(filters,e.target.dataset.period);syncFilterUI();renderAll();}});
  $('#categoryFilter').addEventListener('click',e=>{const chip=e.target.closest('[data-category]');if(chip){filters=toggleCategory(filters,chip.dataset.category);renderAll();}});
  $('#chartGranularity').addEventListener('change',renderChartArea);
  $('#chartMode').addEventListener('change',renderChartArea);
  $('#chartType').addEventListener('change',renderChartArea);
  $('#chartLegend').addEventListener('click',e=>{const item=e.target.closest('[data-category]');if(item){const id=item.dataset.category;hiddenCategories=hiddenCategories.includes(id)?hiddenCategories.filter(x=>x!==id):[...hiddenCategories,id];renderChartArea();}});
  $('#readingSearch').addEventListener('input',renderReadings);
  $('#readingSort').addEventListener('change',renderReadings);
  $('#modalClose').addEventListener('click',closeModal);
  $('#modalBackdrop').addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal();});
  $('#exportBtn').addEventListener('click',async()=>{try{await exportBackup();toast('Sauvegarde exportée');}catch(e){toast(e.message,true);}});
  $('#importBtn').addEventListener('click',()=>$('#importFile').click());
  $('#importFile').addEventListener('change',e=>handleImportFile(e.target.files[0]));
}

function navigate(view) {
  $$('.view').forEach(v=>v.classList.remove('active'));
  $(`#${view}View`).classList.add('active');
  $$('.nav-link').forEach(a=>a.classList.toggle('active',a.dataset.view===view));
  const titles={dashboard:['Vue d’ensemble','Tableau de bord'],readings:['Historique','Relevés'],categories:['Configuration','Catégories'],backup:['Portabilité','Sauvegarde et restauration'],settings:['Application','Paramètres']};
  $('#pageEyebrow').textContent=titles[view][0];$('#pageTitle').textContent=titles[view][1];
  $('#sidebar').classList.remove('open');
  if(view==='readings')renderReadings();
  if(view==='categories')renderCategories();
}

function renderAll(){syncFilterUI();renderFilters();renderMetrics();renderSummary();renderChartArea();renderReadings();renderCategories();}
function syncFilterUI(){
  $('#dateFrom').value=filters.from?toDisplayDate(filters.from):'';$('#dateTo').value=filters.to?toDisplayDate(filters.to):'';
  $$('#periodShortcuts button').forEach(b=>b.classList.toggle('active',b.dataset.period===filters.period));
}
function renderFilters(){
  $('#categoryFilter').innerHTML=categories.map(c=>`<button class="filter-chip ${filters.categoryIds.includes(c.id)?'active':''}" data-category="${c.id}"><i style="background:${c.color}"></i>${c.name}<span class="check">${filters.categoryIds.includes(c.id)?'✓':''}</span></button>`).join('')+
    `<button class="filter-chip" id="selectAll">Tout sélectionner</button><button class="filter-chip" id="clearAll">Tout désélectionner</button>`;
  $('#selectAll').onclick=()=>{filters={...filters,categoryIds:categories.map(c=>c.id)};renderAll();};
  $('#clearAll').onclick=()=>{filters={...filters,categoryIds:[]};renderAll();};
}

function renderMetrics(){
  const filtered=filterReadings(readings,filters);
  const selected=categories.filter(c=>filters.categoryIds.includes(c.id));
  $('#metricGrid').innerHTML=selected.length?selected.map(c=>{
    const metric=getCategoryMetrics(c,filtered);
    const latest=metric.latest;
    const icon=c.name.toLowerCase().includes('élect')?'zap':c.name.toLowerCase().includes('gaz')?'flame':'droplet';
    return `<article class="metric-card" style="--accent:${c.color}">
      <div class="metric-head"><div class="metric-name"><span class="metric-icon" data-icon="${icon}"></span>${c.name}</div>${metric.trend!==null?`<span class="trend ${metric.trend<0?'down':''}">${metric.trend>=0?'↑':'↓'} ${Math.abs(metric.trend).toFixed(1)} %</span>`:'<span class="trend">—</span>'}</div>
      <div class="metric-index">${latest?formatNumber(latest.value):'—'} <small>${c.unit}</small></div>
      <div class="metric-meta"><span>Dernier relevé <strong>${latest?formatDate(latest.date):'—'}</strong></span><span>Consommation <strong>${metric.consumption!==null?formatNumber(metric.consumption)+' '+c.unit:'—'}</strong></span></div>
    </article>`;
  }).join(''):`<div class="empty-state" style="grid-column:1/-1">Sélectionnez au moins une catégorie.</div>`;
  hydrateIcons($('#metricGrid'));
}

function renderSummary(){
  const filtered=filterReadings(readings,filters);
  const dates=filtered.map(r=>r.date).sort();
  $('#summaryStrip').innerHTML=`<div class="summary-item"><strong>${filtered.length}</strong><span>Relevés sélectionnés</span></div><div class="summary-item"><strong>${dates.length?formatDate(dates[0]):'—'}</strong><span>Premier relevé</span></div><div class="summary-item"><strong>${dates.length?formatDate(dates.at(-1)):'—'}</strong><span>Dernier relevé</span></div><div class="summary-item"><strong>${filters.categoryIds.length}</strong><span>Catégories actives</span></div>`;
}

function renderChartArea(){
  const filtered=filterReadings(readings,filters);
  const selected=categories.filter(c=>filters.categoryIds.includes(c.id));
  $('#chartLegend').innerHTML=selected.map(c=>`<button class="legend-item ${hiddenCategories.includes(c.id)?'':'active'}" data-category="${c.id}"><i style="background:${c.color}"></i>${c.name} · ${c.unit}</button>`).join('');
  const mode=$('#chartMode').value;
  renderChart({svg:$('#chartSvg'),readings:filtered,categories:selected,granularity:$('#chartGranularity').value,mode,type:$('#chartType').value,hidden:hiddenCategories});
  $('#chartNote').textContent=mode==='total'
    ? 'Courbe totale : chaque point représente l’index cumulé. En mois ou année, le dernier index de la période est affiché.'
    : $('#chartGranularity').value==='day'
      ? 'Delta journalier : chaque point représente la différence entre deux index successifs.'
      : 'Delta mensuel ou annuel : les consommations sont réparties au prorata des jours entre deux index.';
}

function renderReadings(){
  const search=$('#readingSearch').value.toLowerCase();
  filteredReadings=filterReadings(readings,filters).filter(r=>{
    const c=categories.find(x=>x.id===r.categoryId);
    return !search||r.date.includes(search)||(c?.name||'').toLowerCase().includes(search)||String(r.value).includes(search);
  });
  const sort=$('#readingSort').value;
  filteredReadings.sort((a,b)=>sort==='date-asc'?a.date.localeCompare(b.date):sort==='category'?a.categoryId.localeCompare(b.categoryId):sort==='value-desc'?b.value-a.value:b.date.localeCompare(a.date));
  readingHistoryByCategory=new Map(categories.map(c=>[c.id,new Map(readingsWithConsumption(readings,c.id).map(r=>[r.id,r]))]));
  renderedReadingCount=0;
  readingsObserver?.disconnect();
  $('#readingsCount').textContent=filteredReadings.length===1
    ? '1 relevé chargé en mémoire'
    : `${filteredReadings.length} relevés chargés en mémoire`;
  if(!filteredReadings.length){
    $('#readingsTable').innerHTML=`<tr><td colspan="6"><div class="empty-state">Aucun relevé ne correspond aux filtres.</div></td></tr>`;
    return;
  }
  $('#readingsTable').innerHTML=`<tr id="readingsSentinel"><td colspan="6"><div class="lazy-status">Chargement des relevés…</div></td></tr>`;
  appendReadingChunk();
  if('IntersectionObserver' in window){
    readingsObserver=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting))appendReadingChunk();
    },{rootMargin:'240px'});
    const sentinel=$('#readingsSentinel');
    if(sentinel)readingsObserver.observe(sentinel);
  }else{
    appendReadingChunk(true);
  }
  $('#readingsTable').onclick=e=>{const edit=e.target.closest('[data-edit-reading]'),del=e.target.closest('[data-delete-reading]');if(edit)openReadingModal(readings.find(r=>r.id===edit.dataset.editReading));if(del)deleteReading(del.dataset.deleteReading);};
}

function appendReadingChunk(loadAll=false){
  if(renderedReadingCount>=filteredReadings.length){
    readingsObserver?.disconnect();
    $('#readingsSentinel')?.remove();
    return;
  }
  const end=loadAll?filteredReadings.length:Math.min(renderedReadingCount+readingChunkSize,filteredReadings.length);
  const rows=filteredReadings.slice(renderedReadingCount,end).map(r=>{
    const c=categories.find(x=>x.id===r.categoryId);
    const history=readingHistoryByCategory?.get(r.categoryId)?.get(r.id);
    return `<tr><td>${formatDate(r.date)}</td><td><span class="category-badge"><i style="background:${c?.color}"></i>${c?.name||'—'}</span></td><td>${formatNumber(r.value)}</td><td>${c?.unit||'—'}</td><td>${history?.consumption!==null&&history?.consumption!==undefined?`${formatNumber(history.consumption)} ${c?.unit}${history.anomaly?' ⚠':''}`:'—'}</td><td><button class="action-btn" data-edit-reading="${r.id}" title="Modifier"><span data-icon="edit"></span></button><button class="action-btn danger" data-delete-reading="${r.id}" title="Supprimer"><span data-icon="trash"></span></button></td></tr>`;
  }).join('');
  $('#readingsSentinel').insertAdjacentHTML('beforebegin',rows);
  renderedReadingCount=end;
  hydrateIcons($('#readingsTable'));
  if(renderedReadingCount>=filteredReadings.length){
    readingsObserver?.disconnect();
    $('#readingsSentinel')?.remove();
  }
}

function renderCategories(){
  $('#categoryGrid').innerHTML=categories.map(c=>`<article class="category-card" style="--accent:${c.color}"><div class="category-card-head"><span class="category-swatch" data-icon="layers"></span><span class="tag">${c.active?'Active':'Inactive'}</span></div><h3>${escapeHtml(c.name)}</h3><p>Unité : ${escapeHtml(c.unit)}</p><div class="category-card-actions"><button class="action-btn" data-edit-category="${c.id}" title="Modifier"><span data-icon="edit"></span></button><button class="action-btn danger" data-delete-category="${c.id}" title="Supprimer"><span data-icon="trash"></span></button></div></article>`).join('');
  hydrateIcons($('#categoryGrid'));
  $('#categoryGrid').onclick=e=>{const edit=e.target.closest('[data-edit-category]'),del=e.target.closest('[data-delete-category]');if(edit)openCategoryModal(categories.find(c=>c.id===edit.dataset.editCategory));if(del)deleteCategory(del.dataset.deleteCategory);};
}

function openReadingModal(reading=null){
  const selectable=categories.filter(c=>c.active||c.id===reading?.categoryId);
  if(!selectable.length){toast('Créez une catégorie active avant de saisir un relevé',true);return;}
  openModal(reading?'Modifier le relevé':'Ajouter un relevé',`<form id="readingForm"><div class="form-grid">
    <div class="form-field"><label>Catégorie</label><select name="categoryId" required>${selectable.map(c=>`<option value="${c.id}" ${reading?.categoryId===c.id?'selected':''}>${escapeHtml(c.name)} (${escapeHtml(c.unit)})${c.active?'':' — inactive'}</option>`).join('')}</select></div>
    <div class="form-field"><label>Date (jj/mm/aaaa)</label><input type="text" name="date" value="${reading?toDisplayDate(reading.date):toDisplayDate(new Date().toISOString().slice(0,10))}" placeholder="jj/mm/aaaa" inputmode="numeric" required></div>
    <div class="form-field full"><label>Index cumulé</label><input type="number" name="value" min="0" step="any" value="${reading?.value??''}" required></div>
    <div class="form-field full"><label>Commentaire</label><textarea name="comment" rows="3">${escapeHtml(reading?.comment||'')}</textarea></div>
    </div><div id="formError" class="form-error"></div><div class="form-actions"><button type="button" class="btn secondary" id="cancelModal">Annuler</button><button class="btn primary">${reading?'Enregistrer':'Ajouter le relevé'}</button></div></form>`);
  $('#readingForm').onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target),categoryId=fd.get('categoryId'),date=parseDisplayDate(fd.get('date')),value=Number(fd.get('value'));if(!categoryId||!date||!Number.isFinite(value)||value<0){$('#formError').textContent='Vérifiez la date (jj/mm/aaaa) et la valeur.';return;}const duplicate=readings.find(r=>r.categoryId===categoryId&&r.date===date&&r.id!==reading?.id);if(duplicate&&!confirm('Un relevé existe déjà pour cette catégorie et cette date. Continuer ?'))return;const item={id:reading?.id||makeId(),categoryId,date,value,comment:fd.get('comment')||''};await put('readings',item);readings=await getAll('readings');closeModal();renderAll();toast(reading?'Relevé modifié':'Relevé ajouté');};
  $('#cancelModal').onclick=closeModal;
}

function openCategoryModal(category=null){
  openModal(category?'Modifier la catégorie':'Nouvelle catégorie',`<form id="categoryForm"><div class="form-grid"><div class="form-field full"><label>Nom</label><input name="name" value="${escapeHtml(category?.name||'')}" required></div><div class="form-field"><label>Unité</label><input name="unit" value="${escapeHtml(category?.unit||'')}" required></div><div class="form-field"><label>Couleur</label><input type="color" name="color" value="${category?.color||'#398bff'}" required></div><div class="form-field full"><label><input type="checkbox" name="active" ${category?.active!==false?'checked':''}> Catégorie active</label></div></div><div class="form-actions"><button type="button" class="btn secondary" id="cancelModal">Annuler</button><button class="btn primary">Enregistrer</button></div></form>`);
  $('#categoryForm').onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target),item={id:category?.id||makeId(),name:fd.get('name').trim(),unit:fd.get('unit').trim(),color:fd.get('color'),active:fd.has('active')};if(!item.name||!item.unit)return;await put('categories',item);categories=await getAll('categories');if(!filters.categoryIds.includes(item.id)&&item.active)filters.categoryIds.push(item.id);closeModal();renderAll();toast(category?'Catégorie modifiée':'Catégorie ajoutée');};$('#cancelModal').onclick=closeModal;
}

async function deleteReading(id){
  if(!confirm('Supprimer définitivement ce relevé ?'))return;await remove('readings',id);readings=await getAll('readings');renderAll();toast('Relevé supprimé');
}
async function deleteCategory(id){
  const count=readings.filter(r=>r.categoryId===id).length;
  if(count&&!confirm(`Cette catégorie contient ${count} relevé(s). Supprimer la catégorie et tout son historique ?`))return;
  if(!count&&!confirm('Supprimer cette catégorie ?'))return;
  await remove('categories',id);if(count)await Promise.all(readings.filter(r=>r.categoryId===id).map(r=>remove('readings',r.id)));
  categories=await getAll('categories');readings=await getAll('readings');filters.categoryIds=filters.categoryIds.filter(x=>x!==id);renderAll();toast('Catégorie supprimée');
}

async function handleImportFile(file){
  if(!file)return;
  try{
    const text=await file.text(),parsed=JSON.parse(text),valid=validateBackup(parsed);importDataCache=valid;
    openModal('Importer la sauvegarde',`<div class="import-summary"><p><strong>${valid.categories.length}</strong> catégories</p><p><strong>${valid.readings.length}</strong> relevés</p><p>Version ${valid.version}</p></div><p>Choisissez comment intégrer ces données.</p><div class="form-actions"><button class="btn secondary" id="mergeImport">Fusionner</button><button class="btn danger" id="replaceImport">Remplacer</button></div>`);
    $('#mergeImport').onclick=()=>confirmImport('merge');$('#replaceImport').onclick=()=>confirmImport('replace');
  }catch(e){toast(e.message,true);}
  $('#importFile').value='';
}
async function confirmImport(mode){
  if(!confirm(mode==='replace'?'Voulez-vous vraiment écraser toutes les données actuelles et importer cette sauvegarde ?':'Voulez-vous fusionner cette sauvegarde avec les données actuelles ?'))return;
  try{await importBackup(new File([JSON.stringify(importDataCache)],'backup.json'),mode);const data=await getData();categories=data.categories;readings=data.readings;filters=createDefaultFilters(categories);closeModal();renderAll();toast('Sauvegarde importée');}catch(e){toast(e.message,true);}
}

function openModal(title,body){$('#modalTitle').textContent=title;$('#modalBody').innerHTML=body;$('#modalBackdrop').classList.add('open');}
function closeModal(){ $('#modalBackdrop').classList.remove('open');importDataCache=null; }
function toast(message,error=false){const el=document.createElement('div');el.className=`toast ${error?'error':''}`;el.textContent=message;$('#toastContainer').append(el);setTimeout(()=>el.remove(),3500);}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function makeId(){return globalThis.crypto?.randomUUID?.()||`id-${Date.now()}-${Math.random().toString(16).slice(2)}`;}
function toDisplayDate(iso){
  if(!iso)return '';
  const [year,month,day]=iso.split('-');
  return `${day}/${month}/${year}`;
}
function parseDisplayDate(value){
  const match=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if(!match)return '';
  const [,day,month,year]=match;
  const date=new Date(`${year}-${month}-${day}T12:00:00`);
  if(date.getFullYear()!=year||date.getMonth()+1!=month||date.getDate()!=day)return '';
  return `${year}-${month}-${day}`;
}

init().catch(e=>{document.body.innerHTML=`<div class="empty-state"><h2>Impossible d'ouvrir le stockage local</h2><p>${escapeHtml(e.message)}</p></div>`;});
