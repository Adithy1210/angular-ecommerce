import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingleViewlist } from './single-viewlist';

describe('SingleViewlist', () => {
  let component: SingleViewlist;
  let fixture: ComponentFixture<SingleViewlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingleViewlist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SingleViewlist);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Add this line
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
