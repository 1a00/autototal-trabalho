import { AfterViewInit, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

// Formato de cada fonte da lista
interface Referencia {
  titulo: string;
  url: string;
  descricao: string;
}

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-links',
  styleUrl: './links.css',
  templateUrl: './links.html',
})
export class Links implements AfterViewInit {

  // Roda depois que o HTML do componente já está na tela (antigo Js/links.js)
  ngAfterViewInit(): void {
    this.iniciarPagina();
  }

  // =====================================================
  // página "Links"
  // A lista é um array de objetos; o código monta o HTML a partir dele.
  // =====================================================
  private iniciarPagina(): void {

    // ---------- Array de objetos com as fontes dos dados de vendas ----------
    const listaReferencias: Referencia[] = [
      { titulo: "Carrolens — ranking Fenabrave acumulado de 2026", url: "https://carrolens.com.br/rankings/2026", descricao: "Top 50 acumulado de janeiro a outubro. Usado no Ranking Geral e no acumulado das tabelas." },
      { titulo: "Carrolens — ranking Fenabrave de outubro de 2026", url: "https://carrolens.com.br/rankings?period=10-2026&segment=automoveis&type=monthly", descricao: "Ranking mensal de outubro. Usado na página Combustão." },
      { titulo: "Fenabrave — relatório dos mais vendidos", url: "https://www.fenabrave.org.br/relatorios/rel_MaisVendidos.asp", descricao: "Fonte oficial dos emplacamentos." },
      { titulo: "Mundo do Automóvel para PCD — elétricos mais vendidos em outubro de 2026", url: "https://mundodoautomovelparapcd.com.br/carros-eletricos-mais-vendidos-em-outubro-de-2026/", descricao: "Top 20 de elétricos de outubro. Usado na página Elétricos." },
      { titulo: "Mundo do Automóvel para PCD — híbridos mais vendidos em outubro de 2026", url: "https://mundodoautomovelparapcd.com.br/carros-hibridos-mais-vendidos-em-outubro-de-2026/", descricao: "Top 20 de híbridos de outubro. Usado na página Híbridos." },
      { titulo: "Grupo Sentinela / Autoesporte — eletrificados de outubro de 2026 (ABVE)", url: "https://www.gruposentinela.com.br/os-carros-eletricos-e-hibridos-mais-vendidos-do-brasil-em-outubro-de-2026/", descricao: "Totais de eletrificados no mês e no ano. Usado na página inicial." }
    ];

    // ---------- Elementos da página (DOM) ----------
    const areaLista = document.getElementById("lista-referencias") as HTMLUListElement;
    const contador = document.getElementById("contador") as HTMLParagraphElement;

    let textoBusca = ""; // muda quando o usuário digita na busca

    // ---------- Funções ----------

    // Cria o cartão (<li>) de uma referência
    function criarCartao(referencia: Referencia): HTMLLIElement {
      const item = document.createElement("li");
      item.classList.add("card-referencia"); // classe de estilo adicionada pelo JS (estilo no styles.css)

      const titulo = document.createElement("h3");
      const link = document.createElement("a");
      link.href = referencia.url;
      link.target = "_blank";
      link.textContent = referencia.titulo;
      titulo.appendChild(link);

      const descricao = document.createElement("p");
      descricao.textContent = referencia.descricao;

      item.appendChild(titulo);
      item.appendChild(descricao);
      return item;
    }

    // Desenha a lista na tela, aplicando a busca
    function mostrarReferencias(): void {
      areaLista.innerHTML = "";
      let quantidade = 0;

      for (const referencia of listaReferencias) {
        const texto = (referencia.titulo + " " + referencia.descricao).toLowerCase();

        if (texto.includes(textoBusca)) {
          areaLista.appendChild(criarCartao(referencia));
          quantidade++;
        }
      }

      contador.textContent = "Mostrando " + quantidade + " de " + listaReferencias.length + " fontes.";
    }

    // Busca do menu: filtra os links enquanto o usuário digita
    const formularioBusca = document.querySelector('form[role="search"]') as HTMLFormElement;
    const campoBusca = formularioBusca.querySelector("input") as HTMLInputElement;
    campoBusca.placeholder = "Buscar fonte";

    campoBusca.addEventListener("input", function () {
      textoBusca = campoBusca.value.trim().toLowerCase();
      mostrarReferencias();
    });

    formularioBusca.addEventListener("submit", function (evento) {
      evento.preventDefault();
    });

    // ---------- Início ----------
    mostrarReferencias();
  }
}
