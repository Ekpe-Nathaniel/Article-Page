import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Article } from '../types';
import { ArticleService } from '../article.service';


@Component({
  selector: 'app-article',
  imports: [CommonModule, RouterModule],
  templateUrl: './article.html',
  styleUrl: './article.css',
})
export class ArticleComponent implements OnInit {
  article: Article | undefined;

  constructor (private route: ActivatedRoute, private articleService: ArticleService){}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam)
    {
      const id = +idParam;
      this.article = this.articleService.getArticle(id);
    }
  }
}
