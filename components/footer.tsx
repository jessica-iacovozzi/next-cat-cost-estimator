export default function Footer() {
    return (
    <footer id="footer" className="w-full border-t border-border/60 py-8">
        <div className="max-w-5xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-display text-sm text-muted-foreground">
                Whisker Budget
            </p>
            <p className="text-xs text-muted-foreground">
                Made by{" "}
                <a
                    href="https://jessicaiacovozzi.vercel.app/"
                    target="_blank"
                    className="font-medium text-foreground/70 hover:text-primary transition-colors"
                    rel="noreferrer"
                    aria-label="Jessica Iacovozzi (opens my portfolio in a new tab)"
                >
                    Jessica Iacovozzi
                </a>
            </p>
        </div>
    </footer>
    );
}
