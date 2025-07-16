const toggle = document.getElementById('menuToggle');
const menu = document.getElementById('dropdownMenu');
/*make the dropdown visible*/
toggle.addEventListener('click',()=>{
  menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
});
 /*make the dropdown invisible*/
 window.addEventListener('click', function(e) {
if(!toggle.contains(e.target) && !menu.contains(e.target)){
  menu.style.display = 'none';}
 });

 

 