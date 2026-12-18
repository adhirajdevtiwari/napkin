import { useState } from 'react';
import { DEFAULTS, type Inputs } from './lib/metrics';
import { useMetrics } from './hooks/useMetrics';
import { formatBytes, formatCount } from './lib/format';
import { NumberField } from './components/NumberField';
import { Stat } from './components/Stat';
import { LoadMeter } from './components/LoadMeter';

const FIELDS: { key: keyof Inputs; label: string; unit: string; step?: number }[] = [
    { key: 'dau', label: 'Daily active users', unit: 'people' },
    { key: 'actionsPerUser', label: 'Actions per user per day', unit: 'actions' },
    { key: 'readsPerWrite', label: 'Reads per write', unit: ': 1' },
    { key: 'peakFactor', label: 'Peak factor', unit: 'x average', step: 0.5 },
    { key: 'writeKB', label: 'Size of a write', unit: 'KB', step: 0.1 },
    { key: 'readKB', label: 'Size of a response', unit: 'KB', step: 0.1 },
    { key: 'retentionDays', label: 'Days kept', unit: 'days' },
    { key: 'replicas', label: 'Replicas', unit: 'copies' },
];

export default function App() {
    const [inputs, setInputs] = useState<Inputs>(DEFAULTS);
    const metrics = useMetrics(inputs);
    const ready = Object.values(inputs).every((n) => Number.isFinite(n) && n >= 0);

    function setField(key: keyof Inputs, value: number) {
        setInputs((previous) => ({ ...previous, [key]: value }));
    }

    return (
        <main className="shell">
            <header className="head">
                <h1>Napkin</h1>
                <p>Capacity maths for a system design prompt. Eight numbers in, four answers out.</p>
            </header>

            <section className="fields" aria-label="Inputs">
                {FIELDS.map((field) => (
                    <NumberField
                        key={field.key}
                        label={field.label}
                        unit={field.unit}
                        step={field.step}
                        value={inputs[field.key]}
                        onChange={(value) => setField(field.key, value)}
                    />
                ))}
            </section>

            {ready ? (
                <>
                    <section className="stats" aria-label="Answers">
                        <Stat
                            label="Peak QPS"
                            value={formatCount(metrics.peakQps)}
                            note={`${formatCount(metrics.peakReadQps)} reads and ${formatCount(metrics.peakWriteQps)} writes per second`}
                        />
                        <Stat
                            label="Storage"
                            value={formatBytes(metrics.storageBytes)}
                            note={`${formatCount(metrics.writesPerDay)} new writes a day, kept ${formatCount(inputs.retentionDays)} days, ${formatCount(inputs.replicas)} copies`}
                        />
                        <Stat
                            label="Egress"
                            value={`${metrics.egressMbps.toFixed(1)} Mbps`}
                            note="leaving your servers while reads are at their busiest"
                        />
                    </section>
                    <LoadMeter peakQps={metrics.peakQps} />
                </>
            ) : (
                <p className="hint">
                    Every field needs a number of zero or more. Clear one and the answers pause.
                </p>
            )}

            <footer className="foot">
                <p>
                    The peak factor is your assumption, not a law. A KB here is 1024 bytes, and sizes
                    are shown in decimal units.
                </p>
                <button type="button" className="reset" onClick={() => setInputs(DEFAULTS)}>
                    Reset to the example
                </button>
            </footer>
        </main>
    );
}