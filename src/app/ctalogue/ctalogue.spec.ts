import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ctalogue } from './ctalogue';

describe('Ctalogue', () => {
  let component: Ctalogue;
  let fixture: ComponentFixture<Ctalogue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ctalogue],
    }).compileComponents();

    fixture = TestBed.createComponent(Ctalogue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
