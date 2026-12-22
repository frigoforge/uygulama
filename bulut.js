/* Firebase bağlantısı: giriş ekranı ve kayıtların buluta yazılması.
   Uygulamanın eşitleme kodu claude.use('db') bekler; burada aynı arayüz Firestore ile sağlanır. */
(()=>{
const $=i=>document.getElementById(i),ayar=window.FF_AYAR;let auth=null,fs=null,kim=null;
const sure=(p,ms)=>Promise.race([p,new Promise((_,h)=>setTimeout(()=>h(new Error('zaman aşımı')),ms))]);
if(ayar&&window.firebase){firebase.initializeApp(ayar);auth=firebase.auth();fs=firebase.firestore()}
const db={collection:p=>{const c=fs.collection(p);return {
 doc:i=>({set:v=>sure(c.doc(i).set(v),20000)}),
 get:()=>sure(c.get({source:'server'}),15000),
 onSnapshot:(f,e)=>c.onSnapshot({includeMetadataChanges:true},f,e)}}};
const indir={save:async({filename,data})=>{const u=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'})),a=document.createElement('a');a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}};
window.claude={use:async n=>n==='downloads'?indir:!kim?null:n==='db'?db:n==='user'?{id:async()=>kim.uid}:null};
window.ffKim=()=>kim?kim.email:'';
window.ffCik=()=>auth.signOut().then(()=>location.reload());
const HATA={'auth/invalid-credential':'E-posta ya da şifre yanlış.','auth/wrong-password':'E-posta ya da şifre yanlış.','auth/user-not-found':'E-posta ya da şifre yanlış.','auth/invalid-email':'E-posta yanlış yazılmış.','auth/network-request-failed':'İnternet yok. İlk giriş için internet lazım.','auth/operation-not-allowed':'Firebase’de Email/Password girişi açılmamış.','auth/user-disabled':'Bu kullanıcı kapatılmış.','auth/too-many-requests':'Çok deneme yapıldı, biraz bekle.'};
window.ffHazir=()=>{
 if(!auth){$('giris').hidden=false;$('g_f').hidden=true;$('g_t').textContent='Kurulum bitmedi: bağlantı bilgisi (ayar.js) henüz eklenmedi.';return}
 $('g_f').addEventListener('submit',async e=>{e.preventDefault();$('g_w').textContent='Giriş yapılıyor…';try{await auth.signInWithEmailAndPassword($('g_e').value.trim(),$('g_s').value);window.ffTaze=true;if(window.ffCiz)ffCiz();$('g_w').textContent='';$('g_s').value=''}catch(x){$('g_w').textContent=HATA[x.code]||'Giriş olmadı ('+(x.code||x.message)+').'}});
 $('g_g').onclick=()=>{const g=$('g_s'),a=g.type==='password';g.type=a?'text':'password';$('g_g').textContent=a?'Şifreyi gizle':'Şifreyi göster'};
 $('g_u').onclick=async()=>{const m=$('g_e').value.trim();if(!m){$('g_w').textContent='Önce e-postanı yaz.';return}$('g_w').textContent='Gönderiliyor…';auth.languageCode='tr';try{await auth.sendPasswordResetEmail(m);$('g_w').textContent=m+' kayıtlıysa şifre yenileme maili gönderildi. Gelen kutusuna ve Spam’e bak.'}catch(x){$('g_w').textContent=HATA[x.code]||'Gönderilemedi ('+(x.code||x.message)+').'}};
 auth.onAuthStateChanged(u=>{kim=u;$('giris').hidden=!!u;if(u)ffBasla()})};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
