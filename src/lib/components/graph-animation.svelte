<script lang="ts">
	import { onMount } from 'svelte';

	// Super saturated colors with original speeds
	const lines = [
		{
			id: 1,
			color: '#ffffff', // Pure electric blue (more saturated)
			speed: 1.8,
			amplitude: 0.18,
			points: [0.3, 0.5, 0.7, 0.4, 0.6, 0.3]
		},
		{
			id: 2,
			color: '#330008c', // Neon green (more saturated)
			speed: 2.4,
			amplitude: 0.22,
			points: [0.4, 0.2, 0.5, 0.3, 0.4, 0.6]
		},
		{
			id: 3,
			color: '#000000', // Burning orange (more saturated)
			speed: 0.5,
			amplitude: 0.15,
			points: [0.5, 0.2, 0.6, 0.4, 0.5, 0.5]
		}
	];

	let animatedLines = JSON.parse(JSON.stringify(lines));

	function animate() {
		const now = Date.now();

		animatedLines = lines.map((line) => {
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

<div class="flex flex-col gap-y-5 items-center " >
	<div class=" w-3/4  md:w-1/2 lg:w-1/4 ">
		<svg viewBox="0 0 600 400" preserveAspectRatio="none">
			{#each animatedLines as line}
				<path
					class="wave-path"
					fill={line.color}
					d={` 
	  M 0,${400 * (1 - line.points[0])}
	  ${line.points
			.slice(1)
			.map((p :any, i :any) => {
				const x = ((i + 1) / (line.points.length - 1)) * 600; // full width
				return `L ${x},${400 * (1 - p)}`;
			})
			.join(' ')}
	  L 600,400
	  L 0,400
	  Z
	`}
				/>
			{/each}
		</svg>
	</div>
	
	<div class=" font-display  w-1/3 my-auto text-center text-sm md:text-4xl font-extralight text-gray-100">
		"The Future of Data Visualization – AI-Powered Graphs That Learn, Adapt, and Explain"
	</div>
</div>

