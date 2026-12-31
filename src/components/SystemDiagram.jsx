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
          <path className="link flow" pathLength="1" d="M204 82 H288" markerEnd="url(#arw-h)" />
          <path
            className="link flow"
            pathLength="1"
            style={{ animationDelay: '.14s' }}
            d="M394 136 V230"
            markerEnd="url(#arw-h)"
          />
          <path
            className="link flow"
            pathLength="1"
            style={{ animationDelay: '.28s' }}
            d="M340 136 V176 H106 V208"
            markerEnd="url(#arw-h)"
          />
          <path className="link link--trace" d="M204 82 H279" />
          <path className="link link--trace" style={{ animationDelay: '.3s' }} d="M394 136 V221" />
          <path
            className="link link--trace"
            style={{ animationDelay: '.6s' }}
            d="M340 136 V176 H106 V199"
          />
          <path className="link link--events" d="M296 114 H212" markerEnd="url(#arw-h)" />
        </g>
        <text className="d-note" x="252" y="102" textAnchor="middle">
          {t('DIAGRAM.EVENTS')}
        </text>
        <g>
          <rect className="node" x="8" y="50" width="196" height="86" rx="3" />
          <rect className="node-scan" x="8" y="50" width="196" height="86" rx="3" pathLength="100" />
          <text className="d-label" x="24" y="74">
            {t('DIAGRAM.CLIENT')}
          </text>
          <text className="d-index" x="188" y="74">01</text>
          <text className="d-value" x="24" y="102">
            {t('DIAGRAM.CLIENT_SUB')}
          </text>
        </g>
        <g>
          <rect className="node" x="296" y="50" width="196" height="86" rx="3" />
          <rect
            className="node-scan"
            x="296"
            y="50"
            width="196"
            height="86"
            rx="3"
            pathLength="100"
            style={{ animationDelay: '.4s' }}
          />
          <text className="d-label" x="312" y="74">
            {t('DIAGRAM.API')}
          </text>
          <text className="d-index" x="476" y="74">02</text>
          <text className="d-value" x="312" y="102">
            {t('DIAGRAM.API_SUB')}
          </text>
          <circle className="pulse" cx="476" cy="110" r="3" fill="#FF6B3D" />
        </g>
        <g>
          <rect className="node" x="296" y="238" width="196" height="86" rx="3" />
          <rect
            className="node-scan"
            x="296"
            y="238"
            width="196"
            height="86"
            rx="3"
            pathLength="100"
            style={{ animationDelay: '.8s' }}
          />
          <text className="d-label" x="312" y="262">
            {t('DIAGRAM.DATA')}
          </text>
          <text className="d-index" x="476" y="262">03</text>
          <text className="d-value" x="312" y="290">
            {t('DIAGRAM.DATA_SUB')}
          </text>
        </g>
        <g>
          <rect className="node" x="8" y="216" width="196" height="108" rx="3" />
          <rect
            className="node-scan"
            x="8"
            y="216"
            width="196"
            height="108"
            rx="3"
            pathLength="100"
            style={{ animationDelay: '1.2s', strokeDasharray: '1.855 98.145' }}
          />
          <text className="d-label" x="24" y="240">
            {t('DIAGRAM.INTEGRATIONS')}
          </text>
          <text className="d-index" x="188" y="240">04</text>
          <text className="d-value" x="24" y="268">
            {t('DIAGRAM.INTEGRATIONS_SUB')}
          </text>
          <text className="d-value" x="24" y="290">
            {t('DIAGRAM.INTEGRATIONS_SUB_2')}
          </text>
        </g>
      </svg>

      <svg
        className="diagram diagram--tall"
        viewBox="0 0 320 390"
        role="img"
        aria-label={t('HERO.DIAGRAM_ARIA')}
      >
        <defs>
          <marker id="arw-t" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L8 4 L0 8 Z" fill="#7893A6" />
          </marker>
        </defs>
        <g className="is-drawn">
          <path className="link flow" pathLength="1" d="M160 80 V102" markerEnd="url(#arw-t)" />
          <path
            className="link flow"
            pathLength="1"
            style={{ animationDelay: '.14s' }}
            d="M160 166 V188"
            markerEnd="url(#arw-t)"
          />
          <path
            className="link flow"
            pathLength="1"
            style={{ animationDelay: '.28s' }}
            d="M280 138 H304 V322 H288"
            markerEnd="url(#arw-t)"
          />
          <path className="link link--trace" d="M160 80 V93" />
          <path className="link link--trace" style={{ animationDelay: '.3s' }} d="M160 166 V179" />
          <path
            className="link link--trace"
            style={{ animationDelay: '.6s' }}
            d="M280 138 H304 V322 H297"
          />
          <path className="link link--events" d="M40 138 H20 V52 H32" markerEnd="url(#arw-t)" />
        </g>
        <text
          className="d-note"
          x="10"
          y="95"
          transform="rotate(-90 10 95)"
          textAnchor="middle"
        >
          {t('DIAGRAM.EVENTS')}
        </text>
        <g>
          <rect className="node" x="40" y="24" width="240" height="56" rx="3" />
          <rect className="node-scan" x="40" y="24" width="240" height="56" rx="3" pathLength="100" />
          <text className="d-label" x="56" y="44">
            {t('DIAGRAM.CLIENT')}
          </text>
          <text className="d-index" x="264" y="44">01</text>
          <text className="d-value" x="56" y="67">
            {t('DIAGRAM.CLIENT_SUB')}
          </text>
        </g>
        <g>
          <rect className="node" x="40" y="110" width="240" height="56" rx="3" />
          <rect
            className="node-scan"
            x="40"
            y="110"
            width="240"
            height="56"
            rx="3"
            pathLength="100"
            style={{ animationDelay: '.4s' }}
          />
          <text className="d-label" x="56" y="130">
            {t('DIAGRAM.API')}
          </text>
          <text className="d-index" x="264" y="130">02</text>
          <text className="d-value" x="56" y="153">
            {t('DIAGRAM.API_SUB')}
          </text>
          <circle className="pulse" cx="264" cy="153" r="3" fill="#FF6B3D" />
        </g>
        <g>
          <rect className="node" x="40" y="196" width="240" height="56" rx="3" />
          <rect
            className="node-scan"
            x="40"
            y="196"
            width="240"
            height="56"
            rx="3"
            pathLength="100"
            style={{ animationDelay: '.8s' }}
          />
          <text className="d-label" x="56" y="216">
            {t('DIAGRAM.DATA')}
          </text>
          <text className="d-index" x="264" y="216">03</text>
          <text className="d-value" x="56" y="239">
            {t('DIAGRAM.DATA_SUB')}
          </text>
        </g>
        <g>
          <rect className="node" x="40" y="282" width="240" height="80" rx="3" />
          <rect
            className="node-scan"
            x="40"
            y="282"
            width="240"
            height="80"
            rx="3"
            pathLength="100"
            style={{ animationDelay: '1.2s', strokeDasharray: '1.85 98.15' }}
          />
          <text className="d-label" x="56" y="302">
            {t('DIAGRAM.INTEGRATIONS')}
          </text>
          <text className="d-index" x="264" y="302">04</text>
          <text className="d-value" x="56" y="325">
            {t('DIAGRAM.INTEGRATIONS_SUB')}
          </text>
          <text className="d-value" x="56" y="347">
            {t('DIAGRAM.INTEGRATIONS_SUB_2')}
          </text>
        </g>
      </svg>
    </>
  );
}
