import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Article } from '../types';
import { RouterModule } from '@angular/router';
import { ArticleService } from '../article.service';

@Component({
  selector: 'app-article-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './article-list.html',
  styleUrl: './article-list.css',
})
export class ArticleList implements OnInit {
  articles : Article[] = [];

  constructor(private articleService: ArticleService) {}

  ngOnInit(): void
  {
    this.articles = this.articleService.getArticles();
  }
}
