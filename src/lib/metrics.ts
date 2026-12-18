export type Inputs = {
    dau: number;
    actionsPerUser: number;
    readsPerWrite: number;
    peakFactor: number;
    writeKB: number;
    readKB: number;
    retentionDays: number;
    replicas: number;
};

export type Metrics = {
    writesPerDay: number;
    peakWriteQps: number;
    peakReadQps: number;
    peakQps: number;
    storageBytes: number;
    egressMbps: number;
};

export const SECONDS_PER_DAY = 86_400;
export const BYTES_PER_KB = 1_024;

export const DEFAULTS: Inputs = {
    dau: 10_000_000,
    actionsPerUser: 20,
    readsPerWrite: 99,
    peakFactor: 2,
    writeKB: 1,
    readKB: 2,
    retentionDays: 365,
    replicas: 3,
};

export function computeMetrics(input: Inputs): Metrics {
    const requestsPerDay = input.dau * input.actionsPerUser;
    const writesPerDay = requestsPerDay / (1 + input.readsPerWrite);
    const readsPerDay = requestsPerDay - writesPerDay;
    const peakWriteQps = (writesPerDay / SECONDS_PER_DAY) * input.peakFactor;
    const peakReadQps = (readsPerDay / SECONDS_PER_DAY) * input.peakFactor;
    const storageBytes =
        writesPerDay * input.writeKB * BYTES_PER_KB * input.replicas * input.retentionDays;
    const egressMbps = (peakReadQps * input.readKB * BYTES_PER_KB * 8) / 1_000_000;

    return {
        writesPerDay,
        peakWriteQps,
        peakReadQps,
        peakQps: peakWriteQps + peakReadQps,
        storageBytes,
        egressMbps,
    };
}

export type Band = { max: number; label: string; note: string };

export const THRESHOLDS: Band[] = [
    { max: 1_000, label: 'One box handles it', note: 'A single database node keeps up. No cache needed yet.' },
    { max: 20_000, label: 'Put a cache in front', note: 'Reads dominate. Cache the hot rows before adding machines.' },
    { max: Number.POSITIVE_INFINITY, label: 'Plan for sharding', note: 'One node will not keep up. Split by a key you query by.' },
];

export function bandFor(peakQps: number): Band {
    return THRESHOLDS.find((band) => peakQps <= band.max) ?? THRESHOLDS[THRESHOLDS.length - 1];
}