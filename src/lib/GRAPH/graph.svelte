<script>
  import { onMount } from 'svelte';

  // Super saturated colors with original speeds
  const lines = [
    {
      id: 1,
      color: '#0066FF', // Pure electric blue (more saturated)
      speed: 1.8,
      amplitude: 0.18,
      points: [0.3, 0.5, 0.7, 0.4, 0.6, 0.3]
    },
    {
      id: 2,
      color: '#00FF77', // Neon green (more saturated)
      speed: 2.4,
      amplitude: 0.22,
      points: [0.4, 0.2, 0.5, 0.3, 0.4, 0.6]
    },
    {
      id: 3,
      color: '#FF5500', // Burning orange (more saturated)
      speed: 0.5,
      amplitude: 0.15,
      points: [0.5, 0.2, 0.6, 0.4, 0.5, 0.5]
    }
  ];

  let animatedLines = JSON.parse(JSON.stringify(lines));

  function animate() {
    const now = Date.now();
    
    animatedLines = lines.map(line => {
      const newPoints = line.points.map((point, i) => {
        // Original wave motion
        const wave = Math.sin(now / (800 * line.speed) + i * 0.7) * line.amplitude;
        return Math.max(0.1, Math.min(0.9, point + wave));
      });
      
      return { ...line, points: newPoints };
    });
    
    requestAnimationFrame(animate);
  }

  onMount(() => {
    animate();
  });
</script>

<style>

  .chart-svg {
    width: 100%;
    height: 100%;

  }

  .wave-path {
    transition: d 0.4s cubic-bezier(0.2, 0.8, 0.4, 1);
    fill-opacity: 0.85; /* Slightly more opaque */
    stroke: white;
    stroke-width: 1.5;
    stroke-opacity: 1;
  }

  /* Added subtle glow effects */
  .wave-path:nth-child(1) { filter: drop-shadow(0 0 6px #ffffff66); }
  .wave-path:nth-child(2) { filter: drop-shadow(0 0 6px #00FF7766); }
  .wave-path:nth-child(3) { filter: drop-shadow(0 0 6px #FF550066); }

 
</style>	

<div class="row-span-5 flex flex-col   opacity-70 w-full">
<div class="w-1/4 mx-auto "> 
  
  <svg class="chart-svg " viewBox="0 0 600 400" preserveAspectRatio="none">
    {#each animatedLines as line}
      <path
        class="wave-path"
        fill={line.color}
        d={` 
          M 0,${400 * (1 - line.points[0])}
          ${line.points.slice(1).map((/** @type {number} */ p,/** @type {number} */ i) => `L ${(i+1)*100},${400 * (1 - p)}`).join(' ')}
          L ${(line.points.length-1)*100},400
          L 0,400
          Z
        `}
      />
    {/each}
  </svg>
  

</div>

<div class=" font-display text-gray-100 text-center text-4xl font-extralight w-1/2 mx-auto my-auto">"The Future of Data Visualization – AI-Powered Graphs That Learn, Adapt, and Explain"

</div>

</div>
