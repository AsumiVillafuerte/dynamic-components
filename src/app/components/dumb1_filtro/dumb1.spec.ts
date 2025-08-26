import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Dumb1 } from './dumb1';

describe('Dumb1Component', () => {
  let component: Dumb1;
  let fixture: ComponentFixture<Dumb1>;

beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dumb1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dumb1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
