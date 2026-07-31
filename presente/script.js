// =====================================================
// SCRIPT.JS - PARTE 1
// Configuração Geral do Projeto
// =====================================================

// ----------------------------
// ELEMENTOS DO HTML
// ----------------------------

const body = document.body;

const ceu = document.getElementById("ceu");
const sol = document.getElementById("sol");
const lua = document.getElementById("lua");

const estrelas = document.getElementById("estrelas");
const nuvens = document.getElementById("nuvens");
const flores = document.getElementById("flores");
const coracoes = document.getElementById("coracoes");

const galeria = document.getElementById("galeria");
const foto = document.getElementById("foto");
const frase = document.getElementById("frase");

const telaFinal = document.getElementById("final");
const mensagemFinal = document.getElementById("mensagemFinal");

const musica = document.getElementById("musica");
const btnMusica = document.getElementById("btnMusica");

// ----------------------------
// CONFIGURAÇÕES
// ----------------------------

const CONFIG = {

    tempoFoto:6000,

    tempoDia:20000,

    quantidadeEstrelas:180,

    quantidadeNuvens:6,

    quantidadeFlores:45,

    quantidadeBorboletas:10,

    quantidadePirilampos:35

};

// ----------------------------
// ESTADO DO PROJETO
// ----------------------------

let indiceFoto = 0;

let noite = false;

let musicaLigada = false;

// ----------------------------
// GALERIA
// ----------------------------

const fotos=[

    "fotos/foto1.jpg",

    "fotos/foto2.jpg",

    "fotos/foto3.jpg",

    "fotos/foto4.jpg",

    "fotos/foto5.jpg"

];

const frases=[

    "Cada momento contigo vale ouro.",

    "O teu sorriso ilumina os meus dias.",

    "Obrigado por todos os momentos.",

    "Que nunca faltem sonhos para nós.",

    "Esta história ainda está só a começar ❤️"

];

// ----------------------------
// FUNÇÕES AUXILIARES
// ----------------------------

function criarElemento(classe){

    const elemento=document.createElement("div");

    elemento.className=classe;

    return elemento;

}

function numero(min,max){

    return Math.random()*(max-min)+min;

}

function inteiro(min,max){

    return Math.floor(numero(min,max));

}

// ----------------------------
// MÚSICA
// ----------------------------

btnMusica.addEventListener("click",()=>{

    if(musicaLigada){

        musica.pause();

        btnMusica.textContent="▶ Música";

    }else{

        musica.play();

        btnMusica.textContent="⏸ Música";

    }

    musicaLigada=!musicaLigada;

});

// ----------------------------
// INICIALIZAÇÃO
// ----------------------------

console.log("Projeto iniciado com sucesso.");

// =====================================================
// SCRIPT.JS - PARTE 2
// Estrelas, Nuvens e Flores
// =====================================================

// ----------------------------
// ESTRELAS
// ----------------------------

function criarEstrelas(){

    estrelas.innerHTML="";

    for(let i=0;i<CONFIG.quantidadeEstrelas;i++){

        const estrela=criarElemento("estrela");

        if(Math.random()>0.85){

            estrela.classList.add("grande");

        }

        estrela.style.left=numero(0,100)+"%";
        estrela.style.top=numero(0,100)+"%";

        estrela.style.animationDelay=
            numero(0,4)+"s";

        estrelas.appendChild(estrela);

    }

}

// ----------------------------
// ESTRELA CADENTE
// ----------------------------

function criarEstrelaCadente(){

    const estrela=criarElemento("estrelaCadente");

    estrela.style.left=numero(20,90)+"%";

    estrela.style.top=numero(0,25)+"%";

    estrelas.appendChild(estrela);

    setTimeout(()=>{

        estrela.remove();

    },2000);

}

setInterval(criarEstrelaCadente,12000);

// ----------------------------
// NUVENS
// ----------------------------

function criarNuvens(){

    nuvens.innerHTML="";

    for(let i=0;i<CONFIG.quantidadeNuvens;i++){

        const nuvem=criarElemento("nuvem");

        const largura=numero(120,260);

        const altura=numero(45,90);

        nuvem.style.width=largura+"px";
        nuvem.style.height=altura+"px";

        nuvem.style.left=(-400-inteiro(0,300))+"px";

        nuvem.style.top=numero(20,250)+"px";

        nuvem.style.animationDuration=
            numero(35,70)+"s";

        nuvem.style.animationDelay=
            numero(0,15)+"s";

        nuvens.appendChild(nuvem);

    }

}

// ----------------------------
// FLORES
// ----------------------------

function criarFlores(){

    flores.innerHTML="";

    for(let i=0;i<CONFIG.quantidadeFlores;i++){

        const flor=criarElemento("flor");

        flor.style.left=numero(1,98)+"%";

        flor.style.bottom=numero(0,30)+"px";

        flor.style.animationDelay=
            numero(0,3)+"s";

        flores.appendChild(flor);

    }

}

// ----------------------------
// RECRIAR AO REDIMENSIONAR
// ----------------------------

window.addEventListener("resize",()=>{

    criarEstrelas();

    criarNuvens();

    criarFlores();

});

// ----------------------------
// INICIAR CENÁRIO
// ----------------------------

criarEstrelas();

criarNuvens();

criarFlores();

// =====================================================
// SCRIPT.JS - PARTE 3
// Dia / Noite + Borboletas + Pirilampos
// =====================================================

// Containers
const borboletas = document.getElementById("borboletas");
const pirilampos = document.getElementById("pirilampos");

// ==========================================
// BORBOLETAS
// ==========================================

function criarBorboletas(){

    if(!borboletas) return;

    borboletas.innerHTML="";

    for(let i=0;i<CONFIG.quantidadeBorboletas;i++){

        const b=document.createElement("div");

        b.className="borboleta";

        b.style.left=numero(-20,100)+"vw";

        b.style.top=numero(10,70)+"vh";

        b.style.animationDuration=
        numero(12,20)+"s";

        b.style.animationDelay=
        numero(0,6)+"s";

        borboletas.appendChild(b);

    }

}

// ==========================================
// PIRILAMPOS
// ==========================================

function criarPirilampos(){

    if(!pirilampos) return;

    pirilampos.innerHTML="";

    for(let i=0;i<CONFIG.quantidadePirilampos;i++){

        const p=document.createElement("div");

        p.className="pirilampo";

        p.style.left=numero(0,100)+"vw";

        p.style.top=numero(5,90)+"vh";

        p.style.animationDelay=
        numero(0,5)+"s";

        p.style.animationDuration=
        numero(3,8)+"s";

        pirilampos.appendChild(p);

    }

}

criarBorboletas();
criarPirilampos();


// ==========================================
// ALTERNA DIA E NOITE
// ==========================================

function mudarParaNoite(){

    noite=true;

    body.classList.add("noite");

}

function mudarParaDia(){

    noite=false;

    body.classList.remove("noite");

}

function alternarDiaNoite(){

    if(noite){

        mudarParaDia();

    }else{

        mudarParaNoite();

    }

}

// alterna automaticamente

setInterval(

    alternarDiaNoite,

    CONFIG.tempoDia

);


// ==========================================
// NASCER DO SOL
// ==========================================

function nascerSol(){

    sol.animate([

        {

            transform:
            "translateY(150px)",

            opacity:0

        },

        {

            transform:
            "translateY(0)",

            opacity:1

        }

    ],{

        duration:4000,

        fill:"forwards"

    });

}

// ==========================================
// NASCER DA LUA
// ==========================================

function nascerLua(){

    lua.animate([

        {

            transform:
            "translateY(150px)",

            opacity:0

        },

        {

            transform:
            "translateY(0)",

            opacity:1

        }

    ],{

        duration:4000,

        fill:"forwards"

    });

}

// ==========================================
// OBSERVADOR
// ==========================================

setInterval(()=>{

    if(noite){

        nascerLua();

    }else{

        nascerSol();

    }

},CONFIG.tempoDia);

// =====================================================
// SCRIPT.JS - PARTE 4
// Galeria de Fotos + Máquina de Escrever
// =====================================================

// ----------------------------
// EFEITO MÁQUINA DE ESCREVER
// ----------------------------

function escreverTexto(texto){

    frase.textContent="";

    let i=0;

    const efeito=setInterval(()=>{

        frase.textContent+=texto.charAt(i);

        i++;

        if(i>=texto.length){

            clearInterval(efeito);

        }

    },55);

}

// ----------------------------
// MOSTRAR FOTO
// ----------------------------

function mostrarFoto(){

    foto.style.opacity="0";
    frase.style.opacity="0";

    setTimeout(()=>{

        foto.src=fotos[indiceFoto];

        escreverTexto(frases[indiceFoto]);

        foto.onload=()=>{

            foto.style.opacity="1";
            frase.style.opacity="1";

        };

    },800);

}

// ----------------------------
// PRÓXIMA FOTO
// ----------------------------

function proximaFoto(){

    indiceFoto++;

    if(indiceFoto>=fotos.length){

        finalizarApresentacao();

        return;

    }

    mostrarFoto();

}

// ----------------------------
// INICIAR GALERIA
// ----------------------------

function iniciarGaleria(){

    indiceFoto=0;

    mostrarFoto();

    intervaloGaleria=setInterval(()=>{

        proximaFoto();

    },CONFIG.tempoFoto);

}

let intervaloGaleria;

// ----------------------------
// TRANSIÇÃO SUAVE
// ----------------------------

foto.style.transition="1.2s";
frase.style.transition=".8s";

// ----------------------------
// INICIAR AUTOMATICAMENTE
// ----------------------------

iniciarGaleria();

// =====================================================
// SCRIPT.JS - PARTE 5
// Final da Apresentação
// =====================================================

// ----------------------------
// FINALIZAR
// ----------------------------

function finalizarApresentacao(){

    clearInterval(intervaloGaleria);

    foto.style.opacity="0";
    frase.style.opacity="0";

    setTimeout(()=>{

        galeria.style.display="none";

        telaFinal.classList.add("ativo");

        criarCoracoes();

    },1500);

}

// ----------------------------
// CORAÇÕES
// ----------------------------

function criarCoracoes(){

    setInterval(()=>{

        const coracao=document.createElement("div");

        coracao.className="coracao";

        coracao.innerHTML="❤️";

        coracao.style.left=
        numero(0,100)+"vw";

        coracao.style.fontSize=
        numero(18,40)+"px";

        coracao.style.animationDuration=
        numero(5,9)+"s";

        coracoes.appendChild(coracao);

        setTimeout(()=>{

            coracao.remove();

        },9000);

    },350);

}

// ----------------------------
// MÚSICA
// ----------------------------

musica.volume=0.5;

// tenta iniciar após a primeira interação

document.body.addEventListener("click",()=>{

    if(!musicaLigada){

        musica.play().catch(()=>{});

        musicaLigada=true;

        btnMusica.textContent="⏸ Música";

    }

},{once:true});

// ----------------------------
// REINICIAR (opcional)
// ----------------------------

function reiniciar(){

    location.reload();

}

// ----------------------------
// PROJETO PRONTO
// ----------------------------

console.log("Presente carregado com sucesso ❤️");