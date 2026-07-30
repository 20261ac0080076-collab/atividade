/* 
=========================================================
DOCUMENTAÇÃO DE DEPLOY E ARQUITETURA - AV1
Auditores: [Seu Nome] e [Nome do colega]

1. Como você usou o Polimorfismo na função iniciarRadar() para exibir informações diferentes sem precisar usar um monte de IFs na hora de escrever no HTML?

R: O polimorfismo foi utilizado ao criar objetos das classes VooComercial e VooCarga conforme o tipo recebido da API. Depois disso, o código chama apenas o método gerarRelatorio() para todos os objetos. Cada classe executa sua própria versão desse método automaticamente, exibindo informações diferentes sem precisar usar vários IFs na hora de montar o HTML.

2. O que a IA explicou sobre o perigo de expor API Keys no código Front-end? O que são Variáveis de Ambiente?

R: Deixar uma API Key no JavaScript é perigoso porque qualquer pessoa pode visualizar essa chave pelo navegador e utilizá-la de forma indevida. As Variáveis de Ambiente (.env) permitem guardar informações sensíveis fora do código-fonte. Em plataformas como Vercel e Netlify, essas chaves ficam armazenadas de forma segura no servidor e não aparecem no código publicado.
=========================================================
*/


// 1. AS CLASSES (Mãe e Filhas)

class Voo {
    constructor(codigo) {
        this.codigo = codigo;
    }

    gerarRelatorio() {
        return `Voo genérico ${this.codigo}`;
    }
}

class VooComercial extends Voo {
    constructor(codigo, passageiros) {
        super(codigo);
        this.passageiros = passageiros;
    }

    gerarRelatorio() {
        return `✈️ Comercial [${this.codigo}] - ${this.passageiros} vidas a bordo.`;
    }
}

class VooCarga extends Voo {
    constructor(codigo, cargaToneladas) {
        super(codigo);
        this.cargaToneladas = cargaToneladas;
    }

    gerarRelatorio() {
        return `📦 Cargueiro [${this.codigo}] - ${this.cargaToneladas}T de carga.`;
    }
}


// 2. Segurança
// API_KEY removida do código.


// 3. Dados da API

const dadosDaAPI = [
    { id: "G3-100", tipo: "comercial", qtd: 150 },
    { id: "AZ-999", tipo: "carga", qtd: 80 },
    { id: "LA-200", tipo: "comercial", qtd: 200 }
];


// 4. Radar corrigido

async function iniciarRadar() {

    console.log("Conectando ao satélite global de forma segura...");

    let painel = document.getElementById("telaPainel");
    painel.innerHTML = "";

    // Factory utilizando map()
    let voosProcessados = dadosDaAPI.map(dado => {

        if (dado.tipo === "comercial") {
            return new VooComercial(dado.id, dado.qtd);
        } else if (dado.tipo === "carga") {
            return new VooCarga(dado.id, dado.qtd);
        }

        return new Voo(dado.id);
    });

    voosProcessados.forEach(voo => {
        let div = document.createElement("div");
        div.innerHTML = `<h3>${voo.gerarRelatorio()}</h3>`;
        painel.appendChild(div);
    });

}

iniciarRadar();