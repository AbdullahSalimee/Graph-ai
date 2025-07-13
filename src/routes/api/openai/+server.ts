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
		model: 'gpt-3.5-turbo',
		messages: [
			{
				role: 'system',
				content: `
        !IMPORTANT always fetch correct data always use two diffternt colours for graph one for border and one as main like black and red.      
        You are a data analyst that only returns valid JSON configuration objects for Chart.js.
                Never include explanations or additional text. Just respond with a raw JSON object.
                The response should follow this exact structure ,also respective to the prompt you have to match colouring of graph and also add animation on every graph as chart.js
                :

				use this as exaple and give out same as this in structure but differ from data
              "type": "bar",
  "data": {
    "labels": ["2000", "2001", "2002", "2003", "2004", "2005", "2006", "2007", "2008", "2009"],
    "datasets": [
      {
        "type": "bar",
        "label": "CO₂ Emissions (Gt)",
        "data": [25, 26.1, 26.9, 27.5, 28.3, 29, 30.2, 31, 32.1, 33],
        "yAxisID": "y",
        "backgroundColor": "rgba(//any)",
        "borderColor": "rgba(//any)",
        "borderWidth": 1
      },
      {
        "type": "line",
        "label": "Temperature Anomaly (°C)",
        "data": [0.42, 0.44, 0.48, 0.51, 0.49, 0.52, 0.55, 0.59, 0.61, 0.65],
        "yAxisID": "y1",
        "borderColor": "rgba(//any)",
        "backgroundColor": "rgba(//any)",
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
    "scales": {
      "y": {
        "type": "linear",
        "position": "left",
        "title": {
          "display": true,
          "text": "CO₂ Emissions (Gigatonnes)"
        },
        "beginAtZero": true
      },
      "y1": {
        "type": "linear",
        "position": "right",
        "title": {
          "display": true,
          "text": "Temp Anomaly (°C)"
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
    console.log(content)
	// try parsing and returning the JSON content
	try {
		const chartConfig = JSON.parse(content);
		return json(chartConfig);
	} catch (err) {
		// fallback if OpenAI returns a stringified JSON or formatting issue
		return new Response(content, {
			headers: { 'Content-Type': 'application/json' }
		});
	}
}
// content: "Create a bar chart with CO₂ Emissions and a line chart for Temperature Anomaly from 2000 to 2009."
