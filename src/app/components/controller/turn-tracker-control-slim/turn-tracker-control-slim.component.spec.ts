import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { TurnTrackerControlSlimComponent } from './turn-tracker-control-slim.component';

describe('TurnTrackerControlSlimComponent', () => {
  let component: TurnTrackerControlSlimComponent;
  let fixture: ComponentFixture<TurnTrackerControlSlimComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TurnTrackerControlSlimComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TurnTrackerControlSlimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
