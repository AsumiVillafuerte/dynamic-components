import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dumb3 } from './dumb3';

describe('Dumb3', () => {
  let component: Dumb3;
  let fixture: ComponentFixture<Dumb3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dumb3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dumb3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
