import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  Carro,
  ativarBusca,
  ativarCliqueNasLinhas,
  lerCarrosDaTabela,
  mostrarResumo,
} from '../shared/carros';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-ranking-geral',
  styleUrl: './ranking-geral.css',
  templateUrl: './ranking-geral.html',
})
export class RankingGeral implements AfterViewInit, OnDestroy {

  // Instância do carrossel do Bootstrap (bootstrap.bundle carregado no index.html)
  private carrossel: { dispose(): void } | null = null;

  // Roda depois que o HTML do componente já está na tela (antigo Js/ranking-geral.js)
  ngAfterViewInit(): void {
    this.iniciarCarrossel();
    this.iniciarPagina();
  }

  ngOnDestroy(): void {
    // para o giro automático do carrossel ao sair da página
    this.carrossel?.dispose();
  }

  // No HTML puro o data-bs-ride="carousel" era lido quando a página carregava.
  // No Angular a página é montada depois, então o carrossel é iniciado aqui.
  private iniciarCarrossel(): void {
    const bootstrap = (window as any).bootstrap;
    const elemento = document.getElementById("carrosselTop5");
    if (bootstrap && elemento) {
      this.carrossel = bootstrap.Carousel.getOrCreateInstance(elemento);
    }
  }

  // =====================================================
  // página "Ranking Geral" (Top 50)
  // Usa as classes e funções de shared/carros.ts
  // =====================================================
  private iniciarPagina(): void {

    const tabelaRanking = document.querySelector("main table") as HTMLTableElement;

    // O ranking mistura todos os tipos, então usa a classe base Carro
    const carrosRanking = lerCarrosDaTabela(tabelaRanking, Carro);

    // Só entram nos cálculos as linhas com dados (as linhas "n/d" viram 0 vendas)
    const carrosComDados: Carro[] = [];
    for (const carro of carrosRanking) {
      if (carro.vendas > 0) {
        carrosComDados.push(carro);
      }
    }

    // Resumo calculado com JavaScript
    const resumoRanking = mostrarResumo(tabelaRanking, carrosComDados,
      "Acumulado de janeiro a outubro (" + carrosComDados.length + " modelos com dados)");

    // ---------- Objeto: quantos modelos cada marca tem no Top 50 ----------
    const modelosPorMarca: { [marca: string]: number } = {}; // Object

    for (const carro of carrosComDados) {
      const marca = carro.modelo.split(" ")[0]; // primeira palavra = marca
      if (modelosPorMarca[marca]) {
        modelosPorMarca[marca]++;
      } else {
        modelosPorMarca[marca] = 1;
      }
    }

    let marcaLider = "";
    let maiorQuantidade = 0;
    for (const marca in modelosPorMarca) {
      if (modelosPorMarca[marca] > maiorQuantidade) {
        maiorQuantidade = modelosPorMarca[marca];
        marcaLider = marca;
      }
    }

    resumoRanking.innerHTML += " Marca com mais modelos no Top 50: " + marcaLider
      + " (" + maiorQuantidade + " modelos).";

    // Eventos
    ativarCliqueNasLinhas(tabelaRanking, carrosRanking);
    ativarBusca(tabelaRanking);
  }
}
