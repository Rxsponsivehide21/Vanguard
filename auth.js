const authClient=window.supabase.createClient(
  'https://lhoqgplcqvjcxlhzkses.supabase.co',
  'sb_publishable_04IrNdodRHMvtwfDlMJfBg_Be1_kmIf'
);

async function updateAuthLinks(){
  const {data}=await authClient.auth.getSession();
  document.querySelectorAll('.auth-link').forEach(link=>{
    link.textContent=data.session?'My account':'Log in';
    link.href=data.session?'account.html':'login.html';
  });
  if(document.querySelector('#account-email')){
    if(!data.session){window.location.replace('login.html');return;}
    document.querySelector('#account-email').textContent=data.session.user.email;
  }
  if(document.querySelector('#login-form')&&data.session)window.location.replace('account.html');
}

const loginForm=document.querySelector('#login-form');
if(loginForm){
  loginForm.addEventListener('submit',async event=>{
    event.preventDefault();
    const status=document.querySelector('#login-status');
    const submit=loginForm.querySelector('[type="submit"]');
    submit.disabled=true;
    status.textContent='Logging in…';
    const {error}=await authClient.auth.signInWithPassword({
      email:loginForm.email.value.trim(),
      password:loginForm.password.value
    });
    if(error){status.textContent=error.message==='Email not confirmed'?'Check your email and confirm the account before logging in.':error.message;submit.disabled=false;return;}
    window.location.replace('account.html');
  });
}

const signOut=document.querySelector('#sign-out');
if(signOut)signOut.addEventListener('click',async()=>{
  await authClient.auth.signOut();
  window.location.replace('login.html');
});

updateAuthLinks();
