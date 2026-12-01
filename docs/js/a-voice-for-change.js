import { voiceSections } from './tutor-materials/a-voice-for-change-data.js';

const base = '#/private-tutor/english-1/a-voice-for-change';
const preparationId = 'a2-voice-seminar-preparation';
const preparationTitle = '6. Preparations for seminar';
const preparationGroups = [
  ['rosa-parks', 'Rosa Parks', [
    'Who was Rosa Parks?',
    'What unfair rule did she challenge?',
    'Why was the rule unfair?',
    'What did she do on the bus, and how did other people respond?',
    'What does her story show about what can happen when other people support someone’s action?',
  ]],
  ['marcus-rashford', 'Marcus Rashford', [
    'Who is Marcus Rashford, and what is he known for?',
    'What did he want to change about free school meals during the holidays?',
    'Why did the issue matter to him personally?',
    'How did he use his position as a footballer and share his own story to draw attention to the issue?',
    'If someone is less well known than Rashford, how could they get people to listen to the same concern?',
  ]],
  ['malala-yousafzai', 'Malala Yousafzai', [
    'Who is Malala Yousafzai?',
    'What right did she speak up for?',
    'What was happening where she lived that made this issue important to her?',
    'How did she share her message with others? Give one example from the text or video.',
    'Why might hearing about Malala’s own experience help people understand the issue?',
  ]],
  ['greta-thunberg', 'Greta Thunberg', [
    'Who is Greta Thunberg?',
    'What did she want leaders to do about climate change?',
    'What concern made her decide to act?',
    'What did she do to get people’s attention, and how did others join in?',
    'Greta says that people can start small. What is one small action a student could take to draw attention to an issue?',
  ]],
  ['gitanjali-rao', 'Gitanjali Rao', [
    'Who is Gitanjali Rao, and what is she known for?',
    'What ideas about who can be a scientist does she challenge?',
    'How might those ideas affect young people who are interested in science?',
    'How does she use her own work or experience to challenge those ideas? Give one example from the text or video.',
    'How can showing people what you do help change what they believe?',
  ]],
  ['compare-and-apply', 'Compare and apply', [
    'Choose two people from the unit. How did each person get others to pay attention? What was similar or different about their approaches?',
    'Think of an issue you care about at school or in your community. Who would you want to listen, and how would you get your message to them? Use an example from the unit to explain your choice.',
  ]],
];

const PREFIX = 'epso_voice_for_change_v1:';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href = url => /^(https?:)\/\//i.test(url) ? esc(url) : '#';
export const voiceMaterials = [...voiceSections, {
  id: preparationId,
  title: preparationTitle,
  topic: 'Review the five voices and prepare examples for the seminar.',
}].map(s => ({id:s.id,courseId:'english-1',unitId:'a-voice-for-change',unitTitle:'A Voice for Change',title:s.title,topic:s.topic,levels:['A2'],mediaType:'section',text:[]}));
const style = `<style>
.voice-unit{max-width:1080px;margin:0 auto;padding:12px 18px 48px;color:#eef2fa;line-height:1.65;font-size:1rem}.voice-unit *{box-sizing:border-box}.voice-unit h1{font-size:clamp(1.8rem,4vw,2.7rem);line-height:1.2;margin:16px 0}.voice-unit h2{font-size:1.45rem;line-height:1.35}.voice-unit h3{line-height:1.4}.voice-unit a,.voice-unit a:visited{color:#ffe166}.voice-unit .vu-lead{font-size:1.16rem;max-width:78ch}.voice-unit .vu-muted{color:#c0ccdd}.voice-unit .vu-card{background:linear-gradient(140deg,#172437,#0f192a);border:1px solid #4c607b;border-radius:16px;padding:24px;margin:22px 0}.voice-unit .vu-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(290px,100%),1fr));gap:20px;margin-top:25px}.voice-unit .vu-cards .vu-card{margin:0;display:flex;flex-direction:column}.voice-unit .vu-cards .vu-card a{margin-top:auto}.voice-unit .vu-pill{display:inline-block;border:1px solid #607594;border-radius:30px;padding:3px 12px;color:#d1e8df;font-size:.86rem}.voice-unit button,.voice-unit .vu-button{font:inherit;display:inline-block;padding:10px 16px;border-radius:9px;border:1px solid #8ea2bd;background:#1e3049;color:#f6f8fc;cursor:pointer;text-decoration:none;margin:5px 7px 5px 0}.voice-unit button[aria-pressed=true]{background:#d9efb4;border-color:#d9efb4;color:#102313}.voice-unit button:hover,.voice-unit .vu-button:hover{border-color:#d9efb4;box-shadow:0 0 12px #7dc48235}.voice-unit :focus-visible{outline:3px solid #ffe166;outline-offset:3px}.voice-unit .vu-nav{display:flex;flex-wrap:wrap;gap:4px;margin:18px 0}.voice-unit input,.voice-unit select,.voice-unit textarea{font:inherit;background:#0b1422;color:#f6f8fc;border:1px solid #8193ae;border-radius:8px;padding:11px;max-width:100%}.voice-unit input,.voice-unit textarea{width:100%}.voice-unit textarea{min-height:115px;resize:vertical}.voice-unit label{display:block;margin:17px 0 7px;font-weight:600}.voice-unit .vu-table-wrap{overflow-x:auto}.voice-unit table{width:100%;border-collapse:collapse;min-width:640px}.voice-unit th,.voice-unit td{padding:12px;text-align:left;vertical-align:top;border-bottom:1px solid #455871}.voice-unit th{color:#d9efb4}.voice-unit .vu-question{border-bottom:1px solid #40526b;padding:14px 0 25px}.voice-unit .vu-question:last-child{border:0}.voice-unit details{margin:20px 0}.voice-unit summary{cursor:pointer;color:#ffe166;font-weight:600}.voice-unit .vu-transcript{white-space:pre-wrap;background:#0b1422;padding:18px;border-radius:9px;line-height:1.8;max-height:580px;overflow:auto}.voice-unit iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:10px;margin-top:15px}.voice-unit [hidden]{display:none!important}.voice-unit .vu-status{min-height:1.7em}.voice-unit .vu-correct{color:#a9efb7}.voice-unit .vu-wrong{color:#ffb0b0}.voice-unit .vu-answer{border-left:3px solid #b8d98c;padding:10px 15px;margin:12px 0;background:#162b2b}.voice-unit .vu-note{border-left:3px solid #d7bf69;padding:10px 16px;background:#232c38}.voice-unit li{margin:9px 0}.voice-unit .vu-save-status{position:sticky;bottom:5px;background:#122236;border:1px solid #5d7390;border-radius:8px;padding:8px 12px;z-index:1}.voice-unit .vu-flex{display:flex;flex-wrap:wrap;gap:12px;align-items:center}.voice-unit .vu-link-note{white-space:pre-wrap;overflow-wrap:anywhere}.voice-unit .vu-field{margin-bottom:18px}.voice-unit .vu-quiz select{display:block;width:100%;margin:8px 0}.voice-unit .vu-quiz li{padding-bottom:12px}.voice-unit .vu-guide{font-size:.96rem}.voice-unit .vu-order{font-size:2rem;color:#b8d98c;font-weight:bold}.voice-unit .vu-resource{scroll-margin-top:20px}
.voice-unit .vu-mc{min-width:0;margin:18px 0;padding:18px;border:1px solid #4c607b;border-radius:12px}.voice-unit .vu-mc legend{font-weight:650;padding:0 8px;max-width:100%}.voice-unit .vu-option{display:flex;align-items:flex-start;gap:12px;padding:13px 15px;margin:10px 0;border:1px solid #536882;border-radius:9px;font-weight:400;cursor:pointer;background:#122034}.voice-unit .vu-option:has(input:checked){border-color:#b8d98c;background:#203729}.voice-unit .vu-mc input[type=radio]{width:19px;height:19px;min-width:19px;margin-top:4px;accent-color:#b8d98c}.voice-unit .vu-mc .vu-status{margin-bottom:8px}
@media(max-width:600px){.voice-unit{padding:8px 12px 35px}.voice-unit .vu-card{padding:18px}.voice-unit button{padding:10px 12px}.voice-unit .vu-flex>*{max-width:100%}}
</style>`;
function read(id, fallback) {try {const value=localStorage.getItem(PREFIX+id);return value===null?fallback:JSON.parse(value);}catch{return fallback;}}
function write(id,value,root) {try {localStorage.setItem(PREFIX+id,JSON.stringify(value));const status=root.querySelector('[data-save-status]');if(status)status.textContent='Saved on this browser.';return true;}catch {const status=root.querySelector('[data-save-status]');if(status)status.textContent='Could not save on this browser. Copy your notes or export them before leaving.';return false;}}
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const support = s => `<details><summary>Discussion support · useful expressions</summary><ul>${['I think … because …','According to the resource, …',...s.support,'For example, …','I agree with … because …','I see your point, but …','Could you explain what you mean?','What do you think?'].map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p>Make a point → use an example → explain → invite a response.</p></details>`;

export function renderVoiceOverview(root){
 root.innerHTML=style+`<main class="voice-unit"><a href="#/private-tutor/english-1">← English 1</a><p><span class="vu-pill">English 1 · A2 · Seminar unit</span></p><h1>A Voice for Change</h1><p class="vu-lead">How can young people make a difference?</p><p>Begin with Rosa Parks, then explore four young voices, the problems they noticed and the ways they responded. Build your vocabulary and prepare to discuss ideas using examples from the resources.</p><div class="vu-cards">${voiceSections.map((s,i)=>`<section class="vu-card"><span class="vu-order">0${i+1}</span><h2>${esc(s.title.replace(/^\d\. /,''))}</h2><p>${esc(s.topic)}</p><p><strong>${esc(s.question)}</strong></p><p class="vu-muted">${s.resources.length} ${s.resources.length===1?'resource':'resources'} · vocabulary · resource questions · discussion</p><a class="vu-button" href="${base}/${s.id}">Open section →</a></section>`).join('')}<section class="vu-card"><span class="vu-order">06</span><h2>${esc(preparationTitle.replace(/^\d\.\s*/,''))}</h2><p>Review the five voices and prepare examples for the seminar.</p><p class="vu-muted">${preparationGroups.length} preparation groups · saved notes</p><a class="vu-button" href="${base}/${preparationId}">Open section →</a></section></div><section class="vu-card"><h2>How to work</h2><ol><li>Learn the vocabulary and try the practice exercise.</li><li>Open the resource. Read or watch for the main idea first.</li><li>Return to the resource for details. Try the multiple-choice checks, then write the thinking responses.</li><li>Discuss the section questions. Use examples and respond to a partner.</li></ol><p>You do not need to understand every word. Use the vocabulary, transcripts and repeated viewing to understand the central ideas.</p></section><section class="vu-card"><h2>Prepare for the seminar</h2><p>For each person, note: problem → motivation → action → support → difficulties → result. A result may be limited or still developing.</p><ol><li>How did personal experiences influence these people?</li><li>What different methods did they use? Compare two.</li><li>How did other people help their ideas grow?</li><li>How can stereotypes or unequal opportunities stop people taking part?</li><li>Which approach could work in your school or community, and why?</li></ol><p>Use what the resources show. Distinguish a fact from your interpretation. You are assessed on communication, interaction and supported reasoning.</p>${support(voiceSections[0])}</section></main>`;
}
function vocabHTML(r){return `<h3>Vocabulary · ${esc(r.title.split('·')[1].trim())}</h3><p>Read the English definitions and examples. Use the Swedish translations when needed. Some words help with the topic rather than appearing word for word in the resource.</p><div class="vu-table-wrap"><table><thead><tr><th>Word / phrase</th><th>Swedish</th><th>Simple English</th><th>Example</th></tr></thead><tbody>${r.vocabulary.map(v=>`<tr><td><strong>${esc(v.term)}</strong></td><td>${esc(v.swedish)}</td><td>${esc(v.definition)}</td><td>${esc(v.example)}</td></tr>`).join('')}</tbody></table></div><details><summary>Practice · match words to meanings</summary><p>Choose the word for each definition, then check your choices. You can try again or reveal the answers without clearing your work.</p><div class="vu-quiz" data-quiz="${r.id}"></div></details><details><summary>Optional writing practice</summary><label for="${r.id}-sentences">Use vocabulary items in sentences of your own</label><textarea id="${r.id}-sentences" data-save="${r.id}:sentences" placeholder="1. …&#10;2. …&#10;3. …"></textarea></details>`;}
export function questionHTML(r) {
 const total=r.questions.filter(q=>q.type==='multiple-choice').length;
 return `<h3>Questions on this resource</h3><p>Choose one answer for each multiple-choice question, then select Check answer. You can try again. Thinking questions ask for a short written response.</p>${total?`<p class="vu-note" data-mc-progress="${r.id}" role="status">${total} multiple-choice checks to practise.</p>`:''}${r.questions.map((q,i)=>q.type==='multiple-choice'?`<fieldset class="vu-question vu-mc" data-mc-resource="${r.id}" data-mc-index="${i}"><legend>${i+1}. ${esc(q.prompt)}</legend>${shuffle(q.options.map((label,value)=>({label,value}))).map(option=>`<label class="vu-option"><input type="radio" name="${r.id}-mc${i}" value="${option.value}"><span>${esc(option.label)}</span></label>`).join('')}<button type="button" data-mc-check>Check answer</button><button type="button" data-mc-show aria-expanded="false">Show answer</button><p class="vu-status" data-mc-feedback role="status"></p><div class="vu-answer" data-mc-answer hidden><strong>${esc(q.options[q.answer])}</strong><p>${esc(q.guide)}</p></div><div data-legacy-answer="${r.id}:q${i}"></div></fieldset>`:`<section class="vu-question"><p class="vu-pill">Thinking · written response</p><label for="${r.id}-q${i}">${i+1}. ${esc(q.prompt)}</label><textarea id="${r.id}-q${i}" data-save="${r.id}:q${i}" placeholder="My answer and an example from the resource …"></textarea><details><summary>Check your thinking</summary><div class="vu-answer">${esc(q.guide)}</div></details></section>`).join('')}`;
}
export function evaluateChoice(question,selected) {
 return question.type==='multiple-choice' && typeof selected==='string' && /^\d+$/.test(selected) && Number(selected)===question.answer;
}
function mountResourceQuestions(root,r) {
 const fields=[...root.querySelectorAll(`[data-mc-resource="${r.id}"]`)];
 function refreshProgress(){const total=fields.length,correct=fields.filter(f=>{const i=Number(f.dataset.mcIndex),state=read(`${r.id}:mc${i}`,{});return state?.checked===true&&evaluateChoice(r.questions[i],state.selected);}).length;const progress=root.querySelector(`[data-mc-progress="${r.id}"]`);if(progress)progress.textContent=`${correct}/${total} multiple-choice checks correct. Keep trying at your own pace.`;}
 fields.forEach(field=>{
  const index=Number(field.dataset.mcIndex),q=r.questions[index],key=`${r.id}:mc${index}`,feedback=field.querySelector('[data-mc-feedback]');
  let state=read(key,{});if(!state||typeof state!=='object')state={};
  function showFeedback(){const ok=evaluateChoice(q,state.selected);feedback.className=ok?'vu-status vu-correct':'vu-status vu-wrong';feedback.textContent=ok?`✔ Correct. ${q.guide}`:'✖ Not yet. Return to the resource and try again.';}
  field.querySelectorAll('input[type=radio]').forEach(input=>{input.checked=input.value===state.selected;input.onchange=()=>{state={selected:input.value,checked:false};write(key,state,root);feedback.textContent='Answer selected. Check it when you are ready.';feedback.className='vu-status';refreshProgress();};});
  if(state.checked===true)showFeedback();
  field.querySelector('[data-mc-check]').onclick=()=>{const selected=field.querySelector('input:checked');if(!selected){feedback.textContent='Choose an answer first.';feedback.className='vu-status';return;}state={selected:selected.value,checked:true};write(key,state,root);showFeedback();refreshProgress();};
  field.querySelector('[data-mc-show]').onclick=e=>{const answer=field.querySelector('[data-mc-answer]');answer.hidden=!answer.hidden;e.target.textContent=answer.hidden?'Show answer':'Hide answer';e.target.setAttribute('aria-expanded',String(!answer.hidden));};
  const legacy=read(`${r.id}:q${index}`,'');if(typeof legacy==='string'&&legacy.trim())field.querySelector('[data-legacy-answer]').innerHTML=`<details><summary>My earlier written response</summary><p class="vu-link-note">${esc(legacy)}</p></details>`;
 });refreshProgress();
}

function transcriptHTML(r){if(r.kind!=='video')return '';
return `<details><summary>Transcript and listening support</summary>${r.transcriptText?`<div class="vu-transcript" tabindex="0">${esc(r.transcriptText)}</div>`:`<p>${esc(r.transcriptInstruction)}</p>${r.transcriptUrl?`<a href="${href(r.transcriptUrl)}" target="_blank" rel="noopener noreferrer">Open video and full source transcript ↗</a>`:''}`}<details><summary>My supplied transcript · save a local copy</summary><p>Paste a transcript supplied by your teacher or your own transcription. This copy stays on this browser.</p><label for="${r.id}-transcript">Transcript text</label><textarea id="${r.id}-transcript" data-save="${r.id}:transcript" placeholder="Paste supplied transcript here …"></textarea></details></details>`;
}
export function videoPlayerHTML(r) {
 if(r.kind!=='video')return '';
 let url=r.embedUrl || (r.youtube && /^[A-Za-z0-9_-]{11}$/.test(r.youtube) ? `https://www.youtube-nocookie.com/embed/${r.youtube}` : '');
 try {const parsed=new URL(url);if(parsed.protocol!=='https:' || !(['www.youtube-nocookie.com','www.youtube.com'].includes(parsed.hostname)&&parsed.pathname.startsWith('/embed/') || parsed.hostname==='www.cbsnews.com'&&parsed.pathname.startsWith('/video/')&&parsed.searchParams.get('embed')==='1')) url='';}catch{url='';}
 return url ? `<div class="vu-video-player"><iframe src="${esc(url)}" title="${esc(r.title.replace(/^Resource \d+ · /,''))}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>` : '';
}
function resourceHTML(r){return `<section class="vu-card vu-resource" id="${r.id}"><span class="vu-pill">${r.kind==='video'?'Video':'Reading'} · ${esc(r.date)}</span><h2>${esc(r.title)}</h2><div class="vu-nav" aria-label="Resource activities"><button type="button" data-panel="resource" aria-pressed="true">Resource</button><button type="button" data-panel="vocabulary" aria-pressed="false">Vocabulary (${r.vocabulary.length})</button><button type="button" data-panel="questions" aria-pressed="false">Questions (${r.questions.length})</button></div><div data-content="resource"><p>${esc(r.instruction)}</p>${videoPlayerHTML(r)}<a class="vu-button" href="${href(r.url)}" target="_blank" rel="noopener noreferrer">${r.kind==='video'?'Open original video':'Open text'} ↗</a>${r.kind==='video'?'<p class="vu-muted">If the player does not load or play, open the original video using the link above.</p>':''}${r.id==='gitanjali-text'?'<p class="vu-note"><strong>Listen while reading:</strong> select Read Aloud near the title on the TIME for Kids page.</p>':''}${transcriptHTML(r)}<label for="${r.id}-notes">Optional resource notes · problem, action, support and evidence</label><textarea id="${r.id}-notes" data-save="${r.id}:notes" placeholder="Useful details, examples and source locations …"></textarea></div><div data-content="vocabulary" hidden>${vocabHTML(r)}</div><div data-content="questions" hidden>${questionHTML(r)}</div></section>`;}

function mountQuiz(root,r){
 const box=root.querySelector(`[data-quiz="${r.id}"]`);const order=shuffle(r.vocabulary.map((v,i)=>({v,i})));const options=shuffle(r.vocabulary.map((v,i)=>({v,i})));const saved=read(r.id+':quiz',{});
 box.innerHTML=`<ol>${order.map(({v,i})=>`<li><label for="${r.id}-match${i}">${esc(v.definition)}</label><select id="${r.id}-match${i}" data-index="${i}"><option value="">Choose a word …</option>${options.map(x=>`<option value="${x.i}">${esc(x.v.term)}</option>`).join('')}</select><span data-result="${i}" aria-live="polite"></span></li>`).join('')}</ol><button type="button" data-check>Check choices</button><button type="button" data-show>Show answers</button><p class="vu-status" data-score role="status"></p><div data-key hidden class="vu-answer">${order.map(({v})=>`<p><strong>${esc(v.term)}</strong>: ${esc(v.definition)}</p>`).join('')}</div>`;
 box.querySelectorAll('select').forEach(select=>{const value=saved[select.dataset.index];if(typeof value==='string' && (value===''||/^\d+$/.test(value)))select.value=value;select.onchange=()=>{const state={};box.querySelectorAll('select').forEach(s=>state[s.dataset.index]=s.value);write(r.id+':quiz',state,root);box.querySelector('[data-score]').textContent='Choices changed. Check again when ready.';box.querySelectorAll('[data-result]').forEach(el=>el.textContent='');};});
 box.querySelector('[data-check]').onclick=()=>{let correct=0,answered=0;box.querySelectorAll('select').forEach(s=>{const result=box.querySelector(`[data-result="${s.dataset.index}"]`);if(s.value===''){result.textContent='Not answered';result.className='vu-muted';return;}answered++;const ok=s.value===s.dataset.index;if(ok)correct++;result.textContent=ok?'✔ Correct':'✖ Try again';result.className=ok?'vu-correct':'vu-wrong';});box.querySelector('[data-score]').textContent=`${correct}/${r.vocabulary.length} correct · ${answered} answered.`;};
 box.querySelector('[data-show]').onclick=e=>{const key=box.querySelector('[data-key]');key.hidden=!key.hidden;e.target.textContent=key.hidden?'Show answers':'Hide answers';};
}
const validIds=new Set([...voiceSections.flatMap(s=>[s.id+':links',...s.seminar.map((_,i)=>s.id+':seminar'+i),...s.resources.flatMap(r=>[r.id+':notes',r.id+':sentences',r.id+':transcript',r.id+':quiz',...r.questions.flatMap((q,i)=>[r.id+':q'+i,...(q.type==='multiple-choice'?[r.id+':mc'+i]:[])])])]),...preparationGroups.map(([key])=>preparationId+':'+key)]);
preparationGroups.forEach(([key]) => validIds.add(`${preparationId}:${key}`));
function validLinks(value){return Array.isArray(value)&&value.length<=100&&value.every(l=>l&&typeof l.title==='string'&&l.title.length<=200&&typeof l.url==='string'&&l.url.length<=3000&&/^https?:\/\//i.test(l.url)&&typeof l.note==='string'&&l.note.length<=20000);}
function validValue(key,value){if(/:mc\d+$/.test(key))return value&&typeof value==='object'&&!Array.isArray(value)&&typeof value.selected==='string'&&/^[0-3]$/.test(value.selected)&&typeof value.checked==='boolean'&&Object.keys(value).every(k=>['selected','checked'].includes(k));if(key.endsWith(':links'))return validLinks(value);if(key.endsWith(':quiz'))return value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).every(k=>/^\d{1,2}$/.test(k)&&typeof value[k]==='string'&&/^(\d{1,2})?$/.test(value[k]));return typeof value==='string'&&value.length<=200000;}
function mountLinks(root,s){
 const list=root.querySelector('[data-links]'), form=root.querySelector('[data-link-form]'), status=root.querySelector('[data-link-status]');let links=read(s.id+':links',[]);if(!validLinks(links))links=[];let editing=-1;
 function draw(){list.innerHTML=links.length?links.map((l,i)=>`<article class="vu-question"><a href="${href(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.title)}</a><p class="vu-link-note">${esc(l.note)}</p><button type="button" data-edit="${i}">Edit</button><button type="button" data-delete="${i}">Delete</button></article>`).join(''):'<p class="vu-muted">No personal links saved in this section yet.</p>';list.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{editing=Number(b.dataset.edit);const l=links[editing];form.elements.title.value=l.title;form.elements.url.value=l.url;form.elements.note.value=l.note;form.querySelector('[type=submit]').textContent='Save changes';form.elements.title.focus();});list.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.delete),next=links.filter((_,n)=>n!==i);if(write(s.id+':links',next,root)){links=next;editing=-1;form.reset();form.querySelector('[type=submit]').textContent='Save link';draw();status.textContent='Link deleted.';}});}
 draw();form.onsubmit=e=>{e.preventDefault();let url;try{url=new URL(form.elements.url.value.trim());if(!['http:','https:'].includes(url.protocol))throw Error();}catch{status.textContent='Enter a full http:// or https:// web address.';return;}const item={title:form.elements.title.value.trim(),url:url.href,note:form.elements.note.value.trim()};if(!item.title){status.textContent='Add a title for your link.';return;}const next=[...links];if(editing<0)next.push(item);else next[editing]=item;if(!validLinks(next)){status.textContent='This collection is too large. Export or shorten it before adding more.';return;}if(write(s.id+':links',next,root)){links=next;editing=-1;form.reset();form.querySelector('[type=submit]').textContent='Save link';draw();status.textContent='Link saved in this section.';}else status.textContent='Link could not be saved. Copy it before leaving.';};
 form.querySelector('[data-cancel]').onclick=()=>{editing=-1;form.reset();form.querySelector('[type=submit]').textContent='Save link';status.textContent='';};
}
function mountBackup(root,s){
 root.querySelector('[data-export]').onclick=()=>{const entries={};for(const k of validIds){const value=read(k,null);if(value!==null&&validValue(k,value))entries[k]=value;}const blob=new Blob([JSON.stringify({unit:'a-voice-for-change',version:1,entries},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='a-voice-for-change-my-work.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 root.querySelector('[data-import]').onchange=async e=>{const status=root.querySelector('[data-backup-status]');try{const file=e.target.files[0];if(!file)return;if(file.size>2000000)throw Error('Choose a backup smaller than 2 MB.');const data=JSON.parse(await file.text());if(data.unit!=='a-voice-for-change'||data.version!==1||!data.entries||typeof data.entries!=='object'||Array.isArray(data.entries))throw Error('This is not an A Voice for Change backup.');for(const [k,v]of Object.entries(data.entries))if(!validIds.has(k)||!validValue(k,v))throw Error('The backup contains an invalid entry.');let count=0;for(const [k,v]of Object.entries(data.entries)){if(!write(k,v,root))throw Error(`Import stopped after ${count} entries because this browser could not save more. Export current work before trying again.`);count++;}renderVoiceSection(root,s.id);root.querySelector('[data-backup-status]').textContent=`Imported ${count} saved entries. Entries in this backup replace matching local entries.`;}catch(err){status.textContent=err instanceof Error?err.message:'Could not import this backup.';}finally{e.target.value='';}};
}
function mountNotes(root) {
  root.querySelectorAll('[data-save]').forEach(field => {
    const value = read(field.dataset.save, '');
    field.value = typeof value === 'string' ? value : '';
    field.oninput = () => write(field.dataset.save, field.value, root);
  });
  try {
    const probe = PREFIX + 'probe';
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
  } catch {
    root.querySelector('[data-save-status]').textContent = 'Local saving is unavailable. Copy your answers before leaving.';
  }
}

function renderVoicePreparation(root) {
  const previous = voiceSections.at(-1);
  root.innerHTML = style + `<main class="voice-unit">
    <p><a href="${base}">A Voice for Change</a> / Section ${voiceSections.length + 1} of ${voiceSections.length + 1}</p>
    <span class="vu-pill">English 1 · A2 · Seminar preparation</span>
    <h1>Preparations for seminar</h1>
    <p class="vu-lead">How can people make a change by speaking up about a problem?</p>
    <p>Use the text and video from each section to make short notes. Choose one specific example of what each person said or did. Be ready to explain how that action helped people notice or understand the issue.</p>
    <nav class="vu-nav" aria-label="Preparation groups">${preparationGroups.map(([key,name])=>`<button type="button" data-jump="prep-group-${key}">${esc(name)}</button>`).join('')}</nav>
    <p class="vu-note">Write keywords, short notes or complete sentences. Your notes save automatically in this browser.</p>
    ${preparationGroups.map(([key, name, questions],index) => `<section class="vu-card vu-resource" id="prep-group-${key}">
      <span class="vu-pill">${index<5?`Person ${index+1}`:'Compare and apply'}</span>
      <h2>${esc(name)}</h2>
      <ol>${questions.map(question => `<li>${esc(question)}</li>`).join('')}</ol>
      <label for="prep-${key}">My notes and examples</label>
      <textarea id="prep-${key}" data-save="${preparationId}:${key}" maxlength="20000" placeholder="Write your notes here …"></textarea>
    </section>`).join('')}
    <nav class="vu-nav" aria-label="Move between sections">
      <a class="vu-button" href="${base}/${previous.id}">← Previous section</a>
      <a class="vu-button" href="${base}">Unit overview</a>
    </nav>
    <p class="vu-save-status" data-save-status role="status">Work saves automatically on this browser.</p>
  </main>`;
  mountNotes(root);
  root.querySelectorAll('[data-jump]').forEach(button=>button.onclick=()=>root.querySelector('#'+button.dataset.jump)?.scrollIntoView({behavior:'smooth',block:'start'}));
  return () => {};
}

export function renderVoiceSection(root,id){
 if(id===preparationId)return renderVoicePreparation(root);
 const s=voiceSections.find(x=>x.id===id);if(!s){renderVoiceOverview(root);return()=>{};}
 const index=voiceSections.indexOf(s);root.innerHTML=style+`<main class="voice-unit"><p><a href="${base}">A Voice for Change</a> / Section ${index+1} of ${voiceSections.length+1}</p><span class="vu-pill">English 1 · A2</span><h1>${esc(s.title.replace(/^\d\. /,''))}</h1><p class="vu-lead">${esc(s.question)}</p><p>${esc(s.intro)}</p><nav class="vu-nav" aria-label="Section resources">${s.resources.map((r,i)=>`<button type="button" data-jump="${r.id}">${i+1}. ${r.kind==='video'?'Video':'Text'}</button>`).join('')}<button type="button" data-jump="voice-discussion">Discussion</button><button type="button" data-jump="voice-materials">My materials</button></nav>${support(s)}${s.resources.map(resourceHTML).join('')}<section class="vu-card vu-resource" id="voice-discussion"><h2>Discuss and compare</h2><p>Write a short response to each prompt. Give a reason and an example. You can then share your ideas with a partner. These are discussion prompts, so there is no single answer key.</p>${s.seminar.map((q,i)=>`<label for="${s.id}-seminar${i}">${i+1}. ${esc(q)}</label><textarea id="${s.id}-seminar${i}" data-save="${s.id}:seminar${i}" placeholder="My point → example → explanation → question for others …"></textarea>`).join('')}${support(s)}</section><section class="vu-card vu-resource" id="voice-materials"><h2>My materials</h2><p>Add a resource you found yourself. Explain how it connects to this section and who created it.</p><div class="vu-note">Saved on this device and browser profile. Other users of the same browser profile can see this work. It does not sync across devices. Clearing site data removes it. Use Export to keep a backup.</div><div data-links></div><form data-link-form><label for="voice-link-title">Title</label><input id="voice-link-title" name="title" required maxlength="200"><label for="voice-link-url">Web address</label><input id="voice-link-url" name="url" type="url" required maxlength="3000" placeholder="https://…"><label for="voice-link-note">My note · relevance, author and useful evidence</label><textarea id="voice-link-note" name="note" maxlength="20000"></textarea><button type="submit">Save link</button><button type="button" data-cancel>Cancel edit</button><p data-link-status role="status"></p></form><details><summary>Export or import my work</summary><p>Export includes saved answers, vocabulary choices, notes, supplied transcripts and personal links from all sections. Import replaces matching entries with the backup’s values. Export first if you want to keep your current version.</p><button type="button" data-export>Export my work</button><label for="voice-import">Import a previous backup</label><input type="file" id="voice-import" accept=".json,application/json" data-import><p data-backup-status role="status"></p></details></section><nav class="vu-nav" aria-label="Move between sections">${index>0?`<a class="vu-button" href="${base}/${voiceSections[index-1].id}">← Previous section</a>`:''}<a class="vu-button" href="${base}">Unit overview</a>${`<a class="vu-button" href="${base}/${voiceSections[index+1]?.id ?? preparationId}">Next section →</a>`}</nav><p class="vu-save-status" data-save-status role="status">Work saves automatically on this browser.</p></main>`;
 mountNotes(root);
 root.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>{const section=b.closest('.vu-resource');section.querySelectorAll('[data-panel]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));section.querySelectorAll('[data-content]').forEach(x=>x.hidden=x.dataset.content!==b.dataset.panel);});
 root.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>root.querySelector('#'+b.dataset.jump)?.scrollIntoView({behavior:'smooth',block:'start'}));
 s.resources.forEach(r=>{mountQuiz(root,r);mountResourceQuestions(root,r);});mountLinks(root,s);mountBackup(root,s);
 return()=>{};
}


// Shared course/unit overviews. Existing resource pages keep their current renderer.
function materialMeta(material) {
 const bits=[];
 if(Array.isArray(material.levels)&&material.levels.length) bits.push(material.levels.join(' / '));
 const type=material.mediaType==='youtube'||material.mediaType==='video'?'Video':material.mediaType==='section'?'Section':'Reading';
 bits.push(type);
 if(type==='Video' && Number.isFinite(material.durationMinutes)&&material.durationMinutes>0) bits.push(`Approx. ${material.durationMinutes} min`);
 if(Array.isArray(material.vocabulary)&&material.vocabulary.length) bits.push(`${material.vocabulary.length} vocabulary items`);
 if(Array.isArray(material.activities)&&material.activities.length) bits.push(`${material.activities.length} activities`);
 return bits.join(' · ');
}
export function renderCourseOverview(root,courseId,materials) {
 const title=`English ${courseId.replace('english-','')}`;
 const units=[...new Map(materials.map(m=>[m.unitId,{id:m.unitId,title:m.unitTitle}])).values()].sort((a,b)=>a.title.localeCompare(b.title,undefined,{numeric:true}));
 root.innerHTML=style+`<main class="voice-unit"><a href="#/private-tutor">← Private Tutor</a><p><span class="vu-pill">Course</span></p><h1>${esc(title)}</h1><p class="vu-lead">Choose a unit.</p><div class="vu-cards">${units.map(unit=>{const count=materials.filter(m=>m.unitId===unit.id).length;return `<section class="vu-card"><span class="vu-pill">Unit</span><h2>${esc(unit.title)}</h2><p class="vu-muted">${count} ${count===1?'section':'sections'}</p><a class="vu-button" href="#/private-tutor/${esc(courseId)}/${esc(unit.id)}">Open unit →</a></section>`;}).join('')}</div>${units.length?'':'<section class="vu-card"><h2>No units yet</h2><p>Materials will appear here when they are added.</p></section>'}</main>`;
}
export function renderUnitOverview(root,courseId,unitId,materials) {
 const ordered=[...materials].sort((a,b)=>a.title.localeCompare(b.title,undefined,{numeric:true}));
 if(!ordered.length){renderCourseOverview(root,courseId,[]);return;}
 const title=ordered[0].unitTitle;
 root.innerHTML=style+`<main class="voice-unit"><a href="#/private-tutor/${esc(courseId)}">← English ${esc(courseId.replace('english-',''))}</a><p><span class="vu-pill">Unit · ${ordered.length} ${ordered.length===1?'section':'sections'}</span></p><h1>${esc(title)}</h1><p class="vu-lead">Choose a section to explore its resources and activities.</p><div class="vu-cards">${ordered.map((m,i)=>`<section class="vu-card"><span class="vu-order">${String(i+1).padStart(2,'0')}</span><h2>${esc(m.title.replace(/^\s*\d+(?:\.\d+)*[.)]?\s+/,''))}</h2>${m.topic?`<p>${esc(m.topic)}</p>`:''}<p class="vu-muted">${esc(materialMeta(m))}</p><a class="vu-button" href="#/private-tutor/${esc(courseId)}/${esc(unitId)}/${esc(m.id)}">Open section →</a></section>`).join('')}</div></main>`;
}
