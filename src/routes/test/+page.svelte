<script lang="ts">
  let apiKey = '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';
  let responseText = '';

  async function handleFile() {
    const input = document.getElementById('fileInput') as HTMLInputElement;
    const file = input?.files?.[0];
    if (!file) {
      alert('Please select a file.');
      return;
    }

    if (!apiKey.startsWith('sk-')) {
      alert('Invalid API key');
      return;
    }

    const text = await file.text();
    responseText = '⏳ Sending to GPT...';

    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [
            { role: 'system', content: 'You are a helpful assistant.' },
            { role: 'user', content: `Please read this file and and make a graph using chart.js:\n\n${text}` }
          ]
        })
      });

      const data = await res.json();
      responseText = data.choices?.[0]?.message?.content || '❌ No valid response.';
    } catch (error) {
      responseText = '❌ Error contacting OpenAI.';
      console.error(error);
    }
  }
</script>

<div class="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
  <div class="w-full max-w-xl bg-white p-8 rounded-2xl shadow-lg space-y-6">
    <h1 class="text-2xl font-bold text-gray-800 text-center">📄 Upload a Text File and Send to GPT-4</h1>



    <input
      type="file"
      id="fileInput"
      accept="all/* text/*  application/pdf image/* video/* audio/*   application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      class="w-full px-4 py-2 border rounded-md focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
    />

    <button
      on:click={handleFile}
      class="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition"
    >
      🚀 Send to GPT
    </button>

    <div>
      <h3 class="text-lg font-semibold text-gray-700 mb-1">Response:</h3>
      <pre class="bg-gray-100 p-4 rounded-md text-sm max-h-96 overflow-y-auto">{responseText}</pre>
    </div>
  </div>
</div>
