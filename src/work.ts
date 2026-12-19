export const work = [
  {
    slug: 'ananta-market-stack',
    image: '/ananta.webp',
    title: 'Ananta Market Stack',
    summary: 'A self-hosted research platform for Indian markets.',
    stack: [
      ['python', 'Python'],
      ['bolt-filled', 'FastAPI'],
      ['docker', 'Docker'],
    ],
    intro:
      'I led development of a self-hosted financial research platform at Manasija Technologies.',
    url: 'https://github.com/manasijatech/ananta-market-stack',
    sections: [
      [
        'One API, different brokers',
        'Each broker has its own API. I built a shared interface so the same research tools could work across accounts while respecting each user’s permissions.',
      ],
      [
        'Running agent code safely',
        'The agent runs Python in an isolated sandbox. The backend handles authorized requests without handing credentials to the code. I used blind evaluations of accuracy and citations to decide when to use Python and when to call tools directly.',
      ],
      [
        'From a conversation to a workflow',
        'I built an agent that discovers tools at runtime. A user can describe a market alert in chat, adjust the conditions and activate it. A canvas alongside the conversation shows charts, custom widgets and backtests.',
      ],
      [
        'Keeping browser tasks running',
        'Some research requires a signed-in browser. I built a browser broker that keeps profiles separate and gives each agent session its own window. Tasks can continue on the server after the user disconnects.',
      ],
    ],
    related: 'browser-agents-identity-infrastructure',
  },
  {
    slug: 'myuki-chat',
    image: '/myuki.webp',
    title: 'Myuki Chat',
    summary: 'A research assistant that picks up where you left off.',
    stack: [
      ['python', 'Python'],
      ['brand-openai', 'Agents SDK'],
      ['broadcast', 'SSE'],
    ],
    intro:
      'I designed a streaming research assistant at Manasija Technologies. Specialist agents work in parallel and share their findings.',
    sections: [
      [
        'Sharing research',
        'Several parts of a market question can depend on the same quote or filing. I designed the agents to reuse tool results across a run so each specialist can build on work already done.',
      ],
      [
        'Resuming a reply',
        'I separated the agent run from the connection carrying the response. A returning client can pick up the stream without starting another run.',
      ],
    ],
    related: 'context-engineering-ai-agents-working-state',
  },
  {
    slug: 'real-time-market-feeds',
    icon: 'chart-line',
    color: '#61bd9a',
    title: 'Market feeds',
    summary: 'Live market updates with replay after a disconnect.',
    stack: [
      ['stack-2', 'Redis Streams'],
      ['broadcast', 'WebSockets'],
    ],
    intro:
      'At Manasija Technologies, I replaced delayed snapshots with event streams that refresh market analysis as prices and filings change.',
    sections: [
      [
        'The gap during a deployment',
        'A WebSocket connection can drop during a release. By the time the client reconnects, several updates may have gone by. I built a resumable feed with Redis Streams and a transactional outbox to make those updates available for replay.',
      ],
      [
        'Checking recovery',
        'I tested with a live client across deployment-related disconnects and verified that it recovered every missed update in the test.',
      ],
      [
        'Checking the numbers',
        'New information can make an earlier answer stale. Automated checks against market quotes and original documents help catch figures that are out of date and claims without supporting evidence.',
      ],
    ],
    related: 'redis-production-patterns-cache-queues-locks',
  },
  {
    slug: 'voice-agent',
    icon: 'waveform',
    color: '#e89278',
    title: 'Voice agent',
    summary: 'A conversational interface for research and trade journals.',
    stack: [
      ['python', 'Python'],
      ['microphone', 'Speech recognition'],
    ],
    intro:
      'I built a voice agent at Manasija Technologies that lets people move between market research and a trade journal in one conversation.',
    sections: [
      [
        'Understanding a follow-up',
        '“What about yesterday?” could refer to a price or to a journal entry. I used the conversation history to route spoken follow-ups to the right tools.',
      ],
      [
        'Testing the whole exchange',
        'I compared models on both text and voice questions. I checked which tool each model selected and whether the answer was accurate. This helped separate routing mistakes from errors in the final response.',
      ],
    ],
    related: 'agent-context-compaction-checkpoints',
  },
];
