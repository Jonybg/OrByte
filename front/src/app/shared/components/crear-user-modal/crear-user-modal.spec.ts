import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearUserModal } from './crear-user-modal';

describe('CrearUserModal', () => {
  let component: CrearUserModal;
  let fixture: ComponentFixture<CrearUserModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearUserModal],
    }).compileComponents();

    fixture = TestBed.createComponent(CrearUserModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
