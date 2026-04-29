import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarAfterLogin } from './navbar-after-login';

describe('NavbarAfterLogin', () => {
  let component: NavbarAfterLogin;
  let fixture: ComponentFixture<NavbarAfterLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarAfterLogin],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarAfterLogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
