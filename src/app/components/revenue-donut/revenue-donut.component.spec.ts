import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevenueDonutComponent } from './revenue-donut.component';

describe('RevenueDonutComponent', () => {
  let component: RevenueDonutComponent;
  let fixture: ComponentFixture<RevenueDonutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RevenueDonutComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RevenueDonutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
