import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuideVisasComponent } from './guide-visas.component';

describe('GuideVisasComponent', () => {
  let component: GuideVisasComponent;
  let fixture: ComponentFixture<GuideVisasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GuideVisasComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GuideVisasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
