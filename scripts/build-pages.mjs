import {readFile,mkdir,cp,writeFile} from 'node:fs/promises';
const origin='https://mingtori-lookbook.jy1977.chatgpt.site';
const [session,posts]=await Promise.all(['session','posts'].map(async action=>{const r=await fetch(origin+'/api/community?action='+action);if(!r.ok)throw Error('Unable to export public website content');return r.json()}));
const destination=new URL('../dist/pages/',import.meta.url);
await mkdir(destination,{recursive:true});await cp(new URL('../public/',import.meta.url),destination,{recursive:true});
let html=await readFile(new URL('../public/lookbook.html',import.meta.url),'utf8');
html=html.replace('<a href="#mypage">마이페이지</a>',`<a href="${origin}/lookbook#mypage" target="_blank" rel="noopener">회원·댓글 ↗</a>`)
 .replace(/<a href="#admin"[^>]*>.*?<\/a>/,'').replace(/<button id="account-button"[^>]*>.*?<\/button>/,'')
 .replace(/<section id="mypage"[\s\S]*?<\/section>/,'').replace(/<section id="admin"[\s\S]*?<\/section>/,'')
 .replace(/<section id="lookbook-community"[\s\S]*?<\/section>/,`<p class="pages-community-link"><a href="${origin}/lookbook#collection" target="_blank" rel="noopener">댓글·스크랩은 회원 공간에서 이용하기 ↗</a></p>`)
 .replace(/<dialog id="account-dialog"[\s\S]*?<\/dialog>/,'').replace('<script src="community.js"></script>','<script src="pages.js"></script>');
await writeFile(new URL('index.html',destination),html);await writeFile(new URL('lookbook.html',destination),html);await writeFile(new URL('.nojekyll',destination),'');
await writeFile(new URL('pages-data.json',destination),JSON.stringify({config:session.config,posts}));
await cp(new URL('./pages-client.js',import.meta.url),new URL('pages.js',destination));
console.log('Built GitHub Pages gallery with public blog snapshot.');
