<script lang="ts">
	import type { ChartDataPoint } from '$lib/types/dashboard.type'

	interface Props {
		title: string
		data: ChartDataPoint[]
		strokeColor?: string
		valuePrefix?: string
		valueSuffix?: string
	}

	let {
		title,
		data,
		strokeColor = 'var(--foreground)',
		valuePrefix = '',
		valueSuffix = ''
	}: Props = $props()

	let containerWidth = $state(0)

	const PAD_X = 16
	const PAD_TOP = 20
	const PAD_BOTTOM = 36
	const SVG_HEIGHT = 180

	const chartW = $derived(Math.max(containerWidth - PAD_X * 2, 1))
	const chartH = SVG_HEIGHT - PAD_TOP - PAD_BOTTOM

	const minVal = $derived(Math.min(...data.map((d) => d.value)))
	const maxVal = $derived(Math.max(...data.map((d) => d.value)))
	const range = $derived(maxVal - minVal || 1)

	// Padding Y para não cortar o ponto no topo/base
	const Y_PAD_RATIO = 0.12

	function getX(i: number): number {
		return PAD_X + (i / Math.max(data.length - 1, 1)) * chartW
	}

	function getY(value: number): number {
		const padded = range * Y_PAD_RATIO
		const adjustedMin = minVal - padded
		const adjustedRange = range + padded * 2
		return PAD_TOP + chartH - ((value - adjustedMin) / adjustedRange) * chartH
	}

	// Curva suave com cubic bezier
	function getSmoothPath(pts: { x: number; y: number }[]): string {
		if (pts.length < 2) return ''
		let d = `M${pts[0].x.toFixed(2)},${pts[0].y.toFixed(2)}`
		for (let i = 1; i < pts.length; i++) {
			const prev = pts[i - 1]
			const curr = pts[i]
			const cpx = (prev.x + curr.x) / 2
			d += ` C${cpx.toFixed(2)},${prev.y.toFixed(2)} ${cpx.toFixed(2)},${curr.y.toFixed(2)} ${curr.x.toFixed(2)},${curr.y.toFixed(2)}`
		}
		return d
	}

	const points = $derived(data.map((d, i) => ({ x: getX(i), y: getY(d.value) })))

	const linePath = $derived(getSmoothPath(points))

	const areaPath = $derived(
		points.length > 0
			? `${linePath} L${points[points.length - 1].x.toFixed(2)},${(PAD_TOP + chartH).toFixed(2)} L${points[0].x.toFixed(2)},${(PAD_TOP + chartH).toFixed(2)} Z`
			: ''
	)

	// Grade horizontal: 4 linhas equidistantes
	const gridLines = $derived(
		[0, 1, 2, 3].map((i) => PAD_TOP + (chartH / 3) * i)
	)

	let hoveredIndex = $state<number | null>(null)

	function formatValue(value: number): string {
		if (value >= 1000) {
			return `${valuePrefix}${(value / 1000).toFixed(1).replace('.', ',')}k${valueSuffix}`
		}
		return `${valuePrefix}${value}${valueSuffix}`
	}

	function getTooltipX(i: number): number {
		const x = getX(i)
		const halfW = 40
		return Math.max(halfW + PAD_X, Math.min(x, containerWidth - PAD_X - halfW))
	}

	const gradientId = $derived(`area-gradient-${title.replace(/[^a-zA-Z0-9]/g, '-')}`)
</script>

<div class="rounded-xl border border-border bg-card shadow-sm">
	<div class="border-b border-border px-5 py-4">
		<h3 class="text-sm font-semibold text-foreground">{title}</h3>
	</div>

	<div class="px-2 pb-5 pt-2">
		<div bind:clientWidth={containerWidth}>
			{#if containerWidth > 0 && data.length > 0}
				<svg width={containerWidth} height={SVG_HEIGHT} class="overflow-visible" aria-hidden="true">
					<defs>
						<!-- Gradiente da área -->
						<linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stop-color={strokeColor} stop-opacity="0.18" />
							<stop offset="100%" stop-color={strokeColor} stop-opacity="0" />
						</linearGradient>
					</defs>

					<!-- Grade horizontal -->
					{#each gridLines as gy}
						<line
							x1={PAD_X}
							y1={gy}
							x2={PAD_X + chartW}
							y2={gy}
							stroke="currentColor"
							stroke-opacity="0.07"
							stroke-width="1"
						/>
					{/each}

					<!-- Linhas verticais em cada mês (quando hover) -->
					{#each data as _point, i}
						{@const x = getX(i)}
						{@const hovered = hoveredIndex === i}
						<line
							x1={x}
							y1={PAD_TOP}
							x2={x}
							y2={PAD_TOP + chartH}
							stroke="currentColor"
							stroke-opacity={hovered ? 0.18 : 0.06}
							stroke-width="1"
							stroke-dasharray="4 3"
						/>
					{/each}

					<!-- Área com gradiente -->
					<path d={areaPath} fill="url(#{gradientId})" stroke="none" />

					<!-- Linha principal -->
					<path
						d={linePath}
						fill="none"
						stroke={strokeColor}
						stroke-width="2.5"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>

					<!-- Pontos e interações -->
					{#each data as point, i}
						{@const x = getX(i)}
						{@const y = getY(point.value)}
						{@const hovered = hoveredIndex === i}
						{@const tx = getTooltipX(i)}

						<g onmouseenter={() => (hoveredIndex = i)} onmouseleave={() => (hoveredIndex = null)}>
							<!-- Área de hit invisível -->
							<rect
								x={x - 20}
								y={PAD_TOP}
								width="40"
								height={chartH}
								fill="transparent"
								style="cursor:crosshair"
							/>

							<!-- Dot (scale animado via spring easing) -->
						<g
							style="transform-origin: {x}px {y}px; transform: scale({hovered ? 1.9 : 1}); transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)"
						>
							<!-- Halo externo -->
							<circle
								cx={x}
								cy={y}
								r="10"
								fill={strokeColor}
								fill-opacity={hovered ? 0.12 : 0}
								style="transition: fill-opacity 0.35s ease"
							/>
							<!-- Halo interno -->
							<circle
								cx={x}
								cy={y}
								r="6"
								fill={strokeColor}
								fill-opacity={hovered ? 0.22 : 0}
								style="transition: fill-opacity 0.3s ease"
							/>
							<!-- Dot principal -->
							<circle
								cx={x}
								cy={y}
								r="4"
								fill={hovered ? strokeColor : 'var(--card)'}
								stroke={strokeColor}
								stroke-width="2"
								style="transition: fill 0.2s ease"
							/>
						</g>

							<!-- Tooltip (fade + slide animado) -->
						<g
							style="opacity: {hovered ? 1 : 0}; transform: translateY({hovered ? 0 : 6}px); transition: opacity 0.25s ease, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); pointer-events: none"
						>
							<rect x={tx - 40} y={y - 46} width="80" height="26" rx="6" fill={strokeColor} />
							<polygon
								points="{tx - 5},{y - 20} {tx + 5},{y - 20} {tx},{y - 12}"
								fill={strokeColor}
							/>
							<text
								x={tx}
								y={y - 28}
								text-anchor="middle"
								fill="white"
								font-size="12"
								font-weight="600"
								font-family="inherit"
							>
								{formatValue(point.value)}
							</text>
						</g>

							<!-- Label do mês -->
							<text
								x={x}
								y={SVG_HEIGHT - 6}
								text-anchor="middle"
								fill="currentColor"
								fill-opacity={hovered ? 1 : 0.4}
								font-size="10"
								font-weight={hovered ? 700 : 400}
								font-family="inherit"
							>
								{point.label}
							</text>
						</g>
					{/each}
				</svg>
			{/if}
		</div>

		<!-- Rodapé -->
		<div class="mx-3 mt-1 flex items-center justify-between border-t border-border pt-3">
			<span class="text-xs text-muted-foreground">Último período</span>
			<span class="text-sm font-semibold text-foreground">
				{formatValue(data[data.length - 1]?.value ?? 0)}
			</span>
		</div>
	</div>
</div>
