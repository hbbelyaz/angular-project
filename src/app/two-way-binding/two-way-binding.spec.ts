import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TwoWayBinding } from './two-way-binding';

describe('TwoWayBinding', () => {
  let fixture: ComponentFixture<TwoWayBinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TwoWayBinding],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TwoWayBinding);
    await fixture.whenStable();
  });

  it('synchronizes both fields and displays the submitted values without navigation', async () => {
    fixture.detectChanges();

    const email = fixture.nativeElement.querySelector('#email') as HTMLInputElement;
    const nom = fixture.nativeElement.querySelector('#nom') as HTMLInputElement;
    email.value = 'lea@example.com';
    email.dispatchEvent(new Event('input'));
    nom.value = 'Léa';
    nom.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.live-values').textContent).toContain(
      'lea@example.com',
    );
    expect(fixture.nativeElement.querySelector('.live-values').textContent).toContain('Léa');

    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.submission').textContent).toContain('Léa');
    expect(fixture.nativeElement.querySelector('.submission').textContent).toContain(
      'lea@example.com',
    );
  });
});
