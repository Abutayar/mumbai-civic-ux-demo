/* Accessible, self-contained form controls. Values remain ordinary ISO dates
 * and option IDs so the existing form state and validation contract is unchanged. */
'use strict';
const Pickers = (() => {
  const strings = {
    en:{search:'Search options…',none:'No matching options',choose:'Select an option',chooseDate:'DD / MM / YYYY',calendar:'Calendar',previous:'Previous',next:'Next',month:'Choose month',year:'Choose year',clear:'Clear',today:'Today',manual:'Enter date directly',apply:'Apply',invalid:'Enter a valid date (DD/MM/YYYY).',close:'Close',current:'Today'},
    mr:{search:'पर्याय शोधा…',none:'जुळणारे पर्याय नाहीत',choose:'पर्याय निवडा',chooseDate:'DD / MM / YYYY',calendar:'दिनदर्शिका',previous:'मागील',next:'पुढील',month:'महिना निवडा',year:'वर्ष निवडा',clear:'साफ करा',today:'आज',manual:'तारीख थेट भरा',apply:'लागू करा',invalid:'वैध तारीख भरा (DD/MM/YYYY).',close:'बंद करा',current:'आज'}
  };
  const lang = () => document.documentElement.lang==='mr'?'mr':'en';
  const tr = key => strings[lang()][key];
  const esc = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pad = n => String(n).padStart(2,'0');
  const iso = d => d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
  const fromISO = v => {
    const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||'');
    if (!m) return null;
    const d=new Date(Number(m[1]),Number(m[2])-1,Number(m[3]));
    return iso(d)===v?d:null;
  };
  const today=()=>iso(new Date());
  const safeDate = (year, month, day=1) => new Date(year,month,day);
  const locale=()=>lang()==='mr'?'mr-IN':'en-IN';
  const dateLabel=v=>{const d=fromISO(v);return d?new Intl.DateTimeFormat(locale(),{day:'2-digit',month:'short',year:'numeric'}).format(d):'';};
  const monthLabel=(m,short=false)=>new Intl.DateTimeFormat(locale(),{month:short?'short':'long'}).format(new Date(2020,m,1));
  const numberLabel=n=>new Intl.NumberFormat(locale(),{useGrouping:false}).format(n);
  const weekdayNames=()=>[0,1,2,3,4,5,6].map(i=>new Intl.DateTimeFormat(locale(),{weekday:'short'}).format(new Date(2025,5,2+i))); // Monday first
  const icon=(kind)=>kind==='date'?'<span class="picker-cal-icon" aria-hidden="true"></span>':'<span class="picker-chevron" aria-hidden="true"></span>';
  const activeValue=(opts,value)=>opts?.find(([id])=>id===value)?.[1]||'';
  // Hidden fields stay in the form; the actual interactive element is a button.
  function markup(key,label,value,{opts=null,required=false,error=false,described=false,common=''}={}){
    const kind=opts?'select':'date'; const text=opts?activeValue(opts,value):dateLabel(value);
    const meta=opts?' data-options="'+esc(JSON.stringify(opts))+'"':'';
    return '<div class="picker-field"><input '+common+' type="hidden" value="'+esc(value)+'" data-picker-value="'+kind+'" '+(required?'data-required="true"':'')+'><button type="button" id="'+esc(key)+'-trigger" class="picker-trigger '+(!text?'is-placeholder':'')+'" data-picker="'+kind+'" data-field="'+esc(key)+'"'+meta+' aria-haspopup="'+(opts?'listbox':'dialog')+'" aria-expanded="false" aria-labelledby="'+esc(key)+'-label '+esc(key)+'-display" '+(described?'aria-describedby="'+esc(key)+'-hint" ':'')+(error?'aria-invalid="true" ':'')+'><span id="'+esc(key)+'-display" class="picker-display">'+esc(text||tr(opts?'choose':'chooseDate'))+'</span>'+icon(kind)+'</button></div>';
  }
  let active=null;
  function close(returnFocus=false){
    if(!active)return;const {trigger,pop}=active;active=null;pop.remove();trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-controls');if(returnFocus&&trigger.isConnected)trigger.focus({preventScroll:true});
  }
  function position(){
    if(!active)return;const {trigger,pop,kind}=active;if(!trigger.isConnected){close();return;}
    const rect=trigger.getBoundingClientRect(), margin=8, gap=7, vw=document.documentElement.clientWidth, vh=window.innerHeight;
    if(rect.bottom<0||rect.top>vh){close();return;}
    const width=Math.min(kind==='date'?356:Math.max(rect.width,225),vw-margin*2);
    pop.style.width=width+'px';pop.style.left=Math.max(margin,Math.min(rect.left,vw-width-margin))+'px';pop.style.maxHeight=Math.max(100,vh-margin*2)+'px';
    const height=pop.offsetHeight,below=vh-rect.bottom-gap-margin,above=rect.top-gap-margin;
    let top=height<=below||below>=above?rect.bottom+gap:rect.top-height-gap;
    top=Math.max(margin,Math.min(top,vh-height-margin));pop.style.top=top+'px';
  }
  function commit(value){
    if(!active)return; const {trigger,input,kind,opts}=active;
    input.value=value;
    const label=kind==='select'?activeValue(opts,value):dateLabel(value);
    trigger.querySelector('.picker-display').textContent=label||tr(kind==='date'?'chooseDate':'choose');
    trigger.classList.toggle('is-placeholder',!label);trigger.removeAttribute('aria-invalid');
    close(true);
    input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));
  }
  function open(trigger){
    if(active?.trigger===trigger){close(true);return;}close();
    const kind=trigger.dataset.picker,input=document.getElementById(trigger.dataset.field);if(!input)return;
    const pop=document.createElement('div');pop.className='picker-pop '+(kind==='date'?'calendar-pop':'select-pop');pop.id=trigger.id+'-popover';pop.setAttribute('aria-label',kind==='date'?tr('calendar'):tr('choose'));
    trigger.setAttribute('aria-expanded','true');trigger.setAttribute('aria-controls',pop.id);
    active={trigger,input,pop,kind,opts:kind==='select'?JSON.parse(trigger.dataset.options):null};
    document.body.appendChild(pop);
    if(kind==='select')renderSelect();else initCalendar();
    position();
  }
  function renderSelect(){
    if(!active)return;const {pop,opts,input}=active;
    const choices=input.dataset.required==='true'?opts:[['',tr('clear')],...opts];
    pop.innerHTML='<div class="picker-search-wrap"><span class="picker-search-icon" aria-hidden="true"></span><input type="text" class="picker-search" role="combobox" aria-label="'+tr('search')+'" aria-autocomplete="list" aria-expanded="true" aria-controls="'+pop.id+'-list" placeholder="'+tr('search')+'" autocomplete="off"></div><div class="picker-list" id="'+pop.id+'-list" role="listbox"></div>';
    const search=pop.querySelector('.picker-search'),list=pop.querySelector('.picker-list');
    let filtered=[],index=-1;
    function highlight(next){
      index=Math.min(Math.max(next,0),filtered.length-1);
      list.querySelectorAll('.picker-option').forEach((el,i)=>el.classList.toggle('is-active',i===index));
      const focusOption=list.querySelector('[data-index="'+index+'"]');
      if(focusOption){search.setAttribute('aria-activedescendant',focusOption.id);const r=focusOption.getBoundingClientRect(),lr=list.getBoundingClientRect();if(r.top<lr.top)list.scrollTop-=lr.top-r.top;else if(r.bottom>lr.bottom)list.scrollTop+=r.bottom-lr.bottom;}else search.removeAttribute('aria-activedescendant');
    }
    function filter(){
      const q=search.value.toLocaleLowerCase().trim();
      filtered=choices.filter(([value,label])=>(label+' '+value).toLocaleLowerCase().includes(q));
      list.innerHTML=filtered.length?filtered.map(([v,label],i)=>'<button type="button" role="option" id="'+pop.id+'-option-'+i+'" aria-selected="'+(v===input.value)+'" tabindex="-1" class="picker-option '+(v===input.value?'is-selected':'')+'" data-index="'+i+'"><span>'+esc(label)+'</span>'+(v===input.value?'<span class="picker-check" aria-hidden="true">✓</span>':'')+'</button>').join(''):'<div class="picker-empty" role="status">'+esc(tr('none'))+'</div>';
      highlight(filtered.findIndex(([v])=>v===input.value));position();
    }
    search.addEventListener('input',filter);
    search.addEventListener('keydown',event=>{
      if(['ArrowDown','ArrowUp','Home','End','Enter'].includes(event.key))event.preventDefault();
      if(event.key==='ArrowDown')highlight(index+1);else if(event.key==='ArrowUp')highlight(index-1);else if(event.key==='Home')highlight(0);else if(event.key==='End')highlight(filtered.length-1);else if(event.key==='Enter'&&filtered[index])commit(filtered[index][0]);
      else if(event.key==='Tab')close(true);
    });
    list.addEventListener('click',event=>{const item=event.target.closest('[data-index]');if(item)commit(filtered[Number(item.dataset.index)][0]);});
    list.addEventListener('pointermove',event=>{const item=event.target.closest('[data-index]');if(item)highlight(Number(item.dataset.index));});
    filter();search.focus({preventScroll:true});
  }
  function initCalendar(){
    const {input,pop}=active;
    const chosen=fromISO(input.value);
    let initial=chosen||new Date();
    // For birthdays, open near a typical adult birth year without filling any value.
    if(!chosen&&/dob$/.test(input.name)){const marriage=fromISO(document.getElementById('date')?.value)||new Date();initial=safeDate(marriage.getFullYear()-25,marriage.getMonth());}
    active.calendar={year:initial.getFullYear(),month:initial.getMonth(),mode:'days',yearStart:Math.floor(initial.getFullYear()/12)*12,manual:chosen?pad(chosen.getDate())+'/'+pad(chosen.getMonth()+1)+'/'+chosen.getFullYear():'',error:false};
    pop.setAttribute('role','dialog');pop.setAttribute('aria-modal','false');drawCalendar(true);
  }
  function drawCalendar(initial=false){
    if(!active)return;
    const {calendar:c,pop,input}=active, now=new Date(),maxYear=now.getFullYear(),maxMonth=now.getMonth();
    const atMin=c.year<=1900&&c.month===0,atMax=c.year===maxYear&&c.month===maxMonth;
    const prevDisabled=c.mode==='days'?atMin:c.mode==='months'?c.year<=1900:c.yearStart<=1900;
    const nextDisabled=c.mode==='days'?atMax:c.mode==='months'?c.year>=maxYear:c.yearStart+12>maxYear;
    const top=c.mode==='years'?'<strong class="calendar-range">'+numberLabel(Math.max(1900,c.yearStart))+' – '+numberLabel(Math.min(maxYear,c.yearStart+11))+'</strong>':c.mode==='months'?'<button type="button" class="cal-title-btn" data-cal="years" aria-label="'+tr('year')+'">'+numberLabel(c.year)+' <span class="tiny-chevron"></span></button>':'<button type="button" class="cal-title-btn" data-cal="months" aria-label="'+tr('month')+'">'+esc(monthLabel(c.month))+' <span class="tiny-chevron"></span></button><button type="button" class="cal-title-btn" data-cal="years" aria-label="'+tr('year')+'">'+numberLabel(c.year)+' <span class="tiny-chevron"></span></button>';
    let grid='';
    if(c.mode==='days'){
      const first=safeDate(c.year,c.month,1), offset=(first.getDay()+6)%7, days=safeDate(c.year,c.month+1,0).getDate();
      grid='<div class="calendar-days" role="grid" aria-label="'+esc(monthLabel(c.month)+' '+c.year)+'"><div class="calendar-week" role="row">'+weekdayNames().map(w=>'<span role="columnheader">'+esc(w)+'</span>').join('')+'</div>';
      for(let row=0;row<Math.ceil((offset+days)/7);row++){
        grid+='<div class="calendar-week" role="row">';
        for(let col=0;col<7;col++){
          const n=row*7+col-offset+1;
          if(n<1||n>days){grid+='<span role="gridcell" class="calendar-blank"></span>';continue;}
          const value=iso(safeDate(c.year,c.month,n)),selected=value===input.value,isToday=value===today(),disabled=value>today();
          grid+='<span role="gridcell" aria-selected="'+selected+'"><button type="button" class="cal-day '+(selected?'is-selected ':'')+(isToday?'is-today ':'')+'" data-date="'+value+'" aria-label="'+esc(dateLabel(value)+(isToday?', '+tr('current'):''))+'" '+(disabled?'disabled':'')+'>'+numberLabel(n)+'</button></span>';
        }grid+='</div>';
      }grid+='</div>';
    }else if(c.mode==='months'){
      grid='<div class="cal-month-grid">'+Array.from({length:12},(_,m)=>'<button type="button" class="cal-grid-btn '+(m===c.month?'is-selected':'')+'" data-month="'+m+'" '+(c.year===maxYear&&m>maxMonth?'disabled':'')+'>'+esc(monthLabel(m,true))+'</button>').join('')+'</div>';
    }else{
      grid='<div class="cal-month-grid">'+Array.from({length:12},(_,i)=>c.yearStart+i).map(y=>'<button type="button" class="cal-grid-btn '+(y===c.year?'is-selected':'')+'" data-year="'+y+'" '+(y<1900||y>maxYear?'disabled':'')+'>'+numberLabel(y)+'</button>').join('')+'</div>';
    }
    pop.innerHTML='<div class="calendar-header"><button type="button" class="cal-nav" data-cal="prev" aria-label="'+tr('previous')+'" '+(prevDisabled?'disabled':'')+'><span class="cal-arrow left" aria-hidden="true"></span></button><div class="calendar-heading">'+top+'</div><button type="button" class="cal-nav" data-cal="next" aria-label="'+tr('next')+'" '+(nextDisabled?'disabled':'')+'><span class="cal-arrow" aria-hidden="true"></span></button></div>'+grid+'<div class="calendar-manual"><label for="'+pop.id+'-manual">'+tr('manual')+'</label><div class="calendar-manual-row"><input type="text" maxlength="10" inputmode="numeric" id="'+pop.id+'-manual" placeholder="DD/MM/YYYY" value="'+esc(c.manual)+'" '+(c.error?'aria-invalid="true"':'')+' aria-describedby="'+pop.id+'-err"><button type="button" class="calendar-apply" data-cal="apply">'+tr('apply')+'</button></div><span id="'+pop.id+'-err" class="calendar-error" role="status">'+(c.error?tr('invalid'):'')+'</span></div><div class="calendar-footer"><button type="button" data-cal="clear" class="cal-link">'+tr('clear')+'</button><button type="button" data-cal="today" class="cal-link">'+tr('today')+'</button></div>';
    const manual=pop.querySelector('.calendar-manual input');
    manual.addEventListener('input',()=>{c.manual=manual.value;c.error=false;manual.removeAttribute('aria-invalid');pop.querySelector('.calendar-error').textContent='';});
    manual.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();applyManual();}});
    pop.onclick=event=>{
      const b=event.target.closest('button');if(!b||b.disabled)return;
      if(b.dataset.date){commit(b.dataset.date);return;}
      if(b.dataset.month!==undefined){c.month=Number(b.dataset.month);c.mode='days';drawCalendar();return;}
      if(b.dataset.year!==undefined){c.year=Number(b.dataset.year);if(c.year===maxYear)c.month=Math.min(c.month,maxMonth);c.mode='months';drawCalendar();return;}
      const k=b.dataset.cal;
      if(k==='clear'){commit('');return;}
      if(k==='today'){commit(today());return;}
      if(k==='apply'){applyManual();return;}
      if(k==='months'){c.mode='months';drawCalendar();return;}
      if(k==='years'){c.mode='years';c.yearStart=Math.floor(c.year/12)*12;drawCalendar();return;}
      if(k==='prev'||k==='next'){
        let delta=k==='next'?1:-1;
        if(c.mode==='days'){const d=safeDate(c.year,c.month+delta);c.year=d.getFullYear();c.month=d.getMonth();}
        else if(c.mode==='months'){c.year+=delta;if(c.year===maxYear)c.month=Math.min(c.month,maxMonth);}
        else c.yearStart+=delta*12;
        drawCalendar();
      }
    };
    pop.onkeydown=event=>{
      if(event.key==='Tab'){
        const focusables=[...pop.querySelectorAll('button:not(:disabled),input')],first=focusables[0],last=focusables.at(-1);
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
      }
      if(event.target.matches('.cal-day')&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)){
        event.preventDefault();const d=fromISO(event.target.dataset.date);d.setDate(d.getDate()+({ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[event.key]));if(iso(d)>today()||d.getFullYear()<1900)return;
        c.year=d.getFullYear();c.month=d.getMonth();drawCalendar();pop.querySelector('[data-date="'+iso(d)+'"]')?.focus();
      }
    };
    position();
    if(initial)(pop.querySelector('.cal-day.is-selected')||pop.querySelector('.cal-day:not(:disabled)')||manual).focus({preventScroll:true});
    else (pop.querySelector('.cal-grid-btn.is-selected')||pop.querySelector('.cal-day.is-selected')||pop.querySelector('.calendar-heading button')||manual).focus({preventScroll:true});
  }
  function applyManual(){
    if(!active)return;const c=active.calendar,m=/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/.exec(c.manual.trim());
    const v=m?m[3]+'-'+pad(Number(m[2]))+'-'+pad(Number(m[1])):'';
    if(fromISO(v)&&v<=today()&&Number(v.slice(0,4))>=1900){commit(v);return;}
    c.error=true;drawCalendar();const manual=active.pop.querySelector('.calendar-manual input');manual.focus({preventScroll:true});
  }
  document.addEventListener('click',event=>{const trigger=event.target.closest('[data-picker]');if(trigger){open(trigger);}});
  document.addEventListener('pointerdown',event=>{if(active&&!active.pop.contains(event.target)&&!active.trigger.contains(event.target))close();});
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&active){event.preventDefault();event.stopPropagation();close(true);}
    else if((event.key==='ArrowDown'||event.key==='ArrowUp')&&event.target.matches('[data-picker]')){event.preventDefault();open(event.target);}
  });
  window.addEventListener('resize',position);
  window.addEventListener('scroll',event=>{if(active&&(!(event.target instanceof Node)||!active.pop.contains(event.target)))position();},true);
  return {markup,close,displayDate:dateLabel,focusField:key=>document.getElementById(key+'-trigger')||document.getElementById(key)};
})();
