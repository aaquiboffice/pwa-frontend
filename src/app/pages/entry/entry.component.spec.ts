import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EntryComponent } from './entry.component';

describe('EntryComponent', () => {
  let fixture: ComponentFixture<EntryComponent>;
  beforeEach(async () => { await TestBed.configureTestingModule({ imports: [EntryComponent] }).compileComponents(); fixture = TestBed.createComponent(EntryComponent); });
  it('creates the component', () => { expect(fixture.componentInstance).toBeTruthy(); });
});
