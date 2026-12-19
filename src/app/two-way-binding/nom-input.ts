import { ChangeDetectionStrategy, Component, model } from '@angular/core';

@Component({
  selector: 'app-nom-input',
  template: `
    <label for="nom">Nom</label>
    <input id="nom" type="text" [value]="value()" (input)="updateValue($event)" />
  `,
  styles: `
    :host {
      display: grid;
      gap: 0.5rem;
    }

    input {
      box-sizing: border-box;
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #cbd5e1;
      border-radius: 0.5rem;
      font: inherit;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NomInput {
  // [(value)] is [value] + (valueChange); model() exposes this input/output pair.
  readonly value = model('');

  updateValue(event: Event): void {
    this.value.set((event.target as HTMLInputElement).value);
  }
}
