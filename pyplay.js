(function () {
  var code = document.getElementById('py-code');
  if (!code) return;
  var stdin = document.getElementById('py-stdin'), out = document.getElementById('py-out'),
      status = document.getElementById('py-status'), runBtn = document.getElementById('py-run'),
      stopBtn = document.getElementById('py-stop'), resetBtn = document.getElementById('py-reset'),
      sel = document.getElementById('py-example');
  var EXAMPLES = {
    hello: 'print("Hello, world")\n',
    loop: 'languages = ["HTML", "CSS", "Python"]\nfor lang in languages:\n    print("I am learning", lang)\n',
    func: 'def greet(name):\n    return "Hello, " + name\n\nprint(greet("Sara"))\nprint(greet("Ali"))\n',
    input: 'name = input("Your name: ")\nage = int(input("Your age: "))\nprint(f"Hello {name}, next year you will be {age + 1}.")\n'
  };
  var STORE = 'codesteps.python';
  try { var saved = localStorage.getItem(STORE); code.value = saved || EXAMPLES.hello; } catch (e) { code.value = EXAMPLES.hello; }
  var PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  var workerSrc =
    "importScripts('" + PYODIDE + "pyodide.js');\n" +
    "var py;\n" +
    "loadPyodide({indexURL:'" + PYODIDE + "'}).then(function(p){py=p;self.postMessage({type:'ready'});})" +
    ".catch(function(e){self.postMessage({type:'fatal',text:String(e)});});\n" +
    "self.onmessage=async function(ev){\n" +
    "  var lines=ev.data.stdin?ev.data.stdin.split('\\n'):[];var i=0;\n" +
    "  py.setStdin({stdin:function(){return i<lines.length?lines[i++]:null;}});\n" +
    "  py.setStdout({batched:function(s){self.postMessage({type:'out',text:s});}});\n" +
    "  py.setStderr({batched:function(s){self.postMessage({type:'out',text:s});}});\n" +
    "  var g=py.globals.get('dict')();\n" +
    "  try{await py.loadPackagesFromImports(ev.data.code);await py.runPythonAsync(ev.data.code,{globals:g});}\n" +
    "  catch(e){self.postMessage({type:'out',text:String(e.message||e)});}\n" +
    "  try{g.destroy();}catch(e){}\n" +
    "  self.postMessage({type:'done'});\n" +
    "};";
  var worker = null, ready = false, running = false, pending = false;
  function setStatus(t) { status.textContent = t; }
  function append(t) { out.textContent += t + '\n'; }
  function startWorker() {
    ready = false;
    setStatus('Loading Python (about 10 MB the first time)...');
    worker = new Worker(URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' })));
    worker.onmessage = function (ev) {
      var m = ev.data;
      if (m.type === 'ready') { ready = true; setStatus('Python is ready.'); if (pending) { pending = false; go(); } }
      else if (m.type === 'out') append(m.text);
      else if (m.type === 'done') { running = false; runBtn.disabled = false; stopBtn.disabled = true; setStatus('Finished.'); }
      else if (m.type === 'fatal') { running = false; pending = false; runBtn.disabled = false; stopBtn.disabled = true; worker = null; setStatus('Could not load Python. Check your internet connection and try again.'); }
    };
    worker.onerror = function () { setStatus('The Python worker failed. Reload the page and try again.'); runBtn.disabled = false; stopBtn.disabled = true; running = false; };
  }
  function go() {
    running = true; runBtn.disabled = true; stopBtn.disabled = false; setStatus('Running...');
    worker.postMessage({ code: code.value, stdin: stdin.value });
  }
  function run() {
    if (running) return;
    out.textContent = '';
    try { localStorage.setItem(STORE, code.value); } catch (e) {}
    if (!worker) startWorker();
    if (!ready) { pending = true; runBtn.disabled = true; stopBtn.disabled = false; return; }
    go();
  }
  function stop() {
    if (worker) { worker.terminate(); worker = null; }
    ready = false; running = false; pending = false;
    runBtn.disabled = false; stopBtn.disabled = true;
    append('[Stopped]'); setStatus('Stopped. Python reloads on the next run.');
  }
  runBtn.onclick = run; stopBtn.onclick = stop;
  resetBtn.onclick = function () { code.value = EXAMPLES[sel.value]; stdin.value = ''; out.textContent = ''; };
  sel.onchange = function () { code.value = EXAMPLES[sel.value]; if (sel.value === 'input') stdin.value = 'Sara\n20'; };
  code.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') { e.preventDefault(); code.setRangeText('    ', code.selectionStart, code.selectionEnd, 'end'); }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); }
  });
})();
