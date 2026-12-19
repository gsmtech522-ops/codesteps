// Copy buttons on every <pre>
document.querySelectorAll('pre').forEach(pre=>{
  const box=document.createElement('div');box.className='codebox';
  pre.parentNode.insertBefore(box,pre);box.appendChild(pre);
  const b=document.createElement('button');b.className='copy';b.type='button';b.textContent='Copy';
  b.onclick=async()=>{
    const text=pre.innerText;
    try{await navigator.clipboard.writeText(text)}catch(e){
      const t=document.createElement('textarea');t.value=text;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();
    }
    b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1500);
  };
  box.appendChild(b);
});

// Tips box: <div id="tips"></div>
const tipsEl=document.getElementById('tips');
if(tipsEl){
  const tips=[
    'Read the error message first. It usually names the file and line.',
    'Use meaningful variable names. total is better than x.',
    'Commit small changes often. Small commits are easy to undo.',
    'Press F12 in your browser to open developer tools.',
    'Break big problems into small steps before you write code.',
    'Search your error message in quotes to find exact matches.',
    'Indent your code consistently. It makes bugs easier to spot.'
  ];
  let i=Math.floor(Math.random()*tips.length);
  tipsEl.className='tips';
  tipsEl.innerHTML='<strong>Tip</strong><p></p><button class="btn" type="button">Next tip</button>';
  const p=tipsEl.querySelector('p');
  const show=()=>{p.textContent=tips[i]};
  show();
  tipsEl.querySelector('button').onclick=()=>{i=(i+1)%tips.length;show()};
}

// Playground
const run=document.getElementById('run-frame');
if(run){
  const ed={html:document.getElementById('ed-html'),css:document.getElementById('ed-css'),js:document.getElementById('ed-js')};
  const tabs=document.querySelectorAll('.tabs button');
  tabs.forEach(t=>t.onclick=()=>{
    tabs.forEach(x=>x.setAttribute('aria-selected',x===t));
    Object.keys(ed).forEach(k=>ed[k].hidden=(k!==t.dataset.tab));
  });
  const render=()=>{
    run.srcdoc='<!doctype html><html><head><meta charset="utf-8"><style>'+ed.css.value+'</style></head><body>'+ed.html.value+'<script>'+ed.js.value+'<\/script></body></html>';
  };
  let timer;
  Object.values(ed).forEach(e=>{
    e.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(render,400)});
    e.addEventListener('keydown',ev=>{
      if(ev.key==='Tab'){ev.preventDefault();const s=e.selectionStart;e.setRangeText('  ',s,e.selectionEnd,'end')}
    });
  });
  document.getElementById('run-btn').onclick=render;
  document.getElementById('reset-btn').onclick=()=>{
    ed.html.value='<h1 id="title">Hello</h1>\n<button id="btn">Click me</button>';
    ed.css.value='h1 { color: teal; }\nbutton { padding: 8px 16px; }';
    ed.js.value="document.getElementById('btn').onclick = () => {\n  document.getElementById('title').textContent = 'Clicked!';\n};";
    render();
  };
  document.getElementById('reset-btn').click();
}
