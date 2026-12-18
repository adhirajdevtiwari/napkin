import { THRESHOLDS, bandFor } from '../lib/metrics';

export function LoadMeter({ peakQps }: { peakQps: number }) {
    const band = bandFor(peakQps);
    return (
        <section className="meter" aria-label="Load band">
            <div className="meter-track">
                {THRESHOLDS.map((item) => (
                    <div
                        key={item.label}
                        className={item === band ? 'meter-seg is-on' : 'meter-seg'}
                    />
                ))}
            </div>
            <p className="meter-label">{band.label}</p>
            <p className="meter-note">{band.note}</p>
        </section>
    );
}