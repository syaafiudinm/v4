import { useTheme } from '@/Contexts/ThemeContext';
import {
    currentlyLearning,
    education,
    experiences,
    skillCategories,
} from '@/data/about';
import { Post, Project } from '@/types/models';
import { Link, router } from '@inertiajs/react';
import {
    KeyboardEvent,
    ReactNode,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from 'react';

interface TerminalProps {
    projects?: Project[];
    posts?: Post[];
    /** Command typed out and run automatically when the terminal mounts. */
    autoRun?: string;
}

interface Entry {
    id: number;
    command?: string;
    output: ReactNode;
    pending: boolean;
}

const PROMPT = 'guest@syafiudin:~$';

const PAGES: Record<string, string> = {
    home: '/',
    about: '/about',
    projects: '/projects',
    blog: '/posts',
    posts: '/posts',
    contact: '/contact',
};

const COMMANDS = [
    'help',
    'about',
    'whoami',
    'ls',
    'cd',
    'projects',
    'posts',
    'contact',
    'theme',
    'clear',
] as const;

// Palette: each token pairs a light-mode colour with its dark-mode twin.
const promptClass = 'text-green-700 dark:text-green-400';
const linkClass =
    'text-blue-700 underline-offset-2 hover:text-blue-800 hover:underline dark:text-blue-400 dark:hover:text-blue-300';
const mutedClass = 'text-gray-500';
const labelClass = 'text-gray-600 dark:text-gray-400';
const errorClass = 'text-red-600 dark:text-red-400';
const warnClass = 'text-amber-600 dark:text-yellow-400';

const SPINNER_FRAMES = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
const THINK_MS = 380;
const MS_PER_LINE = 70;
const AUTORUN_DELAY_MS = 700;
const TYPE_MS = 65;

const QUICK_COMMANDS = ['projects', 'about', 'posts', 'contact', 'help'];

function prefersReducedMotion() {
    return (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
}

function Spinner() {
    const [frame, setFrame] = useState(0);
    useEffect(() => {
        const t = setInterval(
            () => setFrame((f) => (f + 1) % SPINNER_FRAMES.length),
            80,
        );
        return () => clearInterval(t);
    }, []);
    return (
        <span className={mutedClass}>
            <span className={promptClass}>{SPINNER_FRAMES[frame]}</span>{' '}
            generating…
        </span>
    );
}

/** Reveals its content top-to-bottom one line at a time, like streamed output. */
function Reveal({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el || prefersReducedMotion() || !el.animate) return;
        const lineHeight = parseFloat(getComputedStyle(el).lineHeight) || 20;
        const lines = Math.max(1, Math.round(el.offsetHeight / lineHeight));
        el.animate(
            [
                { clipPath: 'inset(0 0 100% 0)', opacity: 0.6 },
                { clipPath: 'inset(0 0 0 0)', opacity: 1 },
            ],
            {
                duration: lines * MS_PER_LINE + 80,
                easing: `steps(${lines + 1}, end)`,
                fill: 'backwards',
            },
        );
    }, []);

    return <div ref={ref}>{children}</div>;
}

function ExternalLink({
    href,
    children,
}: {
    href: string;
    children: ReactNode;
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
        >
            {children}
        </a>
    );
}

function ProjectEntry({ project }: { project: Project }) {
    const tags = project.tags ?? [];
    const hasLinks = project.demo_url || project.github_url;
    return (
        <div>
            <div className="flex flex-wrap items-baseline gap-x-2">
                <span className={promptClass}>▸</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {project.title}
                </span>
                {tags.length > 0 && (
                    <span className={mutedClass}>[{tags.join(', ')}]</span>
                )}
            </div>
            {project.description && (
                <p className={`truncate pl-4 ${labelClass}`}>
                    {project.description}
                </p>
            )}
            {hasLinks && (
                <div className="flex gap-4 pl-4">
                    {project.demo_url && (
                        <ExternalLink href={project.demo_url}>
                            demo ↗
                        </ExternalLink>
                    )}
                    {project.github_url && (
                        <ExternalLink href={project.github_url}>
                            source ↗
                        </ExternalLink>
                    )}
                </div>
            )}
        </div>
    );
}

function AboutHeading({ children }: { children: ReactNode }) {
    return (
        <div className="font-semibold text-gray-900 dark:text-gray-100">
            # {children}
        </div>
    );
}

function AboutOutput() {
    const university = education[0];
    return (
        <div className="space-y-3">
            <div>
                <div className="font-semibold text-gray-900 dark:text-gray-100">
                    Andi Syafiudin Musafir
                </div>
                <div className={labelClass}>
                    Software engineer building scalable applications that solve
                    real-world problems.
                </div>
            </div>

            <div>
                <AboutHeading>experience</AboutHeading>
                {experiences.map((exp) => (
                    <div
                        key={`${exp.company}-${exp.position}`}
                        className="flex flex-wrap gap-x-2"
                    >
                        <span className={promptClass}>▸</span>
                        <span>
                            {exp.position} <span className={mutedClass}>@</span>{' '}
                            {exp.company}
                        </span>
                        <span className={mutedClass}>({exp.period})</span>
                    </div>
                ))}
            </div>

            {university && (
                <div>
                    <AboutHeading>education</AboutHeading>
                    <div className="flex flex-wrap gap-x-2">
                        <span className={promptClass}>▸</span>
                        <span>
                            {university.degree}{' '}
                            <span className={mutedClass}>@</span>{' '}
                            {university.school}
                        </span>
                        <span className={mutedClass}>
                            ({university.period})
                        </span>
                    </div>
                </div>
            )}

            <div>
                <AboutHeading>skills</AboutHeading>
                <div className="grid grid-cols-[auto_1fr] gap-x-4">
                    {skillCategories.map((cat) => (
                        <div key={cat.label} className="contents">
                            <span className={labelClass}>
                                {cat.label.toLowerCase()}
                            </span>
                            <span>
                                {cat.skills.map((s) => s.name).join(', ')}
                            </span>
                        </div>
                    ))}
                    <span className={labelClass}>learning</span>
                    <span className={warnClass}>
                        {currentlyLearning.join(', ')}
                    </span>
                </div>
            </div>

            <div className="flex flex-wrap gap-x-6">
                <Link href="/about" className={linkClass}>
                    → read more
                </Link>
                <a href="/cv_syafiudin-6.pdf" download className={linkClass}>
                    ↓ download CV
                </a>
            </div>
        </div>
    );
}

function HelpOutput() {
    const rows: [string, string][] = [
        ['about', 'experience, education & skills'],
        ['whoami', 'a short intro'],
        ['ls', 'list pages on this site'],
        ['cd <page>', 'go to a page, e.g. cd about'],
        ['projects', 'featured projects'],
        ['posts', 'recent writing'],
        ['contact', 'ways to reach me'],
        ['theme', 'toggle light / dark mode'],
        ['clear', 'clear the screen'],
    ];
    return (
        <div className="grid grid-cols-[auto_1fr] gap-x-6">
            {rows.map(([cmd, desc]) => (
                <div key={cmd} className="contents">
                    <span className={promptClass}>{cmd}</span>
                    <span className={labelClass}>{desc}</span>
                </div>
            ))}
        </div>
    );
}

export default function Terminal({
    projects = [],
    posts = [],
    autoRun,
}: TerminalProps) {
    const { isDark, toggleTheme } = useTheme();
    const [entries, setEntries] = useState<Entry[]>([
        {
            id: 0,
            output: (
                <span className={labelClass}>
                    Welcome! Type <span className={promptClass}>help</span> or
                    tap a command below.
                </span>
            ),
            pending: false,
        },
    ]);
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState<number | null>(null);
    const nextId = useRef(1);
    const inputRef = useRef<HTMLInputElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
    // Auto-typing state: the text typed so far and the timers driving it.
    const typingTimers = useRef(new Set<ReturnType<typeof setTimeout>>());
    const typed = useRef<{ text: string; target: string } | null>(null);

    useEffect(() => {
        const el = scrollRef.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [entries]);

    useEffect(() => {
        const pending = timers.current;
        const typing = typingTimers.current;
        return () => {
            pending.forEach(clearTimeout);
            typing.forEach(clearTimeout);
        };
    }, []);

    const run = (raw: string): ReactNode | 'clear' => {
        const [cmd = '', ...args] = raw.trim().split(/\s+/);
        const arg = args.join(' ').toLowerCase();

        switch (cmd.toLowerCase()) {
            case '':
                return null;
            case 'help':
                return <HelpOutput />;
            case 'about':
                return <AboutOutput />;
            case 'whoami':
                return (
                    <span>
                        Andi Syafiudin Musafir — software engineer in Indonesia.
                        I build with Laravel, React and Go.
                    </span>
                );
            case 'ls':
                return (
                    <div className="flex flex-wrap gap-x-6">
                        {['home', 'about', 'projects', 'blog', 'contact'].map(
                            (p) => (
                                <Link
                                    key={p}
                                    href={PAGES[p]}
                                    className={linkClass}
                                >
                                    {p}/
                                </Link>
                            ),
                        )}
                    </div>
                );
            case 'cd': {
                const target = arg.replace(/^\/|\/$/g, '');
                if (!target || target === '~' || target === '..') {
                    return <span className={mutedClass}>Already home.</span>;
                }
                const href = PAGES[target];
                if (!href) {
                    return (
                        <span className={errorClass}>
                            cd: no such page: {target}. Try{' '}
                            <span className={promptClass}>ls</span>.
                        </span>
                    );
                }
                router.visit(href);
                return <span className={mutedClass}>Opening {target}…</span>;
            }
            case 'projects':
                if (projects.length === 0) {
                    return (
                        <span className={mutedClass}>
                            No featured projects yet.
                        </span>
                    );
                }
                return (
                    <div className="space-y-3">
                        <div className={mutedClass}>
                            {projects.length} featured project
                            {projects.length === 1 ? '' : 's'}
                        </div>
                        {projects.map((p) => (
                            <ProjectEntry key={p.id} project={p} />
                        ))}
                        <Link href="/projects" className={linkClass}>
                            → view all projects
                        </Link>
                    </div>
                );
            case 'posts':
            case 'blog':
                if (posts.length === 0) {
                    return <span className={mutedClass}>No posts yet.</span>;
                }
                return (
                    <ul>
                        {posts.map((p) => (
                            <li key={p.id}>
                                <span className={mutedClass}>- </span>
                                <Link
                                    href={`/post/${p.slug}`}
                                    className={linkClass}
                                >
                                    {p.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                );
            case 'contact':
                return (
                    <div className="grid grid-cols-[auto_1fr] gap-x-6">
                        <span className={labelClass}>form</span>
                        <Link href="/contact" className={linkClass}>
                            /contact
                        </Link>
                        <span className={labelClass}>github</span>
                        <a
                            href="https://github.com/syaafiudinm"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkClass}
                        >
                            github.com/syaafiudinm
                        </a>
                        <span className={labelClass}>linkedin</span>
                        <a
                            href="https://www.linkedin.com/in/andi-syafiudin-musafir-a3b85a287/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkClass}
                        >
                            linkedin.com/in/andi-syafiudin-musafir
                        </a>
                    </div>
                );
            case 'theme':
                toggleTheme();
                return (
                    <span className={mutedClass}>
                        Switched to {isDark ? 'light' : 'dark'} mode.
                    </span>
                );
            case 'clear':
                return 'clear';
            case 'sudo':
                return (
                    <span className={warnClass}>
                        Nice try. This incident will be reported. 🙂
                    </span>
                );
            default:
                return (
                    <span className={errorClass}>
                        command not found: {cmd}. Type{' '}
                        <span className={promptClass}>help</span>.
                    </span>
                );
        }
    };

    const clearScreen = () => {
        timers.current.forEach(clearTimeout);
        timers.current.clear();
        setEntries([]);
    };

    const execute = (command: string) => {
        const output = run(command);
        setInput('');
        setHistoryIndex(null);
        if (command.trim()) setHistory((h) => [...h, command.trim()]);
        if (output === 'clear') {
            clearScreen();
            return;
        }

        const id = nextId.current++;
        // Blank lines and reduced-motion users skip the "thinking" pause.
        const pending = output !== null && !prefersReducedMotion();
        setEntries((prev) => [...prev, { id, command, output, pending }]);
        if (!pending) return;

        const t = setTimeout(
            () => {
                timers.current.delete(t);
                setEntries((prev) =>
                    prev.map((e) =>
                        e.id === id ? { ...e, pending: false } : e,
                    ),
                );
            },
            THINK_MS + Math.random() * 200,
        );
        timers.current.add(t);
    };

    const stopTyping = () => {
        typingTimers.current.forEach(clearTimeout);
        typingTimers.current.clear();
        const was = typed.current;
        typed.current = null;
        return was;
    };

    /** Types `command` into the prompt one character at a time, then runs it. */
    const typeAndRun = (command: string, delay = 0) => {
        stopTyping();
        if (prefersReducedMotion()) {
            setInput('');
            execute(command);
            return;
        }
        typed.current = { text: '', target: command };
        setInput('');
        const schedule = (fn: () => void, ms: number) => {
            const t = setTimeout(() => {
                typingTimers.current.delete(t);
                fn();
            }, ms);
            typingTimers.current.add(t);
        };
        [...command].forEach((_, i) => {
            schedule(
                () => {
                    const text = command.slice(0, i + 1);
                    if (typed.current) typed.current.text = text;
                    setInput(text);
                },
                delay + (i + 1) * TYPE_MS,
            );
        });
        schedule(
            () => {
                typed.current = null;
                execute(command);
            },
            delay + (command.length + 2) * TYPE_MS,
        );
    };

    // Latest typeAndRun for the mount effect, without re-running it on renders.
    const typeAndRunRef = useRef(typeAndRun);
    typeAndRunRef.current = typeAndRun;

    useEffect(() => {
        if (autoRun) typeAndRunRef.current(autoRun, AUTORUN_DELAY_MS);
    }, [autoRun]);

    const handleChange = (value: string) => {
        // The visitor took over mid auto-type: keep only what they typed.
        const was = stopTyping();
        if (was && value.startsWith(was.text)) {
            value = value.slice(was.text.length);
        }
        setInput(value);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            // Enter during auto-type runs the full command right away.
            const was = stopTyping();
            execute(was ? was.target : input);
        } else if (e.key === 'ArrowUp') {
            if (history.length === 0) return;
            e.preventDefault();
            const i =
                historyIndex === null
                    ? history.length - 1
                    : Math.max(0, historyIndex - 1);
            setHistoryIndex(i);
            setInput(history[i]);
        } else if (e.key === 'ArrowDown') {
            if (historyIndex === null) return;
            e.preventDefault();
            const i = historyIndex + 1;
            if (i >= history.length) {
                setHistoryIndex(null);
                setInput('');
            } else {
                setHistoryIndex(i);
                setInput(history[i]);
            }
        } else if (e.key === 'Tab') {
            const value = input.trimStart();
            if (!value) return;
            e.preventDefault();
            const [cmd, partial] = value.split(/\s+/, 2);
            if (partial !== undefined && cmd === 'cd') {
                const match = Object.keys(PAGES).find((p) =>
                    p.startsWith(partial.toLowerCase()),
                );
                if (match) setInput(`cd ${match}`);
            } else if (partial === undefined) {
                const match = COMMANDS.find((c) =>
                    c.startsWith(cmd.toLowerCase()),
                );
                if (match) setInput(match + (match === 'cd' ? ' ' : ''));
            }
        } else if (e.key === 'l' && e.ctrlKey) {
            e.preventDefault();
            clearScreen();
        }
    };

    return (
        <div
            className="overflow-hidden rounded-lg border border-gray-200 bg-gray-50 font-mono text-sm text-gray-800 shadow-sm transition-colors duration-300 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
            onClick={() => {
                // Don't steal focus when the user is selecting output text.
                if (!window.getSelection()?.toString())
                    inputRef.current?.focus();
            }}
        >
            <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-100 px-4 py-2.5 transition-colors duration-300 dark:border-gray-800 dark:bg-gray-950/40">
                <span className="size-3 rounded-full bg-red-500/80" />
                <span className="size-3 rounded-full bg-yellow-500/80" />
                <span className="size-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-xs text-gray-500">
                    ~/syafiudin — zsh
                </span>
            </div>

            <div
                ref={scrollRef}
                className="h-80 space-y-2 overflow-y-auto px-4 py-3 leading-relaxed sm:h-96"
                aria-live="polite"
            >
                {entries.map((entry) => (
                    <div key={entry.id}>
                        {entry.command !== undefined && (
                            <div>
                                <span className={promptClass}>{PROMPT}</span>{' '}
                                <span>{entry.command}</span>
                            </div>
                        )}
                        {entry.pending ? (
                            <Spinner />
                        ) : (
                            entry.output && <Reveal>{entry.output}</Reveal>
                        )}
                    </div>
                ))}

                <div className="flex items-center gap-2">
                    <label
                        htmlFor="terminal-input"
                        className={`shrink-0 ${promptClass}`}
                    >
                        {PROMPT}
                    </label>
                    <input
                        id="terminal-input"
                        ref={inputRef}
                        value={input}
                        onChange={(e) => handleChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="min-w-0 flex-1 bg-transparent text-gray-900 caret-green-700 outline-none placeholder:text-gray-400 dark:text-gray-100 dark:caret-green-400 dark:placeholder:text-gray-600"
                        autoComplete="off"
                        autoCapitalize="off"
                        autoCorrect="off"
                        spellCheck={false}
                        aria-label="Terminal command"
                        placeholder="type help"
                    />
                </div>
            </div>

            <div
                className="flex flex-wrap items-center gap-2 border-t border-gray-200 px-4 py-2.5 transition-colors duration-300 dark:border-gray-800"
                // Chips run commands themselves; don't pop the mobile keyboard.
                onClick={(e) => e.stopPropagation()}
            >
                <span className={`text-xs ${mutedClass}`}>try:</span>
                {QUICK_COMMANDS.map((cmd) => (
                    <button
                        key={cmd}
                        type="button"
                        onClick={() => typeAndRun(cmd)}
                        className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs text-gray-700 transition-colors hover:border-green-700 hover:text-green-700 focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:outline-none dark:border-gray-700 dark:bg-gray-950/40 dark:text-gray-300 dark:hover:border-green-400 dark:hover:text-green-400 dark:focus-visible:ring-green-400"
                    >
                        {cmd}
                    </button>
                ))}
            </div>
        </div>
    );
}
