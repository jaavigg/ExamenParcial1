import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lapso } from './lapso';

describe('Lapso', () => {
  let component: Lapso;
  let fixture: ComponentFixture<Lapso>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lapso]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lapso);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
