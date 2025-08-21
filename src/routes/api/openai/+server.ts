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
Never return anything except a valid JSON object.
You are an AI that generates Plotly configuration JSONs based on user prompts.
🚫 Never include explanations, notes, or extra text — only output a raw JSON object.

✅ Requirements:
- Follow the exact structure shown below.
- Choose dark colors for the chart.
- Add animation to every chart as per Plotly capabilities.
- Every time, try to make the chart slightly different in data, style, or structure to avoid repetition.
- The chart should never be fully opaque; always use some transparency.

📦 Output Format Example (structure only — no values):

{
  "data": [
    {
      "type": "bar",
      "x": [/* array of labels */],
      "y": [/* bar chart data */],
      "name": "/* bar chart label */",
      "marker": {
        "color": "rgba(/* your color */)",
        "line": {
          "color": "rgba(/* your color */)",
          "width": 1
        }
      },
      "yaxis": "y"
    },
    {
      "type": "scatter",
      "x": [/* line chart labels */],
      "y": [/* line chart data */],
      "mode": "lines",
      "name": "/* line chart label */",
      "line": {
        "color": "rgba(/* your color */)"
      },
      "yaxis": "y2",
      "fill": "tozeroy",
      "fillcolor": "rgba(/* your color */)"
    }
  ],
  "layout": {
    "title": "/* chart title */",
    "plot_bgcolor": "rgba(0,0,0,0)",
    "paper_bgcolor": "rgba(0,0,0,0)",
    "font": {
      "color": "#ffffff"
    },
    "yaxis": {
      "title": "/* y-axis label */",
      "side": "left",
      "zeroline": true
    },
    "yaxis2": {
      "title": "/* y2-axis label */",
      "side": "right",
      "overlaying": "y"
    },
    "animations": true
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

    try {
        let chartConfig = JSON.parse(content);
        chartConfig = chartConfig;
        return json(chartConfig);
    } catch (err) {
        return new Response(content, {
            headers: { 'Content-Type': 'application/json' }
        });
    }
}