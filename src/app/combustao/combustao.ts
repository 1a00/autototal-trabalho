import { AfterViewInit, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  CarroCombustao,
  ativarBusca,
  ativarCliqueNasLinhas,
  contarAcimaDe,
  lerCarrosDaTabela,
  mostrarResumo,
} from '../shared/carros';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-combustao',
  styleUrl: './combustao.css',
  templateUrl: './combustao.html',
})
export class Combustao implements AfterViewInit {

  // Roda depois que o HTML do componente já está na tela (antigo Js/combustao.js)
  ngAfterViewInit(): void {
    this.iniciarPagina();
  }

  private iniciarPagina(): void {

    const tabelaCombustao = document.querySelector("main table") as HTMLTableElement;


    const carrosCombustao = lerCarrosDaTabela(tabelaCombustao, CarroCombustao);


    const resumoCombustao = mostrarResumo(tabelaCombustao, carrosCombustao, "Vendas de outubro (20 modelos)");

    const acimaDe5mil = contarAcimaDe(carrosCombustao, 5000);
    resumoCombustao.innerHTML += " Modelos com mais de 5.000 vendas no mês: " + acimaDe5mil + ".";

    // Eventos
    ativarCliqueNasLinhas(tabelaCombustao, carrosCombustao);
    ativarBusca(tabelaCombustao);
  }
}
