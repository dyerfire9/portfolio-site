import "./home.css";

const codeLines = [
    [{ text: "# From source data to reporting", className: "code-comment" }],
    [
        { text: "def", className: "code-keyword" },
        { text: " " },
        { text: "build_report", className: "code-name" },
        { text: "(source):" }
    ],
    [{ text: "    rows = extract(source)" }],
    [{ text: "    clean = transform(rows)" }],
    [
        { text: "    " },
        { text: "return", className: "code-keyword" },
        { text: " load(clean)" }
    ]
];

export default function Home() {
    return (
        <section className="home" aria-labelledby="home-name">
            <div className="home-container">
                <div>
                    <h1 id="home-name" className="home-name">Abdul Mannan<span>.</span></h1>
                    <p className="home-role">Data Engineer &amp;<br /> Business Intelligence Analyst</p>
                    <p className="home-bio">
                        I build data pipelines and turn complex datasets into dashboards and reports
                        that help teams make decisions.
                    </p>
                    <div className="home-actions">
                        <a className="button button-primary" href="#project">View Projects <span aria-hidden="true">↘</span></a>
                    </div>
                </div>
                <div className="home-terminal" aria-hidden="true">
                    <div className="home-terminal-bar"><span>● ● ●</span> pipeline.py</div>
                    <pre><code>
                        {codeLines.map((tokens, index) => {
                            const text = tokens.map(token => token.text).join("");

                            return (
                                <span className="code-line" key={text}
                                    style={{ "--characters": text.length, "--line-index": index }}>
                                    {tokens.map(token => <span className={token.className} key={token.text}>{token.text}</span>)}
                                </span>
                            );
                        })}
                    </code></pre>
                </div>
            </div>
        </section>
    );
}
