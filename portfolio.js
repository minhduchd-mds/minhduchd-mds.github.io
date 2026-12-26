'use strict';
const buttons=[...document.querySelectorAll('[data-filter]')], cards=[...document.querySelectorAll('.card')], search=document.querySelector('#search'), result=document.querySelector('#result'), empty=document.querySelector('#empty');
let selected='All';
function normalize(v){return v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase();}
function applyFilter(){const query=normalize(search.value.trim());let visible=0;
 for(const c of cards){const text=normalize(c.textContent+' '+c.dataset.tags); const keep=c.dataset.tags.split(/\s+/).includes(selected)&&query.split(/\s+/).every(q=>text.includes(q)); c.hidden=!keep;if(keep)visible++;}
 for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.filter===selected));result.textContent=visible+' / '+cards.length+' dự án';empty.hidden=visible!==0;
}
for(const b of buttons)b.addEventListener('click',()=>{selected=b.dataset.filter;applyFilter()});
search.addEventListener('input',applyFilter);
document.querySelector('#reset').addEventListener('click',()=>{selected='All';search.value='';applyFilter();search.focus()});
applyFilter();