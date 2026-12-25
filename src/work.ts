export interface Project {
  slug: string;
  title: string;
  summary: string;
  stack: string;
  role: string;
  url?: string;
  intro: string;
  sections: [heading: string, text: string][];
  related: string;
}

export const work: Project[] = [
  {
    slug: 'ananta-market-stack',
    title: 'Ananta Market Stack',
    summary:
      'A research assistant for market teams that lives on their own server, with their broker accounts, a real browser and Python to hand.',
    stack: 'Python, FastAPI, Next.js, Postgres, Redis, Docker',
    role: 'Lead developer',
    url: 'https://github.com/manasijatech/ananta-market-stack',
    intro:
      'Ask it something about the market and it goes and finds out, using your accounts, a real browser and Python it writes on the spot. The whole thing installs on a server you own.',
    sections: [
      [
        'Eight brokers that agree on nothing',
        'Every broker has its own name for the same share, its own idea of an order and its own login that expires overnight. Each one gets a small adapter, and everything above that sees a single shape. The chat, the alerts and the charts don’t need to know which broker they’re talking to.',
      ],
      [
        'An agent that shares the building',
        'It runs next to the database, with real accounts attached, so much of the design is about what it can’t do. Its code runs in a sandbox with no network. Its browser belongs to one person. It can read orders and has no way to place one. Changes that matter wait for somebody to say yes.',
      ],
      [
        'One machine, and no bigger one coming',
        'Workers, browsers, sandboxes and the database all draw on the same memory. New work starts only when there’s room for it, and a run that’s interrupted by a restart is picked up again.',
      ],
      [
        'What’s on GitHub',
        'The public repository has the broker connections, portfolio views, alerts, and the assistant with its Python sandbox. The shared browser and the controls for larger teams are in the version companies run.',
      ],
    ],
    related: 'browser-agents-identity-infrastructure',
  },
  {
    slug: 'research-chat',
    title: 'Research chat',
    summary:
      'Ask a market question, close the tab, and come back to an answer that kept going without you.',
    stack: 'Python, FastAPI, Celery, Redis Streams, Server-sent events',
    role: 'Designed the resumable runs',
    intro:
      'You ask about the market in plain words, and a few specialist agents look things up and write the answer. That can take a while, so it doesn’t need you to stay. My main part is the run that carries on when you leave.',
    sections: [
      [
        'The answer doesn’t live in your tab',
        'The easy way to build a chat is to write the reply straight down the connection that asked for it. Then a phone locks, the connection closes and the work is thrown away. Here the question starts a job on the server, and the job writes each piece of the reply to a log. Your tab only reads the log, so it can stop and start as often as it likes.',
      ],
      [
        'The last few words',
        'There’s an awkward moment at the very end. The reader sees that the job is finished and closes, just as the last words are landing in the log. So it checks whether the job is finished first and reads the log second. Anything that slipped in between is picked up before it closes.',
      ],
      [
        'Several specialists, one set of notes',
        'Prices, filings and news each have their own specialist, and they can work side by side. Left alone, they’d keep looking up the same things. During a run they share what they’ve already fetched, and if two of them ask for the same thing at the same moment, it’s only fetched once.',
      ],
      [
        'Thinking until there’s nothing left',
        'A model that reasons before it answers can spend its whole allowance on the reasoning. One run did exactly that and came back with no answer at all. Now the thinking has a limit of its own, and an empty reply is tried again on a second model.',
      ],
    ],
    related: 'context-engineering-ai-agents-working-state',
  },
  {
    slug: 'real-time-market-feeds',
    title: 'Market feeds',
    summary:
      'Live company updates for other people’s software, and a way to catch up after the connection drops.',
    stack: 'Python, FastAPI, WebSockets, Redis Streams, MongoDB',
    role: 'Built the resumable feed',
    intro:
      'Developers subscribe to the companies they follow and hear about each update as it’s published, corrected or withdrawn. It’s run by a small team, and my part is the feed you can drop off and pick up again where you left it.',
    sections: [
      [
        'Joining a moving train',
        'A new client needs the current list and then every change after it. Fetch the list first and anything published before you start listening is gone. So the server starts listening first and sets aside what arrives. Then it reads the list, sends it, and lets through only the updates that are newer.',
      ],
      [
        'Numbers that can’t skip',
        'A client says “I’m at 104” and expects everything after that. If two updates are being saved at once, 106 can land before 105, and a client that has seen 106 will never ask for 105. Each update takes its number inside the same transaction that saves it, one at a time.',
      ],
      [
        'A correction is an update too',
        'Updates get revised, and sometimes they’re taken back. Every item carries a revision, so an older copy that turns up late can’t replace a newer one. A withdrawal is sent as an update of its own. Otherwise the client would keep showing something that’s no longer true.',
      ],
      [
        'Hanging up on purpose',
        'Sometimes it’s the server that loses its connection to the stream behind it. It could reconnect and say nothing, and every client would have a gap it doesn’t know about. Instead it disconnects them. They come back, say where they were, and get what they missed.',
      ],
    ],
    related: 'redis-production-patterns-cache-queues-locks',
  },
  {
    slug: 'voice-agent',
    title: 'Voice agent',
    summary:
      'Say a trade note, a question, or both in one breath, and each part goes to the right place.',
    stack: 'Python, FastAPI, SQLite, Redis, Speech to text and back',
    role: 'Built the trade journal',
    intro:
      'Record a question and hear the answer, or talk through a trade and have it saved as a proper journal entry. I built the journal and the first version of what decides between the two.',
    sections: [
      [
        'Two requests in one breath',
        'People don’t speak one request at a time. They’ll log a trade and ask for the news in the same sentence. If the system has to pick one, the other disappears and nobody is told. So when the wording points to both, a plain rule overrules the model and both go ahead, the note first.',
      ],
      [
        'What “that” means',
        '“Make that forty” is useless without the note before it. Each new recording is read next to a short summary of the last entry and the recent conversation. If more than one entry could fit, it asks which one, because quietly editing the wrong trade is far worse than one extra question.',
      ],
      [
        'Names are the hard words',
        'In a question about a company, the name is the word that matters most and the one that’s easiest to mishear. When there’s doubt you pick the right one from a short list, and the answer starts again with the correction.',
      ],
      [
        'Where the seconds go',
        'Silence feels longer than a loading screen. Every stage of a reply is timed, and whatever the stages can’t explain gets a line of its own, so lost time shows up as a number to go and find.',
      ],
    ],
    related: 'agent-context-compaction-checkpoints',
  },
];
