/* Crystal Journal: pearl and rose-gold look. CSS plus small title and tab patches. Load AFTER pack2.js. Remove its script tag to go back to the old look. */
(function(){
try{
var has=function(o,k){return Object.prototype.hasOwnProperty.call(o,k)};
D['Crystals']='Cristaux';D['My Crystals']='Mes cristaux';
var X={'Crystals':'Cristales','My Crystals':'Mis cristales'},_dv=dv;
dv=function(x){return(S.lang==='es'&&has(X,x))?X[x]:_dv(x)};
var lk=document.createElement('link');lk.rel='stylesheet';
lk.href='https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Great+Vibes&family=Montserrat:wght@600&display=swap';
document.head.appendChild(lk);
var css=`
:root{--bg:#f1f0ef;--paper:#fbfaf9;--ink:#2b2a2c;--soft:#8a8586;--gold:#b98d84;--tint:#efeceb;--rg:linear-gradient(135deg,#f8e8e1,#c99a8f 45%,#f2dad2 70%,#b98d84)}
body{display:flex;flex-direction:column;align-items:center}
.frame{width:calc(100% - 16px);max-width:480px;margin:0 0 60px;padding:7px;border:2px solid #d9c3c0;border-radius:38px;background:#ece9e8}
.in{background:linear-gradient(180deg,#fdfcfc,#f6f4f3);border:1.5px solid #e0dcdb;border-radius:32px}
.tabs{order:-1;position:sticky;top:0;z-index:20;left:auto;right:auto;bottom:auto;width:100%;max-width:480px;margin:0;padding:12px 8px 14px;gap:12px;overflow-x:auto;border:0;border-radius:0;background:var(--bg);box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;scrollbar-width:none}
.tabs button{flex:none;min-width:104px;height:70px;padding:0 16px;border:3px solid transparent;border-radius:24px;font:600 12px Montserrat,sans-serif;font-variant:normal;letter-spacing:.05em;text-transform:uppercase;color:#4a484b;background:linear-gradient(180deg,#fff,#ebe8e7) padding-box,var(--rg) border-box;box-shadow:inset 0 2px 0 #fff,0 12px 14px -8px rgba(82,81,86,.5)}
.tabs button.on{color:#fff;background:linear-gradient(180deg,#6b6a6d,#232225 55%,#111) padding-box,var(--rg) border-box}
.gear{width:44px;height:44px;border:2.5px solid transparent;color:#8a6a70;background:linear-gradient(180deg,#fff,#efedec) padding-box,var(--rg) border-box;box-shadow:inset 0 2px 0 #fff,0 8px 10px -5px rgba(82,81,86,.45)}
#app>.logo{display:none}
#app h1:not(.cn){font:400 62px/1.1 'Great Vibes',cursive;margin:14px 0 8px;color:#2b2326}
.sub{font:500 14px 'Cormorant Garamond',serif;letter-spacing:.2em;text-transform:uppercase;color:#8a8586}
.rule i{background:#c9aaa6}
.rule b{width:34px;height:26px;transform:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 30' fill='none' stroke='%23b98d84' stroke-width='1.3'%3E%3Cpath d='M20 4c4 5 4 12 0 20-4-8-4-15 0-20z'/%3E%3Cpath d='M20 24c-6 0-12-4-14-12 6 0 11 3 14 12z'/%3E%3Cpath d='M20 24c6 0 12-4 14-12-6 0-11 3-14 12z'/%3E%3C/svg%3E") center/contain no-repeat}
#list,#ll{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.card{gap:10px;padding:10px;min-width:0;margin:0 0 10px;border:0;border-radius:28px;background:linear-gradient(160deg,#fff,#f4f2f1 65%,#e9e6e5);box-shadow:inset 0 2px 1px #fff,inset 0 -6px 10px -8px rgba(110,96,92,.4),0 14px 20px -12px rgba(57,57,59,.5),0 2px 4px rgba(57,57,59,.08)}
#list .card,#ll .card{margin:0}
.card>div:last-child{min-width:0}
.card .chip{width:52px;height:52px;border-radius:16px}
.card h3{font:700 18px/1.05 'Cormorant Garamond',serif;overflow-wrap:anywhere}
.card p{font:italic 500 15px/1.2 'Cormorant Garamond',serif;color:#9b9596}
.hero{border-radius:26px;box-shadow:0 18px 24px -12px rgba(57,57,59,.5)}
.cn{font:400 44px/1.15 'Great Vibes',cursive;font-variant:normal;letter-spacing:0}
input,select,textarea{border:2px solid transparent;border-radius:16px;background:linear-gradient(180deg,#fff,#f4f2f1 60%,#e5e2e1) padding-box,var(--rg) border-box}
button{border-color:rgba(185,141,132,.6)}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function fix(t){var a=$('app'),h=a&&a.querySelector('h1:not(.cn)');if(!h)return;
var c=a.querySelector('.logo+.cap');if(c)c.remove();
var s=a.querySelector('h1+p.sub'),old=h.textContent;h.textContent=t;if(s&&t==='Crystals')s.textContent=old;tr(a)}
var _di=drawIndex,_dl=drawLib;
drawIndex=function(){_di();fix('My Crystals')};
drawLib=function(){_dl();fix('Crystals')};
$('t-lib').textContent='Crystals';$('t-index').textContent='My Crystals';
draw();
}catch(e){console.warn('style-pearl.js ignoré :',e)}
})();
