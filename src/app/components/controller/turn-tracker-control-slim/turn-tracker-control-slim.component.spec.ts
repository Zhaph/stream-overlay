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

  it('recovers recurring pilot force and charge and upgrade charges on turn increment', () => {
    component.options = {
      turnNumber: 1,
      turnNumberMax: 6
    } as any;
    component.players = [{
      ships: [{
        force: 0,
        forceMax: 3,
        forceRecurring: true,
        forceRecurringAmount: 2,
        charge: 0,
        chargeMax: 2,
        chargeRecurring: true,
        chargeRecurringAmount: 1,
        upgrades: [{
          charges: 0,
          maxCharges: 3,
          chargeRecurring: true,
          chargeRecurringAmount: 2
        }]
      }]
    }];

    component.incrementTurnNumber();

    const ship = component.players[0].ships[0];
    expect(component.options.turnNumber).toBe(2);
    expect(ship.force).toBe(2);
    expect(ship.forceAvailable).toBe(2);
    expect(ship.charge).toBe(1);
    expect(ship.chargeAvailable).toBe(1);
    expect(ship.upgrades[0].charges).toBe(2);
  });

  it('does not recover one-shot or exceed maximum charges', () => {
    component.options = {
      turnNumber: 1,
      turnNumberMax: 6
    } as any;
    component.players = [{
      ships: [{
        force: 3,
        forceMax: 3,
        forceRecurring: false,
        forceRecurringAmount: 1,
        charge: 1,
        chargeMax: 2,
        chargeRecurring: true,
        chargeRecurringAmount: 3,
        upgrades: [{
          charges: 1,
          maxCharges: 1,
          chargeRecurring: true,
          chargeRecurringAmount: 1
        }]
      }]
    }];

    component.incrementTurnNumber();

    const ship = component.players[0].ships[0];
    expect(ship.force).toBe(3);
    expect(ship.charge).toBe(2);
    expect(ship.upgrades[0].charges).toBe(1);
  });
});
