// Questions and answers shown on the landing page. The same list feeds the
// page's FAQPage structured data, so the visible text and the data match.
// `answer` is plain text; `link` points to the docs page with the details.
export interface FaqItem {
  question: string;
  answer: string;
  link: { href: string; label: string };
}

export const faq: FaqItem[] = [
  {
    question: 'What is Tuff?',
    answer:
      'Tuff is an open source command line tool and SDK for managing the capabilities of coding agents: skills, tools, MCP servers, hooks, and policies. It installs them from a local directory, a Git repository, an OCI registry, or its MCP catalog, records each one in a tuff.lock file, and shows when the files drift from what was installed.',
    link: { href: '/intro/', label: 'Intro' },
  },
  {
    question: 'Which coding agents does Tuff support?',
    answer:
      'Tuff has adapters for Claude Code, Codex, Cursor, OpenCode, and Pi. Its open-agents target writes skills to .agents/skills/, which GitHub Copilot, Gemini CLI, Windsurf, Amp, Goose, and JetBrains Junie also read.',
    link: { href: '/concepts/adapters/', label: 'Harness adapters' },
  },
  {
    question: 'How do I install Tuff?',
    answer:
      'Run uv tool install tuffcli, pip install tuffcli, brew install tuff after brew tap kannandreams/homebrew-tuff, or cargo install tuffcli. An install script is also available for macOS and Linux. Then run tuff init in a project.',
    link: { href: '/installation/', label: 'Installation' },
  },
  {
    question: 'How does Tuff manage MCP servers across agents?',
    answer:
      'An MCP server is declared once in tuff.toml. Tuff writes the matching entry into each agent’s config file, such as .mcp.json for Claude Code, .codex/config.toml for Codex, and .cursor/mcp.json for Cursor, and keeps secrets as environment variable references.',
    link: { href: '/primitives/mcp-servers/', label: 'MCP servers' },
  },
  {
    question: 'How does Tuff detect drift in agent files?',
    answer:
      'Tuff stores a baseline of every file it installs. tuff diff shows the changes since that baseline, and tuff check exits with an error when a tracked capability is missing or modified, so CI can fail the build.',
    link: { href: '/cli/ci/', label: 'Validate in CI' },
  },
  {
    question: 'Can one policy control several coding agents?',
    answer:
      'Yes. A Tuff policy declares deny and ask rules once and compiles them into the native permission rules of Claude Code, Codex, and OpenCode. Tuff records the rules an agent cannot enforce.',
    link: { href: '/primitives/policies/', label: 'Policies' },
  },
  {
    question: 'Does Tuff need an account or a hosted service?',
    answer:
      'No. Tuff keeps its state in files in your repository. Commit tuff.toml, tuff.lock, and the capability files, and every developer gets the same setup. Tuff Console is an optional self-hosted dashboard.',
    link: { href: '/concepts/lockfile/', label: 'The tuff.lock file' },
  },
  {
    question: 'Can I use Tuff from my own application?',
    answer:
      'Yes. The Python SDK (pip install tuff-sdk) and the Rust crate tuff-packs run the same engine as the tuff command. A plan lists each file an install would write, and apply writes them.',
    link: { href: '/sdk/', label: 'SDK overview' },
  },
  {
    question: 'Is Tuff free?',
    answer: 'Yes. Tuff is open source under the MIT license.',
    link: { href: 'https://github.com/kannandreams/tuff', label: 'GitHub' },
  },
];
