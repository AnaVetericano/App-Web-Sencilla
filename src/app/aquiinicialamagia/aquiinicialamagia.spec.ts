import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Aquiinicialamagia } from './aquiinicialamagia';

describe('Aquiinicialamagia', () => {
  let component: Aquiinicialamagia;
  let fixture: ComponentFixture<Aquiinicialamagia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aquiinicialamagia],
    }).compileComponents();

    fixture = TestBed.createComponent(Aquiinicialamagia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
