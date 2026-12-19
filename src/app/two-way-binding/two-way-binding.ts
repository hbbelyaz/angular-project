import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from '../header/header';
import { NomInput } from './nom-input';

@Component({
  selector: 'app-two-way-binding',
  imports: [FormsModule, Header, NomInput],
  templateUrl: './two-way-binding.html',
  styleUrl: './two-way-binding.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TwoWayBinding {
  readonly email = signal('');
  readonly nom = signal('');
  readonly submitted = signal<{ nom: string; email: string } | null>(null);

  submit(): void {
    this.submitted.set({ nom: this.nom(), email: this.email() });
  }
}
