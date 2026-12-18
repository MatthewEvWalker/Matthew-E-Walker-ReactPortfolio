import './Projects.scss';
import Letters from '../Letters';
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import {
  faArrowUpRightFromSquare,
  faLock,
  faThumbtack,
} from '@fortawesome/free-solid-svg-icons';
import crypto from '../../assets/images/crypto-game.png';
import slither from '../../assets/images/slither.png';
import workDay from '../../assets/images/work-day-scheduler.png';
import password from '../../assets/images/password-gen.png';
import longhornLoop from '../../assets/images/longhorn-loop.png';
import flightsense from '../../assets/images/flightsense.png';
import stockdesk from '../../assets/images/stockdesk.png';
import clearday from '../../assets/images/clearday.png';

// Initials for the placeholder tile on projects with no screenshot yet.
const initialsOf = (title) =>
  title
    .split(/[\s-]+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

// One source of truth for the cards below. Adding a project means adding an
// entry here — no more copy-pasting markup four times. `image` and `demo` are
// both optional; so is `repo` (leave it null for a private repository).
//
// `pinned: true` is the published showcase order: those cards come first for
// every visitor, in the order they appear here. The pin buttons on the page
// (owner only, see further down) change the order in my browser alone — this
// flag is what everyone else sees, so a pin is made permanent by setting it.
const projects = [
  {
    title: 'Longhorn Loop',
    role: 'Co-founder & Tech Lead',
    pinned: true,
    description:
      'A cross-platform mobile app for the UT Austin community, built with Longhorn Developers. I co-founded the idea and lead the build as Tech Lead, directing a team of six developer fellows. React Native and Expo on the front end, with an Express server, SQL storage, and Cloudflare handling serverless API routes, auth and delivery.',
    image: longhornLoop,
    alt: 'Longhorn Loop logo — the UT Tower drawn as a continuous loop',
    // The asset is a logo on a solid ground, not a screenshot: `contain` keeps
    // the tower and wordmark whole, and matching the tile to the logo's own
    // background makes the letterboxing invisible.
    imageFit: 'contain',
    mediaBackground: '#9d4b06',
    tags: ['React Native', 'Expo', 'TypeScript', 'SQL', 'Cloudflare'],
    demo: null,
    repo: 'https://github.com/Longhorn-Developers/Longhorn-Loop',
  },
  {
    title: 'FlightSense AI',
    role: 'MSITM · RAG & semantic analysis',
    pinned: true,
    description:
      'A team of AI agents that estimates the risk of a U.S. domestic flight arriving 15+ minutes late, then explains why. Final project for my Unstructured Data course, built by a team of four over 92,780 flights from 2024. I built the retrieval layer over 488 FAA weather advisories (shorthand expansion, TF-IDF search and a rule-based classifier), blind-graded the evaluation answers, and built and deployed the FastAPI and React app. Agent explanations scored 4.4 to 4.7 out of 5 on evidence, against 1.7 for a plain LLM.',
    image: flightsense,
    alt: "Screenshot of FlightSense: six agents ringed around a hub reading 26 per cent chance of arriving late, each marked as raising or lowering the risk",
    tags: ['Python', 'AI Agents', 'RAG', 'Gemini', 'FastAPI', 'React'],
    demo: 'https://flightsenseagents.vercel.app',
    repo: 'https://github.com/MatthewEvWalker/flightsense_agents',
  },
  {
    title: 'Luxury Car Brand Analysis',
    role: 'MSITM · Unstructured Data',
    description:
      'A text-mining pipeline over Edmunds luxury-car forum posts. TF-IDF and NMF surface the topics, then Claude Haiku extracts structured brand, attribute and comparison mentions, each one validated against the exact quote it came from. The output feeds brand lift scores, an MDS positioning map and clustering. Includes a hard spending guard on API calls, response caching and an automated test suite.',
    tags: ['Python', 'NLP', 'Claude API', 'scikit-learn', 'Jupyter'],
    demo: null,
    repo: null, // private coursework repo
  },
  {
    title: 'Neural Nets Kaggle Competition',
    role: 'MSITM · Intro to Neural Networks',
    description:
      'A binary classification pipeline for an in-class Kaggle competition scored on AUC. Most of the gain came from detective work on the anonymised data: a target leak hiding in the product of two columns, ID codes split across pairs of features, a disguised duplicate column, and a 10x train/test shift. The final model rank-blends CatBoost with a one-hot logistic regression, for a cross-validated AUC of about 0.93.',
    tags: ['Python', 'CatBoost', 'scikit-learn', 'Feature Engineering'],
    demo: null,
    repo: null, // private coursework repo
  },
  {
    title: 'StockDesk',
    pinned: true,
    description:
      'A stock research desk with watchlists, live prices, quarterly charts from SEC EDGAR filings and editable five-year bull, base and bear projections. It ships with its own MCP server, so Claude can read the same watchlists, market data and projections as the web app and work on them alongside me.',
    image: stockdesk,
    alt: "Screenshot of the StockDesk dashboard, showing watchlists of stocks with live prices and the day's movers",
    tags: ['Next.js', 'TypeScript', 'MCP', 'MongoDB', 'Recharts'],
    demo: null,
    repo: null, // private repo
  },
  {
    title: 'ClearDay',
    role: 'UT Austin AI Studio',
    pinned: true,
    description:
      'A PDF accessibility service for UT Austin faculty: upload an untagged PDF and get back screen-reader-usable editions with a conformance report scored 0 to 100. Extraction handles text, columns, tables and OCR for scans, then a model fixes reading order, marks table header cells and writes alt text. It never writes HTML or PDF itself: it calls a fixed set of tools that patch one shared document representation, so deterministic code owns every export and a single correction reaches all three editions. Those are tagged HTML, a same-look PDF/UA-1 file and a reflowed easy-read PDF, each validated with veraPDF. Runs on ECS Fargate behind CloudFront with DynamoDB and S3, all defined in Terraform.',
    image: clearday,
    alt: 'Screenshot of ClearDay asking what to convert, offering a digital PDF or handwritten notes',
    tags: ['Next.js', 'TypeScript', 'AWS', 'Terraform', 'PDF/UA', 'WCAG 2.1 AA'],
    // Entra ID SSO fronts the whole app, so this opens a UT sign-in for
    // anyone without an EID. Labelled as such rather than as a live demo.
    demo: 'https://clearday-test.aistudio.utexas.edu/',
    demoLabel: 'Open with UT EID',
    repo: null, // private UT Austin AI Studio repository
  },
  {
    title: 'Trade Alert Agent',
    description:
      'A pipeline that captures stock alerts, parses them into structured signals, and scores each one against its own track record with an expected-value model, risk-based sizing and a kill switch. An AI agent runs the loop through a brokerage MCP connection, but the limits live in code rather than prompts, and every order needs my confirmation.',
    tags: ['Python', 'AI Agents', 'MCP', 'SQLite', 'pytest'],
    demo: null,
    repo: null, // private repo
  },
  {
    title: 'WhataCrypto',
    description:
      'A cryptocurrency game that lets people make decisions about how and when to buy and sell crypto. It promotes strategic thinking and gives players a low-stakes environment to learn in.',
    image: crypto,
    alt: 'Screenshot of the WhataCrypto cryptocurrency game',
    tags: ['JavaScript', 'Game Logic'],
    demo: 'https://matthewevwalker.github.io/whatacrypto-crypto-game/',
    repo: 'https://github.com/MatthewEvWalker/whatacrypto-crypto-game',
  },
  {
    title: 'SlitherAI',
    description:
      'A single-page MERN application demonstrating a Deep Q-Network (DQN). It automates the snake game using qTables for reinforcement learning, so the snake teaches itself to play and improves over time.',
    image: slither,
    alt: 'Screenshot of the SlitherAI reinforcement learning snake game',
    tags: ['MERN', 'Reinforcement Learning', 'Deep Q-Network'],
    demo: null, // no deployed build — code only
    repo: 'https://github.com/MatthewEvWalker/Slither-AI',
  },
  {
    title: 'Work Day Scheduler',
    description:
      'A static site for planning your work day. It uses moment.js to display the current date and time, and local storage to keep your schedule between visits.',
    image: workDay,
    alt: 'Screenshot of the Work Day Scheduler application',
    tags: ['JavaScript', 'moment.js', 'Local Storage'],
    demo: 'https://matthewevwalker.github.io/work-scheduler-5/',
    repo: 'https://github.com/MatthewEvWalker/work-scheduler-5',
  },
  {
    title: 'Password Generator',
    description:
      'A beginner-friendly password generator that builds passwords between 8 and 128 characters, with options for uppercase, lowercase, numbers and special characters.',
    image: password,
    alt: 'Screenshot of the Password Generator application',
    tags: ['JavaScript', 'HTML', 'CSS'],
    demo: 'https://matthewevwalker.github.io/Password_Generator/',
    repo: 'https://github.com/MatthewEvWalker/Password_Generator',
  },
];

// ---------------------------------------------------------------------------
//  Pinning (owner only)
// ---------------------------------------------------------------------------
// Pinning is an editing tool for me, not a feature for visitors. There is no
// back end here, so the unlock lives in this browser's local storage: visit
// /projects?owner=1 once on a machine to turn the pin buttons on, and ?owner=0
// to turn them off again. Nothing is secret — the code ships to everyone — it
// just keeps the controls out of a visitor's way.
//
// What the buttons write is also local: a set of overrides on top of the
// `pinned` flags in the list above. So the order I try out in my browser is
// mine alone until I copy it into the data, which is what the note under the
// header is for.
const OWNER_KEY = 'mw.projects.owner';
const PINS_KEY = 'mw.projects.pinned';

// { [title]: boolean } — true pins a project that ships unpinned, false unpins
// one that ships pinned. Titles no longer in the list are dropped on read.
const readOverrides = () => {
  try {
    const raw = window.localStorage.getItem(PINS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};

    // An earlier version stored a plain array of pinned titles; keep those
    // working rather than silently losing them.
    if (Array.isArray(parsed)) {
      return Object.fromEntries(
        parsed.filter((t) => typeof t === 'string').map((t) => [t, true])
      );
    }

    if (!parsed || typeof parsed !== 'object') return {};

    return Object.fromEntries(
      Object.entries(parsed).filter(
        ([title, value]) =>
          typeof value === 'boolean' && projects.some((p) => p.title === title)
      )
    );
  } catch {
    // Private-mode browsers and corrupt values both land here. Pins are a
    // convenience, so fall back to the published order rather than breaking.
    return {};
  }
};

const Projects = () => {
  const [letterClass, setLetterClass] = useState('text-animate');
  const [isOwner, setIsOwner] = useState(false);
  const [overrides, setOverrides] = useState({});

  // Read the unlock flag and any local overrides once, on mount.
  useEffect(() => {
    try {
      const param = new URLSearchParams(window.location.search).get('owner');
      if (param === '1') window.localStorage.setItem(OWNER_KEY, '1');
      if (param === '0') window.localStorage.removeItem(OWNER_KEY);
      setIsOwner(window.localStorage.getItem(OWNER_KEY) === '1');
      setOverrides(readOverrides());
    } catch {
      setIsOwner(false);
    }
  }, []);

  const isPinned = ({ title, pinned }) =>
    title in overrides ? overrides[title] : Boolean(pinned);

  const togglePin = (project) => {
    setOverrides((current) => {
      const next = { ...current };
      // Read the state the updater was handed, not the one this render closed
      // over, so two quick clicks in a row can't disagree about the pin.
      const nowPinned =
        project.title in current
          ? current[project.title]
          : Boolean(project.pinned);
      const wanted = !nowPinned;

      // Matching the published flag again means there is nothing to override.
      if (wanted === Boolean(project.pinned)) delete next[project.title];
      else next[project.title] = wanted;

      try {
        window.localStorage.setItem(PINS_KEY, JSON.stringify(next));
      } catch {
        // Storage is full or blocked: the reorder still applies to this visit.
      }

      return next;
    });
  };

  // Pinned projects first, then everything else; within each group the order
  // of the list above is kept, so the published order is the one I wrote.
  const ordered = [
    ...projects.filter((p) => isPinned(p)),
    ...projects.filter((p) => !isPinned(p)),
  ];

  // What the data would need to say for this browser's order to be the one
  // visitors get. Shown to me only, and only when the two disagree.
  const unpublished = Object.keys(overrides).length > 0;
  const publishedOrder = ordered
    .filter((p) => isPinned(p))
    .map((p) => p.title);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container projects-page">
      <header className="page-header">
        <h1>
          <Letters
            letterClass={letterClass}
            letterArray={['M', 'y', ' ', 'P', 'r', 'o', 'j', 'e', 'c', 't', 's']}
            index={20}
          />
        </h1>
        <p className="lead">
          A selection of things I have built, including this semester's AI
          work from my master's at UT Austin. Cards link to the live
          application and the source on GitHub where they are public.
        </p>

        {isOwner && unpublished && (
          // Only I see this. The pins above live in this browser, so without
          // it there is no way to tell my own order from the published one.
          <p className="owner-note">
            <FontAwesomeIcon icon={faThumbtack} />{' '}
            <span>
              This order is local to this browser. Visitors see the{' '}
              <code>pinned: true</code> order in the code. To publish it, pin
              exactly these, in order:{' '}
              <strong>{publishedOrder.join(' → ') || 'nothing'}</strong>.
            </span>
          </p>
        )}
      </header>

      <div className="project-grid">
        {ordered.map((project) => {
          const {
            title,
            role,
            description,
            image,
            alt,
            imageFit,
            mediaBackground,
            tags,
            demo,
            demoLabel,
            repo,
          } = project;
          const pinnedHere = isPinned(project);

          return (
          <article
            className={`project-card${
              pinnedHere ? ' project-card--pinned' : ''
            }`}
            key={title}
          >
            {isOwner && (
              <button
                type="button"
                className="project-pin"
                onClick={() => togglePin(project)}
                aria-pressed={pinnedHere}
                title={pinnedHere ? 'Unpin' : 'Pin to top'}
              >
                <FontAwesomeIcon icon={faThumbtack} />
                <span className="sr-only">
                  {pinnedHere ? `Unpin ${title}` : `Pin ${title} to top`}
                </span>
              </button>
            )}

            {image ? (
              <div
                className={`project-media${
                  imageFit === 'contain' ? ' project-media--contain' : ''
                }`}
                style={
                  mediaBackground
                    ? { backgroundColor: mediaBackground }
                    : undefined
                }
              >
                <img src={image} alt={alt} loading="lazy" />
              </div>
            ) : (
              // Decorative only — the project title sits right below it.
              <div
                className="project-media project-media--placeholder"
                aria-hidden="true"
              >
                <span>{initialsOf(title)}</span>
              </div>
            )}

            <div className="project-body">
              {role && <span className="project-role">{role}</span>}
              <h2>{title}</h2>
              <p>{description}</p>

              <ul className="tag-list">
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <div className="project-links">
                {demo && (
                  <a
                    className="project-link primary"
                    href={demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                    <span>{demoLabel || 'Live demo'}</span>
                  </a>
                )}

                {repo ? (
                  <a
                    className="project-link"
                    href={repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FontAwesomeIcon icon={faGithub} />
                    <span>View code</span>
                  </a>
                ) : (
                  // A link to a private repo would 404 for every visitor.
                  <span className="project-link project-link--private">
                    <FontAwesomeIcon icon={faLock} />
                    <span>Private repo</span>
                  </span>
                )}
              </div>
            </div>
          </article>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
