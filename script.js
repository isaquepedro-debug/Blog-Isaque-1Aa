/* =========================================================
   LINKIN PARK — 2000's ROCK ARCHIVE
   JAVASCRIPT
   ========================================================= */


/* ================= REAÇÕES ================= */

const likeButtons = document.querySelectorAll(".like-button");
const dislikeButtons = document.querySelectorAll(".dislike-button");


/*
   Recupera os votos salvos no navegador.
   Caso não exista nada salvo, começa com um objeto vazio.
*/

let reactions = JSON.parse(
    localStorage.getItem("linkinParkReactions")
) || {};


/* ================= SALVAR ================= */

function saveReactions() {

    localStorage.setItem(
        "linkinParkReactions",
        JSON.stringify(reactions)
    );
}


/* ================= ATUALIZAR CONTADORES ================= */

function updateButtons() {

    likeButtons.forEach(button => {

        const id =
            button.dataset.album ||
            button.dataset.song;

        if (!id) return;

        const data = reactions[id] || {
            likes: 0,
            dislikes: 0,
            userVote: null
        };

        const number = button.querySelector("span");

        if (number) {
            number.textContent = data.likes;
        }

        /*
           Marca visualmente quando o usuário
           já escolheu Like.
        */

        if (data.userVote === "like") {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }

    });


    dislikeButtons.forEach(button => {

        const id =
            button.dataset.album ||
            button.dataset.song;

        if (!id) return;

        const data = reactions[id] || {
            likes: 0,
            dislikes: 0,
            userVote: null
        };

        const number = button.querySelector("span");

        if (number) {
            number.textContent = data.dislikes;
        }

        /*
           Marca visualmente quando o usuário
           já escolheu Deslike.
        */

        if (data.userVote === "dislike") {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }

    });
}


/* ================= LIKE ================= */

likeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const id =
            button.dataset.album ||
            button.dataset.song;

        if (!id) return;


        if (!reactions[id]) {

            reactions[id] = {
                likes: 0,
                dislikes: 0,
                userVote: null
            };

        }


        const data = reactions[id];


        /*
           Se já deu Like, remove o voto.
        */

        if (data.userVote === "like") {

            data.likes--;

            data.userVote = null;

        }


        /*
           Se tinha dado Deslike,
           remove o Deslike e adiciona Like.
        */

        else {

            if (data.userVote === "dislike") {
                data.dislikes--;
            }

            data.likes++;

            data.userVote = "like";

        }


        saveReactions();

        updateButtons();

    });

});


/* ================= DESLIKE ================= */

dislikeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const id =
            button.dataset.album ||
            button.dataset.song;

        if (!id) return;


        if (!reactions[id]) {

            reactions[id] = {
                likes: 0,
                dislikes: 0,
                userVote: null
            };

        }


        const data = reactions[id];


        /*
           Se já deu Deslike, remove o voto.
        */

        if (data.userVote === "dislike") {

            data.dislikes--;

            data.userVote = null;

        }


        /*
           Se tinha dado Like,
           remove o Like e adiciona Deslike.
        */

        else {

            if (data.userVote === "like") {
                data.likes--;
            }

            data.dislikes++;

            data.userVote = "dislike";

        }


        saveReactions();

        updateButtons();

    });

});


/* ================= EFEITO NOS BOTÕES ================= */

const style = document.createElement("style");

style.textContent = `

    .reaction-buttons button.active,
    .song-reaction button.active {

        transform: scale(1.05);

        background: #252525;

        font-weight: bold;

    }


    .reaction-buttons .like-button.active,
    .song-reaction .like-button.active {

        color: #4ade80;

        border-color: #15803d;

        box-shadow:
            0 0 10px rgba(21, 128, 61, 0.3);

    }


    .reaction-buttons .dislike-button.active,
    .song-reaction .dislike-button.active {

        color: #f87171;

        border-color: #991b1b;

        box-shadow:
            0 0 10px rgba(153, 27, 27, 0.3);

    }

`;


document.head.appendChild(style);


/* =========================================================
   EFEITO DE CLIQUE
   ========================================================= */

const allButtons = document.querySelectorAll("button");


allButtons.forEach(button => {

    button.addEventListener("mousedown", () => {

        button.style.transform = "scale(0.92)";

    });


    button.addEventListener("mouseup", () => {

        button.style.transform = "";

    });


    button.addEventListener("mouseleave", () => {

        button.style.transform = "";

    });

});


/* =========================================================
   ANIMAÇÃO DE ENTRADA DAS SEÇÕES
   ========================================================= */

const sections = document.querySelectorAll(".section");


const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.12
    }
);


sections.forEach(section => {

    observer.observe(section);

});


/* ================= CSS DA ANIMAÇÃO ================= */

const animationStyle = document.createElement("style");

animationStyle.textContent = `

    .section {

        opacity: 0;

        transform: translateY(35px);

        transition:
            opacity 0.7s ease,
            transform 0.7s ease;

    }


    .section.show {

        opacity: 1;

        transform: translateY(0);

    }

`;

document.head.appendChild(animationStyle);


/* =========================================================
   LOG DO SITE
   ========================================================= */

console.log(
    "LINKIN PARK // 2000's ROCK ARCHIVE"
);

console.log(
    "Website carregado com sucesso."
);


/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */

updateButtons();