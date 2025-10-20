import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagePost } from './page-post';

describe('PagePost', () => {
  let component: PagePost;
  let fixture: ComponentFixture<PagePost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagePost]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PagePost);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
