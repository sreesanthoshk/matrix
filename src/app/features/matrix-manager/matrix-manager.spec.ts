import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatrixManager } from './matrix-manager';

describe('MatrixManager', () => {
  let component: MatrixManager;
  let fixture: ComponentFixture<MatrixManager>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatrixManager],
    }).compileComponents();

    fixture = TestBed.createComponent(MatrixManager);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
