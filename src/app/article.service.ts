import { Injectable } from '@angular/core';
import { Article } from './types';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  private articles: Article[] = [
    {
      id: 1,
      title: "Exploring the Alps",
      description: "A journey through the majestic mountains of the Alps.",
      datePosted: new Date(),
      thumbnail: "https://picsum.photos/seed/alps/536/354",
      imageUrl: "https://picsum.photos/seed/alps/536/354"
    },
    {
      id: 2,
      title: "The Art of Cooking",
      description: "Learn the secrets of culinary masters.",
      datePosted: new Date(),
      thumbnail: "https://picsum.photos/seed/cooking/536/354",
      imageUrl: "https://picsum.photos/seed/cooking/536/354"
    },
    {
      id: 3,
      title: "Urban Photography",
      description: "Capturing the soul of the city.",
      datePosted: new Date(),
      thumbnail: "https://picsum.photos/seed/urban/536/354",
      imageUrl: "https://picsum.photos/seed/urban/536/354"
    },
    {
      id: 4,
      title: "The Future of AI",
      description: "How artificial intelligence is shaping our world.",
      datePosted: new Date(),
      thumbnail: "https://picsum.photos/seed/ai/536/354",
      imageUrl: "https://picsum.photos/seed/ai/536/354"
    },
    {
      id: 5,
      title: "Deep Sea Diving",
      description: "Discovering the mysteries of the ocean.",
      datePosted: new Date(),
      thumbnail: "https://picsum.photos/seed/sea/536/354",
      imageUrl: "https://picsum.photos/seed/sea/536/354"
    },
    {
      id: 6,
      title: "Gardening for Beginners",
      description: "A guide to starting your own garden.",
      datePosted: new Date(),
      thumbnail: "https://picsum.photos/seed/gardening/536/354",
      imageUrl: "https://picsum.photos/seed/gardening/536/354"
    },
    {
      id: 7,
      title: "The World of Astronomy",
      description: "Exploring the cosmos and beyond.",
      datePosted: new Date(),
      thumbnail: "https://picsum.photos/seed/astronomy/536/354",
      imageUrl: "https://picsum.photos/seed/astronomy/536/354"
    },
    {
      id: 8,
      title: "Vintage Car Collection",
      description: "A look at classic automobiles.",
      datePosted: new Date(),
      thumbnail: "https://picsum.photos/seed/vintage/536/354",
      imageUrl: "https://picsum.photos/seed/vintage/536/354"
    },
    {
      id: 9,
      title: "Modern Architecture",
      description: "The evolution of building design.",
      datePosted: new Date(),
      thumbnail: "https://picsum.photos/seed/architecture/536/354",
      imageUrl: "https://picsum.photos/seed/architecture/536/354"
    },
    {
      id: 10,
      title: "The Joy of Painting",
      description: "Unleash your inner artist.",
      datePosted: new Date(),
      thumbnail: "https://picsum.photos/seed/painting/536/354",
      imageUrl: "https://picsum.photos/seed/painting/536/354"
    }
  ];

  getArticles(): Article[] {
    return this.articles;
  }

  getArticle(id: number): Article | undefined {
    return this.articles.find(a => a.id === id);
  }
}
