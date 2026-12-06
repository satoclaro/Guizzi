// Fernando Sato — site v1.1 — 06/12/2026 20:25
// Carrosséis aleatórios: a ordem das imagens é embaralhada a cada carregamento.
// Para usar suas próprias fotos, troque as URLs abaixo por "img/sua-foto.jpg"
// e coloque os arquivos na pasta img/.

// Senha ADM — altere aqui se quiser trocar. Senha atual: 2103
const SENHA_ADM = "2103";

const IMAGENS = {
  hero: [
    "https://picsum.photos/seed/sato-hero-games/1000/600",
    "https://picsum.photos/seed/sato-hero-timao/1000/600",
    "https://picsum.photos/seed/sato-hero-arcade/1000/600",
    "https://picsum.photos/seed/sato-hero-galeria/1000/600"
  ],
  games: [
    "https://picsum.photos/seed/sato-arcade/900/500",
    "https://picsum.photos/seed/sato-nintendo/900/500",
    "https://picsum.photos/seed/sato-snes/900/500",
    "https://picsum.photos/seed/sato-megadrive/900/500",
    "https://picsum.photos/seed/sato-emulador/900/500",
    "https://picsum.photos/seed/sato-roms/900/500"
  ],
  galeria: [
    "https://picsum.photos/seed/sato-galeria-1/900/500",
    "https://picsum.photos/seed/sato-galeria-2/900/500",
    "https://picsum.photos/seed/sato-galeria-3/900/500",
    "https://picsum.photos/seed/sato-galeria-4/900/500",
    "https://picsum.photos/seed/sato-galeria-5/900/500"
  ],
  timao: [
    "https://picsum.photos/seed/sato-timao-1/900/500",
    "https://picsum.photos/seed/sato-timao-2/900/500",
    "https://picsum.photos/seed/sato-timao-3/900/500",
    "https://picsum.photos/seed/sato-timao-4/900/500"
  ],
  trabalho: [
    "https://picsum.photos/seed/sato-estoque-1/900/500",
    "https://picsum.photos/seed/sato-estoque-2/900/500",
    "https://picsum.photos/seed/sato-equipamentos/900/500",
    "https://picsum.photos/seed/sato-tivit/900/500"
  ]
};

function embaralhar(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

function montarCarrossel(el){
  const chave = el.dataset.carrossel;
  const lista = embaralhar(IMAGENS[chave] || IMAGENS.galeria);
  const slidesEl = el.querySelector(".slides");
  const dotsEl = el.querySelector(".dots");
  let atual = 0, timer = null;

  lista.forEach((src,i)=>{
    const img = document.createElement("img");
    img.src = src; img.alt = chave + " " + (i+1); img.loading = "lazy";
    if(i===0) img.classList.add("ativo");
    slidesEl.appendChild(img);
    const dot = document.createElement("button");
    dot.setAttribute("aria-label","Ir para imagem "+(i+1));
    if(i===0) dot.classList.add("ativo");
    dot.addEventListener("click",()=>mostrar(i));
    dotsEl.appendChild(dot);
  });

  function mostrar(i){
    atual = (i+lista.length)%lista.length;
    slidesEl.querySelectorAll("img").forEach((img,idx)=>img.classList.toggle("ativo",idx===atual));
    dotsEl.querySelectorAll("button").forEach((d,idx)=>d.classList.toggle("ativo",idx===atual));
  }
  function auto(){ clearInterval(timer); timer=setInterval(()=>mostrar(atual+1),4500); }

  el.querySelector(".prev").addEventListener("click",()=>{mostrar(atual-1);auto();});
  el.querySelector(".next").addEventListener("click",()=>{mostrar(atual+1);auto();});
  el.addEventListener("mouseenter",()=>clearInterval(timer));
  el.addEventListener("mouseleave",auto);
  auto();
}

document.querySelectorAll(".carrossel").forEach(montarCarrossel);

// Menu mobile
const btnMenu = document.getElementById("menuMobile");
const menu = document.querySelector(".menu");
if(btnMenu && menu){
  btnMenu.addEventListener("click",()=>menu.classList.toggle("aberto"));
  menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>menu.classList.remove("aberto")));
}

// ADM — senha 2103
const formSenha = document.getElementById("formSenha");
const admErro = document.getElementById("admErro");
const admLogin = document.getElementById("admLogin");
const admPainel = document.getElementById("admPainel");
const btnSairAdm = document.getElementById("btnSairAdm");

function abrirAdm(){
  admLogin.hidden = true;
  admPainel.hidden = false;
  sessionStorage.setItem("sato_adm","1");
}
function fecharAdm(){
  admPainel.hidden = true;
  admLogin.hidden = false;
  sessionStorage.removeItem("sato_adm");
  const input = document.getElementById("senhaAdm");
  if(input) input.value = "";
}
if(sessionStorage.getItem("sato_adm")==="1"){ abrirAdm(); }
if(formSenha){
  formSenha.addEventListener("submit",(e)=>{
    e.preventDefault();
    const senha = document.getElementById("senhaAdm").value.trim();
    if(senha === SENHA_ADM){ admErro.hidden = true; abrirAdm(); }
    else { admErro.hidden = false; }
  });
}
if(btnSairAdm){ btnSairAdm.addEventListener("click",fecharAdm); }

// Contato — abre o app de e-mail com a mensagem pronta
const formContato = document.getElementById("formContato");
if(formContato){
  formContato.addEventListener("submit",(e)=>{
    e.preventDefault();
    const dados = new FormData(formContato);
    const assunto = encodeURIComponent("Contato pelo site — " + dados.get("nome"));
    const corpo = encodeURIComponent("Nome: "+dados.get("nome")+"\nE-mail: "+dados.get("email")+"\n\n"+dados.get("mensagem"));
    document.getElementById("contatoOk").hidden = false;
    window.location.href = "mailto:?subject="+assunto+"&body="+corpo;
  });
}
