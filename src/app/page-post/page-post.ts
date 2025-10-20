import { NgFor, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { PostsService } from '../posts-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-page-post',
  imports: [NgIf,NgFor],
  templateUrl: './page-post.html',
  styleUrl: './page-post.css'
})
export class PagePost {
  private postService = inject(PostsService)
  private route = inject(ActivatedRoute);

  userId = Number(this.route.snapshot.paramMap.get('userId'));

  post = this.userId ?
}
