import { Routes } from '@angular/router';
import { Helloworld } from './helloworld/helloworld';
import { Combustao } from './combustao/combustao';
import { Hibridos } from './hibridos/hibridos';
import { Eletricos } from './eletricos/eletricos';
import { RankingGeral } from './ranking-geral/ranking-geral';
import { Links } from './links/links';

export const routes: Routes = [
  { path: '', component: Helloworld },
  { path: 'combustao', component: Combustao },
  { path: 'hibridos', component: Hibridos },
  { path: 'eletricos', component: Eletricos },
  { path: 'ranking-geral', component: RankingGeral },
  { path: 'links', component: Links },
  { path: '**', redirectTo: '' }
];
