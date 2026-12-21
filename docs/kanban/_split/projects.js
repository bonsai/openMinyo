function renderProjects(){
 var q=document.getElementById('proj-q').value.trim().toLowerCase();
 function fill(id,arr){var f=arr.filter(function(n){return !q||n.toLowerCase().indexOf(q)>=0});
  document.getElementById(id).innerHTML=f.length?f.map(function(n){return '<li>'+esc(n)+'</li>'}).join(''):'<li>該当なし</li>';
  return f.length}
 var a=fill('matched-list',DATA.matched),b=fill('only-list',DATA.only);
 document.getElementById('proj-count').textContent='同名repoあり '+a+' 件 ／ ローカルのみ '+b+' 件を表示中（全145件中）';
}
document.getElementById('proj-q').addEventListener('input',renderProjects);
renderProjects();
