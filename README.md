# Napkin

Back-of-the-envelope capacity maths for a system design prompt.
Eight numbers in, four answers out: peak QPS, storage, egress, and a load band.

## Run it

    npm install
    npm run dev

Then open the URL it prints. `npm run build` type-checks and builds to `dist/`.

## What it computes

- Requests per day = daily users x actions per user
- Writes per day = requests per day / (1 + reads per write)
- Peak QPS = (requests per day / 86,400) x peak factor
- Storage = writes per day x write size x 1024 x replicas x days kept
- Egress = peak read QPS x response size x 1024 x 8 / 1,000,000

## Assumptions

- The peak factor is a guess, not a measurement. 2 is the usual convention.
- A KB is 1024 bytes. Sizes are displayed in decimal units.
- The load bands (1,000 and 20,000 QPS) are rules of thumb, not benchmarks.

## Checked example

10M users, 20 actions each, 99 reads per write, peak factor 2, 1 KB writes,
2 KB responses, 365 days, 3 replicas:

- 4,629.63 peak QPS
- 2.24 TB
- 75.09 Mbps
- band: put a cache in front

## Layout

    src/App.tsx                 the screen: state, inputs, answers
    src/lib/metrics.ts          the maths, as pure functions
    src/lib/format.ts           number and byte formatting
    src/hooks/useMetrics.ts     useMemo over the maths
    src/components/             NumberField, Stat, LoadMeter
    src/index.css               the whole stylesheet
