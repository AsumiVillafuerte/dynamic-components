import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dumb2 } from './dumb2';

describe('Dumb2', () => {
  let component: Dumb2;
  let fixture: ComponentFixture<Dumb2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dumb2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dumb2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
