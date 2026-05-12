import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Citamedica } from './citamedica';

describe('Citamedica', () => {
  let component: Citamedica;
  let fixture: ComponentFixture<Citamedica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Citamedica],
    }).compileComponents();

    fixture = TestBed.createComponent(Citamedica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
