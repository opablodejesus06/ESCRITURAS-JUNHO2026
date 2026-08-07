/*==========================================================
DASHBOARD ESCRITURAS
==========================================================*/

/*==========================================================
GRÁFICO DE BARRAS
==========================================================*/

const graficoBarra = document.getElementById("graficoCartorio");

new Chart(graficoBarra,{

    type:"bar",

    data:{

        labels:[

            "1º Ofício",
            "2º Ofício",
            "3º Ofício",
            "Diversos"

        ],

        datasets:[{

            label:"Quantidade de Escrituras",

            data:[15,5,24,4],

            backgroundColor:[

                "#2F80ED",
                "#00B894",
                "#EB5757",
                "#F2C94C"

            ],

            borderRadius:10,

            borderSkipped:false,

            maxBarThickness:70

        }]

    },

    options:{

        responsive:true,

        maintainAspectRatio:false,

        plugins:{

            legend:{
                display:false
            }

        },

        animation:{

            duration:1800

        },

        scales:{

            y:{

                beginAtZero:true,

                ticks:{

                    stepSize:5

                },

                grid:{

                    color:"#e8edf3"

                }

            },

            x:{

                grid:{

                    display:false

                }

            }

        }

    }

});


/*==========================================================
GRÁFICO DE PIZZA
==========================================================*/

const graficoPizza = document.getElementById("graficoPizza");

new Chart(graficoPizza,{

    type:"doughnut",

    data:{

        labels:[

            "1º Ofício",
            "2º Ofício",
            "3º Ofício",
            "Diversos"

        ],

        datasets:[{

            data:[15,5,24,4],

            backgroundColor:[

                "#2F80ED",
                "#00B894",
                "#EB5757",
                "#F2C94C"

            ],

            borderWidth:0

        }]

    },

    options:{

        responsive:true,

        maintainAspectRatio:false,

        cutout:"68%",

        plugins:{

            legend:{

                position:"bottom",

                labels:{

                    usePointStyle:true,

                    padding:20

                }

            }

        },

        animation:{

            duration:1800

        }

    }

});


/*==========================================================
PESQUISA
==========================================================*/

const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("keyup",function(){

    const valor = this.value.toLowerCase();

    const linhas = document.querySelectorAll("#tabelaEscrituras tbody tr");

    linhas.forEach(function(linha){

        const texto = linha.textContent.toLowerCase();

        linha.style.display = texto.includes(valor)

            ? ""

            : "none";

    });

});


/*==========================================================
ANIMAÇÃO DOS CARDS
==========================================================*/

document.querySelectorAll(".card h2").forEach(function(card){

    const numero = parseInt(card.textContent);

    if(isNaN(numero)) return;

    let atual = 0;

    const incremento = Math.max(1,Math.ceil(numero/40));

    const intervalo = setInterval(function(){

        atual += incremento;

        if(atual >= numero){

            atual = numero;

            clearInterval(intervalo);

        }

        card.textContent = atual;

    },25);

});


/*==========================================================
ANIMAÇÃO AO ROLAR
==========================================================*/

const elementos = document.querySelectorAll(

    ".card,.info,.grafico-card,.tabela-card"

);

const observer = new IntersectionObserver(function(entries){

    entries.forEach(function(entry){

        if(entry.isIntersecting){

            entry.target.classList.add("mostrar");

        }

    });

},{

    threshold:.15

});

elementos.forEach(function(el){

    observer.observe(el);

});


/*==========================================================
DESTACAR LINHA
==========================================================*/

document.querySelectorAll("#tabelaEscrituras tbody tr").forEach(function(linha){

    linha.addEventListener("click",function(){

        document.querySelectorAll("#tabelaEscrituras tbody tr").forEach(function(item){

            item.classList.remove("ativo");

        });

        this.classList.add("ativo");

    });

});