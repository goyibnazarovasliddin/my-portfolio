const ErrorPage = () => {
    const codeLines = [
        { type: 'code', content: <><span className="code-keyword">const</span> <span className="code-variable">page</span> = <span className="code-function">findPage</span>(<span className="code-string">'you-were-looking-for'</span>);</> },
        { type: 'br' },
        { type: 'code', content: <><span className="code-keyword">if</span> (!<span className="code-variable">page</span>) {"{"}</> },
        { type: 'code', content: <>&nbsp;&nbsp;<span className="code-variable">console</span>.<span className="code-function">log</span>(<span className="code-string">"Oops! Looks like you took a wrong turn."</span>);</> },
        { type: 'code', content: <>&nbsp;&nbsp;<span className="code-variable">console</span>.<span className="code-function">log</span>(<span className="code-string">"But hey, since you're here..."</span>);</> },
        { type: 'code', content: <>&nbsp;&nbsp;<span className="code-variable">console</span>.<span className="code-function">log</span>(<span className="code-string">"🔍 Go back to the homepage!"</span>);</> },
        { type: 'code', content: <>&nbsp;&nbsp;<span className="code-keyword">throw new</span> <span className="code-function">Error</span>(<span className="code-string">"404: PageNotFoundError 🧐"</span>);</> },
        { type: 'code', content: <><span className="code-variable">{"}"}</span></> },
        { type: 'br' },
        { type: 'comment', content: '/* Suggestions:' },
        { type: 'comment', content: ' * - Check the URL for typos' },
        { type: 'comment', content: ' * - Use the site navigation' },
        { type: 'comment', content: ' * - Or hit CTRL+Z in real life 🥲' },
        { type: 'comment', content: ' */' },
        { type: 'br' },
        { type: 'code', content: <><span className="code-function">redirect</span>(<span className="code-string">'home'</span>);</> },
    ]

    // Timing constants
    const startDelay = 0.8;
    const lineDuration = 0.3; // Speed up: From 0.6 to 0.3
    const pauseBetweenLines = 0.05; // Tighten gap

    return (
        <div className="error-page">
            <div className="error-graphic fade-seq" style={{ animationDelay: '0.1s' }}>
                <span className="neon-digit digit-4">404</span>
            </div>
            <div className="code-editor fade-seq" style={{ animationDelay: '0.3s' }}>
                <div className="line-numbers">
                    {codeLines.map((_, i) => (
                        <div
                            key={i}
                            className="line-number"
                            style={{ animationDelay: `${startDelay + i * (lineDuration + pauseBetweenLines)}s` }}
                        >
                            {i + 1}
                        </div>
                    ))}
                </div>
                <div className="code-content">
                    {codeLines.map((line, i) => {
                        const delay = `${startDelay + i * (lineDuration + pauseBetweenLines)}s`;
                        if (line.type === 'br') return <br key={i} />;
                        return (
                            <div key={i} className={line.type === 'comment' ? 'code-comment' : ''} style={{ display: 'flex' }}>
                                <span
                                    className="type-line"
                                    style={{
                                        animationDelay: delay,
                                        animationDuration: `${lineDuration}s`
                                    }}
                                >
                                    {line.content}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default ErrorPage
