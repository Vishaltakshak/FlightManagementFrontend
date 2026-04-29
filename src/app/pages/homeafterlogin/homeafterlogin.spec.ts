import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Homeafterlogin } from './homeafterlogin';

describe('Homeafterlogin', () => {
  let component: Homeafterlogin;
  let fixture: ComponentFixture<Homeafterlogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Homeafterlogin],
    }).compileComponents();

    fixture = TestBed.createComponent(Homeafterlogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
