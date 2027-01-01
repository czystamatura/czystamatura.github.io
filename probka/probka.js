const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const el=(t,k,tx)=>{const e=document.createElement(t);e.className=k;e.textContent=tx;if(t==='button')e.type='button';return e};
const karty=$$('.zd'),num=$('.num'),guz=[];
const wybierz=(i,przewin)=>{karty.forEach((z,j)=>z.classList.toggle('ten',i===j));guz.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));if(przewin){num.scrollIntoView({block:'start'});guz[i].focus({preventScroll:true})}};
karty.forEach((z,i)=>{const b=el('button','',i+1);b.setAttribute('aria-label',`Zadanie ${i+1}`);b.onclick=()=>wybierz(i);guz[i]=b;num.append(b)});
num.hidden=false;
karty.forEach((z,i)=>{
if($('.zam',z))return;
const kr=$$('.krok',z),odp=$('.odpow',z),st=el('div','ste',''),dalej=el('button','b','Pokaż pierwszy krok'),cal=el('button','l','Pokaż całe rozwiązanie'),nast=el('button','b','Następne zadanie');
let n=0;nast.hidden=true;st.append(dalej,cal,nast);$('.rozw',z).append(st);$('.kroki',z).setAttribute('aria-live','polite');
const pokaz=()=>{kr[n++].classList.add('on');const kon=n===kr.length;dalej.textContent=`Następny krok (${n} z ${kr.length})`;if(kon){odp.classList.add('on');guz[i].classList.add('ok');guz[i].setAttribute('aria-label',`Zadanie ${i+1}, sprawdzone`)}dalej.hidden=cal.hidden=kon;nast.hidden=!kon||i===karty.length-1};
dalej.onclick=pokaz;cal.onclick=()=>{while(n<kr.length)pokaz()};nast.onclick=()=>wybierz(i+1,1)});
wybierz(0);
const odpy=$$('.kom details'),ILE=3;
if(odpy.length>ILE){odpy.slice(ILE).forEach(d=>d.hidden=true);const w=el('button','l wiec',`Pokaż starsze (${odpy.length-ILE})`);w.onclick=()=>{odpy.forEach(d=>d.hidden=false);w.remove();$('summary',odpy[ILE]).focus()};$('.kom .faq').append(w)}
