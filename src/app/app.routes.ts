import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { ArticleList } from './article-list/article-list';
import { ArticleComponent } from './article/article';


export const routes: Routes = [
    {path:"", redirectTo:"/articles", pathMatch:"full"},
    {path:"articles", component:ArticleList},
    {path:"article/:id", component:ArticleComponent},
    {path:"**", redirectTo:"/articles"}
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})

export class AppRoutingModule{}