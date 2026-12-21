(function(){
  var d=document,box=d.querySelector('.viewer'),img=box.querySelector('img'),cap=box.querySelector('p');
  var links=[].slice.call(d.querySelectorAll('.shots a')),at=0;
  function show(i){at=(i+links.length)%links.length;var t=links[at].querySelector('img');img.removeAttribute('src');img.src=links[at].href;img.alt=cap.textContent=t.alt}
  links.forEach(function(a,i){a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();show(i);box.showModal()})});
  box.addEventListener('click',function(e){
    if(e.target===box||e.target.hasAttribute('data-close'))box.close();
    else if(e.target.dataset.d)show(at+ +e.target.dataset.d);
  });
  box.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});
  box.addEventListener('close',function(){links[at].focus()});
  var v=[].slice.call(d.querySelectorAll('video'));
  v.forEach(function(x){x.addEventListener('play',function(){v.forEach(function(y){if(y!==x)y.pause()})})});
})();
