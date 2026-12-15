import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaybackPlayerListComponent } from './playback-player-list.component';

describe('PlaybackPlayerListComponent', () => {
  let component: PlaybackPlayerListComponent;
  let fixture: ComponentFixture<PlaybackPlayerListComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PlaybackPlayerListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PlaybackPlayerListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
