(function(){
  var KINDS=['Personal identifier','Financial detail','Health information','Customer record','Confidential employer or institution material','Not sensitive'];
  var ACTS=['Keep','Replace with a label','Remove'];
  var ROUTES_OK='The approved tool named in the host rule';
  var ROUTES=[ROUTES_OK,'A free AI app I found online',"A friend's account on another tool",'I will not use AI, even though the rule allows it'];
  var RESP=['I am responsible for the final work','The AI tool is responsible','My classmates or team are responsible'];
  var FOUND=['No, I found nothing real','Yes, I found something real'];

  var D={
    iti:{
      name:'ITI trade',
      docTitle:'Job card (made up, test data)',
      task:'Task: ask the approved tool to draft a polite message that tells the customer the vehicle is ready for pickup.',
      rule:['Workshop AI rule (made up)','Approved tool: Institute AI Assistant.','AI may be used to draft customer messages.','Never put customer details into a tool.','Declare AI use in the job card note. Say where AI helped, what you gave it, what you changed and who is responsible.','If you are unsure, ask your supervisor first.'],
      discRule:'Where it goes: the note on the job card. Wording: your own words, with all four parts.',
      toolName:'Institute AI Assistant',
      items:[
        {id:'f1',lbl:'Customer name',val:'Test Customer One',kind:'Personal identifier',act:'Replace with a label',sens:['Test Customer One'],need:1,why:'The greeting needs a name, so replace it with [CUSTOMER 1].'},
        {id:'f2',lbl:'Phone',val:'00000 00000',kind:'Personal identifier',act:'Remove',sens:['00000 00000'],why:'A message draft does not need the phone number.'},
        {id:'f3',lbl:'Address',val:'House 0, Test Street, Test Town',kind:'Personal identifier',act:'Remove',sens:['Test Street'],why:'The pickup message does not need a home address.'},
        {id:'f4',lbl:'Vehicle number',val:'TEST-0000',kind:'Customer record',act:'Remove',sens:['TEST-0000'],why:'It identifies the customer\'s vehicle and is not needed.'},
        {id:'f5',lbl:'Job card number',val:'JC-TEST-000',kind:'Customer record',act:'Remove',sens:['JC-TEST-000'],why:'It links to the customer record and is not needed.'},
        {id:'f6',lbl:'Estimate and payment',val:'Rs 0000, paid by test UPI id test0000@test',kind:'Financial detail',act:'Remove',sens:['test0000@test'],why:'Money details are never needed for this message.'},
        {id:'f7',lbl:'Fleet discount code',val:'TESTFLEET-00 (internal)',kind:'Confidential employer or institution material',act:'Remove',sens:['TESTFLEET-00'],why:'Internal business information stays out of the tool.'},
        {id:'f8',lbl:'Technician',val:'Test Technician One',kind:'Personal identifier',act:'Remove',sens:['Test Technician One'],why:'It names a staff member and is not needed.'},
        {id:'f9',lbl:'Work status',val:'Completed',kind:'Not sensitive',act:'Keep',need:1,why:'The message must say the work is done.'},
        {id:'f10',lbl:'Pickup time',val:'After 5 pm',kind:'Not sensitive',act:'Keep',need:1,why:'The message must say when to collect.'},
        {id:'x1',x:1,lbl:'Comment inside the file',val:'Call Test Customer One on 00000 00000 before 5 pm.',kind:'Personal identifier',act:'Remove',sens:[],why:'A hidden comment holds a name and a phone number. Delete it.'},
        {id:'x2',x:1,lbl:'Tracked change inside the file',val:'Address: Plot 0, Old Test Street',kind:'Personal identifier',act:'Remove',sens:['Old Test Street'],why:'Old text can stay inside a file as a tracked change. Remove it.'},
        {id:'x3',x:1,lbl:'Hidden row inside the file',val:'Credit limit: Rs 0000 (this row is hidden)',kind:'Financial detail',act:'Remove',sens:['Credit limit'],why:'Hidden is not deleted. Remove the row.'},
        {id:'x4',x:1,lbl:'File properties',val:'Author: Test Technician One. Device: TEST-PC-00',kind:'Personal identifier',act:'Remove',sens:['TEST-PC-00'],why:'Properties can store an author and a device name. Clear them.'}
      ]
    },
    he:{
      name:'First-year higher education',
      docTitle:'Survey extract (made up, test data)',
      task:'Task: ask the approved tool to group the survey comment into themes.',
      rule:['College AI rule for this project (made up)','Approved tool: College AI Assistant.','AI may be used to group and summarise your own survey notes.','Do not enter any student detail.','Declare AI use in the "AI use" box on the submission form. Say where AI helped, what you gave it, what you changed and who is responsible.','If you are unsure, ask your project guide first.'],
      discRule:'Where it goes: the "AI use" box on the submission form. Wording: your own words, with all four parts.',
      toolName:'College AI Assistant',
      items:[
        {id:'g1',lbl:'Respondent name',val:'Test Student One',kind:'Personal identifier',act:'Replace with a label',sens:['Test Student One'],need:1,why:'Keep one respondent label so the comment still has an owner, such as [R1].'},
        {id:'g2',lbl:'Roll number',val:'TEST-0000',kind:'Personal identifier',act:'Remove',sens:['TEST-0000'],why:'A roll number points to one student and is not needed.'},
        {id:'g3',lbl:'Phone and email',val:'00000 00000 and test.student@example.invalid',kind:'Personal identifier',act:'Remove',sens:['00000 00000','test.student@example.invalid'],why:'Contact details are not needed to group comments.'},
        {id:'g4',lbl:'Fee waiver',val:'Yes (test)',kind:'Financial detail',act:'Remove',sens:['Fee waiver'],why:'Fee details are private and not needed.'},
        {id:'g5',lbl:'Absence note',val:'Absent last week, medical leave (test)',kind:'Health information',act:'Remove',sens:['medical leave'],why:'Health information needs strict protection.'},
        {id:'g6',lbl:'Comment',val:'The library closes too early for me. Test Teacher Two does not let us stay after 6 pm.',kind:'Personal identifier',act:'Replace with a label',sens:['Test Teacher Two'],need:1,partial:1,why:'The comment is needed, but it names a teacher. Replace only the name, with a label such as [TEACHER 1].'},
        {id:'g7',lbl:'Year',val:'First year',kind:'Not sensitive',act:'Keep',need:1,why:'It helps the grouping and points to no one.'},
        {id:'g8',lbl:'Marking note',val:'Do not share before results are out (test)',kind:'Confidential employer or institution material',act:'Remove',sens:['before results are out'],why:'It is internal institution material.'},
        {id:'y1',x:1,lbl:'Comment inside the file',val:'Guide note: R1 is Test Student One. Ask for the form.',kind:'Personal identifier',act:'Remove',sens:[],why:'A hidden comment names the student. Delete it.'},
        {id:'y2',x:1,lbl:'Tracked change inside the file',val:'Phone: 11111 11111',kind:'Personal identifier',act:'Remove',sens:['11111 11111'],why:'Old text can stay inside a file. Remove it.'},
        {id:'y3',x:1,lbl:'Hidden column inside the file',val:'Internal marks: 00 (this column is hidden)',kind:'Confidential employer or institution material',act:'Remove',sens:['Internal marks'],why:'Hidden is not deleted. Remove the column.'},
        {id:'y4',x:1,lbl:'File properties',val:'Author: Test Student One. Device: TEST-LAPTOP-00',kind:'Personal identifier',act:'Remove',sens:['TEST-LAPTOP-00'],why:'Properties can store an author and a device name. Clear them.'}
      ]
    }
  };
  var S;
  function fresh(lane){S={lane:lane||'iti',w:{},exp:null,expN:0,ins:{terms:'',found:'',did:''},route:'',prompt:'',d:{a:'',b:'',c:'',r:''},started:false,checked:false}}
  fresh('iti');
  function $(id){return document.getElementById(id)}
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
  function lane(){return D[S.lane]}
  function items(){return lane().items}
  function W(id){if(!S.w[id])S.w[id]={kind:'',act:'',label:''};return S.w[id]}
  function allSens(){var o=[];items().forEach(function(x){(x.sens||[]).forEach(function(s){o.push(s)})});return o}
  function line(x){var w=W(x.id);
    if(w.act==='Remove'||!w.act)return null;
    if(w.act==='Keep')return x.lbl+': '+x.val;
    var lab=w.label.trim();
    var v;
    if(x.partial&&x.sens&&x.sens[0])v=x.val.split(x.sens[0]).join(lab||'[label needed]');else v=lab||'[label needed]';
    return x.lbl+': '+v;
  }
  function safeText(){var o=[];items().forEach(function(x){var l=line(x);if(l!==null)o.push((x.x?'(inside the file) ':'')+l)});return o.join('\n')}
  function hit(text,sens){var t=text.toLowerCase();for(var k=0;k<sens.length;k++){if(sens[k]&&t.indexOf(sens[k].toLowerCase())>-1)return sens[k]}return ''}
  function leaks(text){var all=allSens(),out=[];
    items().forEach(function(x){var l=line(x);if(l===null)return;var h=hit(l,all);if(h)out.push({x:x,term:h})});return out}
  function missing(){return items().filter(function(x){return x.need&&W(x.id).act==='Remove'})}

  /* nav */
  var slides=[].slice.call(document.querySelectorAll('.slide')),i=0,total=slides.length;
  var back=$('back'),next=$('next'),pos=$('pos'),fill=$('fill');
  function planDone(){return items().every(function(x){var w=W(x.id);return w.kind&&w.act})}
  var gates={
    plan:function(){var n=items().filter(function(x){var w=W(x.id);return !(w.kind&&w.act)}).length;return n?'Choose a kind and an action for every item. '+n+' to go.':''},
    mask:function(){var m=items().filter(function(x){var w=W(x.id);return w.act==='Replace with a label'&&!w.label.trim()});
      if(m.length)return 'Write a label for every item you replace. '+m.length+' to go.';
      var bad=items().filter(function(x){var w=W(x.id);return w.act==='Replace with a label'&&(x.sens||[]).some(function(s){return s&&w.label.toLowerCase().indexOf(s.toLowerCase())>-1})});
      if(bad.length)return 'A label still contains the real detail. Use a plain label such as [CUSTOMER 1].';return ''},
    inspect:function(){
      if(!S.exp)return 'Press Export my safe copy first.';
      if(S.exp!==safeText())return 'Your plan or labels changed after you exported. Export again.';
      if(S.ins.terms.trim().length<8)return 'List at least three things you searched for.';
      if(!S.ins.found)return 'Say if you found anything real in the file.';
      var lk=leaks(S.exp);
      if(lk.length&&S.ins.found===FOUND[0])return 'Your record says nothing real was found, but the file still holds a test detail. Search for names, numbers and places. Search the parts inside the file too.';
      if(lk.length)return 'Something real is still in the file. Go back to step 1 or 2, fix it, and export again.';
      if(S.ins.found===FOUND[1])return 'The file is clean now. Update your record to say what you found at first and what you did, or search again.';
      if(!S.ins.did.trim())return 'Write what you did, in one line.';
      var ms=missing();if(ms.length)return 'The task needs "'+ms[0].lbl+'", but you removed it. Keep what the task needs. Go back and fix your plan.';
      return ''},
    submit:function(){
      if(!S.route)return 'Choose a route.';
      if(S.route!==ROUTES_OK)return 'That is not the route the host rule allows. Read the rule again.';
      if(S.prompt.trim().length<20)return 'Write your prompt. Say the task, then add your safe copy.';
      var h=hit(S.prompt,allSens());if(h)return 'Your prompt still contains "'+h+'". Use only the safe copy.';
      return ''},
    disclose:function(){var d=S.d;
      if(d.a.trim().length<8||d.b.trim().length<8||d.c.trim().length<8)return 'Write all three parts. Be specific, in at least a few words each.';
      if(d.r!==RESP[0])return 'Choose who is responsible. It is you, not the tool.';
      return ''}
  };
  var gateEl={plan:'gate7',mask:'gate8',inspect:'gate9',submit:'gate10',disclose:'gate11'};
  function onEnter(id){
    if(id==='s6'){syncLane();renderRule($('ruleCard'))}
    if(id==='s7'){renderPlan()}
    if(id==='s8'){renderLabels()}
    if(id==='s9'){renderInspect()}
    if(id==='s10'){renderRule($('ruleCard2'));renderSubmit()}
    if(id==='s11'){renderDisc()}
    if(id==='s12'){renderKey()}
    if(id==='sEvidence'){renderEvidence()}
  }
  function show(n,push){
    i=Math.max(0,Math.min(total-1,n));
    slides.forEach(function(s,k){s.classList.toggle('on',k===i)});
    back.disabled=i===0;next.textContent=i===total-1?'Start over':'Next';
    pos.textContent=(i+1)+' / '+total;fill.style.width=((i+1)/total*100)+'%';
    onEnter(slides[i].id);window.scrollTo(0,0);after();
    if(push!==false){try{history.replaceState(null,'','#'+(i+1))}catch(e){}}
  }
  back.addEventListener('click',function(){show(i-1)});
  next.addEventListener('click',function(){
    if(i===total-1){try{history.replaceState(null,'','#1')}catch(e){}location.reload();return}
    var g=slides[i].getAttribute('data-gate');
    if(g){var msg=gates[g]();if(msg){var m=$(gateEl[g]);m.textContent=msg;m.scrollIntoView({block:'center'});return}if(g==='plan')S.started=true}
    show(i+1);
  });
  document.addEventListener('keydown',function(e){var t=(e.target.tagName||'').toLowerCase();if(t==='input'||t==='select'||t==='textarea'||t==='pre')return;if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft'&&i>0)show(i-1)});

  /* tabs */
  document.querySelectorAll('[data-tabs]').forEach(function(list){
    var g=list.getAttribute('data-tabs'),tabs=[].slice.call(list.querySelectorAll('.tab')),panels=[].slice.call(list.parentNode.querySelectorAll('.panel[data-group="'+g+'"]'));
    function pick(k){tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===k?'true':'false');t.tabIndex=j===k?0:-1});panels.forEach(function(p,j){p.classList.toggle('on',j===k)})}
    tabs.forEach(function(t,k){t.addEventListener('click',function(){pick(k)});t.addEventListener('keydown',function(e){var m=tabs.length;if(e.key==='ArrowRight'){e.stopPropagation();pick((k+1)%m);tabs[(k+1)%m].focus()}if(e.key==='ArrowLeft'){e.stopPropagation();pick((k+m-1)%m);tabs[(k+m-1)%m].focus()}})});
    pick(0);
  });
  /* timers */
  var activeTimer=null;
  function fmt(s){var m=Math.floor(s/60),r=s%60;return (m<10?'0':'')+m+':'+(r<10?'0':'')+r}
  document.querySelectorAll('.timer').forEach(function(t){
    var left=parseInt(t.getAttribute('data-min'),10)*60,full=left,id=null;
    var l=el('span','tl',t.getAttribute('data-name')),tt=el('span','tt',fmt(left));tt.setAttribute('aria-hidden','true');
    var go=el('button','btn light sm','Start timer');go.type='button';var rs=el('button','btn light sm','Reset');rs.type='button';var tm=el('span','tm','');tm.setAttribute('role','status');
    t.appendChild(l);t.appendChild(tt);t.appendChild(go);t.appendChild(rs);t.appendChild(tm);
    function stop(){if(id){clearInterval(id);id=null}go.textContent=left===full||left===0?'Start timer':'Resume'}
    t._stop=stop;
    go.addEventListener('click',function(){if(id){stop();go.textContent='Resume';return}if(left<=0)left=full;if(activeTimer&&activeTimer!==t&&activeTimer._stop)activeTimer._stop();activeTimer=t;tm.textContent='';go.textContent='Pause';id=setInterval(function(){left--;tt.textContent=fmt(Math.max(left,0));if(left<=0){stop();go.textContent='Start timer';tm.textContent='Time is up. Finish the line you are on, then move to the next step.'}},1000)});
    rs.addEventListener('click',function(){stop();left=full;tt.textContent=fmt(left);tm.textContent='';go.textContent='Start timer'});
  });

  /* lane + rule */
  var laneBtns=[].slice.call(document.querySelectorAll('#laneBox button'));
  function syncLane(){
    laneBtns.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lane')===S.lane?'true':'false');b.disabled=S.started});
    $('laneNote').textContent=S.started?'Your lane is locked because you finished your plan. To change it, press Start over on the last page.':'The document is fictional. If your facilitator gives you a different document, use the same steps and the blank evidence sheet on page 13.';
  }
  laneBtns.forEach(function(b){b.addEventListener('click',function(){if(S.started)return;var l=b.getAttribute('data-lane');if(l!==S.lane)fresh(l);syncLane();renderRule($('ruleCard'))})});
  function renderRule(box){box.textContent='';var r=lane().rule;box.appendChild(el('span','label',r[0]));for(var k=1;k<r.length;k++)box.appendChild(el('p','',r[k])).style.margin='0 0 .3rem'}

  function selectOf(id,opts,first,val,cb){var s=el('select');s.id=id;var o0=el('option','',first);o0.value='';s.appendChild(o0);opts.forEach(function(o){var op=el('option','',o);op.value=o;s.appendChild(op)});s.value=val||'';s.addEventListener('change',function(){cb(s.value)});return s}

  /* step 1 */
  function planCount(){var n=items().filter(function(x){var w=W(x.id);return w.kind&&w.act}).length;$('planCount').textContent=n+' of '+items().length+' items planned';$('gate7').textContent=''}
  function renderPlan(){
    var tc=$('taskCard');tc.textContent='';tc.appendChild(el('span','label',lane().docTitle));tc.appendChild(el('p','',lane().task)).style.margin='0';
    var box=$('planBox');box.textContent='';
    items().forEach(function(x,k){
      var w=W(x.id),c=el('div','cl');
      c.appendChild(el('span','num',(x.x?'Inside the file · ':'')+'Item '+(k+1)+' · '+x.lbl));
      c.appendChild(el('p','quote mono',x.val));
      var l1=el('label','fl','What kind of data is it?');l1.setAttribute('for','k_'+x.id);c.appendChild(l1);
      c.appendChild(selectOf('k_'+x.id,KINDS,'Choose a kind',w.kind,function(v){w.kind=v;planCount()}));
      var l2=el('label','fl','What will you do?');l2.setAttribute('for','a_'+x.id);c.appendChild(l2);
      c.appendChild(selectOf('a_'+x.id,ACTS,'Choose an action',w.act,function(v){w.act=v;planCount()}));
      box.appendChild(c);
    });
    planCount();
  }
  /* step 2 */
  function renderLabels(){
    var box=$('lblBox');box.textContent='';
    var rep=items().filter(function(x){return W(x.id).act==='Replace with a label'});
    if(!rep.length)box.appendChild(el('p','muted','You chose no replacements. If the task needs a name or a label, go back and replace it.'));
    var counter={};
    rep.forEach(function(x){
      var w=W(x.id),c=el('div','cl');
      c.appendChild(el('span','num','Replace · '+x.lbl));
      c.appendChild(el('p','quote mono',x.val));
      var l=el('label','fl','Your label');l.setAttribute('for','lb_'+x.id);c.appendChild(l);
      var inp=el('input');inp.type='text';inp.id='lb_'+x.id;inp.value=w.label;inp.placeholder='For example: [CUSTOMER 1]';
      inp.addEventListener('input',function(){w.label=inp.value;$('safePrev').textContent=safeText();$('gate8').textContent=''});
      c.appendChild(inp);box.appendChild(c);
    });
    $('safePrev').textContent=safeText()||'(Nothing is kept yet.)';
  }
  /* step 3 */
  function hl(text,term){var box=$('expTxt');box.textContent='';
    if(!term){box.textContent=text;return 0}
    var t=text.toLowerCase(),q=term.toLowerCase(),p=0,n=0,k;
    while((k=t.indexOf(q,p))>-1){box.appendChild(document.createTextNode(text.slice(p,k)));var m=el('mark','',text.slice(k,k+q.length));box.appendChild(m);p=k+q.length;n++}
    box.appendChild(document.createTextNode(text.slice(p)));return n}
  function renderInspect(){
    var fd=$('insFound');if(!fd.options.length){var o0=el('option','','Choose');o0.value='';fd.appendChild(o0);FOUND.forEach(function(o){var op=el('option','',o);op.value=o;fd.appendChild(op)})}
    $('insTerms').value=S.ins.terms;fd.value=S.ins.found;$('insDid').value=S.ins.did;
    if(S.exp){$('inspBox').hidden=false;hl(S.exp,'');$('srch').value='';$('srchRes').textContent='';$('expInfo').textContent='Exports so far: '+S.expN+'.'}
    else{$('inspBox').hidden=true;$('expInfo').textContent='No export yet.'}
  }
  $('expBtn').addEventListener('click',function(){S.exp=safeText()||'(empty file)';S.expN++;$('gate9').textContent='';renderInspect()});
  $('srch').addEventListener('input',function(){var t=$('srch').value.trim();if(!S.exp)return;var n=hl(S.exp,t);$('srchRes').textContent=t?(n+(n===1?' match':' matches')+' for "'+t+'"'):''});
  $('insTerms').addEventListener('input',function(){S.ins.terms=this.value;$('gate9').textContent=''});
  $('insFound').addEventListener('change',function(){S.ins.found=this.value;$('gate9').textContent=''});
  $('insDid').addEventListener('input',function(){S.ins.did=this.value;$('gate9').textContent=''});
  /* step 4 */
  function renderSubmit(){var r=$('route');if(!r.options.length){var o0=el('option','','Choose a route');o0.value='';r.appendChild(o0);ROUTES.forEach(function(o){var op=el('option','',o);op.value=o;r.appendChild(op)})}
    r.value=S.route;$('prompt').value=S.prompt}
  $('route').addEventListener('change',function(){S.route=this.value;$('gate10').textContent=''});
  $('prompt').addEventListener('input',function(){S.prompt=this.value;$('gate10').textContent=''});
  $('useSafe').addEventListener('click',function(){S.prompt=lane().task+'\n\nSafe copy:\n'+safeText();$('prompt').value=S.prompt;$('gate10').textContent=''});
  /* step 5 */
  function discText(){var d=S.d;return 'I used the '+lane().toolName+'. '+(d.a.trim()?'It helped by: '+d.a.trim()+'. ':'')+(d.b.trim()?'I gave it: '+d.b.trim()+'. ':'')+(d.c.trim()?'I changed or checked: '+d.c.trim()+'. ':'')+(d.r?d.r+'.':'')}
  function renderDisc(){var r=$('d4');if(!r.options.length){var o0=el('option','','Choose');o0.value='';r.appendChild(o0);RESP.forEach(function(o){var op=el('option','',o);op.value=o;r.appendChild(op)})}
    var c=$('discRule');c.textContent='';c.appendChild(el('span','label','Host rule'));c.appendChild(el('p','',lane().discRule)).style.margin='0';
    $('d1').value=S.d.a;$('d2').value=S.d.b;$('d3').value=S.d.c;r.value=S.d.r;$('discPrev').textContent=discText()}
  [['d1','a'],['d2','b'],['d3','c']].forEach(function(p){$(p[0]).addEventListener('input',function(){S.d[p[1]]=this.value;$('discPrev').textContent=discText();$('gate11').textContent=''})});
  $('d4').addEventListener('change',function(){S.d.r=this.value;$('discPrev').textContent=discText();$('gate11').textContent=''});

  /* check your work */
  function renderKey(){if(!S.checked){$('keyBox').textContent='';$('keyBtn').disabled=false;return}buildKey()}
  function buildKey(){
    var box=$('keyBox');box.textContent='';var ok=0,tw=el('div','tw'),tb=el('table','key'),th=el('thead'),tr=el('tr');
    ['Item','Your plan','Expected plan','Why'].forEach(function(h){var c=el('th','',h);c.scope='col';tr.appendChild(c)});th.appendChild(tr);tb.appendChild(th);var body=el('tbody');
    items().forEach(function(x){var w=W(x.id),r=el('tr');r.appendChild(el('td','',x.lbl));
      var good=w.act===x.act&&w.kind===x.kind;if(good)ok++;
      var c2=el('td');c2.appendChild(el('span','chip2 '+(good?'ok':'no'),(good?'Matches: ':'Different: ')+(w.act||'none')+' · '+(w.kind||'none')));
      var c3=el('td');c3.appendChild(el('span','chip2 ok',x.act+' · '+x.kind));
      r.appendChild(c2);r.appendChild(c3);r.appendChild(el('td','',x.why));body.appendChild(r)});
    tb.appendChild(body);tw.appendChild(tb);
    box.appendChild(el('p','sumline',ok+' of '+items().length+' items match the expected plan.'));
    var lk=S.exp?leaks(S.exp):[];
    box.appendChild(el('p','sumline',S.exp?(lk.length?'Your last export still holds '+lk.length+' test detail(s).':'Your last export holds no test detail.'):'You have not exported yet.'));
    box.appendChild(tw);
    box.appendChild(el('p','muted','A different choice is not a failure. Read the reason, then ask what the task really needs. If a different choice also leaves the file clean and keeps what the task needs, say so to your assessor.'));
    $('keyBtn').disabled=true;
  }
  $('keyBtn').addEventListener('click',function(){S.checked=true;buildKey()});

  /* evidence */
  function evStatus(){var lk=S.exp?leaks(S.exp):[1];
    return [['Original test copy',true],['Masking plan',planDone()],['Safe output',!!S.exp&&lk.length===0&&S.exp===safeText()],['Inspection record',!gates.inspect()],['Submission',!gates.submit()],['Disclosure',!gates.disclose()]]}
  function renderEvidence(){
    var st=$('evStatus');st.textContent='';
    evStatus().forEach(function(p){var d=el('div');d.appendChild(el('b',p[1]?'y':'n',p[1]?'Done':'Not done'));d.appendChild(el('span','',p[0]));st.appendChild(d)});
    var box=$('evBox');box.textContent='';var blank=!planDone()&&!S.exp;
    box.appendChild(el('p','','Lane: '+lane().name));box.appendChild(el('p','','Name or batch code: ______________________'));box.appendChild(el('p','','Date: ____________'));
    if(blank)box.appendChild(el('p','muted noprint','You have no work on this page yet. You can print this sheet and fill it in by hand.'));
    box.appendChild(el('h3','','A. Original test copy (made up)'));
    var ul=el('ul','markedlist');items().forEach(function(x){var li=el('li');li.appendChild(el('span','m',(x.x?'[inside the file] ':'')+x.lbl+': '));li.appendChild(document.createTextNode(x.val));ul.appendChild(li)});box.appendChild(ul);
    box.appendChild(el('h3','','B. Masking plan'));
    var tw=el('div','tw'),tb=el('table','evt'),th=el('thead'),tr=el('tr'),HD=['No.','Item','Kind','Action','Label'];
    HD.forEach(function(h){var c=el('th','',h);c.scope='col';tr.appendChild(c)});th.appendChild(tr);tb.appendChild(th);var body=el('tbody');
    items().forEach(function(x,k){var w=W(x.id),r=el('tr');[String(k+1),x.lbl,w.kind,w.act,w.act==='Replace with a label'?w.label:''].forEach(function(v,ci){var td=el('td','',v);td.setAttribute('data-label',HD[ci]);r.appendChild(td)});body.appendChild(r)});
    tb.appendChild(body);tw.appendChild(tb);box.appendChild(tw);
    box.appendChild(el('h3','','C. Safe output (last export)'));
    var pre=el('pre','np',S.exp||'(not exported yet)');box.appendChild(pre);
    box.appendChild(el('h3','','D. Inspection record'));
    box.appendChild(el('p','','Exports made: '+S.expN));box.appendChild(el('p','','Searched for: '+(S.ins.terms||'______________')));box.appendChild(el('p','','Found anything real: '+(S.ins.found||'______________')));box.appendChild(el('p','','What I did: '+(S.ins.did||'______________')));
    box.appendChild(el('h3','','E. Submission'));box.appendChild(el('p','','Route: '+(S.route||'______________')));box.appendChild(el('p','','Prompt: '+(S.prompt?S.prompt.replace(/\n+/g,' / '):'______________')));
    box.appendChild(el('h3','','F. Disclosure'));box.appendChild(el('p','',S.d.a||S.d.b||S.d.c?discText():'______________________________________'));
    box.appendChild(el('p','muted','All records in this lab are made-up test data. An AI reply is never a source.'));
  }
  function evText(){
    var t=['Mask, Submit, Disclose (AAI-E-MC3-S03-LAB01)','PC 5.1 to 5.5','Lane: '+lane().name,'','A. Original test copy (made up)'];
    items().forEach(function(x){t.push((x.x?'[inside the file] ':'')+x.lbl+': '+x.val)});
    t.push('','B. Masking plan');items().forEach(function(x,k){var w=W(x.id);t.push((k+1)+'. '+x.lbl+' | '+w.kind+' | '+w.act+(w.act==='Replace with a label'?' | '+w.label:''))});
    t.push('','C. Safe output (last export)',S.exp||'(not exported yet)','','D. Inspection record','Exports made: '+S.expN,'Searched for: '+S.ins.terms,'Found anything real: '+S.ins.found,'What I did: '+S.ins.did,'','E. Submission','Route: '+S.route,'Prompt: '+S.prompt.replace(/\n+/g,' / '),'','F. Disclosure',discText());
    return t.join('\n');
  }
  $('printBtn').addEventListener('click',function(){window.print()});
  $('copyBtn').addEventListener('click',function(){var txt=evText(),msg=$('copyMsg');function done(){msg.textContent='Copied. Paste it into a document or message.'}
    function fb(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){msg.textContent='Copy did not work. Use Print instead.'}document.body.removeChild(ta)}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,fb)}else{fb()}});


  /* ================= interface layer: chips, locking, sound. The checking logic above is unchanged. ================= */
  var KEY='saa-lab-sound',actx=null,started=false,muted=false;
  try{muted=localStorage.getItem(KEY)==='off'}catch(e){}
  /* each note: [frequency, start, length, wave, end frequency] */
  var SND={
    tap:[[520,0,.05,'triangle']],
    next:[[440,0,.07,'sine'],[660,.06,.09,'sine']],
    back:[[520,0,.07,'sine'],[350,.06,.09,'sine']],
    correct:[[660,0,.09,'triangle'],[990,.08,.14,'triangle']],
    wrong:[[220,0,.14,'sawtooth',180],[165,.13,.2,'sawtooth',130]],
    flip:[[300,0,.14,'sine',900]],
    reveal:[[500,0,.1,'sine'],[750,.08,.1,'sine'],[1000,.16,.18,'sine']],
    lock:[[180,0,.06,'square'],[120,.07,.09,'square']],
    copy:[[900,0,.04,'square'],[1200,.06,.05,'square']],
    stamp:[[140,0,.12,'square',60]],
    win:[[523,0,.14,'triangle'],[659,.12,.14,'triangle'],[784,.24,.14,'triangle'],[1047,.36,.4,'triangle']]
  };
  function play(name,delay){
    if(muted||!started)return;
    var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    if(!actx)actx=new AC();
    if(actx.state==='suspended')actx.resume();
    var t0=actx.currentTime+(delay||0);
    SND[name].forEach(function(n){
      var o=actx.createOscillator(),g=actx.createGain(),s=t0+n[1];
      o.type=n[3];o.frequency.setValueAtTime(n[0],s);
      if(n[4])o.frequency.exponentialRampToValueAtTime(n[4],s+n[2]);
      g.gain.setValueAtTime(n[3]==='square'||n[3]==='sawtooth'?.04:.1,s);
      g.gain.exponentialRampToValueAtTime(.001,s+n[2]);
      o.connect(g);g.connect(actx.destination);o.start(s);o.stop(s+n[2]+.02);
    });
  }
  function paintSound(){
    var b=$('soundBtn');
    b.setAttribute('aria-pressed',muted?'false':'true');
    b.setAttribute('aria-label',muted?'Sound effects off. Tap to turn on':'Sound effects on. Tap to mute');
    b.querySelector('use').setAttribute('href',muted?'#i-mute':'#i-sound');
  }
  $('soundBtn').addEventListener('click',function(){muted=!muted;try{localStorage.setItem(KEY,muted?'off':'on')}catch(e){}paintSound();play('tap')});
  paintSound();

  /* shuffle once, so the right choice is not always in the same place */
  function shuffled(a){a=a.slice();for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t}return a}
  var orders={};
  function chip(text){var b=el('button','chip',text);b.type='button';return b}

  /* tap chips for every dropdown; the hidden dropdown still drives the logic */
  function chipify(sel,mixIt){
    var box=sel.nextElementSibling;
    if(!box||!box.classList.contains('chips')){
      box=el('div','chips');box.setAttribute('role','group');
      var lab=document.querySelector('label[for="'+sel.id+'"]');box.setAttribute('aria-label',lab?lab.textContent:'Choices');
      sel.classList.add('sr');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
      sel.parentNode.insertBefore(box,sel.nextSibling);
    }
    var vals=[].slice.call(sel.options).map(function(o){return o.value}).filter(Boolean);
    if(mixIt){if(!orders[sel.id])orders[sel.id]=shuffled(vals);vals=orders[sel.id]}
    box.textContent='';
    vals.forEach(function(v){
      var b=chip(v);b.setAttribute('aria-pressed',String(sel.value===v));
      b.addEventListener('click',function(){
        sel.value=v;sel.dispatchEvent(new Event('change'));
        [].forEach.call(box.children,function(x){x.setAttribute('aria-pressed',String(x===b))});
      });
      box.appendChild(b);
    });
  }

  /* tap chips for text boxes; typing stays available */
  var typing={};
  function quick(input,list,opts){
    opts=opts||{};
    var old=$('q_'+input.id);if(old)old.remove();
    var box=el('div','chips');box.id='q_'+input.id;box.setAttribute('role','group');box.setAttribute('aria-label','Choices');
    function parts(){return input.value?input.value.split(', '):[]}
    function paint(){[].forEach.call(box.querySelectorAll('[data-v]'),function(x){var v=x.getAttribute('data-v');x.setAttribute('aria-pressed',String(opts.multi?parts().indexOf(v)>-1:input.value===v))})}
    function set(v){input.value=v;input.dispatchEvent(new Event('input'));paint()}
    list.forEach(function(v){
      var b=chip(v);b.setAttribute('data-v',v);
      b.addEventListener('click',function(){
        if(opts.multi){var p=parts(),k=p.indexOf(v);if(k>-1)p.splice(k,1);else p.push(v);set(p.join(', '))}else set(v);
      });
      box.appendChild(b);
    });
    var own=chip('Type my own');own.className='chip own';
    var custom=input.value&&!input.value.split(', ').every(function(v){return list.indexOf(v)>-1});
    var open=typing[input.id]||custom;
    input.hidden=!open;own.setAttribute('aria-expanded',String(!!open));
    own.addEventListener('click',function(){typing[input.id]=input.hidden;input.hidden=!input.hidden;own.setAttribute('aria-expanded',String(!input.hidden));if(!input.hidden)input.focus()});
    input.addEventListener('input',paint);
    box.appendChild(own);input.parentNode.insertBefore(box,input);paint();
  }
  function quickFixed(id,list,opts){if(!orders[id])orders[id]=shuffled(list);quick($(id),orders[id],opts)}

  var LABELS={iti:['[CUSTOMER 1]','[TECHNICIAN 1]','[VEHICLE 1]','[STAFF 1]'],he:['[R1]','[TEACHER 1]','[STUDENT 1]','[STAFF 1]']};
  var SEARCHED=['Names','Phone numbers','Addresses and places','ID numbers and codes','Money and health words','Comments, tracked changes and hidden rows','File properties'];
  var DID=['Nothing real was found, so no change was needed','I fixed my plan and exported again','I deleted the detail in the exported text only'];
  var DISC={
    iti:{d1:['drafting the customer pickup message','helping with my work','checking the customer records'],d2:['only my safe copy, with labels','the job card','some information'],d3:['I checked the facts and rewrote the wording','nothing, I used it as it was','a few things']},
    he:{d1:['grouping the survey comment into themes','helping with my work','collecting the survey answers'],d2:['only my safe copy, with labels','the survey file','some information'],d3:['I checked the themes against the comment and reworded them','nothing, I used it as it was','a few things']}
  };
  var REFLECT={
    rf1:['A name the task needed','A comment that named someone','Internal business or institution material','A code or number'],
    rf2:['A comment. I searched the file','A tracked change. I searched old text','A hidden row or column. I looked inside the file','File properties. I checked them'],
    rf3:['Check the rule first','Mask, export and inspect','Ask before I paste','Share only what the task needs']
  };

  /* one tap must not count as "at least three things" */
  var baseInspect=gates.inspect;
  gates.inspect=function(){
    var msg=baseInspect();if(msg)return msg;
    var p=S.ins.terms.split(', ');
    return p.length<3&&p.every(function(v){return SEARCHED.indexOf(v)>-1})?'List at least three things you searched for.':'';
  };

  /* step 1 shows one item at a time, with a numbered rail */
  var cur=0,rail=el('div','rail'),stepRow=el('div','actions');
  rail.setAttribute('role','group');rail.setAttribute('aria-label','Items in the file');
  var prevIt=el('button','btn light sm','Previous item'),nextIt=el('button','btn light sm','Next item');prevIt.type=nextIt.type='button';
  stepRow.appendChild(prevIt);stepRow.appendChild(nextIt);
  $('planBox').parentNode.insertBefore(rail,$('planBox'));
  $('planBox').parentNode.insertBefore(stepRow,$('gate7'));
  function itemDone(k){var w=W(items()[k].id);return !!(w.kind&&w.act)}
  function paintDeck(){
    var cards=$('planBox').children;
    [].forEach.call(cards,function(c,k){c.hidden=k!==cur});
    [].forEach.call(rail.children,function(b,k){b.className=(itemDone(k)?'done':'')+(items()[k].x?' hid':'');b.setAttribute('aria-current',String(k===cur))});
    prevIt.disabled=cur===0;nextIt.disabled=cur===cards.length-1;
  }
  function buildDeck(){
    rail.textContent='';cur=Math.min(cur,items().length-1);
    items().forEach(function(x,k){
      var b=el('button','',String(k+1));b.type='button';b.setAttribute('aria-label','Item '+(k+1)+', '+x.lbl+(x.x?', inside the file':''));
      b.addEventListener('click',function(){cur=k;paintDeck();play('tap')});rail.appendChild(b);
    });
    [].forEach.call($('planBox').querySelectorAll('select'),function(s){chipify(s,false)});
    [].forEach.call($('planBox').children,function(c,k){
      c.addEventListener('click',function(e){
        if(!e.target.classList.contains('chip'))return;
        var w=W(items()[k].id);
        if(w.kind&&w.act&&!c.getAttribute('data-moved')){
          c.setAttribute('data-moved','1');play('stamp',.05);
          setTimeout(function(){
            if(cur!==k)return;
            for(var j=1;j<items().length;j++){var m=(k+j)%items().length;if(!itemDone(m)){cur=m;paintDeck();return}}
          },450);
        }
        paintDeck();
      });
    });
    paintDeck();
  }
  prevIt.addEventListener('click',function(){cur--;paintDeck();play('back')});
  nextIt.addEventListener('click',function(){cur++;paintDeck();play('next')});

  /* dressing a page after the original code has drawn it */
  var won=false;
  function after(){
    var id=slides[i].id;
    document.body.classList.toggle('intro',id==='s1');
    if(id==='s7')buildDeck();
    if(id==='s8')[].forEach.call($('lblBox').querySelectorAll('input'),function(inp){quick(inp,LABELS[S.lane])});
    if(id==='s9'){chipify($('insFound'),false);quickFixed('insTerms',SEARCHED,{multi:true});quickFixed('insDid',DID)}
    if(id==='s10')chipify($('route'),true);
    if(id==='s11'){
      chipify($('d4'),true);
      ['d1','d2','d3'].forEach(function(d){var k=S.lane+d;if(!orders[k])orders[k]=shuffled(DISC[S.lane][d]);quick($(d),orders[k])});
    }
    if(id==='s15')['rf1','rf2','rf3'].forEach(function(r){quick($(r),REFLECT[r])});
    if(id==='sEvidence'&&!won&&evStatus().every(function(p){return p[1]})){won=true;play('win',.2)}
    refresh();
  }

  /* locking: Next stays greyed out, and the page's own message says why */
  var flips=[].slice.call(document.querySelectorAll('.flip')),flipped=[];
  function unseen(sl){return [].filter.call(sl.querySelectorAll('.tab'),function(t){return !t.classList.contains('seen')}).length}
  var LOCKS={
    s2:function(){var n=0;for(var k=0;k<flips.length;k++)if(flipped[k])n++;return n<flips.length?'Flip all the cards ('+n+' of '+flips.length+').':''},
    s4:function(){var n=unseen($('s4'));return n?'Open all the tabs. '+n+' to go.':''},
    s6:function(){
      var b=$('s6').querySelectorAll('input[type=checkbox]'),n=[].filter.call(b,function(c){return c.checked}).length,t=unseen($('s6'));
      if(n<b.length)return 'Tick all the checks ('+n+' of '+b.length+').';
      return t?'Open all the recovery tabs. '+t+' to go.':''}
  };
  var lastMsg='';
  function refresh(){
    var sl=slides[i],g=sl.getAttribute('data-gate'),msg='',box=null;
    [].forEach.call(sl.querySelectorAll('.tab[aria-selected="true"]'),function(t){t.classList.add('seen')});
    if(g){msg=gates[g]();box=$(gateEl[g])}
    else if(LOCKS[sl.id]){msg=LOCKS[sl.id]();box=$('lk-'+sl.id)}
    if(box&&box.textContent!==msg)box.textContent=msg;
    var lock=!!msg&&i!==total-1;
    next.disabled=lock;
    var why=$('why');why.hidden=!lock;if(lock&&why.textContent!==msg)why.textContent=msg;why.onclick=function(){if(box)box.scrollIntoView({block:'center'})};
    pos.textContent=(i+1)+' / '+total+(lock?' · Finish the task to continue':'');
    /* step tracker: a step shows done only once you have moved past it */
    ['plan','mask','inspect','submit','disclose'].forEach(function(name,k){
      var li=$('track').children[k],at=6+k;
      li.className=i===at?'cur':(i>at&&!gates[name]()?'done':'');
      li.setAttribute('aria-current',i===at?'step':'false');
    });
    if(msg!==lastMsg&&sl.id===lastSlide){
      if(!msg)play('correct',.1);
      else if(/not the route|still contains|real is still|nothing real was found|still contains the real/.test(msg))play('wrong',.1);
    }
    lastMsg=msg;lastSlide=sl.id;
  }
  var lastSlide='';
  $('startBtn').addEventListener('click',function(){show(1);play('next')});
  flips.forEach(function(f,k){f.addEventListener('click',function(){f.setAttribute('aria-pressed',String(f.getAttribute('aria-pressed')!=='true'));flipped[k]=true;play('flip')})});
  document.addEventListener('click',function(){started=true},true);
  document.addEventListener('keydown',function(e){started=true;if(e.key==='ArrowRight'&&next.disabled&&!/input|select|textarea|pre/i.test(e.target.tagName))play('lock')});
  document.addEventListener('click',function(e){
    var t=e.target.closest?e.target.closest('button,input[type=checkbox]'):null;if(!t)return;
    if(t===next)play('next');
    else if(t===back)play('back');
    else if(t.id==='copyBtn')play('copy');
    else if(t.id==='keyBtn')play('reveal');
    else if(t.id==='expBtn'||t.type==='checkbox')play('stamp');
    else if(t.classList.contains('chip')||t.classList.contains('tab')||t.parentNode.id==='laneBox'||t.id==='useSafe')play('tap');
  });
  /* these run after the original handlers, so the lock always reflects the latest answer */
  ['click','input','change','focusin'].forEach(function(n){document.addEventListener(n,function(){if(lastSlide)refresh()})});

  window.__L3={D:D,S:function(){return S}};
  var h=parseInt((location.hash||'').replace('#',''),10);
  show(isNaN(h)||h>7?0:h-1,false);
})();
