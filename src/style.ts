import { CSSResultGroup, css, html } from 'lit';

export const styles: CSSResultGroup = css`
	:host {
		--spfc-card-radius: var(--ha-card-border-radius, 18px);
		--spfc-card-padding: clamp(10px, 2vw, 18px);
		--spfc-card-shadow: var(
			--ha-card-box-shadow,
			0 12px 30px rgba(0, 0, 0, 0.14)
		);
		--spfc-panel-fill: rgba(127, 127, 127, 0.045);
		--spfc-panel-stroke-opacity: 0.82;
		--spfc-icon-shadow: drop-shadow(0 3px 7px rgba(0, 0, 0, 0.18));
		--spfc-flow-shadow: drop-shadow(0 0 5px rgba(255, 255, 255, 0.28))
			drop-shadow(0 2px 5px rgba(0, 0, 0, 0.18));
		display: block;
	}

	ha-card {
		display: block;
		overflow: hidden;
		border-radius: var(--spfc-card-radius);
		background: transparent;
		box-shadow: none;
	}

	.container {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		height: 100%;
		width: 100%;
		box-sizing: border-box;
		padding: var(--spfc-card-padding);
	}

	.card {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		border-radius: var(--spfc-card-radius);
		box-shadow: var(--spfc-card-shadow);
		background: var(--ha-card-background, var(--card-background-color, white));
		background:
			radial-gradient(
				circle at 15% 0%,
				color-mix(in srgb, var(--primary-color, #03a9f4) 15%, transparent)
					0%,
				transparent 34%
			),
			linear-gradient(
				145deg,
				color-mix(
						in srgb,
						var(--ha-card-background, var(--card-background-color, #fff)) 94%,
						white 6%
					)
					0%,
				var(--ha-card-background, var(--card-background-color, white)) 100%
			);
		border: var(--ha-card-border-width, 1px) solid
			var(--ha-card-border-color, rgba(127, 127, 127, 0.18));
		border-color: color-mix(
			in srgb,
			var(--primary-text-color, #1f2933) 16%,
			transparent
		);
		color: var(--primary-text-color);
	}

	.card::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 0;
		pointer-events: none;
		background:
			linear-gradient(
				180deg,
				rgba(255, 255, 255, 0.18),
				rgba(255, 255, 255, 0)
			),
			radial-gradient(
				circle at 88% 14%,
				color-mix(in srgb, var(--accent-color, #ff9800) 10%, transparent),
				transparent 28%
			);
	}

	.card > * {
		position: relative;
		z-index: 1;
	}

	.card-title {
		width: 100%;
		margin: 0 0 6px;
		font-family: var(
			--ha-font-family-body,
			var(--paper-font-body1_-_font-family, Arial, sans-serif)
		);
		font-weight: 700;
		line-height: 1.05;
		letter-spacing: 0;
	}

	.power-flow-svg {
		display: block;
		max-width: 100%;
		overflow: visible;
	}

	text {
		text-anchor: middle;
		dominant-baseline: middle;
		font-family: var(
			--ha-font-family-body,
			var(--paper-font-body1_-_font-family, Arial, sans-serif)
		);
		letter-spacing: 0;
		fill-opacity: 0.94;
	}

	.left-align {
		text-anchor: start;
	}
	.right-align {
		text-anchor: end;
	}
	.st1 {
		fill: #ff9b30;
	}
	.st2 {
		fill: #f3b3ca;
	}
	.st3 {
		font-size: 9.25px;
		opacity: 0.76;
	}
	.st4 {
		font-size: 14px;
	}
	.st5 {
		fill: #969696;
	}
	.st6 {
		fill: #5fb6ad;
	}
	.st7 {
		fill: #5490c2;
	}
	.st8 {
		font-weight: 650;
	}
	.st9 {
		fill: #959595;
	}
	.st10 {
		font-size: 16px;
	}
	.st11 {
		fill: transparent;
	}
	.st12 {
		display: none;
	}
	.st13 {
		font-size: 22px;
	}
	.st14 {
		font-size: 12px;
	}
	.remaining-energy {
		font-size: 9px;
	}

	.power-flow-svg rect[fill='none'][stroke] {
		fill: var(--spfc-panel-fill);
		stroke-opacity: var(--spfc-panel-stroke-opacity);
		filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.12));
		transition:
			stroke-opacity 180ms ease,
			fill 180ms ease,
			filter 180ms ease;
	}

	.power-flow-svg path[stroke],
	.flow-line {
		stroke-linecap: round;
		stroke-linejoin: round;
		filter: var(--spfc-flow-shadow);
	}

	.flow-dot {
		filter: var(--spfc-flow-shadow);
	}

	.power-flow-svg svg[id*='transmission'] path,
	.power-flow-svg svg[id='grid_export'] path,
	.power-flow-svg svg[id*='sun'] path,
	.power-flow-svg g[fill] path,
	.power-flow-svg image,
	.power-flow-svg ha-icon {
		filter: var(--spfc-icon-shadow);
	}

	@media (prefers-reduced-motion: reduce) {
		.power-flow-svg * {
			transition: none !important;
		}
	}
`;

export const getDynamicStyles = (data) => html`
	<style>
		.essload1-icon {
			color: ${data.dynamicColourEssentialLoad1} !important;
			--mdc-icon-size: 32px;
		}

		.essload2-icon {
			color: ${data.dynamicColourEssentialLoad2} !important;
			--mdc-icon-size: 32px;
		}

		.essload1-small-icon {
			color: ${data.dynamicColourEssentialLoad1} !important;
			--mdc-icon-size: 20px;
		}

		.essload2-small-icon {
			color: ${data.dynamicColourEssentialLoad2} !important;
			--mdc-icon-size: 20px;
		}

		.essload3-small-icon {
			color: ${data.dynamicColourEssentialLoad3} !important;
			--mdc-icon-size: 20px;
		}

		.essload4-small-icon {
			color: ${data.dynamicColourEssentialLoad4} !important;
			--mdc-icon-size: 20px;
		}

		.essload5-small-icon {
			color: ${data.dynamicColourEssentialLoad5} !important;
			--mdc-icon-size: 20px;
		}

		.essload6-small-icon {
			color: ${data.dynamicColourEssentialLoad6} !important;
			--mdc-icon-size: 20px;
		}

		.grid-icon {
			color: ${data.customGridIconColour} !important;
			--mdc-icon-size: 64px;
		}

		.essload1-icon-full {
			color: ${data.dynamicColourEssentialLoad1} !important;
			--mdc-icon-size: 36px;
		}

		.aux-icon {
			color: ${data.auxDynamicColour} !important;
			--mdc-icon-size: 70px;
		}

		.aux-small-icon-1 {
			color: ${data.auxDynamicColourLoad1} !important;
			--mdc-icon-size: 24px;
		}

		.aux-small-icon-2 {
			color: ${data.auxDynamicColourLoad2} !important;
			--mdc-icon-size: 24px;
		}

		.aux-off-icon {
			color: ${data.auxOffColour} !important;
			--mdc-icon-size: 70px;
		}

		.nonessload1-icon {
			color: ${data.dynamicColourNonEssentialLoad1} !important;
			--mdc-icon-size: 32px;
		}

		.nonessload2-icon {
			color: ${data.dynamicColourNonEssentialLoad2} !important;
			--mdc-icon-size: 32px;
		}

		.nonessload3-icon {
			color: ${data.dynamicColourNonEssentialLoad3} !important;
			--mdc-icon-size: 32px;
		}

		.noness-icon {
			color: ${data.gridColour} !important;
			--mdc-icon-size: 70px;
		}

		.grid-icon-small {
			color: ${data.customGridIconColour} !important;
			--mdc-icon-size: 32px;
		}
	</style>
`;
