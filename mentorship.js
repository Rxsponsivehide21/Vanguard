const supabase=window.supabase.createClient(
  'https://lhoqgplcqvjcxlhzkses.supabase.co',
  'sb_publishable_04IrNdodRHMvtwfDlMJfBg_Be1_kmIf'
);

const tableConfig=[
  {table:'connect',target:'connect-list',fallback:'Connect'},
  {table:'vanguards',target:'vanguards-list',fallback:'Vanguard'},
  {table:'mentors',target:'mentors-list',fallback:'Mentor'}
];

function escapeHtml(value){
  return String(value).replace(/[&<>"']/g,char=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[char]));
}

function safeUrl(value){
  if(!value)return '';
  try{
    const url=new URL(value);
    return ['http:','https:'].includes(url.protocol)?url.href:'';
  }catch{
    return '';
  }
}

function card(entry,fallback){
  const name=escapeHtml(entry.name||entry.full_name||entry.title||fallback);
  const detail=escapeHtml(entry.role||entry.expertise||entry.description||entry.bio||'');
  const link=safeUrl(entry.contact_url||entry.link_url||entry.website||entry.linkedin_url);
  const image=safeUrl(entry.image_url||entry.photo_url);
  return `<article class="directory-card">${image?`<img src="${escapeHtml(image)}" alt="">`:''}<h3>${name}</h3>${detail?`<p>${detail}</p>`:''}${link?`<a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">Connect →</a>`:''}</article>`;
}

async function loadTable({table,target,fallback}){
  const container=document.querySelector(`#${target}`);
  const {data,error}=await supabase.from(table).select('*');
  if(error){
    container.innerHTML=`<p class="directory-error">Could not load ${table}: ${error.message}. Create the ${table} table with the supplied Supabase schema and allow public read access.</p>`;
    return;
  }
  if(!data.length){
    container.innerHTML=`<p class="directory-status">No ${fallback.toLowerCase()} entries have been added yet.</p>`;
    return;
  }
  container.innerHTML=data.map(entry=>card(entry,fallback)).join('');
}

tableConfig.forEach(loadTable);
