const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
menu.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
}));
document.querySelector('#year').textContent=new Date().getFullYear();

const heroVideo=document.querySelector('#hero-video');
const videoDiagnostic=document.querySelector('#video-diagnostic');
if(heroVideo&&videoDiagnostic){
  const h264=heroVideo.canPlayType('video/mp4; codecs="avc1"');
  if(!h264)videoDiagnostic.textContent='This browser does not support H.264 MP4 playback. Try Edge/Chrome or use a WebM copy.';
  heroVideo.addEventListener('loadeddata',()=>{videoDiagnostic.textContent='Video loaded. If it is still static, the file may contain no moving frames.';});
  heroVideo.addEventListener('error',()=>{videoDiagnostic.textContent='The browser could not decode this H.264 MP4. Offline loading is not the issue; codec/browser support is.';});
  heroVideo.addEventListener('playing',()=>{videoDiagnostic.textContent='Motion video is playing.';});
}
