import { AfterViewInit, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  CarroEletrico,
  ativarBusca,
  ativarCliqueNasLinhas,
  calcularTotal,
  lerCarrosDaTabela,
  mostrarResumo,
} from '../shared/carros';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-eletricos',
  styleUrl: './eletricos.css',
  templateUrl: './eletricos.html',
})
export class Eletricos implements AfterViewInit {

  // Roda depois que o HTML do componente já está na tela (antigo Js/eletricos.js)
  ngAfterViewInit(): void {
    this.iniciarPagina();
  }

  private iniciarPagina(): void {

    const tabelaEletricos = document.querySelector("main table") as HTMLTableElement;


    const carrosEletricos = lerCarrosDaTabela(tabelaEletricos, CarroEletrico);


    const resumoEletricos = mostrarResumo(tabelaEletricos, carrosEletricos, "Vendas de outubro (20 modelos)");


    const totalEletricos = calcularTotal(carrosEletricos);
    const totalTop3 = carrosEletricos[0].vendas + carrosEletricos[1].vendas + carrosEletricos[2].vendas;
    const percentualTop3 = (totalTop3 / totalEletricos) * 100;
    resumoEletricos.innerHTML += " Os 3 primeiros somam " + percentualTop3.toFixed(1).replace(".", ",") + "% das vendas do mês.";


    ativarCliqueNasLinhas(tabelaEletricos, carrosEletricos);
    ativarBusca(tabelaEletricos);
  }
}
