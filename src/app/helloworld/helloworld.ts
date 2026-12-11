import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-helloworld',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './helloworld.html',
  styleUrl: './helloworld.css'
})
export class Helloworld implements OnInit {
  host: any;
  ngOnInit(): void {
    this.iniciarPagina()
  }
  anoAtual = new Date().getFullYear();
  saudacao = '';

  

  private iniciarPagina(): void {
  
    // ---------- Variáveis e tipos de dados ----------
    const nomeSite = "AutoTotal";          // String
    const totalEmplacamentos = 2410505;    // Number
    const totalEletrificados = 436809;     // Number
    const temDadosDe2026 = true;           // Boolean
    const categorias = ["combustão", "híbridos", "elétricos"]; // Array
    const periodo = { inicio: "janeiro", fim: "outubro", ano: 2026 }; // Object

    // ---------- Saudação conforme o horário (if / else if / else) ----------
    const hora = new Date().getHours();
    let saudacao: string;

    if (hora < 12) {
      saudacao = "Bom dia";
    } else if (hora < 18) {
      saudacao = "Boa tarde";
    } else {
      saudacao = "Boa noite";
    }

    // mostrada no template (helloworld.html) logo abaixo do <h1>
    this.saudacao = saudacao + "! Bem-vindo ao " + nomeSite + ".";

    // ---------- Cálculo com operadores aritméticos ----------
    function calcularPercentual(parte: number, total: number): number {
      return (parte / total) * 100;
    }

    if (temDadosDe2026) {
      const percentual = calcularPercentual(totalEletrificados, totalEmplacamentos);
      const calculo = document.createElement("p");
      calculo.innerHTML = "<strong>Periodo:</strong> de " + periodo.inicio + " a "
        + periodo.fim + " de " + periodo.ano + ", os eletrificados foram "
        + percentual.toFixed(1).replace(".", ",") + "% dos emplacamentos. O catálogo tem "
        + categorias.length + " categorias.";

      // coloca o parágrafo na seção "Mercado atual" (2ª seção do main)
      const secaoMercado = document.querySelectorAll("main section")[1];
      secaoMercado.appendChild(calculo);
    }

    // ---------- Formulário "Receba novidades" ----------

    // switch case: sugere uma página conforme a categoria digitada
    function sugerirPagina(categoria: string): { texto: string; link: string } {
      switch (categoria) {
        case "combustão":
        case "combustao":
          return { texto: "Carros a combustão", link: "/combustao" };
        case "híbridos":
        case "hibridos":
        case "híbrido":
        case "hibrido":
          return { texto: "Carros híbridos", link: "/hibridos" };
        case "elétricos":
        case "eletricos":
        case "elétrico":
        case "eletrico":
          return { texto: "Carros elétricos", link: "/eletricos" };
        default:
          return { texto: "Ranking Geral", link: "/ranking-geral" };
      }
    }

    // ---------- Lista em memória (array de objetos) ----------
    // Ex.: listaCadastros = [{ nome: "Eduardo", email: "eduardo@email.com", categoria: "elétricos" }]
    const listaCadastros: { nome: string; email: string; categoria: string }[] = [];

    const formulario = document.querySelector("main form") as HTMLFormElement;
    const mensagem = document.createElement("p");
    formulario.appendChild(mensagem);

    // Lista <ul> onde os cadastros em memória são exibidos
    const tituloLista = document.createElement("h3");
    tituloLista.textContent = "Cadastros feitos nesta visita (0)";
    const listaHtml = document.createElement("ul");
    listaHtml.classList.add("lista-cadastros"); // classe de estilo adicionada pelo JS
    formulario.insertAdjacentElement("afterend", listaHtml);
    formulario.insertAdjacentElement("afterend", tituloLista);

    // Mostra uma mensagem trocando a classe de estilo (definida no CSS)
    function mostrarMensagem(texto: string, tipo: string): void {
      mensagem.classList.remove("msg-sucesso", "msg-erro");
      mensagem.classList.add(tipo);
      mensagem.textContent = texto;
    }

    // Desenha a lista na tela a partir do array em memória
    function atualizarLista(): void {
      listaHtml.innerHTML = "";

      listaCadastros.forEach(function (cadastro) {
        const item = document.createElement("li");
        item.textContent = cadastro.nome + " (" + cadastro.email + ") — prefere: " + cadastro.categoria;
        listaHtml.appendChild(item);
      });

      tituloLista.textContent = "Cadastros feitos nesta visita (" + listaCadastros.length + ")";
    }

    // Evento de envio do formulário
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault(); // não recarrega a página

      const nome = (document.getElementById("nome") as HTMLInputElement).value.trim();
      const email = (document.getElementById("email") as HTMLInputElement).value.trim();
      const categoria = (document.getElementById("categoria") as HTMLInputElement).value.trim().toLowerCase();

      // operadores lógicos e de comparação
      if (nome === "" || email === "") {
        mostrarMensagem("Preencha nome e e-mail.", "msg-erro");
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        mostrarMensagem("E-mail inválido. Exemplo: nome@exemplo.com", "msg-erro");
        return;
      }

      // guarda os valores digitados no array (memória)
      listaCadastros.push({
        nome: nome,
        email: email,
        categoria: categoria === "" ? "não informada" : categoria
      });
      atualizarLista();

      const sugestao = sugerirPagina(categoria);
      mostrarMensagem("Obrigado, " + nome + "! Cadastro feito. Sugestão para você: ", "msg-sucesso");

      const link = document.createElement("a");
      link.href = sugestao.link;
      link.textContent = sugestao.texto;
      mensagem.appendChild(link);

      formulario.reset();
    });
  }
}
