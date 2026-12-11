import { AfterViewInit, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  CarroHibrido,
  ativarBusca,
  ativarCliqueNasLinhas,
  contarAcimaDe,
  lerCarrosDaTabela,
  mostrarResumo,
} from '../shared/carros';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-hibridos',
  styleUrl: './hibridos.css',
  templateUrl: './hibridos.html',
})
export class Hibridos implements AfterViewInit {

  // Roda depois que o HTML do componente já está na tela (antigo Js/hibridos.js)
  ngAfterViewInit(): void {
    this.iniciarPagina();
  }

  // =====================================================
  // página "Carros híbridos"
  // Usa as classes e funções de shared/carros.ts
  // =====================================================
  private iniciarPagina(): void {

    // O primeiro <table> do <main> é o ranking (o segundo é "Tipos de híbridos")
    const tabelaHibridos = document.querySelector("main table") as HTMLTableElement;

    // Cria um objeto CarroHibrido para cada linha da tabela
    const carrosHibridos = lerCarrosDaTabela(tabelaHibridos, CarroHibrido);

    // Resumo calculado com JavaScript
    const resumoHibridos = mostrarResumo(tabelaHibridos, carrosHibridos, "Vendas de outubro (20 modelos)");

    const acimaDe1mil = contarAcimaDe(carrosHibridos, 1000);
    resumoHibridos.innerHTML += " Modelos com mais de 1.000 vendas no mês: " + acimaDe1mil + ".";

    // Eventos da tabela
    ativarCliqueNasLinhas(tabelaHibridos, carrosHibridos);
    ativarBusca(tabelaHibridos);

    // ---------- Formulário "Receba novidades" ----------
    const formNovidades = document.querySelector("main form") as HTMLFormElement;
    const avisoEmail = document.createElement("p");
    formNovidades.appendChild(avisoEmail);

    formNovidades.addEventListener("submit", function (evento) {
      evento.preventDefault(); // não recarrega a página

      const email = (document.getElementById("email") as HTMLInputElement).value.trim();

      // Estrutura condicional if / else if / else
      if (email === "") {
        avisoEmail.textContent = "Digite seu e-mail.";
        avisoEmail.style.color = "red";
      } else if (!email.includes("@") || !email.includes(".")) {
        avisoEmail.textContent = "E-mail inválido. Exemplo: nome@exemplo.com";
        avisoEmail.style.color = "red";
      } else {
        avisoEmail.textContent = "Pronto! " + email + " vai receber as novidades sobre híbridos.";
        avisoEmail.style.color = "green";
        formNovidades.reset();
      }
    });
  }
}
