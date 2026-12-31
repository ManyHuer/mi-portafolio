import { useTranslation } from 'react-i18next';

export function CatalogDiagram() {
  const { t } = useTranslation();

  return (
    <svg
      className="diagram"
      viewBox="0 0 460 250"
      role="img"
      aria-label={t('PROJECTS.ITEMS.0.ARIA')}
    >
      <defs>
        <marker id="arw-p1" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill="#7893A6" />
        </marker>
      </defs>
      <path className="link flow" pathLength="1" d="M144 42 H152" markerEnd="url(#arw-p1)" />
      <path className="link flow" pathLength="1" d="M300 42 H308" markerEnd="url(#arw-p1)" />
      <path
        className="link flow"
        pathLength="1"
        style={{ animationDelay: '.16s' }}
        d="M230 72 V144"
        markerEnd="url(#arw-p1)"
      />
      <path
        className="link flow"
        pathLength="1"
        style={{ animationDelay: '.3s' }}
        d="M300 60 H386 V144"
        markerEnd="url(#arw-p1)"
      />
      <path className="link link--trace link--trace--proj" d="M230 72 V137" />
      <path
        className="link link--trace link--trace--proj"
        style={{ animationDelay: '.3s' }}
        d="M300 60 H386 V137"
      />
      <rect className="node" x="4" y="12" width="140" height="60" rx="3" />
      <rect
        className="node-scan"
        x="4"
        y="12"
        width="140"
        height="60"
        rx="3"
        pathLength="100"
        style={{ strokeDasharray: '2.786 97.214' }}
      />
      <text className="d-label" x="16" y="34">
        {t('DIAGRAMS.P1_FORM')}
      </text>
      <text className="d-value" x="16" y="56">React 19</text>
      <rect className="node" x="160" y="12" width="140" height="60" rx="3" />
      <rect
        className="node-scan"
        x="160"
        y="12"
        width="140"
        height="60"
        rx="3"
        pathLength="100"
        style={{ strokeDasharray: '2.786 97.214', animationDelay: '.5s' }}
      />
      <text className="d-label" x="172" y="34">
        {t('DIAGRAMS.P1_API')}
      </text>
      <text className="d-value" x="172" y="56">Express</text>
      <rect className="node" x="316" y="12" width="140" height="60" rx="3" />
      <rect
        className="node-scan"
        x="316"
        y="12"
        width="140"
        height="60"
        rx="3"
        pathLength="100"
        style={{ strokeDasharray: '2.786 97.214', animationDelay: '1s' }}
      />
      <text className="d-label" x="328" y="34">
        {t('DIAGRAMS.P1_DB')}
      </text>
      <text className="d-value" x="328" y="56">MongoDB</text>
      <rect className="node" x="160" y="152" width="140" height="58" rx="3" />
      <rect
        className="node-scan"
        x="160"
        y="152"
        width="140"
        height="58"
        rx="3"
        pathLength="100"
        style={{ strokeDasharray: '2.814 97.186', animationDelay: '1.5s' }}
      />
      <text className="d-label" x="172" y="173">
        {t('DIAGRAMS.P1_IMG')}
      </text>
      <text className="d-value" x="172" y="194">Cloudinary</text>
      <rect className="node" x="316" y="152" width="140" height="58" rx="3" />
      <rect
        className="node-scan"
        x="316"
        y="152"
        width="140"
        height="58"
        rx="3"
        pathLength="100"
        style={{ strokeDasharray: '2.814 97.186', animationDelay: '2s' }}
      />
      <text className="d-label" x="328" y="173">
        {t('DIAGRAMS.P1_EXPORT')}
      </text>
      <text className="d-value" x="328" y="194">Puppeteer</text>
    </svg>
  );
}

export function IvysDiagram() {
  const { t } = useTranslation();

  return (
    <svg
      className="diagram"
      viewBox="0 0 720 120"
      role="img"
      aria-label={t('PROJECTS.ITEMS.1.ARIA')}
    >
      <defs>
        <marker id="arw-p2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill="#7893A6" />
        </marker>
      </defs>
      <path className="link flow" pathLength="1" d="M156 60 H178" markerEnd="url(#arw-p2)" />
      <path
        className="link flow"
        pathLength="1"
        style={{ animationDelay: '.14s' }}
        d="M344 60 H366"
        markerEnd="url(#arw-p2)"
      />
      <path
        className="link flow"
        pathLength="1"
        style={{ animationDelay: '.28s' }}
        d="M532 60 H554"
        markerEnd="url(#arw-p2)"
      />
      <path className="link link--trace link--trace--proj" d="M156 60 H171" />
      <path
        className="link link--trace link--trace--proj"
        style={{ animationDelay: '.3s' }}
        d="M344 60 H359"
      />
      <path
        className="link link--trace link--trace--proj"
        style={{ animationDelay: '.6s' }}
        d="M532 60 H547"
      />
      <rect className="node" x="0" y="29" width="156" height="62" rx="3" />
      <rect
        className="node-scan"
        x="0"
        y="29"
        width="156"
        height="62"
        rx="3"
        pathLength="100"
        style={{ strokeDasharray: '2.553 97.447' }}
      />
      <text className="d-label" x="14" y="51">
        {t('DIAGRAMS.P2_CATALOG')}
      </text>
      <text className="d-value" x="14" y="73">React 19</text>
      <rect className="node" x="188" y="29" width="156" height="62" rx="3" />
      <rect
        className="node-scan"
        x="188"
        y="29"
        width="156"
        height="62"
        rx="3"
        pathLength="100"
        style={{ strokeDasharray: '2.553 97.447', animationDelay: '.5s' }}
      />
      <text className="d-label" x="202" y="51">
        {t('DIAGRAMS.P2_ROUTES')}
      </text>
      <text className="d-value" x="202" y="73">React Router 7</text>
      <rect className="node" x="376" y="29" width="156" height="62" rx="3" />
      <rect
        className="node-scan"
        x="376"
        y="29"
        width="156"
        height="62"
        rx="3"
        pathLength="100"
        style={{ strokeDasharray: '2.553 97.447', animationDelay: '1s' }}
      />
      <text className="d-label" x="390" y="51">
        {t('DIAGRAMS.P2_CART')}
      </text>
      <text className="d-value" x="390" y="73">
        {t('DIAGRAMS.P2_CART_VALUE')}
      </text>
      <rect className="node" x="564" y="29" width="156" height="62" rx="3" />
      <rect
        className="node-scan"
        x="564"
        y="29"
        width="156"
        height="62"
        rx="3"
        pathLength="100"
        style={{ strokeDasharray: '2.553 97.447', animationDelay: '1.5s' }}
      />
      <text className="d-label" x="578" y="51">
        {t('DIAGRAMS.P2_PERSIST')}
      </text>
      <text className="d-value" x="578" y="73">localStorage</text>
    </svg>
  );
}

export function PortfolioDiagram() {
  const { t } = useTranslation();

  return (
    <svg
      className="diagram"
      viewBox="0 0 220 300"
      role="img"
      aria-label={t('PROJECTS.ITEMS.2.ARIA')}
    >
      <defs>
        <marker id="arw-p3" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill="#7893A6" />
        </marker>
      </defs>
      <path className="link flow" pathLength="1" d="M110 78 V102" markerEnd="url(#arw-p3)" />
      <path
        className="link flow"
        pathLength="1"
        style={{ animationDelay: '.18s' }}
        d="M110 184 V208"
        markerEnd="url(#arw-p3)"
      />
      <path className="link link--trace link--trace--proj" d="M110 78 V95" />
      <path
        className="link link--trace link--trace--proj"
        style={{ animationDelay: '.3s' }}
        d="M110 184 V201"
      />
      <rect className="node" x="10" y="6" width="200" height="72" rx="3" />
      <rect
        className="node-scan"
        x="10"
        y="6"
        width="200"
        height="72"
        rx="3"
        pathLength="100"
        style={{ strokeDasharray: '2.041 97.959' }}
      />
      <text className="d-label" x="24" y="30">
        {t('DIAGRAMS.P3_UI')}
      </text>
      <text className="d-value" x="24" y="54">React 19</text>
      <rect className="node" x="10" y="112" width="200" height="72" rx="3" />
      <rect
        className="node-scan"
        x="10"
        y="112"
        width="200"
        height="72"
        rx="3"
        pathLength="100"
        style={{ strokeDasharray: '2.041 97.959', animationDelay: '.5s' }}
      />
      <text className="d-label" x="24" y="136">
        {t('DIAGRAMS.P3_LANG')}
      </text>
      <text className="d-value" x="24" y="160">i18next</text>
      <rect className="node" x="10" y="218" width="200" height="72" rx="3" />
      <rect
        className="node-scan"
        x="10"
        y="218"
        width="200"
        height="72"
        rx="3"
        pathLength="100"
        style={{ strokeDasharray: '2.041 97.959', animationDelay: '1s' }}
      />
      <text className="d-label" x="24" y="242">
        {t('DIAGRAMS.P3_DEPLOY')}
      </text>
      <text className="d-value" x="24" y="266">AWS Amplify</text>
    </svg>
  );
}
