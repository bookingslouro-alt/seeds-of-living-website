(function(){
  var c=window.SITE||{},d=document;
  var tel=function(p){return 'tel:'+p.replace(/[^\d+]/g,'')};
  var links={phone:c.phone&&[tel(c.phone),c.phone],
    instagram:c.instagram&&[c.instagram,'Instagram'],facebook:c.facebook&&[c.facebook,'Facebook'],
    linkedin:c.linkedin&&[c.linkedin,'LinkedIn'],tiktok:c.tiktok&&[c.tiktok,'TikTok'],whatsapp:c.whatsapp&&['https://wa.me/'+c.whatsapp.replace(/\D/g,''),'WhatsApp']};
  if(links.whatsapp){var w=d.createElement('a');w.className='wa';w.href=links.whatsapp[0];w.textContent='Chat on WhatsApp';d.body.appendChild(w)}
  d.querySelectorAll('[data-contact]').forEach(function(ul){
    ul.dataset.contact.split(' ').forEach(function(k){
      if(!links[k])return;
      var li=d.createElement('li'),el=d.createElement(links[k][0]?'a':'span');
      if(links[k][0])el.href=links[k][0];
      el.textContent=links[k][1];li.appendChild(el);ul.appendChild(li);
    });
    if(!ul.children.length){(ul.closest('[data-hide-empty]')||ul).hidden=true}
  });
  var b=d.querySelector('.menu-btn'),n=d.getElementById('nav');
  function set(o){b.setAttribute('aria-expanded',o);n.classList.toggle('open',o);b.textContent=o?'Close':'Menu'}
  b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
  var f=d.querySelector('form.enquiry');
  if(!f)return;
  var want=new URLSearchParams(location.search).get('service'),sel=f.elements.service;
  [].forEach.call(sel.options,function(o){if(want&&o.dataset.slug===want)sel.value=o.value});
  var out=f.querySelector('.form-status'),btn=f.querySelector('button');
  f.addEventListener('submit',function(e){
    e.preventDefault();btn.disabled=true;btn.textContent='Sending message';out.textContent='';
    var data=new FormData(f),url='contact.php';
    if(c.formKey){
      if(data.get('company_fax')){location.href='thank-you.html';return}
      data.delete('company_fax');data.append('access_key',c.formKey);
      data.append('subject','Website inquiry from '+data.get('name'));data.append('from_name','Seeds of Living Website');
      url='https://api.web3forms.com/submit';
    }else if(location.protocol==='file:'||/\.github\.io$|^(www\.)?seedsofliving\.online$/.test(location.hostname)){
      fail('This form is not available yet. Please check back soon.');return;
    }
    fetch(url,{method:'POST',body:data,headers:{Accept:'application/json'}})
      .then(function(r){return r.json()})
      .then(function(r){if(r.ok||r.success){location.href='thank-you.html'}else{fail(r.message)}})
      .catch(function(){fail('Your message could not be sent. Please try again in a few minutes.')});
  });
  function fail(m){
    btn.disabled=false;btn.textContent='Send message';
    out.textContent=m;
  }
})();
