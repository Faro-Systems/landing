(() => {
  const form=document.querySelector('#application-form'), select=document.querySelector('#application-role'), status=document.querySelector('#application-result');
  if(!form||!select||!status)return;
  let lang=document.documentElement.lang==='es'?'es':'en';
  const text=k=>window.FARO_EXTRA_I18N?.[lang]?.[k]||window.FARO_EXTRA_I18N?.en?.[k]||'';
  const note=document.querySelector('#application-note');
  const updateNote=()=>{if(note)note.textContent=text('applicationNote');};
  updateNote();
  window.addEventListener('faro:languagechange',e=>{lang=e.detail;updateNote();status.textContent='';});
  document.querySelectorAll('[data-job]').forEach(button=>button.addEventListener('click',()=>{select.value='job'+button.dataset.job;document.querySelector('#apply').scrollIntoView({behavior:'smooth'});select.focus();}));
  form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity()){status.textContent=text('applicationError');return;}
    const recipient=window.FARO_CONFIG?.careersEmail||'';
    if(!recipient){status.textContent=text('applicationMissing');return;}
    const d=new FormData(form), role=select.options[select.selectedIndex].text;
    const subject=encodeURIComponent('Application — '+role);
    const body=encodeURIComponent('Role: '+role+'\nName: '+d.get('name')+'\nEmail: '+d.get('email')+'\nCountry or territory: '+d.get('region')+'\nCV or portfolio: '+d.get('portfolio')+'\n\nIntroduction:\n'+d.get('why'));
    status.textContent=text('applicationReady');window.location.href='mailto:'+recipient+'?subject='+subject+'&body='+body;
  });
})();
