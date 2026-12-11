import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Eletricos } from './eletricos';

describe('Eletricos', () => {
  let component: Eletricos;
  let fixture: ComponentFixture<Eletricos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Eletricos],
    }).compileComponents();

    fixture = TestBed.createComponent(Eletricos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
