/* Just Listen: plays every song from this site, one after another */
(function(){
var A=[{"s":"awakenings","n":"Awakenings","t":[["communion","Communion"],["dimensions","Dimensions"],["slow-dancer","Slow Dancer"],["soaring","Soaring"],["homeward","Homeward"],["wind-rider","Wind Rider"],["horizons","Horizons"],["first-light","First Light"],["easy-sway","Easy Sway"],["the-wind-remembers","The Wind Remembers"],["wings","Wings"],["the-seed","The Seed"],["afterglow","Afterglow"],["the-great-awakening","The Great Awakening"]]},{"s":"because-of-you","n":"Because of You","t":[["dear-brent-dude","Dear Brent Dude"],["take-him-slow","Take Him Slow"],["into-the-night","Into The Night"]]},{"s":"stages-not-ages","n":"Stages Not Ages","t":[["trust-these-arms","Trust These Arms"],["safe-to-make-a-little-mess","Safe to Make a Little Mess"],["allowed-to-want","Allowed to Want"],["build-it-crooked","Build It Crooked"],["room-to-become","Room To Become (Stage 5)"],["without-losing-myself","Without Losing Myself (Stage 6)"],["learning-to-care","Learning to Care"],["okay-to-have-been-me","Okay to Have Been Me"],["tell-the-family-i-am-okay","Tell the Family I Am Okay"]]},{"s":"becoming","n":"Becoming","t":[["left-on-read","Left on Read"],["room-to-become","Room To Become"],["what-if-i-loved-myself","What If I Loved Myself"],["without-losing-myself","Without Losing Myself"],["different-for-you","Different for You"],["standing-on-my-own","Standing On My Own"],["one-open-door","One Open Door"],["i-was-scared-for-you","I Was Scared For You"],["the-ones-who-stayed","The Ones Who Stayed"],["someday-shell-ask","Someday She'll Ask"],["letter-to-the-boy","Letter to the Boy"],["lullaby-for-the-girl-i-was","Lullaby for the Girl I Was"]]},{"s":"parenting-by-design","n":"Parenting by Design","t":[["autopilot","Autopilot"],["no-manual","No Manual"],["the-pattern-stops-with-you","The Pattern Stops With You"],["the-stage-theyre-in","The Stage They're In"],["may-you-have-enough","May You Have Enough"],["the-question-shifted-gears","The Question Shifted Gears"],["the-ten-rules","The Ten Rules"]]},{"s":"listen-to-your-heart","n":"Listen To Your Heart","t":[["the-last-letter-to-her","The Last Letter to Her"],["the-last-letter-to-him","The Last Letter to Him"],["glory-bound","Glory-Bound"],["this-choice-ill-make","This Choice I'll Make"],["you-can-still-be-brave","You Can Still Be Brave"],["i-can-still-be-brave","I Can Still Be Brave"]]},{"s":"leave-a-little-light-behind","n":"Leave a Little Light Behind","t":[["front-porch-grins","Front Porch Grins"],["stories-that-remain","Stories That Remain"],["slow-down-sundays","Slow-Down Sundays"],["what-a-man-dont-know","What a Man Don't Know"],["showman","Showman"]]}];
var T=[];A.forEach(function(a,i){a.first=T.length;a.t.forEach(function(t){T.push({a:i,s:t[0],n:t[1]});});});
function $(i){return document.getElementById(i);}
var au=$('au'),q=[],pos=0,fails=0,drag=false;
var PL="M7 4v16l13-8z",PA="M6 4h4v16H6zM14 4h4v16h-4z";
function order(){return T.map(function(_,i){return i;});}
function mix(){var x=order(),i,j,t;for(i=x.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=x[i];x[i]=x[j];x[j]=t;}return x;}
function fmt(s){s=Math.floor(s||0);return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
function go(){var p=au.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==='NotAllowedError')$('msg').textContent='Tap the gold button to start.';});}
function load(){
  var t=T[q[pos]],a=A[t.a],img='/assets/covers/'+a.s+'.jpg';
  au.src='/audio/'+a.s+'/'+t.s+'.mp3';go();
  $('bar').hidden=false;$('ti').textContent=t.n;$('ci').src=img;$('ab').href='/'+a.s+'/'+t.s+'/';
  $('sk').value=0;$('t0').textContent='0:00';$('t1').textContent='';
  show(t.a);
  if('mediaSession' in navigator&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title:t.n,artist:'AiNa Lyfe',album:a.n,artwork:[{src:location.origin+img,type:'image/jpeg'}]});
}
function show(i){
  $('list').hidden=false;$('ln').textContent=A[i].n;
  document.querySelectorAll('.alb').forEach(function(b,k){b.classList.toggle('on',k===i);if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
  var ol=$('tl');ol.textContent='';
  A[i].t.forEach(function(t,k){var li=document.createElement('li'),b=document.createElement('button'),n=A[i].first+k;b.type='button';b.textContent=t[1];if(n===q[pos]){b.className='on';b.setAttribute('aria-current','true');}b.onclick=function(){from(n);};li.appendChild(b);ol.appendChild(li);});
}
function from(n){q=order();pos=n;fails=0;$('msg').textContent='';load();}
function step(d){pos=(pos+d+q.length)%q.length;load();}
$('all').onclick=function(){from(0);};
$('shuf').onclick=function(){q=mix();pos=0;fails=0;$('msg').textContent='';load();};
document.querySelectorAll('.alb').forEach(function(b){b.onclick=function(){from(A[+b.dataset.a].first);};});
$('nx').onclick=function(){step(1);};
function back(){if(au.currentTime>4)au.currentTime=0;else step(-1);}
$('pv').onclick=back;
$('pp').onclick=function(){if(au.paused)go();else au.pause();};
function face(){var p=au.paused;$('pp').setAttribute('aria-label',p?'Play':'Pause');$('pp').querySelector('path').setAttribute('d',p?PL:PA);}
au.addEventListener('play',face);au.addEventListener('pause',face);
au.addEventListener('playing',function(){fails=0;$('msg').textContent='';});
au.addEventListener('ended',function(){step(1);});
au.addEventListener('error',function(){if(!q.length)return;if(++fails<3){step(1);}else{$('msg').textContent='The music is not loading. Please check your connection and try again.';face();}});
au.addEventListener('timeupdate',function(){$('t0').textContent=fmt(au.currentTime);if(au.duration){$('t1').textContent=fmt(au.duration);if(!drag)$('sk').value=1000*au.currentTime/au.duration;}});
$('sk').addEventListener('input',function(){drag=true;});
$('sk').addEventListener('change',function(){if(au.duration)au.currentTime=au.duration*this.value/1000;drag=false;});
if('mediaSession' in navigator){[['play',go],['pause',function(){au.pause();}],['nexttrack',function(){step(1);}],['previoustrack',back]].forEach(function(x){try{navigator.mediaSession.setActionHandler(x[0],x[1]);}catch(e){}});}
})();
