import { createFeatureSelector, createSelector } from '@ngrx/store';
import { counterFeatureKey, CounterState } from './counter.reducer';

export const selectCounterState =
  createFeatureSelector<CounterState>(counterFeatureKey);

export const selectCount = createSelector(
  selectCounterState,
  (state) => state.count,
);

export const selectIsZero = createSelector(selectCount, (count) => count === 0);
