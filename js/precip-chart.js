/* ============================
   precip-chart.js — 12h Precipitation
   Pure CSS bar chart using hourly
   precipprob data.
   ============================ */

function buildPrecipChart(data) {
    const chartEl = document.getElementById('precip-chart');
    if (!chartEl) return;

    const now = Date.now();
    const hours = [];

    // Collect all hourly data with timestamps
    if (data.days) {
        for (const day of data.days) {
            if (!day.hours) continue;
            for (const h of day.hours) {
                const ts = new Date(`${day.datetime}T${h.datetime}`).getTime();
                if (ts >= now) {
                    hours.push({
                        ts,
                        precipprob: h.precipprob || 0,
                        precip: h.precip || 0,
                        icon: h.icon,
                    });
                }
                if (hours.length >= 12) break;
            }
            if (hours.length >= 12) break;
        }
    }

    if (hours.length === 0) {
        chartEl.replaceChildren();
        return;
    }

    const frag = document.createDocumentFragment();
    const maxProb = Math.max(...hours.map(h => h.precipprob), 10); // min 10 for scale

    for (const h of hours) {
        const col = document.createElement('div');
        col.className = 'precip-col';

        const pct = Math.round(h.precipprob);
        const barHeight = Math.max((pct / maxProb) * 100, 2); // min 2% height

        // Color based on probability
        let barColor;
        if (pct >= 70) barColor = 'oklch(0.65 0.18 240)';
        else if (pct >= 40) barColor = 'oklch(0.70 0.12 240)';
        else if (pct > 0) barColor = 'oklch(0.75 0.08 240)';
        else barColor = 'oklch(0.40 0.02 250)';

        const time = new Date(h.ts);
        const hour = time.getHours();
        const label = hour === 0 ? '12a' : hour < 12 ? `${hour}a` : hour === 12 ? '12p' : `${hour - 12}p`;

        col.innerHTML =
            `<span class="precip-pct">${pct > 0 ? pct + '%' : ''}</span>` +
            `<div class="precip-bar-wrap">` +
            `<div class="precip-bar" style="height:${barHeight}%;background:${barColor}"></div>` +
            `</div>` +
            `<span class="precip-time">${label}</span>`;

        frag.appendChild(col);
    }

    chartEl.replaceChildren(frag);

    // Stagger reveal
    requestAnimationFrame(() => {
        let delay = 0;
        chartEl.querySelectorAll('.precip-col').forEach(col => {
            setTimeout(() => col.classList.add('visible'), delay);
            delay += 40;
        });
    });
}
