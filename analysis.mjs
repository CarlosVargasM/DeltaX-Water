import { label, number } from './csv.mjs';

export function analyze(input) {
    const rows = input.map((row, i) => {
        const area = number(row, 'ha', i);
        const rain = number(row, 'precipitacion_efectiva_mm', i);
        const reference = number(row, 'eto_mm', i);
        const coefficient = number(row, 'kc', i);
        const efficiency = number(row, 'eficiencia_pct', i, { min: Number.EPSILON, max: 100 });
        const crop = reference * coefficient;
        const deficit = Math.max(0, crop - rain);
        return [label(row, 'parcela', i), label(row, 'periodo', i), area, rain, crop, deficit,
            deficit * 10 * area * 100 / efficiency, label(row, 'fuente', i)];
    });
    return {
        columns: ['Parcela', 'Período', 'Hectáreas', 'Precipitación efectiva (mm)',
            'Evapotranspiración del cultivo (mm)', 'Déficit neto (mm)', 'Riego bruto estimado (m³)', 'Fuente'],
        rows, summary: rows.length + ' balances por parcela y período',
    };
}
