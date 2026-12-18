import { useMemo } from 'react';
import { computeMetrics, type Inputs } from '../lib/metrics';

export function useMetrics(inputs: Inputs) {
    return useMemo(() => computeMetrics(inputs), [inputs]);
}