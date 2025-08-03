import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [{ path: 'home', loadChildren: () => import('./features/home/home-module').then(m => m.HomeModule) }, { path: 'about', loadChildren: () => import('./features/about/about-module').then(m => m.AboutModule) }, { path: 'portfolio', loadChildren: () => import('./features/portfolio/portfolio-module').then(m => m.PortfolioModule) }];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
