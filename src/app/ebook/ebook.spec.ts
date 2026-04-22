import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EbookComponent } from './ebook';

describe('EbookComponent', () => {
  let component: EbookComponent;
  let fixture: ComponentFixture<EbookComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EbookComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EbookComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
