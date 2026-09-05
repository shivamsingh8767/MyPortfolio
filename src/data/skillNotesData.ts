export interface CodeSnippet {
  concept: string;
  description: string;
  code: string;
  explanation: string;
  output?: string;
}

export interface CoreConcept {
  title: string;
  subtitle: string;
  description: string;
  keyPoints: string[];
}

export interface UseCase {
  title: string;
  description: string;
  badge: string;
}

export interface RelatedTech {
  name: string;
  slug: string;
  relation: string;
  category: string;
}

export interface SkillNote {
  slug: string;
  name: string;
  tag: string;
  category: string;
  oneLiner: string;
  roleOrTier: string;
  textColor: string;
  borderColor: string;
  bgColor: string;
  glowColor: string;
  summary: string[];
  coreConcepts: CoreConcept[];
  codeExamples: CodeSnippet[];
  realWorldUseCases: UseCase[];
  whyIUseIt: {
    description: string;
    projectConnections: string[];
  };
  relatedTechnologies: RelatedTech[];
  quickRevision: {
    keyTakeaways: string[];
    commonPitfalls: string[];
    goldenRules: string[];
  };
}

export const skillNotesOrder = [
  'react',
  'javascript',
  'python',
  'nodejs',
  'git-github',
  'mongodb',
  'mysql',
  'c-cpp',
  'freelancing',
  'html',
  'css',
  'figma',
];

export const skillNotesData: Record<string, SkillNote> = {
  react: {
    slug: 'react',
    name: 'React',
    tag: 'React',
    category: 'Frontend Development',
    oneLiner: 'Declarative, component-based JavaScript library for building responsive user interfaces.',
    roleOrTier: 'Frontend Architecture & Modern Web Applications',
    textColor: '#61DAFB',
    borderColor: 'rgba(97, 218, 251, 0.45)',
    bgColor: '#002233',
    glowColor: 'rgba(97, 218, 251, 0.25)',
    summary: [
      'React is an open-source, component-based frontend JavaScript library created by Meta. It allows developers to compose complex, dynamic user interfaces from small, isolated pieces of code called components. By introducing JSX and a high-performance in-memory representation of the DOM known as the Virtual DOM, React minimizes expensive browser reflows and keeps user interactions fast and fluid.',
      'In modern software engineering, React is the foundation of modern web applications, interactive dashboards, and SaaS platforms. It provides developers with declarative syntax, predictable unidirectional data flow, and an extensive ecosystem of custom hooks, state managers, and routing solutions—making collaborative UI development structured, reusable, and maintainable.',
    ],
    coreConcepts: [
      {
        title: 'Components',
        subtitle: 'Reusable Building Blocks',
        description: 'Independent, self-contained functional units that accept input (props) and return JSX describing what should appear on screen.',
        keyPoints: ['Functional components with modern Hooks', 'Single responsibility principle', 'Hierarchical composition'],
      },
      {
        title: 'JSX (JavaScript XML)',
        subtitle: 'Declarative Syntax Extension',
        description: 'Syntax extension that allows writing HTML-like markup directly inside JavaScript files, transpiled into React.createElement calls.',
        keyPoints: ['Embedded JavaScript expressions using {}', 'Must return a single root element or Fragment (<>)', 'Self-closing tags for void elements'],
      },
      {
        title: 'Props',
        subtitle: 'Unidirectional Data Passing',
        description: 'Read-only attributes passed from parent to child components, establishing a reliable unidirectional data flow across the component tree.',
        keyPoints: ['Immutable within the child component', 'Supports default values and TypeScript typing', 'Functions passed as callbacks for child-to-parent communication'],
      },
      {
        title: 'State & useState',
        subtitle: 'Dynamic Local Component Memory',
        description: 'Internal mutable data storage managed by a component. When state updates, React schedules a re-render of the component and its children.',
        keyPoints: ['State setters trigger re-renders', 'State updates can be functional: setCount(prev => prev + 1)', 'State is preserved across renders'],
      },
      {
        title: 'Hooks Ecosystem',
        subtitle: 'Stateful Logic in Functional Components',
        description: 'Standardized functions (useState, useEffect, useMemo, useCallback, useRef) that let components tap into React lifecycle and memory.',
        keyPoints: ['Must follow the Rules of Hooks (top-level only)', 'useEffect manages side effects and cleanup', 'useRef preserves mutable values without re-rendering'],
      },
      {
        title: 'Events & SyntheticEvent',
        subtitle: 'Cross-Browser Interaction Handling',
        description: 'React wraps native browser events in a synthetic cross-browser wrapper with consistent behavior across all client environments.',
        keyPoints: ['Named in camelCase (onClick, onChange, onSubmit)', 'Handlers pass callback references rather than string calls', 'e.preventDefault() for form submission control'],
      },
      {
        title: 'Conditional Rendering',
        subtitle: 'Contextual UI Display',
        description: 'Displaying different UI elements based on state, props, or user permissions using ternary operators and short-circuit evaluation.',
        keyPoints: ['Ternary operator: condition ? <ComponentA /> : <ComponentB />', 'Logical AND: isLoading && <Spinner />', 'Early returns for loading and error states'],
      },
      {
        title: 'Lists & Keys',
        subtitle: 'Stable Item Reconciliation',
        description: 'Rendering collections of data into repeating elements using Array.prototype.map with unique key props.',
        keyPoints: ['Unique string or number IDs should be used as keys', 'Prevents UI glitches during reordering or deletion', 'Avoid using array index when order may mutate'],
      },
      {
        title: 'Context API',
        subtitle: 'Global State Propagation',
        description: 'Mechanism to broadcast global data (such as themes, authentication, or language preferences) without prop drilling through intermediate components.',
        keyPoints: ['React.createContext creates provider and consumer', 'useContext hook for effortless consumption', 'Best paired with custom provider wrappers'],
      },
      {
        title: 'API Integration & Data Fetching',
        subtitle: 'Connecting Backend Services',
        description: 'Consuming RESTful and GraphQL APIs within useEffect or query hooks, with explicit loading, success, and error boundary handling.',
        keyPoints: ['Fetch/Axios calls inside lifecycle effects', 'Always clean up abort controllers on unmount', 'Handle network failures gracefully in state'],
      },
      {
        title: 'Component Lifecycle',
        subtitle: 'Mount, Update, and Unmount Phases',
        description: 'The lifecycle phases of a component mapped to useEffect dependencies: empty array for mount, populated array for updates, and return function for unmount cleanup.',
        keyPoints: ['Mounting: DOM node creation & initial data fetch', 'Updating: Prop/state modification & recalculation', 'Unmounting: Event listener and timer cleanup'],
      },
    ],
    codeExamples: [
      {
        concept: 'Component & State Management',
        description: 'Creating a clean counter component using the useState hook with TypeScript typing.',
        code: `import React, { useState } from 'react';

export const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  return (
    <div className="p-4 rounded-xl border border-blue-500/30 bg-blue-950/20">
      <p className="text-white font-mono">Current Count: {count}</p>
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => setCount((prev) => prev + 1)}
          className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-500"
        >
          Increment
        </button>
        <button
          onClick={() => setCount(0)}
          className="px-3 py-1 bg-zinc-700 text-zinc-200 rounded-lg hover:bg-zinc-600"
        >
          Reset
        </button>
      </div>
    </div>
  );
};`,
        explanation: 'The useState hook initializes count at 0. When Increment is clicked, setCount updates the state using an updater function, prompting React to re-render the view with the updated count.',
        output: 'Renders an interactive counter card with real-time value updates on each click.',
      },
      {
        concept: 'API Fetching with useEffect & Cleanup',
        description: 'Fetching remote patient queue or telemetry data with loading and abort signals.',
        code: `import React, { useState, useEffect } from 'react';

interface QueueItem {
  id: string;
  patientName: string;
  status: 'waiting' | 'in-consultation';
}

export const QueueList: React.FC = () => {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadQueue() {
      try {
        const res = await fetch('/api/queue', { signal: controller.signal });
        const data = await res.json();
        setQueue(data);
      } catch (err: any) {
        if (err.name !== 'AbortError') console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadQueue();
    return () => controller.abort(); // Cleanup on unmount
  }, []);

  if (loading) return <p className="text-zinc-400">Loading queue...</p>;
  return (
    <ul className="space-y-2">
      {queue.map((item) => (
        <li key={item.id} className="p-2 rounded bg-white/5 text-white">
          {item.patientName} — {item.status}
        </li>
      ))}
    </ul>
  );
};`,
        explanation: 'Demonstrates handling network requests inside useEffect, preventing race conditions or memory leaks using an AbortController cleanup return function.',
        output: 'Displays a loading indicator until items resolve, safely rendering queue records.',
      },
      {
        concept: 'Custom Reusable Hook',
        description: 'Extracting stateful browser logic into an isolated, reusable useLocalStorage hook.',
        code: `import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (val: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn(e);
    }
  };

  return [storedValue, setValue];
}`,
        explanation: 'Custom hooks allow encapsulating complex side effects and persistent state so multiple components share the same pattern cleanly without repeating logic.',
        output: 'Returns a typed state tuple synchronized with window.localStorage.',
      },
    ],
    realWorldUseCases: [
      {
        title: 'Single-Page Web Applications (SPAs)',
        description: 'Dynamic, client-side routed portals with instantaneous transitions and zero full-page browser refreshes.',
        badge: 'Web Architecture',
      },
      {
        title: 'Real-Time Health & Queue Dashboards',
        description: 'Healthcare queue management interfaces with live patient status tracking, instant modal updates, and notification banners.',
        badge: 'Healthcare & Systems',
      },
      {
        title: 'Scientific & Astronomical Visualizers',
        description: 'Interactive UI overlays for astronomy calculations, planetary orbit parameters, and habitable zone filter controls.',
        badge: 'Data Visualization',
      },
      {
        title: 'Admin Portals & Content Management',
        description: 'Complex enterprise back-offices with sortable data tables, form validations, and role-based permissions.',
        badge: 'Enterprise Software',
      },
    ],
    whyIUseIt: {
      description: 'React is my primary tool for frontend engineering. It allows me to build modular, component-driven web applications where complex interactive state stays clean, predictable, and maintainable. In my healthcare queue project SAHAYAK AI, React powers the real-time queue interface and doctor consultation state. In scientific projects like Habitable Zone Tracking for Planets, React components provide interactive sliders and live planetary parameter controls.',
      projectConnections: [
        'SAHAYAK AI: Built responsive doctor queue dashboards and live patient progress components.',
        'Habitable Zone Tracking: Rendered astronomical telemetry controls and habitability indicators.',
        'Personal Portfolio: Modular glassmorphism UI sections with custom animated route navigation.',
      ],
    },
    relatedTechnologies: [
      { name: 'JavaScript', slug: 'javascript', relation: 'Core Programming Language', category: 'Language' },
      { name: 'Node.js', slug: 'nodejs', relation: 'Backend Server & APIs', category: 'Backend' },
      { name: 'Git & GitHub', slug: 'git-github', relation: 'Code Version Control', category: 'Tools' },
      { name: 'Freelancing', slug: 'freelancing', relation: 'Client Web Delivery', category: 'Practice' },
    ],
    quickRevision: {
      keyTakeaways: [
        'React components are pure JavaScript functions returning declarative JSX.',
        'Virtual DOM minimizes actual browser DOM manipulations through diffing.',
        'State is local and mutable; Props are parent-supplied and read-only.',
        'Hooks must be called at the top level of function components.',
        'Always supply stable, unique key props when mapping collections.',
      ],
      commonPitfalls: [
        'Mutating state directly (e.g., state.push()) instead of using state setters.',
        'Omitting dependency arrays in useEffect causing infinite render loops.',
        'Using array indices as keys when elements can be sorted, inserted, or removed.',
        'Overusing global context for high-frequency updates that cause re-render storms.',
      ],
      goldenRules: [
        'Treat state as immutable: always construct new copies when updating.',
        'Lift state up only as far as necessary to share data between sibling components.',
        'Separate business logic into custom hooks away from presentation JSX.',
      ],
    },
  },

  javascript: {
    slug: 'javascript',
    name: 'JavaScript',
    tag: 'JS',
    category: 'Programming Languages',
    oneLiner: 'The versatile, high-level language powering modern client-side scripting and asynchronous web logic.',
    roleOrTier: 'Core Web Language & Computational Scripting',
    textColor: '#F7DF1E',
    borderColor: 'rgba(247, 223, 30, 0.45)',
    bgColor: '#2E2B00',
    glowColor: 'rgba(247, 223, 30, 0.25)',
    summary: [
      'JavaScript is the ubiquitous scripting language of the web, standardized as ECMAScript. It is an interpreted, multi-paradigm language featuring prototype-based object orientation, dynamic typing, first-class functions, and single-threaded asynchronous execution managed by an event loop. From running micro-interactions inside browsers to executing high-throughput backend services via Node.js, JavaScript is the backbone of full-stack engineering.',
      'Understanding modern JavaScript (ES6 and beyond) is essential for every software developer. It provides powerful primitives for asynchronous programming via Promises and async/await, modular code organization through ES modules, and immutable collection transformations using functional array methods.',
    ],
    coreConcepts: [
      {
        title: 'Variables & Scopes',
        subtitle: 'let, const & Lexical Scope',
        description: 'Managing identifiers with block-scoped let (reassignable) and const (immutable reference), leaving function-scoped var deprecated.',
        keyPoints: ['Block scope vs global scope', 'Temporal Dead Zone (TDZ)', 'Closures preserving outer scope variables'],
      },
      {
        title: 'Data Types & Coercion',
        subtitle: 'Primitives vs Reference Objects',
        description: 'Primitive types (string, number, boolean, null, undefined, symbol, bigint) stored by value versus Objects and Arrays stored by reference.',
        keyPoints: ['Strict equality (===) prevents implicit type coercion', 'Truthiness and falsiness evaluation', 'typeof operator behavior'],
      },
      {
        title: 'Functions & Arrow Syntax',
        subtitle: 'First-Class Functions',
        description: 'Functions can be stored in variables, passed as arguments, and returned from other functions. Arrow functions provide lexical this binding.',
        keyPoints: ['Standard function declaration vs arrow function expression', 'Default parameter values', 'Lexical this binding in arrow functions'],
      },
      {
        title: 'Arrays & Object Manipulation',
        subtitle: 'Functional Data Transformations',
        description: 'Built-in methods for iterating, filtering, and mapping datasets without destructive mutation.',
        keyPoints: ['Array methods: map, filter, reduce, find, some, every', 'Object.keys, Object.values, Object.entries', 'Spread operator (...) and object destructuring'],
      },
      {
        title: 'DOM & Web APIs',
        subtitle: 'Browser Interface Interaction',
        description: 'Accessing and manipulating HTML elements, attributes, class lists, and inline styles dynamically via the Document Object Model.',
        keyPoints: ['querySelector & querySelectorAll', 'classList.add, remove, toggle', 'setAttribute and dataset properties'],
      },
      {
        title: 'Events & Event Loop',
        subtitle: 'Asynchronous Event Handling',
        description: 'Listening for user actions (click, input, submit, keydown) and understanding how the browser call stack, web APIs, and task queues cooperate.',
        keyPoints: ['addEventListener and removeEventListener', 'Event bubbling and event delegation', 'e.stopPropagation() and e.preventDefault()'],
      },
      {
        title: 'Promises & Async / Await',
        subtitle: 'Non-Blocking Asynchronous Operations',
        description: 'Promises represent the eventual completion or failure of an asynchronous operation, streamlined into readable synchronous-style syntax via async/await.',
        keyPoints: ['Promise states: pending, fulfilled, rejected', 'try...catch handling around await calls', 'Promise.all and Promise.allSettled for concurrent operations'],
      },
      {
        title: 'ES6+ Modern Features',
        subtitle: 'Syntactic Enhancements',
        description: 'Modern ECMAScript enhancements including template literals, destructuring, optional chaining, nullish coalescing, and ES modules.',
        keyPoints: ['Template literals: `Hello ${user}`', 'Optional chaining: user?.profile?.avatar', 'Nullish coalescing: val ?? fallback'],
      },
      {
        title: 'Closures & Scope Chain',
        subtitle: 'Persistent Lexical Memory',
        description: 'A closure is the combination of a function bundled together with references to its surrounding state (the lexical environment).',
        keyPoints: ['Enables data encapsulation and private variables', 'Factory functions and memoization patterns', 'Retains variables even after the outer function finishes execution'],
      },
      {
        title: 'Prototypes & Classes',
        subtitle: 'Object-Oriented JavaScript',
        description: 'JavaScript uses prototype inheritance under the hood, while the ES6 class syntax provides familiar syntax for constructors, methods, and inheritance.',
        keyPoints: ['class and constructor keyword', 'extends and super for subclass inheritance', 'Prototype chain lookup (__proto__)'],
      },
    ],
    codeExamples: [
      {
        concept: 'Promises & Async/Await with Error Handling',
        description: 'Executing an asynchronous API call with robust error boundaries and modern async/await syntax.',
        code: `interface Post {
  id: number;
  title: string;
}

async function fetchLatestPost(postId: number): Promise<Post | null> {
  try {
    const response = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${postId}\`);
    if (!response.ok) {
      throw new Error(\`HTTP Error: \${response.status}\`);
    }
    const data: Post = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch post:', error);
    return null;
  }
}

// Example usage
fetchLatestPost(1).then((post) => {
  if (post) console.log('Post Title:', post.title);
});`,
        explanation: 'Demonstrates clean asynchronous resolution with try...catch, status verification, and fallback handling when network requests fail.',
        output: 'Logs post title to console upon success, or captures error without breaking script execution.',
      },
      {
        concept: 'Array Methods: Map, Filter, Reduce',
        description: 'Transforming and aggregating data without mutating the original source array.',
        code: `const telemetryData = [
  { sensorId: 'A1', reading: 42, active: true },
  { sensorId: 'A2', reading: 78, active: false },
  { sensorId: 'B1', reading: 95, active: true },
  { sensorId: 'B2', reading: 12, active: true },
];

// 1. Filter active sensors
const activeSensors = telemetryData.filter((s) => s.active);

// 2. Extract sensor IDs
const sensorCodes = activeSensors.map((s) => s.sensorId);

// 3. Compute total readings
const totalSum = activeSensors.reduce((acc, curr) => acc + curr.reading, 0);

console.log('Active IDs:', sensorCodes); // ['A1', 'B1', 'B2']
console.log('Total Reading Sum:', totalSum); // 149`,
        explanation: 'Functional array methods chain cleanly to filter active records, map specific fields, and aggregate values with reduce.',
        output: "Active IDs: ['A1', 'B1', 'B2'] | Total Reading Sum: 149",
      },
      {
        concept: 'Closures & Data Privacy',
        description: 'Creating a private counter variable that cannot be modified directly from outside its scope.',
        code: `function createScoreTracker(initialScore = 0) {
  let score = initialScore; // Private variable enclosed in scope

  return {
    addPoints(pts) {
      score += pts;
      return score;
    },
    deductPoints(pts) {
      score = Math.max(0, score - pts);
      return score;
    },
    getScore() {
      return score;
    },
  };
}

const tracker = createScoreTracker(10);
tracker.addPoints(15);
console.log(tracker.getScore()); // 25
// tracker.score is undefined (protected by closure)`,
        explanation: 'The inner functions retain access to the lexical scope containing score, enforcing encapsulation without global variable pollution.',
        output: '25 (score is shielded from direct external reassignment)',
      },
    ],
    realWorldUseCases: [
      {
        title: 'Dynamic Web Interactivity',
        description: 'Creating interactive user interfaces, animations, modal windows, and live form validation across browsers.',
        badge: 'Frontend',
      },
      {
        title: 'Full-Stack Server Backends',
        description: 'Executing high-throughput REST and WebSocket servers with Node.js and Express.',
        badge: 'Backend Architecture',
      },
      {
        title: 'Real-Time Event Pipelines',
        description: 'Handling asynchronous event streams, message bus subscriptions, and live queue updates.',
        badge: 'Real-Time',
      },
      {
        title: 'Browser Automation & Tooling',
        description: 'Automating developer workflows, build scripts, data parsers, and custom developer utilities.',
        badge: 'Automation',
      },
    ],
    whyIUseIt: {
      description: 'JavaScript is the core language powering my web applications and frontend architectures. It gives me the flexibility to quickly build interactive features, parse API JSON payloads, and manage asynchronous data flows seamlessly across client and server environments. In SAHAYAK AI, JavaScript coordinates real-time queue states and asynchronous API calls.',
      projectConnections: [
        'SAHAYAK AI: Handled asynchronous patient queue updates, modal animations, and fetch calls.',
        'Sanrakshak: Developed client-side photo previews and geo-location form validations.',
        'Full-Stack Web Engineering: Utilized ES6+ modules, Promises, and functional array pipelines.',
      ],
    },
    relatedTechnologies: [
      { name: 'React', slug: 'react', relation: 'Frontend UI Framework', category: 'Frontend' },
      { name: 'Node.js', slug: 'nodejs', relation: 'Server-Side Runtime', category: 'Backend' },
      { name: 'MongoDB', slug: 'mongodb', relation: 'JSON Document Store', category: 'Database' },
      { name: 'Git & GitHub', slug: 'git-github', relation: 'Version Control', category: 'Tools' },
    ],
    quickRevision: {
      keyTakeaways: [
        'Always use const by default; use let only when reassignment is required.',
        'Strict equality (===) prevents unexpected type coercions.',
        'JavaScript is single-threaded; asynchronous operations run via the Event Loop.',
        'Promises and async/await are standard for network calls and timers.',
        'Array methods like map and filter return new arrays without mutating the original.',
      ],
      commonPitfalls: [
        'Comparing values with == instead of === leading to subtle coercion bugs.',
        'Forgetting to await a Promise and attempting to read properties of the Promise object.',
        'Accidentally mutating state objects by assigning by reference (objA = objB).',
        'Not checking for null or undefined before accessing nested properties (use optional chaining ?.).',
      ],
      goldenRules: [
        'Prefer immutability: use spread operators and non-mutating array methods.',
        'Always wrap await calls with try...catch blocks to handle potential network errors.',
        'Keep functions pure and focused on a single task.',
      ],
    },
  },

  python: {
    slug: 'python',
    name: 'Python',
    tag: 'Py',
    category: 'Programming Languages',
    oneLiner: 'High-level, expressive language renowned for scientific computing, AI exploration, and clean scripting.',
    roleOrTier: 'Scientific Computing, Computational Logic & AI Exploration',
    textColor: '#3776AB',
    borderColor: 'rgba(55, 118, 171, 0.45)',
    bgColor: '#0B2236',
    glowColor: 'rgba(55, 118, 171, 0.25)',
    summary: [
      'Python is a high-level, interpreted, general-purpose programming language designed with an emphasis on code readability, concise syntax, and rapid developer iteration. Its extensive standard library and powerful ecosystem—spanning NumPy, Pandas, Matplotlib, and scikit-learn—make it the premier language for data science, mathematical modeling, automated scripting, and artificial intelligence.',
      'For software engineers, Python provides clean object-oriented, functional, and procedural programming paradigms. Its intuitive syntax allows developers to write clear mathematical calculations and data pipelines with minimal boilerplate, making it ideal for prototyping algorithms and processing scientific datasets.',
    ],
    coreConcepts: [
      {
        title: 'Variables & Dynamic Typing',
        subtitle: 'Clean, Expressive Declarations',
        description: 'Variables are declared by assignment without explicit type declarations, checked dynamically at runtime with optional type hints.',
        keyPoints: ['No semicolons or brackets; indentation defines code blocks', 'Type hints (e.g. def calculate(x: float) -> float:)', 'Immutable primitives (int, float, str, tuple)'],
      },
      {
        title: 'Control Flow & Conditions',
        subtitle: 'Readable Branching Logic',
        description: 'Expressive conditional branching using if, elif, and else with Pythonic comparison operators.',
        keyPoints: ['Logical operators: and, or, not', 'Membership testing with in keyword', 'Ternary operator: result = "val" if condition else "alt"'],
      },
      {
        title: 'Loops & Comprehensions',
        subtitle: 'Pythonic Iteration',
        description: 'for loops over iterables and list/dict comprehensions that replace lengthy loops with elegant one-liners.',
        keyPoints: ['range(), enumerate(), and zip() utilities', 'List comprehensions: [x**2 for x in nums if x > 0]', 'Dictionary comprehensions for key-value transformations'],
      },
      {
        title: 'Functions & Lambdas',
        subtitle: 'Modular Callable Logic',
        description: 'Functions defined using def with support for default arguments, variable positional arguments (*args), and keyword arguments (**kwargs).',
        keyPoints: ['First-class citizens; can be passed as arguments', 'Anonymous one-line functions via lambda', 'Docstrings for inline module documentation'],
      },
      {
        title: 'Data Structures (Lists, Tuples, Sets, Dictionaries)',
        subtitle: 'Rich Built-In Collections',
        description: 'Built-in container types tailored for ordered sequences (lists, tuples), unique sets, and high-performance key-value mapping (dictionaries).',
        keyPoints: ['Lists are mutable ordered arrays', 'Tuples are immutable ordered records', 'Sets store unique items with fast O(1) membership lookups', 'Dictionaries map keys to values with O(1) access'],
      },
      {
        title: 'Object-Oriented Programming (OOP)',
        subtitle: 'Classes, Objects & Dunder Methods',
        description: 'Creating classes with __init__ constructors, instance methods with self, property decorators, and inheritance.',
        keyPoints: ['class Planet: def __init__(self, name, mass): ...', 'Inheritance and super() calls', 'Special dunder methods (__str__, __repr__, __len__)'],
      },
      {
        title: 'Modules & Packages',
        subtitle: 'Clean Code Organization',
        description: 'Organizing code into reusable Python files and directories containing __init__.py, imported with import and from ... import ...',
        keyPoints: ['Standard library: math, os, sys, json, datetime', 'Virtual environments using venv or poetry', 'Pip package management from PyPI'],
      },
      {
        title: 'Exception Handling',
        subtitle: 'Graceful Error Recovery',
        description: 'Safeguarding code execution against runtime failures using try, except, else, and finally blocks.',
        keyPoints: ['Catch specific exceptions (ValueError, KeyError, FileNotFoundError)', 'raise Exception("custom message")', 'finally block always executes for cleanup'],
      },
      {
        title: 'File Handling & Context Managers',
        subtitle: 'Safe Resource Management',
        description: 'Opening, reading, and writing local files using the with statement context manager to guarantee automatic resource closure.',
        keyPoints: ['with open("data.json", "r") as f: data = json.load(f)', 'File modes: "r", "w", "a", "rb"', 'Automatic file handle closing even if exceptions occur'],
      },
      {
        title: 'Data Science & Computational Tooling',
        subtitle: 'Scientific Ecosystem',
        description: 'Leveraging high-performance numerical packages for scientific modeling, astronomical calculation, and statistical analysis.',
        keyPoints: ['NumPy for multi-dimensional array operations', 'Pandas for structured dataframes and CSV filtering', 'Matplotlib for scientific plots and visual distributions'],
      },
    ],
    codeExamples: [
      {
        concept: 'Habitable Zone Distance Calculation',
        description: 'Calculating circumstellar habitable zone boundaries around stars of varying luminosity.',
        code: `import math

def calculate_habitable_zone(stellar_luminosity: float) -> dict:
    """
    Computes inner (runaway greenhouse) and outer (maximum greenhouse)
    habitable zone boundaries in Astronomical Units (AU).
    """
    if stellar_luminosity <= 0:
        raise ValueError("Stellar luminosity must be greater than zero.")

    # Empirical coefficients for solar-type stars
    inner_boundary = math.sqrt(stellar_luminosity / 1.1)
    outer_boundary = math.sqrt(stellar_luminosity / 0.53)

    return {
        "inner_au": round(inner_boundary, 3),
        "outer_au": round(outer_boundary, 3),
        "width_au": round(outer_boundary - inner_boundary, 3)
    }

# Example: Our Sun (Luminosity = 1.0 Solar Luminosity)
solar_hz = calculate_habitable_zone(1.0)
print("Solar System Habitable Zone:")
print(f"  Inner Edge: {solar_hz['inner_au']} AU")
print(f"  Outer Edge: {solar_hz['outer_au']} AU")
print(f"  Total Width: {solar_hz['width_au']} AU")`,
        explanation: 'Uses Python math module and type hints to determine whether planetary orbital semi-major axes fall within liquid water zones.',
        output: 'Solar System Habitable Zone:\n  Inner Edge: 0.953 AU\n  Outer Edge: 1.374 AU\n  Total Width: 0.421 AU',
      },
      {
        concept: 'Data Filtering with List Comprehension',
        description: 'Filtering exoplanetary telemetry records with list comprehensions and dictionary sorting.',
        code: `exoplanet_catalog = [
    {"name": "Kepler-452b", "radius_earth": 1.63, "period_days": 384.8, "confirmed": True},
    {"name": "Proxima Centauri b", "radius_earth": 1.07, "period_days": 11.2, "confirmed": True},
    {"name": "Candidate-X9", "radius_earth": 3.40, "period_days": 4.1, "confirmed": False},
    {"name": "TRAPPIST-1e", "radius_earth": 0.92, "period_days": 6.1, "confirmed": True},
]

# Extract confirmed Earth-sized candidates (radius <= 1.7 Earth radii)
earth_like = [
    p["name"]
    for p in exoplanet_catalog
    if p["confirmed"] and p["radius_earth"] <= 1.7
]

print("Confirmed Earth-sized candidates:", earth_like)`,
        explanation: 'Demonstrates Pythonic concise list filtering based on multiple criteria in a single expressive line.',
        output: "Confirmed Earth-sized candidates: ['Kepler-452b', 'Proxima Centauri b', 'TRAPPIST-1e']",
      },
      {
        concept: 'OOP with Clean Classes',
        description: 'Defining an object-oriented planetary body model with instance methods and clean string representation.',
        code: `class Planet:
    def __init__(self, name: str, orbital_radius_au: float, mass_earth: float):
        self.name = name
        self.orbital_radius = orbital_radius_au
        self.mass = mass_earth

    def is_in_zone(self, inner_edge: float, outer_edge: float) -> bool:
        return inner_edge <= self.orbital_radius <= outer_edge

    def __repr__(self) -> str:
        return f"Planet({self.name}, r={self.orbital_radius} AU)"

earth = Planet("Earth", 1.0, 1.0)
print(earth)
print("Is in Earth Habitable Zone (0.95 - 1.37 AU):", earth.is_in_zone(0.95, 1.37))`,
        explanation: 'Encapsulates planetary attributes and boundary validation logic within an expressive object model.',
        output: 'Planet(Earth, r=1.0 AU)\nIs in Earth Habitable Zone: True',
      },
    ],
    realWorldUseCases: [
      {
        title: 'Astronomical & Planetary Analysis',
        description: 'Analyzing planetary systems, orbital parameters, and calculating habitable zones for astrobiology research.',
        badge: 'Astronomy & Science',
      },
      {
        title: 'Data-Driven Environmental Analysis',
        description: 'Processing hydrological and situational datasets for flood modeling and environmental tracking projects.',
        badge: 'Environmental Intelligence',
      },
      {
        title: 'Machine Learning & AI Modeling',
        description: 'Prototyping machine learning classifiers, natural language pipelines, and computer vision models.',
        badge: 'AI & Data Science',
      },
      {
        title: 'Automated Scripts & Scraping',
        description: 'Building custom scripts to fetch data from APIs, parse files, and automate administrative tasks.',
        badge: 'Automation',
      },
    ],
    whyIUseIt: {
      description: 'Python is my go-to language for computational logic, data analysis, and scientific prototyping. Its mathematical expressiveness and rich libraries make it indispensable for exploring complex data models. In my project Habitable Zone Tracking for Planets, Python scripts execute orbital boundary calculations and habitability classification. In FloodLens, Python assists with parsing situational telemetry data.',
      projectConnections: [
        'Habitable Zone Tracking for Planets: Applied mathematical modeling to calculate planetary habitability.',
        'FloodLens: Handled situational data analytics and processing pipelines.',
        'Computational Problem Solving: Wrote clean algorithmic scripts for data verification.',
      ],
    },
    relatedTechnologies: [
      { name: 'C / C++', slug: 'c-cpp', relation: 'High-Performance Computation', category: 'Systems' },
      { name: 'Node.js', slug: 'nodejs', relation: 'Full-Stack API Integration', category: 'Backend' },
      { name: 'MySQL', slug: 'mysql', relation: 'Relational Data Storage', category: 'Database' },
      { name: 'Git & GitHub', slug: 'git-github', relation: 'Code Version Control', category: 'Tools' },
    ],
    quickRevision: {
      keyTakeaways: [
        'Indentation defines code blocks; clean whitespace is mandatory.',
        'Lists are mutable; tuples are immutable; sets store unique values.',
        'Use list and dict comprehensions for expressive data transformations.',
        'Always manage file handles using with open(...) context managers.',
        'Python dictionaries provide rapid O(1) key lookups.',
      ],
      commonPitfalls: [
        'Using mutable default arguments (e.g., def fn(items=[]) which persist between calls).',
        'Confusing is (identity check) with == (equality value check).',
        'Catching bare except: which swallows system interrupts and debugging signals.',
        'Modifying a list while iterating over it in a loop.',
      ],
      goldenRules: [
        'Follow PEP 8 styling conventions for naming, spacing, and readability.',
        'Explicit is better than implicit: write clear, readable functions with type hints.',
        'Leverage the standard library before adding third-party dependencies.',
      ],
    },
  },

  nodejs: {
    slug: 'nodejs',
    name: 'Node.js',
    tag: 'Node',
    category: 'Backend Development',
    oneLiner: 'V8-powered asynchronous JavaScript runtime for building scalable server-side systems and REST APIs.',
    roleOrTier: 'Backend Runtime, RESTful Services & Server Engineering',
    textColor: '#68A063',
    borderColor: 'rgba(104, 160, 99, 0.45)',
    bgColor: '#0C2B11',
    glowColor: 'rgba(104, 160, 99, 0.25)',
    summary: [
      'Node.js is an open-source, cross-platform JavaScript runtime environment built on Google Chrome’s V8 JavaScript engine. It executes JavaScript outside the browser, enabling developers to build server-side web applications, networked microservices, and CLI tools using a single language across the entire technology stack.',
      'Node.js uses an event-driven, non-blocking I/O model designed to handle thousands of concurrent client connections with minimal memory overhead. Coupled with npm (the world’s largest software registry) and minimalist frameworks like Express, Node.js is widely used for building RESTful web services, real-time microservices, and database APIs.',
    ],
    coreConcepts: [
      {
        title: 'V8 Engine & Node Runtime',
        subtitle: 'JavaScript Beyond the Browser',
        description: 'V8 compiles JavaScript directly into native machine code, while Node.js provides OS bindings (filesystem, network sockets, child processes).',
        keyPoints: ['Single-threaded execution with background libuv worker thread pool', 'Cross-platform native bindings', 'High execution speed and rapid startup'],
      },
      {
        title: 'Event Loop & Non-Blocking I/O',
        subtitle: 'Concurrency Architecture',
        description: 'Offloads I/O operations to the system kernel whenever possible, processing incoming requests and callbacks across distinct event phases.',
        keyPoints: ['Microtask queue (Promises) vs Macrotask queue (timers, I/O)', 'Never block the event loop with synchronous CPU-heavy loops', 'Process.nextTick prioritization'],
      },
      {
        title: 'NPM & Package Ecosystem',
        subtitle: 'Modular Dependency Management',
        description: 'package.json specifies application scripts and dependencies, with semantic versioning and package-lock.json ensuring reproducible builds.',
        keyPoints: ['Semantic versioning (^caret vs ~tilde)', 'Development dependencies (-D) vs production dependencies', 'npm audit and vulnerability management'],
      },
      {
        title: 'CommonJS vs ES Modules',
        subtitle: 'Module Systems',
        description: 'Understanding require() and module.exports (CommonJS) alongside modern import / export statements (ES Modules in "type": "module").',
        keyPoints: ['CommonJS synchronous loading vs ESM asynchronous static loading', '__dirname and __filename in CommonJS vs import.meta.url in ESM', 'Interoperability between module types'],
      },
      {
        title: 'Express Framework Architecture',
        subtitle: 'Minimalist Web Framework',
        description: 'Express provides a flexible routing layer, HTTP utility methods, and middleware hooks for creating performant RESTful servers.',
        keyPoints: ['app.get, app.post, app.put, app.delete routing', 'Route parameters (req.params) and query strings (req.query)', 'Request body parsing via express.json()'],
      },
      {
        title: 'Middleware Pipeline',
        subtitle: 'Request / Response Interception',
        description: 'Functions that have access to request (req), response (res), and the next() callback in the application cycle.',
        keyPoints: ['Authentication & authorization middleware', 'CORS and security headers (helmet)', 'Global centralized error-handling middleware'],
      },
      {
        title: 'RESTful API Design',
        subtitle: 'Standardized Client-Server Endpoints',
        description: 'Structuring endpoints following REST conventions with proper HTTP status codes (200, 201, 400, 401, 404, 500) and JSON responses.',
        keyPoints: ['Stateless communication', 'Predictable URI naming (/api/v1/doctors, /api/v1/queue)', 'Pagination and filtering query parameters'],
      },
      {
        title: 'Environment Variables & Configuration',
        subtitle: 'Security & Secret Management',
        description: 'Loading runtime configurations and secrets via process.env using dotenv, keeping credentials out of version control.',
        keyPoints: ['process.env.PORT, process.env.DATABASE_URL', '.env.example documentation template', 'Never committing production secret keys'],
      },
      {
        title: 'Database Connectivity',
        subtitle: 'Data Persistence Layers',
        description: 'Connecting to NoSQL databases (MongoDB via Mongoose) and SQL databases (MySQL/PostgreSQL) using connection pooling.',
        keyPoints: ['Connection pooling for high concurrency', 'Schema validation and data models', 'Transactions and graceful disconnection on SIGINT/SIGTERM'],
      },
      {
        title: 'Streams & Buffer Handling',
        subtitle: 'Handling Large Data Efficiently',
        description: 'Processing continuous chunks of data without loading entire multi-megabyte files into memory at once.',
        keyPoints: ['Readable, Writable, and Transform streams', 'Stream piping: readable.pipe(writable)', 'Buffers for raw binary memory manipulation'],
      },
    ],
    codeExamples: [
      {
        concept: 'RESTful API Server with Express',
        description: 'Creating a clean Express server with JSON body parsing, route parameters, and error handling.',
        code: `import express, { Request, Response, NextFunction } from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Built-in body parser middleware
app.use(express.json());

// In-memory mock queue data
interface QueueEntry {
  id: number;
  patientName: string;
  department: string;
}

const queueData: QueueEntry[] = [
  { id: 101, patientName: 'Aarav Sharma', department: 'Cardiology' },
  { id: 102, patientName: 'Priya Patel', department: 'Neurology' },
];

// GET: Retrieve all active queue items
app.get('/api/queue', (req: Request, res: Response) => {
  res.status(200).json({ success: true, count: queueData.length, data: queueData });
});

// POST: Add a new patient to the queue
app.post('/api/queue', (req: Request, res: Response) => {
  const { patientName, department } = req.body;
  if (!patientName || !department) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  const newEntry: QueueEntry = { id: Date.now(), patientName, department };
  queueData.push(newEntry);
  res.status(201).json({ success: true, data: newEntry });
});

// Centralized error-handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(\`Server running on http://localhost:\${PORT}\`);
});`,
        explanation: 'Implements a standard RESTful Express service with middleware, status codes, input validation, and an error handling pipeline.',
        output: 'Starts an HTTP server listening on port 3000 responding to GET and POST requests.',
      },
      {
        concept: 'Custom Middleware for Request Logging & Timing',
        description: 'Measuring request duration and logging HTTP method and path for monitoring.',
        code: `import { Request, Response, NextFunction } from 'express';

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(\`[\${new Date().toISOString()}] \${req.method} \${req.originalUrl} -> \${res.statusCode} (\${duration}ms)\`);
  });

  next(); // Pass control to the next middleware
}`,
        explanation: 'Logs incoming requests with timestamp, status code, and latency on the response finish event without obstructing request handling.',
        output: '[2026-09-05T12:00:00.000Z] GET /api/queue -> 200 (14ms)',
      },
      {
        concept: 'Reading JSON Files Asynchronously',
        description: 'Using the native fs/promises module to load configuration data cleanly without blocking.',
        code: `import { promises as fs } from 'fs';
import path from 'path';

async function loadConfig() {
  try {
    const filePath = path.join(process.cwd(), 'config.json');
    const fileContent = await fs.readFile(filePath, 'utf-8');
    const parsedData = JSON.parse(fileContent);
    return parsedData;
  } catch (error) {
    console.error('Error reading configuration file:', error);
    return null;
  }
}`,
        explanation: 'fs.readFile returns a Promise, keeping the Node.js event loop free to handle other requests while disk I/O completes in the background.',
        output: 'Returns parsed JavaScript object from disk or logs error safely.',
      },
    ],
    realWorldUseCases: [
      {
        title: 'Doctor & Patient Queue Management APIs',
        description: 'Powering real-time appointment booking, queue status updates, and doctor availability tracking in systems like SAHAYAK AI.',
        badge: 'Healthcare & REST',
      },
      {
        title: 'Full-Stack Web App Backends',
        description: 'Serving as the unified API layer connecting React frontend single-page apps to MongoDB or MySQL databases.',
        badge: 'Full-Stack',
      },
      {
        title: 'Microservices & Webhook Handlers',
        description: 'Lightweight microservices listening for external event webhooks, authenticating payloads, and pushing records to queues.',
        badge: 'Microservices',
      },
      {
        title: 'Automated Data Processing & Scripts',
        description: 'Server-side data scrapers, telemetry aggregators, and background scheduled jobs (cron tasks).',
        badge: 'Tooling',
      },
    ],
    whyIUseIt: {
      description: 'Node.js allows me to apply my JavaScript skills to the backend, enabling end-to-end full-stack development with a unified language and shared data types. In SAHAYAK AI, Node.js and Express handle patient registration endpoints and queue management routes, communicating cleanly with persistent data stores. Its lightweight, non-blocking architecture ensures fast API responses.',
      projectConnections: [
        'SAHAYAK AI: Built RESTful API endpoints for patient check-in, queue status, and doctor schedules.',
        'Sanrakshak: Developed backend data handlers for civic infrastructure issue logs.',
        'Full-Stack Web Apps: Structured Express middleware pipelines and database queries.',
      ],
    },
    relatedTechnologies: [
      { name: 'JavaScript', slug: 'javascript', relation: 'Underlying Runtime Language', category: 'Language' },
      { name: 'React', slug: 'react', relation: 'Frontend Consumer', category: 'Frontend' },
      { name: 'MongoDB', slug: 'mongodb', relation: 'NoSQL Document Database', category: 'Database' },
      { name: 'MySQL', slug: 'mysql', relation: 'Relational Database', category: 'Database' },
    ],
    quickRevision: {
      keyTakeaways: [
        'Node.js runs single-threaded JavaScript with non-blocking, asynchronous I/O.',
        'Express middleware executes in sequential order using the next() callback.',
        'Always check HTTP response codes before sending data (200 OK, 201 Created, 400 Bad Request).',
        'Store secrets and credentials in environment variables, never hardcoded.',
        'Use npm package-lock.json to ensure deterministic team installations.',
      ],
      commonPitfalls: [
        'Blocking the single-threaded event loop with synchronous heavy mathematical operations (use worker threads if needed).',
        'Calling res.send() or res.json() multiple times in a single request cycle without returning.',
        'Forgetting to pass unhandled errors to next(err), leaving client requests hanging indefinitely.',
        'Committing .env files with actual secret tokens to public git repositories.',
      ],
      goldenRules: [
        'Always return after sending an HTTP response to prevent subsequent handler execution.',
        'Structure routes into separate controller files for maintainability as the app scales.',
        'Handle unhandledRejection and uncaughtException gracefully to prevent unexpected server crashes.',
      ],
    },
  },

  'git-github': {
    slug: 'git-github',
    name: 'Git & GitHub',
    tag: 'Git',
    category: 'Version Control & Tools',
    oneLiner: 'Distributed version control system and collaboration platform for tracking changes and shipping reliable software.',
    roleOrTier: 'Distributed Version Control & Code Collaboration',
    textColor: '#F05032',
    borderColor: 'rgba(240, 80, 50, 0.45)',
    bgColor: '#330B00',
    glowColor: 'rgba(240, 80, 50, 0.25)',
    summary: [
      'Git is a distributed version control system (DVCS) created by Linus Torvalds, designed to track changes in source code during software development. Unlike centralized systems, every developer possesses a complete local repository with full history, enabling rapid branch creation, offline commits, and cryptographic integrity via SHA-1 / SHA-256 hashes.',
      'GitHub is the world’s leading cloud hosting platform for Git repositories. It enhances Git by providing a collaborative workspace equipped with Pull Requests, code reviews, issue tracking, and GitHub Actions CI/CD workflows. Mastering Git and GitHub is essential for modern team collaboration, open-source development, and maintainable software engineering.',
    ],
    coreConcepts: [
      {
        title: 'Repositories & Working Trees',
        subtitle: 'The Three Git States',
        description: 'Files transition through three primary states: Working Directory (modified), Staging Area (indexed with git add), and Local Repository (committed).',
        keyPoints: ['Working directory: Untracked and modified files', 'Staging Area (Index): Snapshot staged for the next commit', 'Repository: Permanently recorded commits in .git'],
      },
      {
        title: 'Commits & History',
        subtitle: 'Cryptographic Project Snapshots',
        description: 'A commit is an immutable snapshot of all tracked files at a specific point in time, authored with a descriptive message and unique commit hash.',
        keyPoints: ['Atomic commits focusing on a single logical change', 'Descriptive commit messages (Conventional Commits: feat, fix, docs)', 'Viewing history with git log --oneline --graph'],
      },
      {
        title: 'Branching Strategies',
        subtitle: 'Isolated Feature Workflows',
        description: 'Branches are lightweight movable pointers to commits, enabling developers to build features or fix bugs in isolation without touching main/master.',
        keyPoints: ['git branch and git checkout -b <feature-name>', 'Feature branch workflow and trunk-based development', 'Fast-forward vs recursive merge strategies'],
      },
      {
        title: 'Merging & Rebase',
        subtitle: 'Integrating Code Changes',
        description: 'git merge combines independent commit histories together, while git rebase reapplies commits on top of another base tip to keep history linear.',
        keyPoints: ['git merge <branch> preserves true historical commit order', 'git rebase <branch> creates a clean linear history', 'Never rebase public shared branches'],
      },
      {
        title: 'Remote Repositories & Syncing',
        subtitle: 'GitHub Cloud Integration',
        description: 'Connecting local projects to cloud remotes (origin) using SSH or HTTPS to push changes and fetch remote updates.',
        keyPoints: ['git remote add origin <url>', 'git push -u origin main', 'git fetch (download updates) vs git pull (fetch and merge)'],
      },
      {
        title: 'Pull Requests & Code Review',
        subtitle: 'Collaborative Quality Control',
        description: 'GitHub Pull Requests provide a dedicated interface to review diffs, leave line comments, verify automated tests, and discuss implementations before merging.',
        keyPoints: ['Clear PR descriptions and linked issues', 'Peer code reviews and approval gates', 'Squash and merge vs merge commit options'],
      },
      {
        title: 'Merge Conflicts Resolution',
        subtitle: 'Reconciling Divergent Changes',
        description: 'Occurs when two branches modify the exact same lines of a file. Git pauses the merge and marks conflicting sections for manual developer resolution.',
        keyPoints: ['Conflict markers: <<<<<<< HEAD, =======, >>>>>>> branch', 'Carefully inspect differences before staging', 'git status shows unmerged paths'],
      },
      {
        title: 'Stashing & Discarding',
        subtitle: 'Temporary Context Switching',
        description: 'git stash temporarily shelves modified tracking files so you can work on a clean working directory without committing incomplete work.',
        keyPoints: ['git stash saves uncommitted modifications', 'git stash pop re-applies stashed changes', 'git restore <file> discards working changes'],
      },
      {
        title: '.gitignore Configuration',
        subtitle: 'Excluding Clutter & Secrets',
        description: 'Text file telling Git which local files or directories (node_modules, build artifacts, .env credentials) to never track or commit.',
        keyPoints: ['Rule wildcards (*.log, dist/)', 'Keeps repositories lightweight and clean', 'Critical for preventing credential exposure'],
      },
      {
        title: 'Tags & Release Versioning',
        subtitle: 'Marking Production Milestones',
        description: 'Git tags mark specific historical commits as major releases (e.g. v1.0.0, v2.1.0) following Semantic Versioning.',
        keyPoints: ['git tag -a v1.0.0 -m "Release version 1.0.0"', 'git push origin --tags', 'GitHub Releases with release notes and downloadable assets'],
      },
    ],
    codeExamples: [
      {
        concept: 'Standard Feature Branch Workflow',
        description: 'The standard terminal flow for creating a branch, committing changes, and pushing to GitHub.',
        code: `# 1. Ensure you have the latest code from main
git checkout main
git pull origin main

# 2. Create and switch to a new feature branch
git checkout -b feature/doctor-queue-ui

# 3. Check status and stage modified files
git status
git add src/components/QueueModal.tsx src/styles/queue.css

# 4. Commit with a structured Conventional Commit message
git commit -m "feat(queue): add interactive doctor queue status modal"

# 5. Push branch to GitHub and set upstream tracking
git push -u origin feature/doctor-queue-ui`,
        explanation: 'Follows best development practices by pulling fresh code, creating an isolated feature branch, making an atomic commit, and pushing a new remote branch.',
        output: 'Creates feature branch on GitHub, generating a link to open a new Pull Request.',
      },
      {
        concept: 'Resolving a Merge Conflict',
        description: 'How Git formats conflict markers and how to resolve them.',
        code: `// When Git encounters conflicting changes in index.html:
<<<<<<< HEAD
<title>Shivam Singh - Portfolio</title>
=======
<title>Shivam Singh | Software Developer Portfolio</title>
>>>>>>> feature/update-seo

// Resolved file (manually chosen and cleaned):
<title>Shivam Singh | Software Developer Portfolio</title>

// After editing the file:
// git add index.html
// git commit -m "fix: resolve title conflict in index.html"`,
        explanation: 'HEAD represents your current branch version, while the section below ====== shows the incoming branch version. Remove the markers, keep the correct code, and stage the file.',
        output: 'Conflict resolved cleanly and recorded in history.',
      },
      {
        concept: 'Useful Git Inspection & Rescue Commands',
        description: 'Key inspection and recovery commands every developer uses regularly.',
        code: `# View visual one-line commit graph
git log --oneline --graph --decorate -n 5

# Stash current uncommitted work to switch branches quickly
git stash push -m "wip: queue styling"
git checkout main
# ...do quick hotfix...
git checkout feature/queue
git stash pop

# Discard uncommitted changes in a specific file
git restore src/broken-file.ts

# Undo the last commit while keeping changes in the staging area
git reset --soft HEAD~1`,
        explanation: 'Demonstrates common rescue and inspection workflows when reviewing logs, switching tasks, or refining the previous commit.',
        output: 'Displays formatted commit tree and manages transient working state seamlessly.',
      },
    ],
    realWorldUseCases: [
      {
        title: 'Team Code Collaboration',
        description: 'Enabling multiple engineers to work on the same codebase simultaneously without overwriting each other’s code.',
        badge: 'Collaboration',
      },
      {
        title: 'Open-Source Project Maintenance',
        description: 'Managing public repositories, accepting community pull requests, triaging bug reports, and managing releases.',
        badge: 'Open-Source',
      },
      {
        title: 'Continuous Integration & Deployment (CI/CD)',
        description: 'Triggering automated test suites, linting checks, and production deployments on every push to main via GitHub Actions.',
        badge: 'DevOps',
      },
      {
        title: 'Audit Trails & Rollbacks',
        description: 'Reviewing who changed which line of code and when, with the ability to instantly roll back a bug to a previously working release.',
        badge: 'Reliability',
      },
    ],
    whyIUseIt: {
      description: 'Git and GitHub are central to my daily development discipline. Every project I build—from SAHAYAK AI to astronomy tools—is version-controlled with atomic commits, clean feature branching, and remote synchronization. This ensures reproducible development history, easy experimentation without fear of breaking working code, and seamless portfolio deployment.',
      projectConnections: [
        'SAHAYAK AI: Managed feature development through dedicated branches and milestone commits.',
        'Sanrakshak & FloodLens: Maintained full version history for civic and environmental data code.',
        'Personal Portfolio: Continuous version tracking with git for modular deployment.',
      ],
    },
    relatedTechnologies: [
      { name: 'JavaScript', slug: 'javascript', relation: 'Code Tracked', category: 'Language' },
      { name: 'React', slug: 'react', relation: 'Web UI Project Code', category: 'Frontend' },
      { name: 'Node.js', slug: 'nodejs', relation: 'Backend Server Code', category: 'Backend' },
      { name: 'Freelancing', slug: 'freelancing', relation: 'Client Code Delivery', category: 'Practice' },
    ],
    quickRevision: {
      keyTakeaways: [
        'git status is your radar: run it frequently to see what is staged or untracked.',
        'git add stages changes; git commit saves a permanent snapshot locally.',
        'git push uploads local commits to GitHub; git pull downloads and merges remote changes.',
        'Write descriptive, imperative commit messages (e.g. "feat: add user authentication").',
        'Always verify .gitignore contains .env and node_modules before making your first commit.',
      ],
      commonPitfalls: [
        'Committing sensitive credentials (API keys, passwords, database URLs) to GitHub.',
        'Working directly on the main branch for large experiments instead of branching.',
        'Using git push --force on shared collaborative branches, overwriting teammates’ work.',
        'Creating giant commits containing dozens of unrelated feature edits.',
      ],
      goldenRules: [
        'Commit early, commit often: keep each commit focused on one logical change.',
        'Pull latest changes from the main branch before starting new feature branches.',
        'Never commit auto-generated files or private environment secrets.',
      ],
    },
  },

  mongodb: {
    slug: 'mongodb',
    name: 'MongoDB',
    tag: 'Mongo',
    category: 'Database Management',
    oneLiner: 'Scalable NoSQL document database storing flexible, JSON-like BSON records for modern applications.',
    roleOrTier: 'NoSQL Document Store & Flexible Data Modeling',
    textColor: '#47A248',
    borderColor: 'rgba(71, 162, 72, 0.45)',
    bgColor: '#002B08',
    glowColor: 'rgba(71, 162, 72, 0.25)',
    summary: [
      'MongoDB is an open-source, distributed NoSQL document-oriented database designed for high performance, high availability, and horizontal scalability. Instead of storing data in rigid tabular rows and columns, MongoDB organizes data into flexible JSON-like documents called BSON (Binary JSON), where schemas can evolve dynamically alongside application needs.',
      'For web and full-stack developers, MongoDB is a cornerstone of modern JavaScript stacks (such as MERN: MongoDB, Express, React, Node.js). It supports nested sub-documents, dynamic arrays, rich indexing, and a powerful aggregation framework, making it ideal for content management systems, user profiles, real-time queues, and rapidly evolving data schemas.',
    ],
    coreConcepts: [
      {
        title: 'Document-Oriented Architecture',
        subtitle: 'JSON-like BSON Records',
        description: 'Data is stored as individual BSON documents within collections, allowing complex data like arrays and nested objects to be stored together in a single record.',
        keyPoints: ['Collections equate to SQL tables; documents equate to SQL rows', 'Each document is assigned a unique _id (ObjectId)', 'Supports nested sub-documents and embedded arrays'],
      },
      {
        title: 'Dynamic Schema & Flexibility',
        subtitle: 'Schema Evolution',
        description: 'Documents in the same collection do not need to share an identical set of fields, permitting rapid prototyping and continuous schema iteration.',
        keyPoints: ['Fields can vary between documents', 'Supports schema validation rules when structure is required', 'Eliminates complex schema migration downtime'],
      },
      {
        title: 'CRUD Operations',
        subtitle: 'Create, Read, Update, Delete',
        description: 'Core methods for managing documents: insertOne/insertMany, find/findOne, updateOne/updateMany, and deleteOne/deleteMany.',
        keyPoints: ['db.collection.insertOne({ ... })', 'db.collection.find({ status: "active" })', 'Atomic operators: $set, $push, $inc, $pull'],
      },
      {
        title: 'Query Operators & Filtering',
        subtitle: 'Expressive Conditionals',
        description: 'Rich query operators to filter documents by equality, comparison, logical conditions, and array membership.',
        keyPoints: ['Comparison: $eq, $ne, $gt, $gte, $lt, $lte, $in', 'Logical: $and, $or, $not, $nor', 'Array queries: $all, $elemMatch, $size'],
      },
      {
        title: 'Indexes & Query Performance',
        subtitle: 'Fast Lookups & Scanning',
        description: 'Special data structures (B-trees) that store a small portion of the collection’s dataset in an easy-to-traverse form to accelerate queries.',
        keyPoints: ['Default index on _id', 'Single field and compound indexes', 'createIndex({ email: 1 }, { unique: true })', 'explain("executionStats") for query diagnostics'],
      },
      {
        title: 'Data Modeling (Embed vs Reference)',
        subtitle: 'Schema Design Patterns',
        description: 'Choosing between embedding related data within a single document (denormalization for 1:Few) versus referencing documents via ObjectId (normalization for 1:Many).',
        keyPoints: ['Embedding: Faster reads, single document atomicity, bounded arrays', 'Referencing: Prevents document size exceeding 16MB limit, avoids duplication', 'Rule of thumb: Data accessed together should be stored together'],
      },
      {
        title: 'Mongoose ODM (Object Data Modeling)',
        subtitle: 'Node.js Integration Layer',
        description: 'Popular Node.js library providing strongly-typed schemas, middleware hooks (pre/post save), validation, and query builders on top of MongoDB.',
        keyPoints: ['Schema definition with strict types and defaults', 'Instance and static model methods', 'Built-in validation (required, enum, min/max)'],
      },
      {
        title: 'Aggregation Pipeline',
        subtitle: 'Advanced Data Transformation',
        description: 'Multi-stage pipeline ($match, $group, $sort, $project, $unwind) for filtering, grouping, computing averages, and summarizing large datasets.',
        keyPoints: ['Passes documents through sequential transformation stages', '$group computes aggregates ($sum, $avg, $count)', '$lookup performs left-outer joins between collections'],
      },
      {
        title: 'Transactions & ACID Compliance',
        subtitle: 'Multi-Document Consistency',
        description: 'MongoDB supports multi-document ACID transactions across replica sets, ensuring that complex multi-table updates either all succeed or roll back.',
        keyPoints: ['Single-document operations are atomic by default', 'session.startTransaction() for multi-document atomicity', 'Essential for critical operations like financial balances'],
      },
      {
        title: 'Replication & Sharding',
        subtitle: 'High Availability & Scaling',
        description: 'Replica sets provide automated failover and data redundancy, while horizontal sharding distributes data across clusters for high throughput.',
        keyPoints: ['Replica sets: 1 Primary + multiple Secondaries', 'Automatic failover in seconds', 'Sharding keys partition massive collections horizontally'],
      },
    ],
    codeExamples: [
      {
        concept: 'Mongoose Schema & Model with Validation',
        description: 'Defining a doctor queue schema in Node.js with Mongoose validation rules.',
        code: `import mongoose, { Schema, Document } from 'mongoose';

export interface IDoctorQueue extends Document {
  patientName: string;
  doctorName: string;
  tokenNumber: number;
  status: 'waiting' | 'in-progress' | 'completed';
  createdAt: Date;
}

const DoctorQueueSchema: Schema = new Schema({
  patientName: {
    type: String,
    required: [true, 'Patient name is mandatory'],
    trim: true,
  },
  doctorName: {
    type: String,
    required: true,
  },
  tokenNumber: {
    type: Number,
    required: true,
    index: true,
  },
  status: {
    type: String,
    enum: ['waiting', 'in-progress', 'completed'],
    default: 'waiting',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const DoctorQueue = mongoose.model<IDoctorQueue>('DoctorQueue', DoctorQueueSchema);`,
        explanation: 'Enforces data types, required constraints, enum validations, and automatic default timestamps on patient queue documents.',
        output: 'Exports typed Mongoose model ready for CRUD operations.',
      },
      {
        concept: 'CRUD Queries: Create & Read with Filtering',
        description: 'Inserting a new patient record and retrieving active waiting tickets sorted by token number.',
        code: `// Insert a new patient ticket
async function addPatientTicket(patientName: string, doctorName: string, token: number) {
  const ticket = await DoctorQueue.create({
    patientName,
    doctorName,
    tokenNumber: token,
    status: 'waiting',
  });
  return ticket;
}

// Fetch only patients currently waiting for a specific doctor
async function getWaitingQueue(doctorName: string) {
  const waitingPatients = await DoctorQueue.find({
    doctorName: doctorName,
    status: 'waiting',
  })
    .sort({ tokenNumber: 1 }) // Ascending: lowest token first
    .limit(10)
    .select('patientName tokenNumber status'); // Projection

  return waitingPatients;
}`,
        explanation: 'Queries the collection with status and doctor filters, sorting by token number and projecting only necessary fields for efficiency.',
        output: 'Returns an ordered array of up to 10 waiting patient objects.',
      },
      {
        concept: 'Aggregation Pipeline for Queue Statistics',
        description: 'Summarizing patient counts grouped by status for an administrative dashboard.',
        code: `async function getQueueSummary() {
  const stats = await DoctorQueue.aggregate([
    // Stage 1: Match records from today only
    {
      $match: {
        createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) },
      },
    },
    // Stage 2: Group by status and count totals
    {
      $group: {
        _id: '$status',
        totalPatients: { $sum: 1 },
      },
    },
    // Stage 3: Sort descending
    { $sort: { totalPatients: -1 } },
  ]);

  return stats;
}
// Sample output: [{ _id: 'completed', totalPatients: 42 }, { _id: 'waiting', totalPatients: 14 }]`,
        explanation: 'The aggregation pipeline runs sequential transformation stages on the server, returning computed totals grouped by queue status.',
        output: "Array of grouped totals (e.g. 42 completed, 14 waiting).",
      },
    ],
    realWorldUseCases: [
      {
        title: 'Healthcare & Patient Queue Systems',
        description: 'Storing flexible patient check-ins, consultation logs, and dynamic doctor availability schedules in SAHAYAK AI.',
        badge: 'Healthcare Systems',
      },
      {
        title: 'Civic Infrastructure Issue Tracking',
        description: 'Logging user reports with nested GPS coordinates, photo URLs, status logs, and citizen comments in Sanrakshak.',
        badge: 'Civic Tech',
      },
      {
        title: 'User Profiles & Authentication Systems',
        description: 'Managing dynamic user records with varied contact preferences, roles, and nested settings.',
        badge: 'SaaS Platforms',
      },
      {
        title: 'Real-Time Event Logs & Notifications',
        description: 'Recording high-volume audit records, notification alerts, and telemetry logs.',
        badge: 'Event Streaming',
      },
    ],
    whyIUseIt: {
      description: 'MongoDB is my primary NoSQL database when applications need flexible schemas and seamless JSON data exchange with Node.js and React. In SAHAYAK AI, MongoDB stores patient queue entries, doctor department assignments, and live consultation states. In Sanrakshak, its document structure accommodates civic report metadata, location coordinates, and status updates.',
      projectConnections: [
        'SAHAYAK AI: Designed collections for real-time doctor queue states, appointment tickets, and hospital desks.',
        'Sanrakshak: Stored flexible public infrastructure issue reports with nested photo and status arrays.',
        'Full-Stack Web Development: Connected Node.js/Express APIs directly to MongoDB via Mongoose.',
      ],
    },
    relatedTechnologies: [
      { name: 'Node.js', slug: 'nodejs', relation: 'Backend Server Driver', category: 'Backend' },
      { name: 'JavaScript', slug: 'javascript', relation: 'Native Query Syntax', category: 'Language' },
      { name: 'MySQL', slug: 'mysql', relation: 'Relational Alternative', category: 'Database' },
      { name: 'Git & GitHub', slug: 'git-github', relation: 'Schema Versioning', category: 'Tools' },
    ],
    quickRevision: {
      keyTakeaways: [
        'MongoDB stores data in JSON-like BSON documents grouped into collections.',
        'Always create indexes on frequently queried fields to avoid full collection scans.',
        'Embed related data for 1:Few relationships; reference documents via ObjectId for 1:Many.',
        'Use Mongoose schemas to establish structure and validation in Node.js applications.',
        'The aggregation pipeline processes documents through ordered filtering and grouping stages.',
      ],
      commonPitfalls: [
        'Unbounded arrays: Embedding indefinitely growing arrays inside a single document (hits 16MB document limit).',
        'Running queries without indexes on large collections, causing slow response times.',
        'Treating MongoDB identically to SQL: over-normalizing into dozens of tiny referenced collections.',
        'Forgetting that $set is required in updates to avoid overwriting the entire document.',
      ],
      goldenRules: [
        'Design schemas based on how your application queries and displays data, not just how it looks conceptually.',
        'Index fields used in filters (.find()), sorts (.sort()), and joins ($lookup).',
        'Always validate data inputs at the Mongoose or schema layer before writing to disk.',
      ],
    },
  },

  mysql: {
    slug: 'mysql',
    name: 'MySQL',
    tag: 'SQL',
    category: 'Database Management',
    oneLiner: 'Reliable, open-source relational database management system (RDBMS) utilizing Structured Query Language (SQL).',
    roleOrTier: 'Relational Database Architecture & Structured SQL Queries',
    textColor: '#00758F',
    borderColor: 'rgba(0, 117, 143, 0.45)',
    bgColor: '#002333',
    glowColor: 'rgba(0, 117, 143, 0.25)',
    summary: [
      'MySQL is the world’s most popular open-source relational database management system (RDBMS). It stores structured data across tables composed of rows and columns, enforcing strict schema definitions, relational integrity, and ACID compliance (Atomicity, Consistency, Isolation, Durability) via its default InnoDB storage engine.',
      'SQL (Structured Query Language) is the universal standard for querying relational databases. MySQL is the foundation of enterprise enterprise software, e-commerce platforms, and transactional backends where data consistency, foreign-key relationships, and predictable tabular querying are required.',
    ],
    coreConcepts: [
      {
        title: 'Relational Model (RDBMS)',
        subtitle: 'Tables, Rows & Strict Columns',
        description: 'Data organized into strict tabular structures with predefined columns and explicit data types (INT, VARCHAR, DATETIME, DECIMAL, BOOLEAN).',
        keyPoints: ['Tables contain rows (tuples) and columns (attributes)', 'Strict type enforcement prevents invalid data insertion', 'Schema migrations define structured versioning'],
      },
      {
        title: 'Primary & Foreign Keys',
        subtitle: 'Relational Integrity',
        description: 'Primary keys uniquely identify each record in a table, while foreign keys establish references to primary keys in related tables, guaranteeing referential integrity.',
        keyPoints: ['PRIMARY KEY: Unique, non-null record identifier (e.g. AUTO_INCREMENT id)', 'FOREIGN KEY: References parent table records', 'ON DELETE CASCADE and ON UPDATE RESTRICT rules'],
      },
      {
        title: 'CRUD SQL Operations',
        subtitle: 'SELECT, INSERT, UPDATE, DELETE',
        description: 'Standard SQL declarative statements for creating, reading, updating, and removing tabular data.',
        keyPoints: ['SELECT col1, col2 FROM table WHERE ...', 'INSERT INTO table (cols) VALUES (...)', 'UPDATE table SET col = val WHERE id = ...', 'DELETE FROM table WHERE id = ... (always specify WHERE!)'],
      },
      {
        title: 'Filtering & Sorting (WHERE, ORDER BY, LIMIT)',
        subtitle: 'Precise Query Extraction',
        description: 'Isolating specific records using conditional operators, pattern matching (LIKE), logical combinations (AND, OR), sorting, and pagination.',
        keyPoints: ['WHERE status = "ACTIVE" AND created_at >= "2026-01-01"', 'ORDER BY created_at DESC for chronological sorting', 'LIMIT 20 OFFSET 40 for pagination'],
      },
      {
        title: 'Table Joins (INNER, LEFT, RIGHT)',
        subtitle: 'Querying Relational Data',
        description: 'Combining rows from two or more tables based on a related column between them in a single expressive query.',
        keyPoints: ['INNER JOIN: Returns records with matching values in both tables', 'LEFT JOIN: Returns all records from left table and matched rows from right', 'RIGHT JOIN: Returns all records from right table'],
      },
      {
        title: 'Aggregation & Grouping',
        subtitle: 'Statistical Summaries',
        description: 'Calculating aggregates using COUNT, SUM, AVG, MIN, MAX combined with GROUP BY and HAVING clauses.',
        keyPoints: ['SELECT department, COUNT(*) FROM doctors GROUP BY department', 'HAVING filters aggregated grouped results (unlike WHERE)', 'DISTINCT keyword prevents duplicate counting'],
      },
      {
        title: 'ACID Transactions',
        subtitle: 'Atomicity, Consistency, Isolation, Durability',
        description: 'InnoDB guarantees that a sequence of database operations either completely succeeds or completely rolls back if any step fails.',
        keyPoints: ['START TRANSACTION;', 'COMMIT saves changes permanently', 'ROLLBACK reverts all intermediate actions if an error occurs'],
      },
      {
        title: 'Database Normalization',
        subtitle: 'Eliminating Redundancy',
        description: 'Organizing tables to reduce duplicate data and prevent insertion, update, and deletion anomalies (1NF, 2NF, 3NF).',
        keyPoints: ['1NF: Atomic values, no repeating groups', '2NF: No partial dependencies on composite keys', '3NF: No transitive dependencies; non-key attributes depend only on primary key'],
      },
      {
        title: 'Indexing & B-Trees',
        subtitle: 'Query Acceleration',
        description: 'Indexes allow the MySQL query optimizer to find specific rows rapidly without performing full table scans.',
        keyPoints: ['CREATE INDEX idx_user_email ON users(email);', 'Unique indexes enforce business uniqueness constraints', 'EXPLAIN SELECT ... reveals execution plan and index usage'],
      },
      {
        title: 'Views & Stored Procedures',
        subtitle: 'Encapsulated Queries',
        description: 'Views save complex SELECT statements as virtual tables, while stored procedures encapsulate reusable SQL logic on the database server.',
        keyPoints: ['CREATE VIEW active_queue AS SELECT ...', 'Encapsulates complex multi-table joins', 'Security: Grants access to views without exposing raw tables'],
      },
    ],
    codeExamples: [
      {
        concept: 'Relational Table Creation with Constraints',
        description: 'Creating doctors and appointments tables with foreign keys and cascade rules.',
        code: `-- 1. Create Doctors table
CREATE TABLE doctors (
    doctor_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    department VARCHAR(50) NOT NULL,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Create Appointments table referencing Doctors
CREATE TABLE appointments (
    appointment_id INT AUTO_INCREMENT PRIMARY KEY,
    doctor_id INT NOT NULL,
    patient_name VARCHAR(100) NOT NULL,
    scheduled_time DATETIME NOT NULL,
    status ENUM('SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') DEFAULT 'SCHEDULED',
    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

-- Index for fast appointment lookups by status and time
CREATE INDEX idx_appt_status_time ON appointments(status, scheduled_time);`,
        explanation: 'Defines strict column types, auto-incrementing primary keys, an indexed status column, and a foreign key constraint linking appointments to doctors.',
        output: 'Creates normalized relational tables with referential integrity enforcement.',
      },
      {
        concept: 'Complex INNER JOIN with Aggregation',
        description: 'Querying total scheduled appointments per doctor with an INNER JOIN and GROUP BY.',
        code: `SELECT 
    d.doctor_id,
    d.full_name AS doctor_name,
    d.department,
    COUNT(a.appointment_id) AS total_scheduled
FROM doctors d
INNER JOIN appointments a 
    ON d.doctor_id = a.doctor_id
WHERE a.status = 'SCHEDULED'
GROUP BY d.doctor_id, d.full_name, d.department
HAVING COUNT(a.appointment_id) > 0
ORDER BY total_scheduled DESC;`,
        explanation: 'Combines doctor records with their scheduled appointments, groups by doctor, counts appointment totals, and orders the list descending.',
        output: 'Tabular report showing doctor name, department, and active scheduled patient counts.',
      },
      {
        concept: 'Safe ACID Transaction Execution',
        description: 'Transferring an appointment slot atomically with rollback protection.',
        code: `START TRANSACTION;

-- Step 1: Update status of current appointment
UPDATE appointments 
SET status = 'CANCELLED' 
WHERE appointment_id = 450;

-- Step 2: Insert new rescheduled slot
INSERT INTO appointments (doctor_id, patient_name, scheduled_time, status)
VALUES (12, 'Rahul Verma', '2026-09-10 10:30:00', 'SCHEDULED');

-- If both steps succeed:
COMMIT;

-- In case of application error or conflict:
-- ROLLBACK;`,
        explanation: 'Ensures that cancelling an existing slot and scheduling the new slot execute as an indivisible unit; failure in either step triggers a rollback.',
        output: 'Commits atomic update or restores original state without partial writes.',
      },
    ],
    realWorldUseCases: [
      {
        title: 'Relational Healthcare Scheduling Systems',
        description: 'Modeling rigid doctor credentials, appointment timeslots, and hospital room allocations where relational integrity is critical.',
        badge: 'Healthcare & Enterprise',
      },
      {
        title: 'E-Commerce & Financial Transactions',
        description: 'Managing orders, line items, user accounts, and billing records requiring strict ACID consistency.',
        badge: 'E-Commerce',
      },
      {
        title: 'Inventory & Supply Chain Tracking',
        description: 'Tracking item stocks, warehouse allocations, and supplier shipments with multi-table joins.',
        badge: 'Operations',
      },
      {
        title: 'Authentication & Role-Based Access (RBAC)',
        description: 'Managing users, roles, and permission tables connected via many-to-many relationship junction tables.',
        badge: 'Security',
      },
    ],
    whyIUseIt: {
      description: 'MySQL is my preferred database whenever structured data integrity, foreign keys, and complex relational reporting are required. In healthcare scenarios and structured database schemas, MySQL guarantees that no orphaned records exist and that queries like daily appointment counts execute with strict relational validation. Its standardized SQL syntax integrates smoothly with backend servers.',
      projectConnections: [
        'Structured Backend Services: Designed relational tables for users, roles, and scheduled events.',
        'Data Normalization: Structured multi-table schemas to 3rd Normal Form (3NF) to eliminate data redundancy.',
        'Backend Query Optimization: Wrote optimized SQL queries using indexes and execution plans.',
      ],
    },
    relatedTechnologies: [
      { name: 'Node.js', slug: 'nodejs', relation: 'Backend Server Driver', category: 'Backend' },
      { name: 'MongoDB', slug: 'mongodb', relation: 'NoSQL Document Store', category: 'Database' },
      { name: 'Python', slug: 'python', relation: 'Data Analysis & Scripts', category: 'Language' },
      { name: 'Git & GitHub', slug: 'git-github', relation: 'Migration Script Versioning', category: 'Tools' },
    ],
    quickRevision: {
      keyTakeaways: [
        'MySQL is an ACID-compliant RDBMS storing structured rows within strict tables.',
        'Primary keys identify rows; Foreign keys enforce relational parent-child integrity.',
        'JOINs combine related tables: INNER (intersection), LEFT (all left records), RIGHT (all right).',
        'Always include a WHERE clause when executing UPDATE and DELETE statements.',
        'Use transactions (START TRANSACTION ... COMMIT) for multi-step dependent mutations.',
      ],
      commonPitfalls: [
        'Executing an UPDATE or DELETE statement without a WHERE clause, altering every row in the table.',
        'Neglecting indexes on foreign key columns, causing slow multi-table JOIN performance.',
        'Storing comma-separated strings in a column instead of creating a proper relational junction table.',
        'Using VARCHAR without sizing constraints or storing financial numbers as FLOAT instead of DECIMAL.',
      ],
      goldenRules: [
        'Normalize database schemas to 3rd Normal Form (3NF) to prevent duplicate data anomalies.',
        'Use EXPLAIN on slow queries to verify that proper indexes are being utilized.',
        'Always use parameterized queries (prepared statements) to prevent SQL Injection attacks.',
      ],
    },
  },

  'c-cpp': {
    slug: 'c-cpp',
    name: 'C / C++',
    tag: 'C++',
    category: 'Programming Languages',
    oneLiner: 'Foundational systems programming languages renowned for raw computational performance and memory control.',
    roleOrTier: 'Core Systems Programming, Data Structures & Algorithmic Logic',
    textColor: '#00599C',
    borderColor: 'rgba(0, 89, 156, 0.45)',
    bgColor: '#001A33',
    glowColor: 'rgba(0, 89, 156, 0.25)',
    summary: [
      'C and C++ are foundational compiled programming languages that underpin modern computing infrastructure, operating systems, game engines, graphics pipelines, and high-performance scientific simulations. C, created by Dennis Ritchie, introduced structured procedural programming and direct memory manipulation. C++, developed by Bjarne Stroustrup, built upon C by introducing object-oriented programming, generic programming via templates, and the Standard Template Library (STL).',
      'Learning C and C++ provides developers with a deep, uncompromising understanding of how computers execute software at the hardware level. It teaches explicit memory management, stack vs. heap allocation, pointer arithmetic, and algorithmic optimization—forming the bedrock of computer science problem-solving.',
    ],
    coreConcepts: [
      {
        title: 'Compilation Pipeline & Execution',
        subtitle: 'Source to Machine Code',
        description: 'C/C++ source files undergo Preprocessing (#include, #define), Compilation to assembly, Assembly to object files, and Linking into an executable binary.',
        keyPoints: ['Preprocessed directives (#include <iostream>)', 'Static compilation produces native machine binaries', 'Header files (.h / .hpp) declare interfaces; implementation in .cpp'],
      },
      {
        title: 'Variables, Data Types & Static Typing',
        subtitle: 'Hardware Memory Representation',
        description: 'Explicit primitive types (int, float, double, char, bool) with defined byte sizes representing exact allocations in memory.',
        keyPoints: ['Signed vs unsigned integer types', 'Type sizes (sizeof operator)', 'Typecasting: static_cast<int>(val) and C-style casting'],
      },
      {
        title: 'Control Flow & Procedural Logic',
        subtitle: 'Deterministic Execution',
        description: 'Standard procedural control structures: if/else conditionals, switch/case statements, and for, while, do-while loops.',
        keyPoints: ['Strict boolean evaluation (0 is false, non-zero is true in C)', 'Loop optimization and break/continue statements', 'Switch statement jump tables for constant dispatch'],
      },
      {
        title: 'Functions & Parameter Passing',
        subtitle: 'Pass by Value, Pointer & Reference',
        description: 'Functions can accept arguments by value (copy), by pointer (address), or by C++ reference (&), allowing efficient zero-copy data sharing.',
        keyPoints: ['Pass by value: creates independent copy', 'Pass by reference (const Type& val): zero-copy efficiency with read protection', 'Function overloading and default arguments in C++'],
      },
      {
        title: 'Pointers & Memory Addresses',
        subtitle: 'Direct Memory Manipulation',
        description: 'Pointers store the exact hexadecimal memory address of another variable. The address-of operator (&) extracts addresses; dereference (*) accesses stored values.',
        keyPoints: ['int* ptr = &x; access value with *ptr', 'Pointer arithmetic (ptr + 1 advances by sizeof(type))', 'Null pointers: nullptr in modern C++ vs NULL in C'],
      },
      {
        title: 'Dynamic Memory Allocation',
        subtitle: 'Stack vs Heap',
        description: 'Managing memory on the heap at runtime using malloc/free in C and new/delete in C++. Improper management leads to memory leaks or segmentation faults.',
        keyPoints: ['Stack: Fast, automatic allocation and deallocation on function exit', 'Heap: Manual allocation requiring explicit deallocation', 'C++ Smart Pointers (std::unique_ptr, std::shared_ptr) automate cleanup (RAII)'],
      },
      {
        title: 'Arrays & Strings',
        subtitle: 'Contiguous Memory Buffers',
        description: 'Arrays are contiguous memory blocks accessed by index. C strings are null-terminated character arrays (char str[]), while C++ provides std::string.',
        keyPoints: ['Fixed-size contiguous memory layout', 'Array name acts as a pointer to the first element', 'std::string handles dynamic resizing safely in C++'],
      },
      {
        title: 'Structures & Classes (OOP)',
        subtitle: 'Custom Data Abstraction',
        description: 'struct groups related variables. In C++, classes add access specifiers (private, protected, public), constructors, destructors, and inheritance.',
        keyPoints: ['C struct: data grouping only', 'C++ class: encapsulation, methods, constructors, destructors', 'Inheritance and polymorphism via virtual functions'],
      },
      {
        title: 'Standard Template Library (STL)',
        subtitle: 'C++ Containers & Algorithms',
        description: 'High-performance template collection containing dynamic arrays (std::vector), maps (std::map, std::unordered_map), sets, and algorithms (std::sort).',
        keyPoints: ['std::vector<int> for dynamic contiguous arrays', 'std::unordered_map for O(1) hash tables', 'std::sort(vec.begin(), vec.end()) with O(N log N) speed'],
      },
      {
        title: 'Algorithmic Optimization & Complexity',
        subtitle: 'Computational Efficiency',
        description: 'Writing optimal algorithms analyzed through Big-O notation (O(1), O(log N), O(N), O(N log N)), optimizing CPU cache locality and instruction count.',
        keyPoints: ['Cache-friendly contiguous memory traversal', 'Bitwise operations for rapid binary arithmetic', 'Space vs time complexity trade-offs'],
      },
    ],
    codeExamples: [
      {
        concept: 'Pointers and References in C++',
        description: 'Demonstrating variable memory addresses, pointer dereferencing, and swap by reference.',
        code: `#include <iostream>

// Pass by reference: swaps variables in-place without copying
void swapValues(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int num = 42;
    int* ptr = &num; // Pointer stores the address of num

    std::cout << "Original Value: " << num << "\\n";
    std::cout << "Memory Address: " << ptr << "\\n";
    std::cout << "Dereferenced Value via Pointer: " << *ptr << "\\n";

    int x = 10, y = 20;
    std::cout << "\\nBefore Swap: x = " << x << ", y = " << y << "\\n";
    swapValues(x, y);
    std::cout << "After Swap:  x = " << x << ", y = " << y << "\\n";

    return 0;
}`,
        explanation: 'Shows how pointers hold raw memory addresses and how modern C++ references (&) allow clean in-place variable modification.',
        output: 'Original Value: 42\nMemory Address: 0x7ffd5e...\nDereferenced: 42\nBefore Swap: x = 10, y = 20\nAfter Swap: x = 20, y = 10',
      },
      {
        concept: 'C++ Class with RAII & Encapsulation',
        description: 'Building an exoplanet orbit simulator class with private members and constructor validation.',
        code: `#include <iostream>
#include <string>
#include <cmath>

class CelestialBody {
private:
    std::string name;
    double semiMajorAxisAU; // Semi-major axis in AU

public:
    // Constructor
    CelestialBody(std::string bodyName, double axisAU) 
        : name(bodyName), semiMajorAxisAU(axisAU) {
        if (semiMajorAxisAU <= 0) {
            std::cerr << "Invalid orbital distance!\\n";
        }
    }

    // Member function to compute Keplerian orbital period (years)
    // T^2 = a^3 for Solar-type star
    double calculateOrbitalPeriodYears() const {
        return std::sqrt(std::pow(semiMajorAxisAU, 3));
    }

    void displayInfo() const {
        std::cout << "Body: " << name 
                  << " | Semi-Major Axis: " << semiMajorAxisAU << " AU"
                  << " | Period: " << calculateOrbitalPeriodYears() << " Earth Years\\n";
    }
};

int main() {
    CelestialBody earth("Earth", 1.0);
    CelestialBody mars("Mars", 1.524);

    earth.displayInfo();
    mars.displayInfo();

    return 0;
}`,
        explanation: 'Demonstrates C++ object-oriented principles, constructor initialization lists, const member functions, and mathematical Keplerian calculations.',
        output: 'Body: Earth | Semi-Major Axis: 1 AU | Period: 1 Earth Years\nBody: Mars | Semi-Major Axis: 1.524 AU | Period: 1.88 Earth Years',
      },
      {
        concept: 'STL Vector & Sorting Algorithm',
        description: 'Utilizing modern C++ Standard Template Library containers and algorithms.',
        code: `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> telemetryReadings = {88, 42, 95, 12, 67, 33};

    // Add new reading dynamically
    telemetryReadings.push_back(50);

    // Sort using STL algorithm (O(N log N) introsort)
    std::sort(telemetryReadings.begin(), telemetryReadings.end());

    std::cout << "Sorted Telemetry Readings:\\n";
    for (int reading : telemetryReadings) {
        std::cout << reading << " ";
    }
    std::cout << "\\n";

    return 0;
}`,
        explanation: 'Uses std::vector for dynamic contiguous memory storage and std::sort for rapid sorting without manual pointer juggling.',
        output: 'Sorted Telemetry Readings:\n12 33 42 50 67 88 95',
      },
    ],
    realWorldUseCases: [
      {
        title: 'Scientific & Astronomical Computations',
        description: 'Executing high-speed numerical simulations, orbital dynamics equations, and astrophysics calculations with minimal overhead.',
        badge: 'Science & Physics',
      },
      {
        title: 'Core Algorithmic Logic & Data Structures',
        description: 'Solving complex computational problems with memory awareness, custom trees, graphs, and search algorithms.',
        badge: 'Computer Science',
      },
      {
        title: 'Game Engines & Graphics Systems',
        description: 'Powering real-time graphics pipelines, Unreal Engine shaders, and high-frame-rate rendering engines.',
        badge: 'Graphics & Gaming',
      },
      {
        title: 'Operating Systems & Embedded Firmware',
        description: 'Building OS kernels, hardware device drivers, and microcontrollers requiring direct register manipulation.',
        badge: 'Low-Level Systems',
      },
    ],
    whyIUseIt: {
      description: 'C and C++ are the foundations of my understanding of computer architecture and computational performance. Studying pointers, memory allocation, and algorithmic complexity in C++ taught me how software interacts directly with hardware. This knowledge informs how I write efficient JavaScript, Python, and backend code by avoiding unnecessary copies and understanding underlying resource constraints.',
      projectConnections: [
        'Computational Problem Solving: Implemented core algorithmic logic, pointers, and memory-aware data structures.',
        'Scientific Calculations: Studied numerical methods for astronomical and planetary orbital modeling.',
        'Low-Level Systems Understanding: Mastered stack/heap management, pointer arithmetic, and Big-O algorithm analysis.',
      ],
    },
    relatedTechnologies: [
      { name: 'Python', slug: 'python', relation: 'Scientific Prototyping Counterpart', category: 'Language' },
      { name: 'JavaScript', slug: 'javascript', relation: 'High-Level Web Counterpart', category: 'Language' },
      { name: 'Git & GitHub', slug: 'git-github', relation: 'Code Version Control', category: 'Tools' },
      { name: 'MySQL', slug: 'mysql', relation: 'Engine Implemented in C/C++', category: 'Database' },
    ],
    quickRevision: {
      keyTakeaways: [
        'C/C++ compiles directly to native machine code with zero runtime garbage collection overhead.',
        'Pointers hold memory addresses (&x); dereferencing (*ptr) accesses or modifies the stored value.',
        'Pass by const reference (const Type&) prevents expensive copies while protecting data from modification.',
        'The Standard Template Library (STL) provides robust, optimized containers (vector, map) and algorithms.',
        'In C++, every new must have a matching delete (or prefer modern smart pointers).',
      ],
      commonPitfalls: [
        'Dereferencing nullptr or uninitialized pointers causing segmentation faults.',
        'Memory leaks: allocating heap memory with new or malloc without freeing it.',
        'Buffer overflow: writing past the allocated boundaries of an array.',
        'Returning a pointer or reference to a local stack variable that gets destroyed upon function return.',
      ],
      goldenRules: [
        'Follow RAII (Resource Acquisition Is Initialization): tie resource lifecycles to object lifecycles.',
        'Prefer C++ std::vector and std::string over raw C arrays and raw character pointers.',
        'Use const wherever an argument or member function should not mutate state.',
      ],
    },
  },

  freelancing: {
    slug: 'freelancing',
    name: 'Freelancing & Client Delivery',
    tag: 'Free',
    category: 'Engineering Practice & Tools',
    oneLiner: 'End-to-end software engineering, client consultation, agile milestone scoping, and dependable digital product delivery.',
    roleOrTier: 'Independent Client Delivery & Full-Stack Solutions',
    textColor: '#38BDF8',
    borderColor: 'rgba(56, 189, 248, 0.45)',
    bgColor: '#082F49',
    glowColor: 'rgba(56, 189, 248, 0.25)',
    summary: [
      'Freelancing and client delivery encompass the full operational lifecycle of shipping software solutions to real-world clients. Beyond pure programming syntax, successful independent engineering requires translating ambiguous client problems into clear technical requirements, establishing realistic milestones, designing accessible user interfaces, and deploying dependable web applications on time.',
      'As a software developer, freelance practice cultivates disciplined communication, autonomous problem solving, full-stack accountability, and production reliability. Every deliverable must be clean, maintainable, performant, and directly aligned with the client’s real goals.',
    ],
    coreConcepts: [
      {
        title: 'Requirement Scoping & Discovery',
        subtitle: 'Translating Goals into Code',
        description: 'Consulting with clients to unpack their core objectives, define feature boundaries, identify edge cases, and establish a formal Statement of Work (SOW).',
        keyPoints: ['Separating must-have core features from nice-to-have extras', 'Technical feasibility assessment', 'Clear acceptance criteria and deliverables list'],
      },
      {
        title: 'Architecture & Tech Stack Selection',
        subtitle: 'Choosing the Right Tool for the Job',
        description: 'Selecting appropriate frameworks, database solutions, and hosting infrastructure based on client budget, performance needs, and maintainability.',
        keyPoints: ['Frontend frameworks (React/Next.js vs vanilla JS)', 'Data storage (MongoDB vs MySQL vs local state)', 'Cost efficiency and zero-maintenance hosting options'],
      },
      {
        title: 'UI/UX Prototyping & Wireframing',
        subtitle: 'Visual Alignment Before Code',
        description: 'Creating wireframes and responsive UI mockups to validate layouts, color schemes, and user journeys with the client prior to full implementation.',
        keyPoints: ['Rapid visual alignment to prevent late-stage redesigns', 'Mobile-first responsiveness planning', 'Accessibility (WCAG) contrast standards'],
      },
      {
        title: 'Agile Milestone Delivery',
        subtitle: 'Predictable Incremental Progress',
        description: 'Breaking large projects into structured development phases with tangible check-ins and staging preview deployments.',
        keyPoints: ['Phase 1: Architecture & UI layout review', 'Phase 2: Core functionality & API integration', 'Phase 3: Testing, refinements & final handover'],
      },
      {
        title: 'Direct Client Communication',
        subtitle: 'Clear, Transparent Updates',
        description: 'Communicating progress objectively without overwhelming clients with internal developer jargon, keeping expectations aligned.',
        keyPoints: ['Regular asynchronous progress summaries', 'Active listening and receptive feedback loops', 'Immediate flagging of blockers or scope changes'],
      },
      {
        title: 'Quality Assurance & Edge Testing',
        subtitle: 'Production Hardening',
        description: 'Testing applications across various browsers, devices, network latencies, and unexpected user inputs prior to final deployment.',
        keyPoints: ['Cross-browser testing (Chrome, Safari, Firefox, Edge)', 'Mobile touch validation (44px min targets)', 'Input sanitization and error boundaries'],
      },
      {
        title: 'Production Deployment & Hosting',
        subtitle: 'Live Release Workflows',
        description: 'Setting up cloud hosting (Vercel, Cloud Run, VPS), SSL certificates, custom domains, and automated CI/CD builds.',
        keyPoints: ['Environment variables configuration', 'Custom domain DNS records (A, CNAME)', 'Production build optimizations (minification, tree shaking)'],
      },
      {
        title: 'Handover & Documentation',
        subtitle: 'Empowering the Client',
        description: 'Providing comprehensive README documentation, environment setup guides, and walkthroughs so clients can comfortably manage their product.',
        keyPoints: ['Clear README with setup instructions', 'Documented API endpoints and environment keys', 'Post-launch support and maintainability guidance'],
      },
    ],
    codeExamples: [
      {
        concept: 'Modular Client Configuration Template',
        description: 'Structuring client applications with centralized, easily customizable configuration files.',
        code: `// client.config.ts - Centralized client configuration
export interface ClientConfig {
  brandName: string;
  supportEmail: string;
  features: {
    enableOnlineBooking: boolean;
    enableLiveNotifications: boolean;
    maintenanceMode: boolean;
  };
  contact: {
    phone: string;
    operatingHours: string;
  };
}

export const clientConfig: ClientConfig = {
  brandName: "CityCare Polyclinic",
  supportEmail: "contact@citycareclinic.example",
  features: {
    enableOnlineBooking: true,
    enableLiveNotifications: false, // Feature flag toggled by client
    maintenanceMode: false,
  },
  contact: {
    phone: "+91 98765 43210",
    operatingHours: "09:00 AM - 08:00 PM (Mon-Sat)",
  },
};`,
        explanation: 'Provides clients with a clear, isolated configuration file allowing feature toggles and contact information updates without editing complex code.',
        output: 'Exports clean typed configuration object usable across all frontend components.',
      },
      {
        concept: 'Reusable Status Badge Component',
        description: 'Building clean, production-ready UI components with responsive states and accessible contrast.',
        code: `import React from 'react';

type ProjectStatus = 'planning' | 'in-progress' | 'completed';

interface StatusBadgeProps {
  status: ProjectStatus;
  label?: string;
}

const statusStyles: Record<ProjectStatus, { bg: string; text: string; border: string }> = {
  planning: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
  'in-progress': { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30' },
  completed: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label }) => {
  const style = statusStyles[status];
  return (
    <span className={\`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider border \${style.bg} \${style.text} \${style.border}\`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
      <span>{label || status}</span>
    </span>
  );
};`,
        explanation: 'Demonstrates modular frontend craftsmanship suitable for client dashboards, with dynamic status styling and clean TypeScript props.',
        output: 'Renders an accessible, styled status badge with colored glow.',
      },
    ],
    realWorldUseCases: [
      {
        title: 'Custom Business Web Applications',
        description: 'Building tailored single-page web applications, scheduling portals, and internal dashboards for independent businesses.',
        badge: 'Web Solutions',
      },
      {
        title: 'Healthcare & Clinic Management Platforms',
        description: 'Creating organized appointment and queue management systems tailored to medical clinics (e.g. SAHAYAK AI).',
        badge: 'Healthcare Tech',
      },
      {
        title: 'UI/UX Modernization & Redesigns',
        description: 'Transforming outdated websites into modern, high-contrast, mobile-responsive web applications.',
        badge: 'Frontend Modernization',
      },
      {
        title: 'Technical Consultation & Prototyping',
        description: 'Advising non-technical founders on technical feasibility, prototyping MVPs, and selecting scalable architectures.',
        badge: 'Consulting',
      },
    ],
    whyIUseIt: {
      description: 'Freelance engineering connects code with real human outcomes. It pushes me to be an end-to-end problem solver: listening closely to client needs, designing responsive interfaces, building reliable backends, and delivering finished digital products that work reliably in production.',
      projectConnections: [
        'End-to-End Delivery: Managed requirements, architecture, UI, and code for software projects.',
        'Client-Centric Engineering: Designed intuitive, accessible interfaces for real-world usability.',
        'Autonomous Workflow: Coordinated feature milestones, version tracking, and production deployments.',
      ],
    },
    relatedTechnologies: [
      { name: 'React', slug: 'react', relation: 'Primary Client UI Library', category: 'Frontend' },
      { name: 'Node.js', slug: 'nodejs', relation: 'Backend API Solutions', category: 'Backend' },
      { name: 'Git & GitHub', slug: 'git-github', relation: 'Project Delivery & Versioning', category: 'Tools' },
      { name: 'JavaScript', slug: 'javascript', relation: 'Core Language', category: 'Language' },
    ],
    quickRevision: {
      keyTakeaways: [
        'Clarify requirements and acceptance criteria before writing code.',
        'Deliver in incremental milestones with working previews to gather feedback early.',
        'Keep code clean, modular, and well-documented for long-term client maintainability.',
        'Design mobile-first with accessible touch targets (minimum 44x44px).',
        'Communicate transparently and promptly about timelines, progress, and blockers.',
      ],
      commonPitfalls: [
        'Starting development before agreeing on written project scope (scope creep).',
        'Assuming client requirements instead of asking direct clarifying questions.',
        'Neglecting cross-browser and mobile device testing until the day of release.',
        'Delivering undocumented code that cannot be maintained or configured later.',
      ],
      goldenRules: [
        'Under-promise and over-deliver: set realistic deadlines and beat them.',
        'Treat every client project as a production-grade portfolio piece.',
        'Write code for the next developer who will read it—keep it simple and clean.',
      ],
    },
  },

  html: {
    slug: 'html',
    name: 'HTML5',
    tag: 'HTML',
    category: 'Frontend Development',
    oneLiner: 'Standard markup language providing structural foundation and semantic hierarchy for the modern web.',
    roleOrTier: 'Semantic Web Structure & Accessibility Architecture',
    textColor: '#E34F26',
    borderColor: 'rgba(227, 79, 38, 0.45)',
    bgColor: '#2B0E05',
    glowColor: 'rgba(227, 79, 38, 0.25)',
    summary: [
      'HyperText Markup Language (HTML5) is the fundamental building block of the World Wide Web. It defines the structural skeleton, content hierarchy, and semantic meaning of every web document. HTML5 introduced standardized elements for audio, video, canvases, vector graphics, and semantic layout tags (<header>, <nav>, <main>, <article>, <section>, <footer>) that assist screen readers, assistive technology, and search engine crawlers.',
      'In professional software engineering, writing clean semantic HTML ensures high accessibility (WCAG AA/AAA compliance), superior SEO performance, and maintainable component architectures when translated into modern JSX in frameworks like React.',
    ],
    coreConcepts: [
      {
        title: 'Semantic Element Architecture',
        subtitle: 'Meaningful Document Structure',
        description: 'Using dedicated HTML5 semantic elements rather than generic non-semantic <div> tags to describe content roles explicitly.',
        keyPoints: ['<header>, <nav>, <main>, <article>, <section>, <aside>, <footer>', 'Improves accessibility for screen readers', 'Enhances search engine indexation (SEO)'],
      },
      {
        title: 'Forms & Validation Attributes',
        subtitle: 'Accessible User Input Handling',
        description: 'Building accessible forms with correct input types (email, tel, number, date), explicit <label> associations, and client-side validation rules.',
        keyPoints: ['<label for="id"> pairing with inputs', 'Validation constraints: required, minlength, pattern', 'Accessible error messaging using aria-describedby'],
      },
      {
        title: 'Web Accessibility & ARIA',
        subtitle: 'Inclusive Digital Experiences',
        description: 'Applying WAI-ARIA roles, states, and properties (aria-label, aria-expanded, role="dialog") to ensure full keyboard navigation and screen reader support.',
        keyPoints: ['Logical tab order with tabindex="0"', 'High-contrast visual hierarchy and text alternatives (alt attributes)', 'Live regions (aria-live="polite") for dynamic updates'],
      },
      {
        title: 'Document Head & SEO Meta Tags',
        subtitle: 'Metadata & Social Previews',
        description: 'Configuring viewport scaling, character sets (UTF-8), title tags, meta descriptions, Open Graph protocol tags, and favicon manifests.',
        keyPoints: ['Responsive viewport: <meta name="viewport" content="width=device-width, initial-scale=1.0">', 'Open Graph protocol for rich previews on social channels', 'Favicon and web app manifest linkages'],
      },
    ],
    codeExamples: [
      {
        concept: 'Semantic Document Structure with ARIA',
        description: 'An accessible, semantic layout featuring header, navigation, main article, and footer tags.',
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Portfolio of Shivam Singh - Software Developer" />
  <title>Shivam Singh | Software Developer</title>
</head>
<body class="bg-dark text-light">
  <!-- Accessible Skip Link -->
  <a href="#main-content" class="sr-only focus:not-sr-only">Skip to main content</a>

  <header role="banner" class="header-nav">
    <nav aria-label="Primary Navigation">
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
      </ul>
    </nav>
  </header>

  <main id="main-content" role="main">
    <article aria-labelledby="project-title">
      <h1 id="project-title">SAHAYAK AI</h1>
      <p>Smart doctor queue management system inspired by IRCTC.</p>
    </article>
  </main>

  <footer role="contentinfo">
    <p>&copy; 2026 Shivam Singh. All rights reserved.</p>
  </footer>
</body>
</html>`,
        explanation: 'Provides an accessible, machine-readable hierarchy with skip-links, ARIA landmarks, and semantic tags.',
        output: 'Renders an accessible, search-engine optimized web document.',
      },
    ],
    realWorldUseCases: [
      {
        title: 'Accessible Web Design & WCAG Compliance',
        description: 'Creating inclusive websites accessible to users navigating via screen readers and keyboard-only interfaces.',
        badge: 'Accessibility',
      },
      {
        title: 'SEO & Search Engine Crawling',
        description: 'Structuring content hierarchy so search engine bots can index titles, summaries, and media assets accurately.',
        badge: 'SEO',
      },
    ],
    whyIUseIt: {
      description: 'Semantic HTML is the indispensable foundation of every web project I build. In React and Next.js, writing clean semantic HTML elements ensures that interactive single-page applications remain accessible, responsive, and SEO-friendly.',
      projectConnections: [
        'SAHAYAK AI: Built semantic form controls and accessible patient queue modal dialogs.',
        'Personal Portfolio: Implemented ARIA landmarks, accessible skip links, and semantic headers.',
      ],
    },
    relatedTechnologies: [
      { name: 'CSS', slug: 'css', relation: 'Visual Styling & Layout', category: 'Styling' },
      { name: 'JavaScript', slug: 'javascript', relation: 'Interactive Web Logic', category: 'Language' },
      { name: 'React', slug: 'react', relation: 'Componentized JSX Framework', category: 'Frontend' },
    ],
    quickRevision: {
      keyTakeaways: [
        'Always use semantic tags (<nav>, <main>, <article>) instead of nested generic <div>s.',
        'Always provide meaningful alt text on informative images and leave alt="" on decorative images.',
        'Use explicit <label> elements associated with form input IDs.',
        'Ensure the viewport meta tag is present for mobile responsiveness.',
      ],
      commonPitfalls: [
        'Skipping heading levels (e.g., jumping from <h1> directly to <h3>).',
        'Using <div> with an onClick handler instead of a native <button> tag (breaks keyboard access).',
        'Omitting lang="en" attribute on the root <html> tag.',
      ],
      goldenRules: [
        'If an element behaves like a button or link, use <button> or <a>, not a styled <div>.',
        'Structure content logically so it reads clearly even with all CSS disabled.',
      ],
    },
  },

  css: {
    slug: 'css',
    name: 'CSS3 & Modern Styling',
    tag: 'CSS',
    category: 'Frontend Development',
    oneLiner: 'Style sheet language for crafting responsive layouts, animations, visual hierarchy, and modern UI systems.',
    roleOrTier: 'Responsive Layouts, Glassmorphism & Micro-Animations',
    textColor: '#1572B6',
    borderColor: 'rgba(21, 114, 182, 0.45)',
    bgColor: '#041726',
    glowColor: 'rgba(21, 114, 182, 0.25)',
    summary: [
      'Cascading Style Sheets (CSS3) is the stylesheet language used to describe the visual presentation, color scheme, typography, and responsive layout of documents written in HTML. Modern CSS encompasses Flexbox, CSS Grid, custom properties (CSS variables), media queries, container queries, and hardware-accelerated transforms and keyframe animations.',
      'In modern web development, mastery of CSS principles—whether written in vanilla CSS, Tailwind utility classes, or CSS-in-JS—empowers developers to create polished, high-contrast user interfaces with smooth micro-interactions, dark modes, and flawless adaptability across smartphone, tablet, and ultra-wide desktop viewports.',
    ],
    coreConcepts: [
      {
        title: 'Flexbox Layout Engine',
        subtitle: 'One-Dimensional Alignment',
        description: 'Distributing space and aligning elements along a single axis (row or column) with flexible wrapping and content alignment.',
        keyPoints: ['justify-content for main axis alignment', 'align-items for cross axis alignment', 'flex-grow, flex-shrink, and flex-basis'],
      },
      {
        title: 'CSS Grid Layout Engine',
        subtitle: 'Two-Dimensional Layout Matrix',
        description: 'Creating robust multi-column and multi-row layout structures with grid-template-columns, fr units, and gap properties.',
        keyPoints: ['grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))', 'Two-dimensional alignment without nested wrappers', 'grid-area and template naming'],
      },
      {
        title: 'CSS Variables (Custom Properties)',
        subtitle: 'Dynamic Design Tokens',
        description: 'Defining reusable color tokens and spacing units (--primary-glow, --bg-dark) cascaded throughout the document tree.',
        keyPoints: ['Declared in :root for global access', 'Can be dynamically toggled via JavaScript for dark/light themes', 'var(--variable-name, fallbackValue)'],
      },
      {
        title: 'Responsive Design & Media Queries',
        subtitle: 'Mobile-First Adaptation',
        description: 'Applying tailored styles based on screen width, device orientation, and user preferences like prefers-reduced-motion and prefers-color-scheme.',
        keyPoints: ['Mobile-first breakpoints (min-width)', 'Touch target sizing (minimum 44x44px for touch interfaces)', 'Fluid typography using clamp()'],
      },
      {
        title: 'Hardware-Accelerated Transitions & Animations',
        subtitle: 'Smooth 60 FPS Visual Feedback',
        description: 'Animating transform (translate, scale, rotate) and opacity properties offloaded to the GPU to avoid triggering CPU layout reflows.',
        keyPoints: ['transform and opacity are GPU-accelerated', 'cubic-bezier easing for organic motion feel', 'will-change optimization for heavy animated elements'],
      },
    ],
    codeExamples: [
      {
        concept: 'Glassmorphism Card with CSS Variables',
        description: 'Modern translucent futuristic card styling with backdrop filter blur and subtle border glow.',
        code: `:root {
  --neon-blue: #38bdf8;
  --glass-bg: rgba(6, 12, 32, 0.75);
  --glass-border: rgba(56, 189, 248, 0.25);
}

.glass-card {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 16px;
  padding: 1.5rem;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.3s ease,
              border-color 0.3s ease;
}

.glass-card:hover {
  transform: translateY(-4px);
  border-color: rgba(56, 189, 248, 0.6);
  box-shadow: 0 12px 35px rgba(56, 189, 248, 0.2);
}`,
        explanation: 'Uses backdrop-filter to blur behind the element, paired with a GPU-accelerated translateY transition on hover.',
        output: 'Renders a smooth, glassmorphism floating card with soft blue glow.',
      },
    ],
    realWorldUseCases: [
      {
        title: 'Responsive Cross-Device Dashboards',
        description: 'Structuring responsive multi-column layouts that gracefully adapt from mobile phone screens to widescreen monitors.',
        badge: 'Responsive Layouts',
      },
      {
        title: 'Dark Futuristic & Sci-Fi Aesthetics',
        description: 'Crafting high-contrast cosmic themes with deep blacks, neon glows, and glassmorphism cards.',
        badge: 'UI Aesthetics',
      },
    ],
    whyIUseIt: {
      description: 'CSS is the medium of digital aesthetics. Through clean Tailwind utility classes and modern CSS properties, I design dark futuristic interfaces with glassmorphism, responsive grid systems, and smooth GPU-accelerated animations.',
      projectConnections: [
        'Portfolio Website: Crafted custom cosmic dark theme, glassmorphism styling, and responsive layout grids.',
        'SAHAYAK AI: Built clean, accessible healthcare queue interfaces with clear visual hierarchy.',
      ],
    },
    relatedTechnologies: [
      { name: 'HTML5', slug: 'html', relation: 'Underlying Markup', category: 'Frontend' },
      { name: 'JavaScript', slug: 'javascript', relation: 'Dynamic Style Manipulation', category: 'Language' },
      { name: 'React', slug: 'react', relation: 'Modular Component Styling', category: 'Frontend' },
    ],
    quickRevision: {
      keyTakeaways: [
        'Animate only transform and opacity for buttery-smooth 60fps performance.',
        'Design mobile-first with min-width media queries.',
        'Use Flexbox for 1D alignments; use CSS Grid for 2D structured grids.',
        'Leverage CSS variables for consistent design tokens and theme switching.',
      ],
      commonPitfalls: [
        'Animating layout properties (width, height, top, left) causing expensive browser reflows.',
        'Over-specifying selectors with !important instead of utilizing proper cascade specificity.',
        'Using fixed pixel widths on containers that break horizontal scrolling on mobile screens.',
      ],
      goldenRules: [
        'Use clamp() for fluid typography and responsive scaling.',
        'Respect prefers-reduced-motion to accommodate users sensitive to animation.',
      ],
    },
  },

  figma: {
    slug: 'figma',
    name: 'Figma',
    tag: 'Figma',
    category: 'UI/UX Design & Prototyping',
    oneLiner: 'Collaborative vector design and prototyping platform for designing modern web and mobile interfaces.',
    roleOrTier: 'UI/UX Design Systems, Wireframing & Interactive Prototyping',
    textColor: '#A259FF',
    borderColor: 'rgba(162, 89, 255, 0.45)',
    bgColor: '#1D0C30',
    glowColor: 'rgba(162, 89, 255, 0.25)',
    summary: [
      'Figma is a cloud-based collaborative design and prototyping tool widely utilized by product designers, developers, and engineering teams. Operating directly in the browser via WebAssembly and WebGL, Figma allows creators to design vector user interfaces, establish comprehensive design systems, construct reusable components with Auto Layout, and share interactive prototypes.',
      'For software engineers, proficiency in Figma streamlines the transition from concept to code. It facilitates precise design inspection (spacing, typography, color tokens, exportable SVGs), promotes design system consistency, and helps validate user flows before committing time to code implementation.',
    ],
    coreConcepts: [
      {
        title: 'Auto Layout Engine',
        subtitle: 'Flexbox for Designers',
        description: 'Dynamic frame behavior that mirrors CSS Flexbox, automatically adjusting component size, padding, and gaps as text or contents change.',
        keyPoints: ['Direction: Horizontal or vertical layout flow', 'Padding, gap, and distribution alignment', 'Fill container, Hug contents, and Fixed sizing modes'],
      },
      {
        title: 'Components & Variants',
        subtitle: 'Modular Design Tokens',
        description: 'Creating reusable Master Components and variant sets with boolean properties, text properties, and instance swapping.',
        keyPoints: ['Single source of truth for UI buttons, badges, and cards', 'Variant properties (Size: sm/md/lg, State: default/hover/disabled)', 'Instantly updates all instances across the design'],
      },
      {
        title: 'Interactive Prototyping',
        subtitle: 'Simulating User Journeys',
        description: 'Connecting frames with interactive triggers (on click, while hovering, on drag) and smart animate transitions to simulate realistic web applications.',
        keyPoints: ['Smart Animate for smooth layout morphing', 'Modal overlays and interactive dropdown flows', 'Shareable prototype links for client feedback'],
      },
      {
        title: 'Design System Tokens & Styles',
        subtitle: 'Shared Color & Typography Scales',
        description: 'Centralizing color palettes, typography scales, grid systems, and shadow effects into shared libraries.',
        keyPoints: ['Color tokens matching CSS/Tailwind color palettes', 'Harmonic typographic step ratios', 'Dark and light mode variable modes'],
      },
    ],
    codeExamples: [
      {
        concept: 'Translating Figma Auto Layout to Tailwind CSS',
        description: 'How Figma Auto Layout parameters map directly to Tailwind CSS utility classes in React.',
        code: `/* Figma Auto Layout Properties:
   - Direction: Vertical
   - Spacing between items (Gap): 16px (gap-4)
   - Padding: 24px (p-6)
   - Corner Radius: 16px (rounded-2xl)
   - Background: #060c20 at 75% opacity
   - Border: 1px solid rgba(56, 189, 248, 0.2)
*/

// Equivalent Production React Component:
export const Card: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
  <div className="flex flex-col gap-4 p-6 rounded-2xl bg-[#060c20]/75 border border-blue-400/20 backdrop-blur-md shadow-xl hover:border-blue-400/50 transition-all">
    <h4 className="text-base font-bold text-white tracking-wide">{title}</h4>
    <p className="text-sm text-zinc-300 font-light leading-relaxed">{desc}</p>
  </div>
);`,
        explanation: 'Demonstrates the 1:1 conceptual mapping between Figma Auto Layout frames and modern Flexbox/Tailwind markup.',
        output: 'Renders the exact UI card designed in Figma with identical dimensions and styles.',
      },
    ],
    realWorldUseCases: [
      {
        title: 'UI Wireframing & Concept Validation',
        description: 'Designing wireframes and responsive layouts to test user workflows before writing code.',
        badge: 'UI Planning',
      },
      {
        title: 'Design System & Component Creation',
        description: 'Building design tokens, color systems, and reusable UI kits matching frontend component libraries.',
        badge: 'Design Systems',
      },
    ],
    whyIUseIt: {
      description: 'Figma bridges the gap between creative visual design and frontend code. Before writing React components, I use Figma to explore color palettes, test dark futuristic glassmorphism elements, and establish typographic hierarchy.',
      projectConnections: [
        'SAHAYAK AI: Planned doctor queue dashboard views, patient tokens, and modal interaction states.',
        'Portfolio Aesthetics: Prototyped dark futuristic theme layouts, glow card treatments, and responsive spacing.',
      ],
    },
    relatedTechnologies: [
      { name: 'CSS', slug: 'css', relation: 'Direct Code Target', category: 'Styling' },
      { name: 'React', slug: 'react', relation: 'Frontend Implementation', category: 'Frontend' },
      { name: 'Freelancing', slug: 'freelancing', relation: 'Client Visual Alignment', category: 'Practice' },
    ],
    quickRevision: {
      keyTakeaways: [
        'Use Auto Layout on all frames: it matches CSS Flexbox behavior directly.',
        'Set up components with variants to mirror React props (size, variant, disabled).',
        'Export icons as clean, optimized SVGs for direct inclusion in code.',
        'Leverage variables for color and typography design tokens.',
      ],
      commonPitfalls: [
        'Using manual positioning instead of Auto Layout, making designs non-responsive.',
        'Hardcoding colors everywhere instead of defining reusable color styles/variables.',
        'Designing only for desktop without creating mobile viewport frames.',
      ],
      goldenRules: [
        'Design components in Figma with the same modular mindset used when coding React components.',
        'Check contrast ratios in Figma to ensure accessibility before writing code.',
      ],
    },
  },
};

