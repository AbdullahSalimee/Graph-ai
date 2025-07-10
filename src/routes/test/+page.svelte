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
      speed: 1.5,
      amplitude: 0.15,
      points: [0.5, 0.7, 0.6, 0.4, 0.5, 0.7]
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
  .chart-wrapper {
    position: relative;
    width: 95vw;
    max-width: 900px;
    height: 450px;
    padding: 2rem;
    background: #111;
    border-radius: 16px;
    box-shadow: 0 0 0 2px #444, 0 8px 30px #000;
    overflow: hidden;
  }

  .grid {
    position: absolute;
    inset: 0;
    z-index: 0;
    background-image:
      linear-gradient(to top, #333 1px, transparent 1px),
      linear-gradient(to right, #333 1px, transparent 1px);
    background-size: 100% calc(100% / 4), calc(100% / 6) 100%;
    pointer-events: none;
  }

  .chart-svg {
    width: 100%;
    height: 100%;
    position: relative;
  }

  .wave-path {
    transition: d 0.4s cubic-bezier(0.2, 0.8, 0.4, 1);
    fill-opacity: 0.85; /* Slightly more opaque */
    stroke: white;
    stroke-width: 1.5;
    stroke-opacity: 0.9;
  }

  /* Added subtle glow effects */
  .wave-path:nth-child(1) { filter: drop-shadow(0 0 6px #0066FF66); }
  .wave-path:nth-child(2) { filter: drop-shadow(0 0 6px #00FF7766); }
  .wave-path:nth-child(3) { filter: drop-shadow(0 0 6px #FF550066); }

  .y-axis {
    position: absolute;
    top: 1rem;
    bottom: 1rem;
    left: 0;
    width: 50px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    font-size: 0.8rem;
    color: #eee;
    font-weight: bold;
  }

  .x-axis {
    position: absolute;
    bottom: 0;
    left: 50px;
    right: 0;
    height: 25px;
    display: flex;
    justify-content: space-between;
    font-size: 0.8rem;
    color: #eee;
    font-weight: bold;
  }
</style>

<div class="chart-wrapper">
  <div class="grid"></div>
  <div class="y-axis">
    <div>100%</div>
    <div>75%</div>
    <div>50%</div>
    <div>25%</div>
    <div>0%</div>
  </div>
  
  <svg class="chart-svg" viewBox="0 0 600 400" preserveAspectRatio="none">
    {#each animatedLines as line}
      <path
        class="wave-path"
        fill={line.color}
        d={`
          M 0,${400 * (1 - line.points[0])}
          ${line.points.slice(1).map((p,i) => `L ${(i+1)*100},${400 * (1 - p)}`).join(' ')}
          L ${(line.points.length-1)*100},400
          L 0,400
          Z
        `}
      />
    {/each}
  </svg>
  
  <div class="x-axis">
    <div>MON</div>
    <div>TUE</div>
    <div>WED</div>
    <div>THU</div>
    <div>FRI</div>
    <div>SAT</div>
  </div>
</div>