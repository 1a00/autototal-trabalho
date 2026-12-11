import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Combustao } from './combustao';

describe('Combustao', () => {
  let component: Combustao;
  let fixture: ComponentFixture<Combustao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Combustao],
    }).compileComponents();

    fixture = TestBed.createComponent(Combustao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
