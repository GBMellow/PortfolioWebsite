import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SiteSwitcher } from './site-switcher';

describe('SiteSwitcher', () => {
  let component: SiteSwitcher;
  let fixture: ComponentFixture<SiteSwitcher>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SiteSwitcher]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SiteSwitcher);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
