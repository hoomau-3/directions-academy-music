(function(){
var a=document.getElementById('sif-audio'),r=document.getElementById('sif-repeat');
if(a&&r){r.addEventListener('click',function(){a.loop=!a.loop;r.textContent='Repeat: '+(a.loop?'on':'off');r.setAttribute('aria-pressed',a.loop?'true':'false');});}
var b=document.getElementById('sif-ics'),d=document.getElementById('sif-start'),m=document.getElementById('sif-msg');
function pad(n){return(n<10?'0':'')+n}
function ymd(t){return t.getFullYear()+pad(t.getMonth()+1)+pad(t.getDate())}
function add(t,days){var x=new Date(t.getTime());x.setDate(x.getDate()+days);return x}
function addm(t,mo){var x=new Date(t.getTime());x.setMonth(x.getMonth()+mo);return x}
if(b&&d){var ST=b.getAttribute('data-stage')||'1',SG=b.getAttribute('data-song')||'Trust These Arms';var now=new Date();d.value=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate());
b.addEventListener('click',function(){
 if(!d.value){m.textContent='Please pick a start date first.';return}
 var p=d.value.split('-'),s=new Date(+p[0],+p[1]-1,+p[2]),ev=[],i;
 for(i=0;i<7;i++)ev.push([add(s,i),'Sing It Forward: song and words (night '+(i+1)+')']);
 for(i=1;i<=4;i++)ev.push([add(s,6+7*i),'Sing It Forward: song and words (week '+i+')']);
 for(i=2;i<=12;i++)ev.push([addm(s,i),'Sing It Forward: song and words (month '+i+')']);
 var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AiNa Lyfe//Sing It Forward//EN'];
 ev.forEach(function(e,k){var t=e[0];L.push('BEGIN:VEVENT','UID:sif-'+ymd(s)+'-'+k+'@directions-academy.com','DTSTAMP:'+ymd(new Date())+'T000000Z','DTSTART:'+ymd(t)+'T193000','DTEND:'+ymd(t)+'T194000','SUMMARY:'+e[1],'DESCRIPTION:Play '+SG+'\\, sing along\\, then say your words. directions-academy.com/sing-it-forward/stage-'+ST+'/','BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Sing It Forward','END:VALARM','END:VEVENT')});
 L.push('END:VCALENDAR');
 var blob=new Blob([L.join('\r\n')],{type:'text/calendar'}),u=URL.createObjectURL(blob),x=document.createElement('a');
 x.href=u;x.download='Sing It Forward Stage '+ST+'.ics';document.body.appendChild(x);x.click();x.remove();
 m.textContent='Your calendar file is downloading. Open it to add '+ev.length+' reminders at 7:30 pm.';});}
})();