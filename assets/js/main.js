(function(){
  var btn=document.querySelector('.menu-toggle'),nav=document.getElementById('gnb');
  if(!btn||!nav)return;
  btn.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    btn.setAttribute('aria-expanded',open);
    btn.querySelector('.sr').textContent=open?'메뉴 닫기':'메뉴 열기';
  });
})();
