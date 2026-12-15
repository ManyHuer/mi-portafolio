import { useTranslation } from 'react-i18next';

export default function SystemDiagram() {
  const { t } = useTranslation();

  return (
    <>
      <svg
        className="diagram diagram--wide"
        viewBox="0 0 500 372"
        role="img"
        aria-label={t('HERO.DIAGRAM_ARIA')}
      >
        <defs>
          <marker id="arw-h" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L8 4 L0 8 Z" fill="#7893A6" />
          </marker>
        </defs>
        <g className="is-drawn">
          <path className="link flow" pathLength="1" d="M204 83 H286" markerEnd="url(#arw-h)" />
          <path
            className="link flow"
            pathLength="1"
            style={{ animationDelay: '.14s' }}
            d="M394 126 V236"
            markerEnd="url(#arw-h)"
          />
          <path
            className="link flow"
            pathLength="1"
            style={{ animationDelay: '.28s' }}
            d="M296 289 H214"
            markerEnd="url(#arw-h)"
          />
          <path
            className="link link--dash flow"
            pathLength="1"
            style={{ animationDelay: '.42s' }}
            d="M106 246 V136"
            markerEnd="url(#arw-h)"
          />
        </g>
        <text className="d-note" x="116" y="198">
          {t('DIAGRAM.EVENTS')}
        </text>
        <g>
          <rect className="node" x="8" y="40" width="196" height="86" rx="3" />
          <text className="d-label" x="24" y="64">
            {t('DIAGRAM.CLIENT')}
          </text>
          <text className="d-index" x="188" y="64">01</text>
          <text className="d-value" x="24" y="92">
            {t('DIAGRAM.CLIENT_SUB')}
          </text>
        </g>
        <g>
          <rect className="node" x="296" y="40" width="196" height="86" rx="3" />
          <text className="d-label" x="312" y="64">
            {t('DIAGRAM.API')}
          </text>
          <text className="d-index" x="476" y="64">02</text>
          <text className="d-value" x="312" y="92">
            {t('DIAGRAM.API_SUB')}
          </text>
          <circle className="pulse" cx="476" cy="100" r="3" fill="#FF6B3D" />
        </g>
        <g>
          <rect className="node" x="296" y="246" width="196" height="86" rx="3" />
          <text className="d-label" x="312" y="270">
            {t('DIAGRAM.DATA')}
          </text>
          <text className="d-index" x="476" y="270">03</text>
          <text className="d-value" x="312" y="298">
            {t('DIAGRAM.DATA_SUB')}
          </text>
        </g>
        <g>
          <rect className="node" x="8" y="246" width="196" height="86" rx="3" />
          <text className="d-label" x="24" y="270">
            {t('DIAGRAM.INTEGRATIONS')}
          </text>
          <text className="d-index" x="188" y="270">04</text>
          <text className="d-value" x="24" y="298">
            {t('DIAGRAM.INTEGRATIONS_SUB')}
          </text>
        </g>
      </svg>

      <svg
        className="diagram diagram--tall"
        viewBox="0 0 320 434"
        role="img"
        aria-label={t('HERO.DIAGRAM_ARIA')}
      >
        <defs>
          <marker id="arw-t" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L8 4 L0 8 Z" fill="#7893A6" />
          </marker>
        </defs>
        <g className="is-drawn">
          <path className="link flow" pathLength="1" d="M170 86 V114" markerEnd="url(#arw-t)" />
          <path
            className="link flow"
            pathLength="1"
            style={{ animationDelay: '.14s' }}
            d="M170 198 V226"
            markerEnd="url(#arw-t)"
          />
          <path
            className="link flow"
            pathLength="1"
            style={{ animationDelay: '.28s' }}
            d="M170 310 V338"
            markerEnd="url(#arw-t)"
          />
          <path
            className="link link--dash flow"
            pathLength="1"
            style={{ animationDelay: '.42s' }}
            d="M44 386 H30 Q24 386 24 374 V58 Q24 46 36 46 H44"
            markerEnd="url(#arw-t)"
          />
        </g>
        <text className="d-note" x="10" y="220" transform="rotate(-90 10 220)" textAnchor="middle">
          {t('DIAGRAM.EVENTS')}
        </text>
        <g>
          <rect className="node" x="44" y="10" width="252" height="76" rx="3" />
          <text className="d-label" x="58" y="34">
            {t('DIAGRAM.CLIENT')}
          </text>
          <text className="d-index" x="280" y="34">01</text>
          <text className="d-value" x="58" y="60">
            {t('DIAGRAM.CLIENT_SUB')}
          </text>
        </g>
        <g>
          <rect className="node" x="44" y="122" width="252" height="76" rx="3" />
          <text className="d-label" x="58" y="146">
            {t('DIAGRAM.API')}
          </text>
          <text className="d-index" x="280" y="146">02</text>
          <text className="d-value" x="58" y="172">
            {t('DIAGRAM.API_SUB')}
          </text>
          <circle className="pulse" cx="280" cy="180" r="3" fill="#FF6B3D" />
        </g>
        <g>
          <rect className="node" x="44" y="234" width="252" height="76" rx="3" />
          <text className="d-label" x="58" y="258">
            {t('DIAGRAM.DATA')}
          </text>
          <text className="d-index" x="280" y="258">03</text>
          <text className="d-value" x="58" y="284">
            {t('DIAGRAM.DATA_SUB')}
          </text>
        </g>
        <g>
          <rect className="node" x="44" y="346" width="252" height="76" rx="3" />
          <text className="d-label" x="58" y="370">
            {t('DIAGRAM.INTEGRATIONS')}
          </text>
          <text className="d-index" x="280" y="370">04</text>
          <text className="d-value" x="58" y="396">
            {t('DIAGRAM.INTEGRATIONS_SUB')}
          </text>
        </g>
      </svg>
    </>
  );
}
