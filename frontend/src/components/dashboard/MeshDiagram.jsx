import './MeshDiagram.css';

/**
 * Hero illustration: three runtimes inside one JVM, all touching the same Java HashMap.
 * The flowing dashes are the single animated moment on the home page (switched off for reduced motion).
 */
export default function MeshDiagram() {
  return (
    <figure className="mesh">
      <svg viewBox="0 0 520 430" role="img" aria-labelledby="mesh-title mesh-desc">
        <title id="mesh-title">Python, JavaScript and Java sharing one HashMap inside one JVM</title>
        <desc id="mesh-desc">
          A dashed boundary labelled one JVM process contains a Java HashMap in the centre. GraalPy, GraalJS and the
          Spring Boot service each connect to it.
        </desc>

        <rect x="14" y="14" width="492" height="402" rx="20" className="mesh__jvm" />
        <text x="36" y="46" className="mesh__jvm-label">One JVM process</text>

        {/* links */}
        <path d="M122 118 L222 192" className="mesh__link mesh__link--py" />
        <path d="M398 118 L298 192" className="mesh__link mesh__link--js" />
        <path d="M260 312 L260 246" className="mesh__link mesh__link--java" />

        {/* shared map */}
        <rect x="180" y="192" width="160" height="54" rx="10" className="mesh__map" />
        <text x="260" y="216" textAnchor="middle" className="mesh__map-title">data</text>
        <text x="260" y="234" textAnchor="middle" className="mesh__sub">Java HashMap, shared</text>

        {/* nodes */}
        <g>
          <rect x="44" y="74" width="156" height="58" rx="10" className="mesh__node mesh__node--py" />
          <text x="64" y="100" className="mesh__node-title">Python</text>
          <text x="64" y="120" className="mesh__sub">GraalPy runtime</text>
        </g>
        <g>
          <rect x="320" y="74" width="156" height="58" rx="10" className="mesh__node mesh__node--js" />
          <text x="340" y="100" className="mesh__node-title">JavaScript</text>
          <text x="340" y="120" className="mesh__sub">GraalJS runtime</text>
        </g>
        <g>
          <rect x="182" y="312" width="156" height="58" rx="10" className="mesh__node mesh__node--java" />
          <text x="202" y="338" className="mesh__node-title">Spring Boot</text>
          <text x="202" y="358" className="mesh__sub">Java 17 service</text>
        </g>

        <text x="260" y="398" textAnchor="middle" className="mesh__caption">
          No network hop between the three
        </text>
      </svg>
    </figure>
  );
}
