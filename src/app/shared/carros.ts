// =====================================================
// carros.ts — classes e funções compartilhadas (antigo Js/carros.js)
// Usado pelas páginas Combustão, Híbridos, Elétricos e Ranking Geral
// =====================================================

export class Carro {

    #vendas: number;
    posicao: string;
    modelo: string;

    constructor(posicao: string, modelo: string, vendas: number) {
        this.posicao = posicao; // String
        this.modelo = modelo;   // String
        this.#vendas = vendas;  // Number
    }

    get vendas(): number {
        return this.#vendas;
    }

    getTipo(): string {
        return "Veículo";
    }

    descricao(): string {
        return this.posicao + " " + this.modelo + " (" + this.getTipo() + ") — "
            + formatarNumero(this.#vendas) + " unidades";
    }
}


export class CarroCombustao extends Carro {
    override getTipo(): string {
        return "Combustão";
    }

    override descricao(): string {
        return super.descricao() + ". Abastece em qualquer posto de combustível.";
    }
}

export class CarroHibrido extends Carro {
    override getTipo(): string {
        return "Híbrido";
    }

    override descricao(): string {
        return super.descricao() + ". Combina motor elétrico e motor a combustão.";
    }
}

export class CarroEletrico extends Carro {
    override getTipo(): string {
        return "Elétrico";
    }

    override descricao(): string {
        return super.descricao() + ". Não emite gases pelo escapamento.";
    }
}

// Tipo de "classe de carro" aceita por lerCarrosDaTabela
export type ClasseDeCarro = new (posicao: string, modelo: string, vendas: number) => Carro;

// ---------- Funções utilitárias ----------

export function converterNumero(texto: string): number {
    const numero = parseInt(texto.replace(/\./g, ""), 10);
    if (isNaN(numero)) {
        return 0;
    }
    return numero;
}


export function formatarNumero(numero: number): string {
    return numero.toLocaleString("pt-BR");
}

// Lê as linhas da tabela (DOM) e cria um array de objetos da classe informada
export function lerCarrosDaTabela(tabela: HTMLTableElement, ClasseCarro: ClasseDeCarro): Carro[] {
    const carros: Carro[] = []; // Array
    const linhas = tabela.querySelectorAll("tbody tr");

    for (let i = 0; i < linhas.length; i++) {
        const celulas = linhas[i].querySelectorAll("td");
        const posicao = celulas[0].textContent ?? "";
        const modelo = celulas[1].textContent ?? "";
        const vendas = converterNumero(celulas[2].textContent ?? "");
        carros.push(new ClasseCarro(posicao, modelo, vendas));
    }

    return carros;
}


export function calcularTotal(carros: Carro[]): number {
    let total = 0;
    for (const carro of carros) {
        total += carro.vendas;
    }
    return total;
}

export function contarAcimaDe(carros: Carro[], limite: number): number {
    let quantidade = 0;
    for (const carro of carros) {
        if (carro.vendas > limite) {
            quantidade++;
        }
    }
    return quantidade;
}

export function mostrarResumo(tabela: HTMLTableElement, carros: Carro[], titulo: string): HTMLParagraphElement {
    const total = calcularTotal(carros);
    const media = total / carros.length;
    const lider = carros[0];

    const resumo = document.createElement("p");
    resumo.innerHTML = "<strong>" + titulo + ":</strong> total de " + formatarNumero(total)
        + " unidades, média de " + formatarNumero(Math.round(media))
        + " por modelo. Líder: " + lider.modelo + ".";

    tabela.insertAdjacentElement("afterend", resumo);
    return resumo;
}

export function ativarCliqueNasLinhas(tabela: HTMLTableElement, carros: Carro[]): void {
    const linhas = tabela.querySelectorAll<HTMLTableRowElement>("tbody tr");

    const detalhe = document.createElement("p");
    detalhe.textContent = "Clique em uma linha da tabela para ver os detalhes do modelo.";
    tabela.insertAdjacentElement("beforebegin", detalhe);

    linhas.forEach(function (linha, indice) {
        linha.style.cursor = "pointer";

        linha.addEventListener("click", function () {
            // tira a classe de destaque de todas as linhas
            linhas.forEach(function (outraLinha) {
                outraLinha.classList.remove("linha-selecionada");
            });
            // adiciona a classe de estilo (definida no CSS) na linha clicada
            linha.classList.add("linha-selecionada");
            detalhe.textContent = carros[indice].descricao();
        });
    });
}

// Evento de digitação: a busca do menu filtra os modelos da tabela
export function ativarBusca(tabela: HTMLTableElement | null): void {
    const formulario = document.querySelector<HTMLFormElement>('form[role="search"]');
    if (!formulario || !tabela) {
        return;
    }

    const campo = formulario.querySelector("input") as HTMLInputElement;
    campo.placeholder = "Buscar modelo";
    const linhas = tabela.querySelectorAll<HTMLTableRowElement>("tbody tr");

    function filtrar(): void {
        const termo = campo.value.trim().toLowerCase();

        linhas.forEach(function (linha) {
            const modelo = (linha.cells[1].textContent ?? "").toLowerCase();
            // operador lógico || : mostra tudo se a busca estiver vazia
            if (termo === "" || modelo.includes(termo)) {
                linha.style.display = "";
            } else {
                linha.style.display = "none";
            }
        });
    }

    campo.addEventListener("input", filtrar);

    // impede o envio do formulário (que recarregaria a página)
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        filtrar();
    });
}
