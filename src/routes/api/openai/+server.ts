// src/routes/api/chart/+server.ts
import OpenAI from 'openai';
import { json } from '@sveltejs/kit';
import { OPENAI_API_KEY } from '$env/static/private';

const openai = new OpenAI({
  apiKey: OPENAI_API_KEY
});

export async function POST({ request }) {
  const { prompt } = await request.json();

  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      {
        role: 'system',
        content: `
  ⚠️ Important:

  Always return a complete and valid JSON object, even if the chart has to be smaller.
If the response is long, you must complete it with a valid JSON object.
never retrun anything expect a valid JSON object.
You are an AI that generates Chart.js configuration JSONs based on user prompts.
don't give chart data which is not present in chart.js like heatmap or other just make any line or bar relative graph
🚫 Never include explanations, notes, or extra text — only output a raw JSON object.

✅ Requirements:
- Follow the exact structure shown below.


-chose dark colors for the chart.
- Add animation to every chart as per Chart.js capabilities.
- Every time, try to make the chart slightly different in data, style, or structure to avoid repetition.
- The chart should never be fully opaque; always use some transparency.


}
📦 Output Format Example (structure only — no values):

{
  "type": "bar",
  "data": {
    "labels": [/* array of labels */],
    "datasets": [
      {
        "type": "bar",
        "label": "/* bar chart label */",
        "data": [/* bar chart data */],
        "yAxisID": "y",
        "backgroundColor": "rgba(/* your color */)",
        "borderColor": "rgba(/* your color */)",
        "borderWidth": 1
      },
      {
        "type": "line",
        "label": "/* line chart label */",
        "data": [/* line chart data */],
        "yAxisID": "y1",
        "borderColor": "rgba(/* your color */)",
        "backgroundColor": "rgba(/* your color */)",
        "fill": false,
        "tension": 0.5,
        "pointRadius": 4
      }
    ]
  },
  "options": {
    "responsive": true,
    "interaction": {
      "mode": "index",
      "intersect": false
    },
    "animation": {
      "duration": 1000,
      "easing": "easeOutQuart"
    },
    "scales": {
      "y": {
        "type": "linear",
        "position": "left",
        "title": {
          "display": true,
          "text": "/* y-axis label */"
        },
        "beginAtZero": true
      },
      "y1": {
        "type": "linear",
        "position": "right",
        "title": {
          "display": true,
          "text": "/* y1-axis label */"
        },
        "beginAtZero": false,
        "grid": {
          "drawOnChartArea": false
        }
      }
    }
  }
}
  `
      },
      {
        role: 'user',
        content: prompt
      }
    ]
  });

  let content = response.choices[0].message.content ?? '{}';
  console.log(content);

// function randomTintedColor(): string {
//     const hue = Math.floor(Math.random() * 360); // Full spectrum
//     const saturation = 10 + Math.floor(Math.random() * 15); // 30-45% saturation
//     const lightness = 92 + Math.floor(Math.random() * 5); // 82-87% lightness
//     const opacity = 0.7 + Math.random() * 0.2; // 40-60% opacity
//     return `hsla(${hue},${saturation}%,${lightness}%,${opacity.toFixed(2)})`;
// }

// function matchingBorder(_: string): string {
//   return 'rgba(0,0,0,1)'; // Solid black
// }

// function applySubtleColors(config: any): any {
//     if (config?.data?.datasets) {
//         config.data.datasets.forEach((ds: any) => {
//             if (config.type === 'pie' || config.type === 'doughnut') {
//                 if (Array.isArray(ds.data)) {
//                     ds.backgroundColor = ds.data.map(() => randomTintedColor());
//                     ds.borderColor = ds.data.map((_, i) => 
//                         matchingBorder(ds.backgroundColor[i]));
//                     ds.borderWidth = 3;
//                 }
//             } else {
//                 const fill = randomTintedColor();
//                 ds.backgroundColor = fill;
//                 ds.borderColor = matchingBorder(fill);
//                 ds.borderWidth = 3;
//                 if (ds.type === 'line') {
//                     // Extract hsla values and set alpha to 0.15 for fill
//                     const match = fill.match(/hsla\((\d+),\s*(\d+)%?,\s*(\d+)%?,\s*[\d.]+\)/);
//                     if (match) {
//                         const [_, h, s, l] = match;
//                         ds.fill = {
//                             target: 'origin',
//                             above: `hsla(${h},${s}%,${l}%,0.15)`
//                         };
//                     } else {
//                         ds.fill = true; // fallback
//                     }
//                 }
//             }
//         });
//     }
//     return config;
// }
// Usage in the try-catch bloc
try {
    let chartConfig = JSON.parse(content);
    // chartConfig = applySubtleColors(chartConfig);
    chartConfig = chartConfig;
    return json(chartConfig);
} catch (err) {
    return new Response(content, {
        headers: { 'Content-Type': 'application/json' }
    });
}}