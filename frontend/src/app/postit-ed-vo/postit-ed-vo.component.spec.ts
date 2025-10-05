import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostitEdVoComponent } from './postit-ed-vo.component';

describe('PostitEdVoComponent', () => {
  let component: PostitEdVoComponent;
  let fixture: ComponentFixture<PostitEdVoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PostitEdVoComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PostitEdVoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
