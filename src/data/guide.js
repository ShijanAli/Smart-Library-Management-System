// Content of the Git Workflow Guide page (/guide).
import { bookPath, ROUTES } from '@/config/routes'
import { TEAM } from '@/data/team'

export const SETUP_ITEMS = [
  { title: 'Git', text: 'Install from git-scm.com. Keep the default options.' },
  { title: 'Node.js', text: 'Install the LTS version from nodejs.org.' },
  { title: 'VS Code', text: 'Install from code.visualstudio.com.' },
  {
    title: 'GitHub account',
    text: 'Create a free account and send your username to Shijan.',
  },
  {
    title: 'Accept the invitation',
    text: 'Shijan adds you to the repository. Open your email and click Accept invitation.',
  },
]

export const GIT_IDENTITY_COMMANDS = [
  'git config --global user.name "Your Name"',
  'git config --global user.email "you@example.com"',
]

// Each step has `blocks`, shown in order: { text }, { commands }, { tip } or { list }.
export const STEPS = [
  {
    short: 'Clone',
    title: 'Clone the repository',
    blocks: [
      { text: 'Open a terminal in the folder where you keep your projects, then run:' },
      {
        commands: [
          'git clone https://github.com/ShijanAli/Smart-Library-Management-System.git',
          'cd Smart-Library-Management-System',
        ],
      },
      {
        text: 'The first time, GitHub may ask you to sign in. Sign in with your GitHub account in the browser window. If the terminal asks for a password, use a Personal Access Token instead.',
      },
    ],
  },
  {
    short: 'Stage',
    title: 'Go to the stage branch',
    blocks: [
      { text: "You should see: Switched to branch 'stage'." },
      { commands: ['git checkout stage'] },
    ],
  },
  {
    short: 'Pull',
    title: 'Pull the latest code',
    blocks: [
      {
        text: "Do this every time before you create a new branch. It gives you your teammates' newest code.",
      },
      { commands: ['git pull'] },
    ],
  },
  {
    short: 'Branch',
    title: 'Create your own branch',
    blocks: [
      {
        text: 'Use your own first name in small letters, with no spaces. Replace sagarika with your name.',
      },
      { commands: ['git checkout -b your-name'] },
      { text: 'Check with git branch. The star (*) must be next to your name.' },
    ],
  },
  {
    short: 'Push',
    title: 'Add your code and push it',
    blocks: [
      {
        text: 'Install the packages and start the project. Then open the "Your page code" section below, choose your tab and copy each file into the same path in your project. Edit inside your own page folder only.',
      },
      { commands: ['npm install', 'npm run dev'] },
      { text: 'When the page looks right, stop the server (Ctrl + C) and run:' },
      {
        commands: [
          'npm run format',
          'npm run check',
          'git add .',
          'git commit -m "feat: add catalog page"',
          'git push origin sagarika',
        ],
      },
      {
        tip: 'Use the same branch name as in Step 4. Start the commit message with feat: for a new page or fix: for a bug fix.',
      },
    ],
  },
  {
    short: 'Pull Request',
    title: 'Send a Merge Request (Pull Request)',
    blocks: [
      { text: 'On GitHub a merge request is called a Pull Request.' },
      {
        list: [
          'Open the repository on GitHub and click the yellow Compare and pull request button. (Or open the Pull requests tab and click New pull request.)',
          'Check the branches: base must be stage, compare must be your own branch.',
          'Write a clear title, for example: Add catalog page.',
          'Fill the checklist and add one screenshot of your page.',
          'Click Create pull request.',
          'Message Shijan in the group: PR is ready, your name, page name.',
        ],
      },
    ],
  },
]

export const AFTER_PR = [
  {
    title: 'Shijan merges your PR',
    text: 'Done. Go to Step 2 and pull before you start new work.',
  },
  {
    title: 'Shijan asks for changes',
    text: 'Fix the code on the same branch. Run git add ., git commit -m "fix: ..." and git push. The PR updates by itself. Do not open a new PR.',
  },
  {
    title: 'GitHub shows a conflict',
    text: 'Do not panic. Send Shijan a screenshot. Do not try to fix it alone.',
  },
]

export const DO_RULES = [
  'Push only to your own branch.',
  'Edit files only inside your own page folder.',
  'Use the shared components. Open /ui-kit in the browser to see them.',
  'Use theme classes like bg-brand and text-muted.',
  'Run npm run check before every push.',
  'Commit small and often. Pull from stage before new work.',
]

export const DONT_RULES = [
  'Never push to main or stage.',
  'Do not touch components, config, data, hooks, utils, layouts or routes. Ask Shijan.',
  'Do not copy and paste UI.',
  'Do not write raw color codes in your code.',
  'Do not upload the node_modules folder.',
  'Do not open a second PR for the same page.',
]

export const CHEAT_SHEET = [
  { command: 'git status', text: 'Shows which files you changed' },
  { command: 'git branch', text: 'Shows your branches. The star is your current branch' },
  { command: 'git checkout stage', text: 'Moves to the stage branch' },
  { command: 'git pull', text: 'Downloads the latest code' },
  { command: 'git checkout -b your-name', text: 'Creates and opens your own branch' },
  { command: 'git add .', text: 'Selects all your changes for the commit' },
  { command: 'git commit -m "feat: message"', text: 'Saves your changes with a message' },
  { command: 'git push origin your-name', text: 'Uploads your branch to GitHub' },
]

export const PROBLEMS = [
  {
    id: 'permission',
    question: 'Permission denied or repository not found',
    answer:
      'You did not accept the invitation yet, or Shijan did not add your GitHub username. Check your email and tell Shijan.',
  },
  {
    id: 'auth',
    question: 'Authentication failed when pushing',
    answer:
      'Sign in again with your GitHub account, or use a Personal Access Token instead of your password.',
  },
  {
    id: 'pathspec',
    question: "error: pathspec 'stage' did not match",
    answer: 'Run git fetch first, then git checkout stage again.',
  },
  {
    id: 'wrong-branch',
    question: 'I pushed to the wrong branch',
    answer: 'Do not try to fix it yourself. Message Shijan right away.',
  },
  {
    id: 'forgot-pull',
    question: 'I forgot to pull before creating my branch',
    answer:
      'Run git checkout stage, git pull, then git checkout your-name and git merge stage.',
  },
  {
    id: 'check-errors',
    question: 'npm run check shows errors',
    answer:
      'Read the message, fix the file it names, run the command again. Ask in the group if you are stuck.',
  },
  {
    id: 'not-open',
    question: 'My page does not open in the browser',
    answer:
      'Check that the terminal running npm run dev is still open. Then open http://localhost:5173.',
  },
  {
    id: 'port',
    question: 'Port 5173 is already in use',
    answer: 'Close the old terminal that runs the project, or press Ctrl + C in it.',
  },
]

export const TEAM_LEAD = {
  name: 'Md Shijan Ali',
  whatsapp: '+8801571261165',
  email: 'shijan135@gmail.com',
}

// Files that the form pages use. They are shared files that already exist in `stage`.
const FORM_SHARED = ['src/hooks/useForm.js', 'src/utils/validators.js']
const AUTH_SHARED = [
  ...FORM_SHARED,
  'src/components/common/GoogleSignIn.jsx',
  'src/components/common/index.js',
]

// One tab per member. `path` is the page file the member pastes into. The code itself is the
// text file src/pages/guide/code/<FileName>.txt (same file name as the page).
const ASSIGNMENTS = [
  {
    memberId: 'shijan',
    pages: [
      { label: 'Home', route: ROUTES.home, path: 'src/pages/home/HomePage.jsx' },
      {
        label: 'Catalog',
        route: ROUTES.catalog,
        path: 'src/pages/catalog/CatalogPage.jsx',
      },
      {
        label: 'Book Details',
        route: bookPath('clean-code'),
        path: 'src/pages/bookDetails/BookDetailsPage.jsx',
      },
    ],
  },
  {
    memberId: 'sagarika',
    pages: [
      { label: 'About', route: ROUTES.about, path: 'src/pages/about/AboutPage.jsx' },
      {
        label: 'Contact',
        route: ROUTES.contact,
        path: 'src/pages/contact/ContactPage.jsx',
        shared: FORM_SHARED,
      },
      { label: 'FAQ', route: ROUTES.faq, path: 'src/pages/faq/FaqPage.jsx' },
    ],
  },
  {
    memberId: 'aeishe',
    pages: [
      {
        label: 'Categories',
        route: ROUTES.categories,
        path: 'src/pages/categories/CategoriesPage.jsx',
      },
      {
        label: 'New Arrivals',
        route: ROUTES.newArrivals,
        path: 'src/pages/newArrivals/NewArrivalsPage.jsx',
      },
    ],
  },
  {
    memberId: 'rifat',
    pages: [
      {
        label: 'Login',
        route: ROUTES.login,
        path: 'src/pages/auth/LoginPage.jsx',
        shared: AUTH_SHARED,
      },
      {
        label: 'Register',
        route: ROUTES.register,
        path: 'src/pages/auth/RegisterPage.jsx',
        shared: AUTH_SHARED,
      },
    ],
  },
  {
    memberId: 'anik',
    pages: [
      {
        label: 'Library Rules',
        route: ROUTES.rules,
        path: 'src/pages/rules/RulesPage.jsx',
      },
      { label: 'E-Books', route: ROUTES.ebooks, path: 'src/pages/ebooks/EbooksPage.jsx' },
    ],
  },
]

// Branch name = the member id (git checkout -b sagarika). Name and ID come from data/team.js.
export const MEMBER_CODE = ASSIGNMENTS.map((item) => {
  const member = TEAM.find((m) => m.id === item.memberId)
  const labels = item.pages.map((page) => page.label.toLowerCase())
  return {
    ...item,
    name: member.name,
    branch: item.memberId,
    commitMessage: `feat: add ${labels.join(', ')} ${labels.length > 1 ? 'pages' : 'page'}`,
  }
})
