type Props = { label: string; value: string; note: string };

export function Stat({ label, value, note }: Props) {
    return (
        <div className="stat">
            <p className="stat-label">{label}</p>
            <p className="stat-value">{value}</p>
            <p className="stat-note">{note}</p>
        </div>
    );
}