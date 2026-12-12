import arenaImage from '../assets/week2/rescue-arena.jpg';
import hazeImage from '../assets/week2/town-haze.jpg';
import townImage from '../assets/week2/town.jpg';
import { INSTALLATION_GUIDES } from '../config/setupGuides';
import type { InstructionsGuide, ReleasedWeekContent, TaskPageContent } from './types';

/**
 * Week 2 — ROS 2: Drone Rescue Camp.
 *
 * Summarised from the task sheets in the code repository, which remain the full
 * reference for commands, tuning steps and troubleshooting. If a target or limit
 * changes there, update it here too.
 *
 * Deadlines are set in DEADLINES below.
 */

const REPO = 'https://github.com/aero-modelling-iitbhu/wintercamp_26_ros2';

const SHEETS = {
  task1: `${REPO}/blob/main/tasks/task1/README.md`,
  task2a: `${REPO}/blob/main/tasks/task2/TASK_2A.md`,
  task2b: `${REPO}/blob/main/tasks/task2/TASK_2B.md`,
  bonus: `${REPO}/blob/main/tasks/task3/TASK_3.md`,
  bonusLive: `${REPO}/blob/main/tasks/task3b/TASK_3B.md`,
};

const LEARNING = {
  cvNotebook: 'https://github.com/aero-modelling-iitbhu/Winter_Camp_2026/blob/main/week%202/OpenCV_with_intro.ipynb',
  slides: 'https://canva.link/gmheqpm5c9l25pl',
  python: 'https://github.com/aero-modelling-iitbhu/Winter_Camp_2026/blob/main/installations/basics_of_python.ipynb',
  cv: `${REPO}/blob/main/tasks/task1/LEARN_CV.md`,
  pid: `${REPO}/blob/main/tasks/task2/LEARN_PID.md`,
  ros: `${REPO}/blob/main/tasks/ROS2_BASICS.md`,
};

// ---------------------------------------------------------------------------
// Deadlines (end of day, IST)
// ---------------------------------------------------------------------------

const DEADLINES = {
  task1: { short: '13 Dec', full: '13 December 2026, 11:59 PM IST' },
  task2: { short: '15 Dec', full: '15 December 2026, 11:59 PM IST' },
  /** Also the overall deadline for Week 2. */
  bonus: { short: '17 Dec', full: '17 December 2026, 11:59 PM IST' },
};

// ---------------------------------------------------------------------------
// Instructions
// ---------------------------------------------------------------------------

const instructionsGuide: InstructionsGuide = {
  intro:
    'An earthquake has hit a town. In Week 2 your drone must **find the survivors** in a photo, **learn to hold itself steady**, and **fly a rescue mission**. You will complete **two core tasks**, with **one optional bonus challenge**, in simulation using ROS 2 Humble on Ubuntu 22.04. No GPU is needed.',
  journey: [
    { icon: 'terminal', title: 'Set up', text: 'Ubuntu, ROS 2 and the project code.', anchor: 'installation' },
    { icon: 'learn', title: 'Learn', text: 'the basics of ROS 2, computer vision and PID.', anchor: 'tutorials' },
    { icon: 'practise', title: 'Practise', text: 'in the order shown below.', anchor: 'practise' },
    { icon: 'build', title: 'Complete', text: 'the missions in the **Tasks** tab.' },
    { icon: 'check', title: 'Record and submit', text: 'your results.', anchor: 'workflow' },
  ],
  installation: {
    text: 'You need **Ubuntu 22.04** with **ROS 2 Humble**. Install these first, then follow the setup steps in the project repository to download the code and run its setup script.',
    linkLabel: 'Open the ROS 2 installation and setup guide',
    linkUrl: INSTALLATION_GUIDES.ros2.url,
    footnote: `Project code and setup commands: [wintercamp_26_ros2 on GitHub](${REPO}). Ubuntu installation guides are in **Pre-Camp Setup**.`,
  },
  prerequisites: {
    intro: 'Before you start the tasks, make sure you can tick off each point.',
    items: [
      'Ubuntu 22.04 and ROS 2 Humble are installed.',
      'You have cloned the project and `bash setup.sh` ended with `rescue_core OK`.',
      'You have entered your full name using `python3 set_name.py`. It goes into your result files.',
      'You run `source ~/wintercamp_26_ros2/env.sh` in **every** new terminal.',
    ],
  },
  tutorials: {
    heading: 'Study these before the tasks',
    intro: 'Read each sheet before its task. They explain the ideas from the beginning.',
    items: [
      {
        software: 'Python Basics',
        tag: 'Start here',
        title: 'A notebook for students who know basic C: variables, conditions, loops and lists.',
        url: LEARNING.python,
        icon: 'code',
      },
      {
        software: 'Computer Vision',
        tag: 'Task 1',
        title: 'Images, HSV colours, masks and contours with OpenCV.',
        url: LEARNING.cv,
        icon: 'vision',
      },
      {
        software: 'PID Control',
        tag: 'Task 2',
        title: 'What P, I and D do, reading graphs and how to tune.',
        url: LEARNING.pid,
        icon: 'tune',
      },
      {
        software: 'ROS 2 Basics',
        tag: 'Whole week',
        title: 'What ROS 2 is: nodes, topics, publishers, subscribers, and state machines for Task 3B.',
        url: LEARNING.ros,
        icon: 'terminal',
      },
    ],
    sessionMaterials: {
      heading: 'Session materials',
      intro: 'Used in the live session. Optional, but useful for revision.',
      items: [
        {
          software: 'Session Slides',
          tag: 'Presentation',
          title: 'The slides from the Week 2 session.',
          url: LEARNING.slides,
          icon: 'learn',
        },
        {
          software: 'OpenCV Notebook',
          tag: 'Session notebook',
          title: 'The notebook used to explain computer vision in the session.',
          url: LEARNING.cvNotebook,
          icon: 'vision',
        },
      ],
    },
  },
  practice: {
    items: [
      { when: 'First step', text: 'Finish the setup and check that `ros2 pkg list | grep rescue` shows both rescue packages.' },
      {
        when: 'Before Task 1',
        detail: 'Computer vision',
        text: 'Colour spaces (BGR and HSV), thresholding to make masks, and finding contours.',
        taskSlug: 'task-1',
      },
      {
        when: 'Before Task 2',
        detail: 'PID control',
        text: 'What P, I and D each do. Use **Practice (fixed target)** mode before any test run.',
        taskSlug: 'task-2',
      },
      {
        when: 'Before the bonus',
        detail: 'Rescue run',
        text: 'Breadth-first search for route finding. Complete a Task 2B test run first.',
        taskSlug: 'bonus',
      },
      {
        when: 'Before Task 3B',
        detail: 'ROS 2 basics',
        text: 'Nodes, topics, publishers and subscribers, and state machines. Finish Task 3A first.',
        taskSlug: 'bonus',
      },
    ],
    reminder: 'In Task 2, say what you **expect** to happen before each change, and change **one slider at a time**.',
  },
  tools: {
    intro: 'The main ideas and tools you will meet this week.',
    items: [
      { icon: 'vision', name: 'HSV colour space', alias: '`cv2.cvtColor`', use: 'Makes it easier to pick out colours than BGR.' },
      { icon: 'code', name: 'Colour masks', alias: '`cv2.inRange`', use: 'A black-and-white image that is white where the colour matches.' },
      { icon: 'pattern', name: 'Contours', alias: '`cv2.findContours`', use: 'Finds the shapes in a mask so you can locate their centres.' },
      { icon: 'tune', name: 'P (Proportional)', use: 'A spring that pulls the drone towards the target.' },
      { icon: 'tune', name: 'D (Derivative)', use: 'A brake that calms the bouncing.' },
      { icon: 'tune', name: 'I (Integral)', use: 'A memory that keeps pushing until the remaining gap is gone.' },
      { icon: 'terminal', name: 'ROS 2 nodes', alias: 'Simulator, controller and tuner', use: 'Three programs, run in three terminals, that work together.' },
      { icon: 'sweep', name: 'Route finding', alias: 'Breadth-first search', use: 'Finds a path across the grid that avoids buildings.' },
    ],
  },
  workflow: {
    intro: 'Start with Task 1, then Task 2A and Task 2B. The bonus uses your Task 2B gains, so attempt it last.',
    steps: [
      { title: 'Update', text: 'your copy of the code with `git pull` when the mentors announce a change.' },
      { title: 'Read', text: 'the task page here and the full task sheet on GitHub.' },
      { title: 'Work', text: 'in small steps: run your check or practice mode after each change.' },
      { title: 'Read the hints', text: 'printed in the terminal.' },
      { title: 'Do your final run', text: 'and start your screen recording where the task asks for it.' },
      { title: 'Collect', text: 'your files, then see the **Submission** tab.' },
    ],
    checks: [
      'Your result file has your own name in it.',
      'You have **not deleted** your result file between runs. It keeps a record of your runs and marks your best one.',
      'You did not edit the result file or any file you were told not to change.',
      'For Task 2 and the Bonus, your screen recording shows the whole run and answers the questions for that task.',
    ],
  },
  troubleshooting: {
    items: [
      { problem: "Package 'rescue_sim' not found", fix: 'Run `source ~/wintercamp_26_ros2/env.sh` in that terminal.' },
      { problem: 'ros_ws is not built yet', fix: 'Run `bash setup.sh` again and read the first error.' },
      { problem: 'The tuner says there is no data from the simulator', fix: 'Check terminal 1. Press Ctrl+C there and start it again.' },
      { problem: 'The 3-D window does not open', fix: 'Press Ctrl+C in terminal 1 and start it again.' },
      { problem: 'The drone behaves as if two controllers are fighting', fix: 'Close all terminals, run `pkill -f rescue_sim`, and start again.' },
      { problem: 'git pull complains about local changes', fix: 'Run `git status` and ask a mentor.' },
    ],
    help: '**Installation problem?** Revisit **Pre-Camp Setup**. Each task sheet on GitHub also has its own help notes.',
  },
};

// ---------------------------------------------------------------------------
// Tasks
// ---------------------------------------------------------------------------

const taskOne: TaskPageContent = {
  slug: 'task-1',
  label: 'Task 1',
  title: 'Find the Survivors',
  deadline: DEADLINES.task1,
  isOptional: false,
  skills: ['Python', 'OpenCV', 'HSV colour space', 'Masks', 'Contours'],
  summary:
    'Your drone has photographed the town from above, and **7 survivors** are somewhere in the picture. Write Python code using **OpenCV** that reports each survivor\'s **grid cell** (columns A to L, rows 1 to 12) and whether they are **critical** (red, 3 people) or **stable** (yellow, 4 people).',
  images: [
    { src: townImage, alt: 'A practice photo of the town' },
    { src: hazeImage, alt: 'A hazy practice photo' },
  ],
  resources: [{ label: 'Open the full Task 1 sheet', url: SHEETS.task1 }],
  subtasks: [
    {
      code: '1',
      title: 'Detect and locate the survivors',
      steps: [
        'Edit **only one file**: `tasks/task1/task1.py`. It is half written; you fill in the TODOs.',
        'In `to_hsv`, convert the image from BGR to **HSV**.',
        'In `red_mask`, make a mask that is white where the pixel is **red**. Red sits at both ends of the hue scale.',
        'In `yellow_mask`, do the same for **yellow**, and separate the jackets from the dry ground.',
        'Look at your masks with `python3 task1.py --debug practice/seed_11.png`. In a good mask only the survivors are white.',
        'In `blob_centres`, find the **centre** of every white patch in a mask, ignoring tiny specks.',
        'Read the provided `find_survivors` function and understand how it turns pixels into grid cells.',
        'Test your code with `python3 check_task1.py` and use the hints printed in the terminal.',
        'Make it work on the **hazy** photo too. Your code is also run on a **hidden image** with dust haze and shadows.',
      ],
    },
  ],
  targets: {
    title: 'What a good solution does',
    markdown: `
- Finds all **7 survivors** on every practice image, including the hazy one.
- Labels each one correctly.
- Reports **no false alarms**.
`,
  },
  designNotes: [
    'Write your own code. Do not hard-code cell names, and do not edit the result file.',
    'Do not make your colour limits so tight that they only work on clear photos.',
  ],
  hints:
    'In OpenCV, hue runs from 0 to 179, while saturation and brightness run from 0 to 255. Print the HSV values of a pixel on a survivor and one on the ground, and compare them.',
  selfCheck: [
    'All 7 survivors are found on every practice image.',
    'Critical and stable survivors are labelled correctly.',
    'Nothing else is reported as a survivor.',
    'You can explain why you used HSV and how haze affected your code.',
  ],
  deliverables: [
    '**task1.py**, your completed code.',
    '**result_1_yourname.json** from the `results` folder, written when you check all the images.',
  ],
};

const taskTwo: TaskPageContent = {
  slug: 'task-2',
  label: 'Task 2',
  title: 'Hold It Steady (PID Tuning)',
  deadline: DEADLINES.task2,
  isOptional: false,
  notice: '**Tune, not code.** The PID controller is provided and working. You only move the sliders.',
  skills: ['PID control', 'ROS 2', 'Reading error graphs', 'Systematic tuning'],
  summary:
    'Your rescue drone has weak motors, a draining battery, a noisy sensor and a small motor delay. Tune its **Kp, Ki and Kd** so that it holds its target, first for **height only**, then in **all three directions**.',
  resources: [
    { label: 'Open the full Task 2A sheet', url: SHEETS.task2a },
    { label: 'Open the full Task 2B sheet', url: SHEETS.task2b },
  ],
  subtasks: [
    {
      code: '2A',
      title: 'Hold the height',
      steps: [
        'Take off and hover at **1.5 m**, and keep hovering when a **100 g medical package** is put on the drone.',
        'Practise in stages: **P only**, then **P + D**, then **P + I + D**. Tune in the order Kp, Kd, Ki.',
        'Set your gains, select **stage 3**, start recording, press **TEST run** and do not touch the sliders.',
        'The test lasts **60 seconds** and the package lands at **35 s**. The drone must return to the target **automatically**.',
      ],
    },
    {
      code: '2B',
      title: 'Hold your position',
      steps: [
        'Fly to a fixed point at **2 m** height and hold it against a side breeze and **two wind gusts**.',
        'Tune all nine gains. Do **Z first, then X, then Y**, each in the order Kp, Kd, Ki. Write your numbers down.',
        'Set all nine sliders, start recording, press **TEST run** and do not touch the sliders.',
        'The test lasts **90 seconds**, with gusts about **40 s** and **62 s** after take-off.',
      ],
    },
  ],
  targets: {
    title: 'Targets and levels',
    markdown: `
### Task 2A targets

| Measurement | Target |
| --- | --- |
| Crash | none |
| Overshoot on take-off | under 12 % |
| Settling time (stays within 10 cm of 1.5 m) | within 6 s |
| Steady error just before the package | under 2 cm |
| Package recovery (back within 10 cm) | within 10 s |

### Task 2B levels

A level counts only when **all three** axes meet their limits.

| Level | X | Y | Z |
| --- | --- | --- | --- |
| **Bronze** | 0.25 m | 0.30 m | 0.15 m |
| **Silver** | 0.30 m | 0.35 m | 0.20 m |
| **Gold** (push) | 0.90 m | 0.80 m | 0.40 m |
| **Gold** (settle) | 0.22 m | 0.27 m | 0.12 m |

- **Bronze:** stay this close for 10 s in a row during the hold, and finish without crashing.
- **Silver:** reach bronze, and be back this close within 6 s after gust 1.
- **Gold (push):** reach silver, and never be pushed further than this by either gust.
- **Gold (settle):** also stay this close again from 5 s after gust 2.

### How Task 2 is scored

- How close your **gains** are to the values the mentors require.
- How **long you took to tune**, from your first practice press until the test run you submit. Restarting the programs does not reset the clock.
`,
  },
  designNotes: [
    'Tune your own gains. Do not edit the code or the result files. Mentors re-run submissions and watch the recordings.',
    'The test drone is harder to fly than the practice drone, so very large gains may look fine in practice and wobble in the test.',
    'Every Task 2B test run that does not crash saves your gains for the bonus mission.',
  ],
  hints:
    'Read the hints printed in **terminal 1** (the simulator). Stays below the target with P and D: that is the job of I. Keeps bouncing: more D.',
  selfCheck: [
    'You can explain what P, I and D each do.',
    'The drone returns to the target by itself after the package or a gust.',
    'You have a result file for both Task 2A and Task 2B.',
    'Each recording shows the terminals, the slider values and the whole test run.',
  ],
  deliverables: [
    '**result_2a_yourname.json** and **result_2b_yourname.json**.',
    '**Screen recording for 2A**, in one take, showing the terminals, the sliders with their values, and the whole test run.',
    '**Screen recording for 2B**, in one take, showing the terminals, all the sliders with their values, and the whole test run.',
  ],
};

const bonusTask: TaskPageContent = {
  slug: 'bonus',
  label: 'Bonus',
  title: 'The Rescue Run',
  deadline: DEADLINES.bonus,
  isOptional: true,
  notice: '**OPTIONAL BONUS.** Attempt this after the core tasks. You need at least one Task 2B test run that does not crash. **Task 3B** is an extra for students who finish Task 3A.',
  skills: ['Python', 'Breadth-first search', 'Mission planning', 'Battery optimisation', 'ROS 2 topics', 'State machines'],
  summary:
    'Take off from the home pad, reach **all 7 survivors** with the **critical ones first**, never enter a building or ruin cell, and come home and land before the battery runs out.',
  images: [{ src: arenaImage, alt: 'The rescue arena' }],
  resources: [
    { label: 'Open the full Task 3A sheet', url: SHEETS.bonus },
    { label: 'Open the full Task 3B sheet', url: SHEETS.bonusLive },
  ],
  subtasks: [
    {
      code: '3A',
      title: 'Plan and fly the rescue mission',
      steps: [
        'Edit **only one file**: `tasks/task3/mission.py`. Your Task 2B gains are used automatically.',
        'In `mission(api)`, take off and fly to **one survivor** (level 1).',
        'Write `plan_route(start, goal, obstacles)` using **breadth-first search**, so the drone avoids buildings.',
        'A survivor is rescued when the drone hovers within **0.45 m** for **2 seconds**, moving slowly.',
        'Visit every survivor along safe routes, then return to the **home pad** and **land** (level 2).',
        'Write `plan_order(survivors)` so that **all critical survivors** come before any stable one (levels 3 and 4).',
        'Beat the **limited battery** on level 5 by improving your order, route, speed, hovering and gains.',
        'After each run, read the terminal checklist and open `task3_path.png`.',
      ],
    },
    {
      code: '3B',
      title: 'Fly the live rescue over ROS 2',
      steps: [
        'Read the **ROS 2 Basics** sheet first. Then run `git pull` and build once with `colcon build` in `ros_ws`, because there is a new message type.',
        'You need a working `find_survivors` (Task 1), one Task 2B test run that did not crash, and your `plan_order` and `plan_route` from Task 3A.',
        'The arena is **not** the Task 3A arena, so your code must read the **photo** to find the survivors.',
        'Edit **only one file**: `tasks/task3b/mission_node.py`. Search for **TODO** and fill three blocks: the publisher and subscriber, `send_waypoint`, and the state machine.',
        'Open **three terminals**, run `source ~/wintercamp_26_ros2/env.sh` in each, and start them in order: `sim_node`, then `controller_node`, then your `mission_node.py`.',
        'Work through the stages: connect to ROS, send the first command, fly the route, then come home and land with **z = 0**.',
        'To fly again, press **Ctrl+C** in all three terminals to stop them, then start all three again in the same order.',
        'For **level 5** (limited battery), start `sim_node` with `-p level:=5` added to its command. The sheet shows the full command.',
      ],
    },
  ],
  designNotes: [
    'Do not type survivor or building cells into your code. Get them from `api`; mentors may try your mission on another arena.',
    'Write your own code. Do not change other files or edit the result file.',
    'Task 3B uses your own Task 1 and Task 3A code. If your Task 1 is not finished, the sheet explains how to run with `truth:=true`; this is written in your result file.',
  ],
  hints:
    'Test `plan_route` by itself before flying. If your route is clear but the drone still hits a building, fly slower or improve your Task 2B gains. In Task 3B, use `ros2 topic echo` in a fourth terminal to see what each program sends.',
  selfCheck: [
    'No no-fly cells are entered.',
    'All critical survivors are rescued before any stable one.',
    'The drone returns home and lands.',
    'You have not deleted your result file between runs.',
    'Task 3B: terminal 1 prints `RESCUED` lines and writes a result file.',
  ],
  deliverables: [
    '**Task 3A:** **mission.py**, your completed code.',
    '**Task 3A:** **result_3_yourname.json** from the `results` folder.',
    '**Task 3A:** **saved_gains.json** from `tasks/task3` (or your Task 2B result file if it is missing).',
    '**Task 3A:** **Screen recording** of a run with `--viewer`.',
    '**Task 3B (extra):** **mission_node.py**, **result_3b_yourname.json** and your **result_2b** file (or `saved_gains.json`).',
    '**Task 3B (extra):** **Screen recording** of the three terminals and the 3-D window.',
  ],
};

const objectives = `
By the end of Week 2, you should be able to:

- Use OpenCV to find objects in an image by colour and report their position.
- Run a ROS 2 simulation made of several cooperating programs.
- Explain what the P, I and D terms do, and tune them from an error graph.
- Plan a route around obstacles and order the stops of a mission.
- Write a ROS 2 node that publishes and subscribes to topics (optional Task 3B).
`;

const requirements = `
- **Core:** Task 1 and Task 2 (2A and 2B).
- **Optional bonus:** The Rescue Run (Task 3A), and the extra Task 3B.
- Use **Ubuntu 22.04** with **ROS 2 Humble**.
- Edit only the files each task tells you to edit.
`;

const expectedOutputs = `
Each task lists its own files under **What to submit**. Run \`python3 set_name.py\` once so that your result files carry your name.
`;

const evaluationCriteria = `
- **Task 1:** graded by hand. Your code is also run on a hidden image.
- **Task 2:** how close your gains are to the required values, and how long you took to tune.
- **Bonus:** graded by hand. Mentors may re-run your mission on another arena.
`;

// ---------------------------------------------------------------------------
// Submission
// ---------------------------------------------------------------------------

const submissionGuidelines = `
Complete **Task 1 and Task 2**. You may additionally attempt the **Bonus**. Each task has its own submission form below. The overall Week 2 deadline is **${DEADLINES.bonus.full}**.

### Prepare your files

1. Create a Google Drive folder for the task, using the folder name in the table below. Replace **yourname** with your own name.
2. Add the files listed for that task.
3. Set sharing access to **Anyone with the link – Viewer**.
4. Open the form for that task below and paste your folder link into it.

| Task | Folder name | Include |
| --- | --- | --- |
| **Task 1** | \`yourname_week2_task_1\` | Code and result file |
| **Task 2** | \`yourname_week2_task_2\` | Both result files and recordings for 2A and 2B |
| **Bonus** | \`yourname_week2_bonus\` | Code, result file, saved gains and recording (Task 3B files go in the same folder) |
`;

export const week2RosContent: ReleasedWeekContent = {
  weekId: 2,
  instructions: {
    guide: instructionsGuide,
    overviewMarkdown: '',
    prerequisitesMarkdown: '',
    softwareInstallationMarkdown: '',
    learningResourcesMarkdown: '',
    proceduresMarkdown: '',
    troubleshootingMarkdown: '',
  },
  tasks: {
    objectivesMarkdown: objectives,
    problemStatementsMarkdown: '',
    taskPages: [taskOne, taskTwo, bonusTask],
    requirementsMarkdown: requirements,
    expectedOutputsMarkdown: expectedOutputs,
    evaluationCriteriaMarkdown: evaluationCriteria,
  },
  submission: {
    guidelinesMarkdown: submissionGuidelines,
    requiredDeliverables: [
      'Task 1: task1.py and result file.',
      'Task 2: result files for 2A and 2B, with a screen recording of each.',
      'Bonus (optional): Task 3A mission.py, result file, saved_gains.json and screen recording; extra Task 3B mission_node.py, result file and screen recording.',
    ],
    deadlineText: `Overall: ${DEADLINES.bonus.full}`,
    formUrl: '', // Unused: each task has its own form in `taskForms`.
    taskForms: [
      { label: 'Task 1', title: taskOne.title, folderName: 'yourname_week2_task_1', deadline: DEADLINES.task1.full, url: 'https://docs.google.com/forms/d/e/1FAIpQLSejFi-g0IA4zP4gShN3CTwMa1IYVJFlO8htYReJvKR-OP6fUg/viewform' },
      { label: 'Task 2', title: taskTwo.title, folderName: 'yourname_week2_task_2', deadline: DEADLINES.task2.full, url: 'https://docs.google.com/forms/d/e/1FAIpQLScZi1bM2w4me5fAXw98JKoXbB3V39CfdA9LqI8J9BIfnHDhGA/viewform' },
      { label: 'Bonus', title: bonusTask.title, folderName: 'yourname_week2_bonus', deadline: DEADLINES.bonus.full, url: 'https://docs.google.com/forms/d/e/1FAIpQLSciJTsI0xz6UYmT8McpGzkmSNFn1dEBgxxHsaXtNMCv9GDQTQ/viewform' },
    ],
  },
};
