<script lang="ts">
  import { onMount } from 'svelte';

  
   let showWhenEmpty = false;
   let starCounts = { small: 700, medium: 200, large: 100 };
   let colors = {
    backgroundStart: '#1B2735',
    backgroundEnd: '#090A0F',
    starColor: '#FFF'
  };

  onMount(() => {
    generateStars('stars', starCounts.small, 1, colors.starColor);
    generateStars('stars2', starCounts.medium, 2, colors.starColor);
    generateStars('stars3', starCounts.large, 3, colors.starColor);
  });

  function generateStars(elementId: string, count: number, size: number, color: string) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let boxShadow = '';
    for (let i = 0; i < count; i++) {
      const x = Math.floor(Math.random() * 2000);
      const y = Math.floor(Math.random() * 2000);
      boxShadow += `${boxShadow ? ', ' : ''}${x}px ${y}px ${color}`;
    }
    
    element.style.boxShadow = boxShadow;
    
    const style = document.createElement('style');
    style.textContent = `
      #${elementId}::after {
        content: " ";
        position: absolute;
        top: 2000px;
        width: ${size}px;
        height: ${size}px;
        background: transparent;
        box-shadow: ${boxShadow};
      }
    `;
    document.head.appendChild(style);
  }
</script>


<div class="stars-container">
  <div id="stars"></div>
  <div id="stars2"></div>
  <div id="stars3"></div>
</div>