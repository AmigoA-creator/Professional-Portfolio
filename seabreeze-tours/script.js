document.getElementById('f').addEventListener('submit',function(ev){ev.preventDefault();
var ok=true;[['n','en','Enter your name.'],['e','ee','Enter a valid email address.'],['d','ed','Choose a date.']].forEach(function(r){
var i=document.getElementById(r[0]),bad=!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value));
i.setAttribute('aria-invalid',bad);document.getElementById(r[1]).textContent=bad?r[2]:'';if(bad)ok=false});
if(!ok)return;var b=document.getElementById('ok');
b.textContent='Thanks, '+document.getElementById('n').value.trim()+'. We have your request for the '+document.getElementById('t').value+' on '+document.getElementById('d').value+'.';
b.style.display='block';this.style.display='none';b.focus()});
document.querySelectorAll('.pick').forEach(function(a){a.addEventListener('click',function(){document.getElementById('t').value=a.dataset.tour})});
