import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { decrement, increment, reset, setCount } from './state/counter.actions';
import { selectCount, selectIsZero } from './state/counter.selectors';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly store = inject(Store);

  protected readonly count$ = this.store.select(selectCount);
  protected readonly isZero$ = this.store.select(selectIsZero);

  protected increment(): void {
    this.store.dispatch(increment());
  }

  protected decrement(): void {
    this.store.dispatch(decrement());
  }

  protected reset(): void {
    this.store.dispatch(reset());
  }

  protected setCount(value: string): void {
    const count = Number(value);

    if (Number.isFinite(count)) {
      this.store.dispatch(setCount({ count }));
    }
  }
}
