type Props = {
    label: string;
    unit: string;
    value: number;
    step?: number;
    onChange: (value: number) => void;
};

export function NumberField({ label, unit, value, step = 1, onChange }: Props) {
    return (
        <label className="field">
            <span className="field-label">{label}</span>
            <span className="field-box">
                <input
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step={step}
                    value={Number.isFinite(value) ? value : ''}
                    onChange={(event) =>
                        onChange(event.target.value === '' ? NaN : Number(event.target.value))
                    }
                />
                <span className="field-unit">{unit}</span>
            </span>
        </label>
    );
}