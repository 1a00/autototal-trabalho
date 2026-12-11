import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Hibridos } from './hibridos';

describe('Hibridos', () => {
  let component: Hibridos;
  let fixture: ComponentFixture<Hibridos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hibridos],
    }).compileComponents();

    fixture = TestBed.createComponent(Hibridos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
