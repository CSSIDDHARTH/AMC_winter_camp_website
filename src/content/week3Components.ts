import mission1Image from '../assets/week3/mission1-layout.jpg';
import mission2Image from '../assets/week3/mission2-runway.jpg';
import type { InstructionsGuide, ReleasedWeekContent, TaskPageContent } from './types';

/**
 * Week 3 — Electronic Components.
 *
 * Summarised from the Week 3 documents in the Winter_Camp_2026 repository, which
 * remain the full reference. If a question or point value changes there, update it
 * here too.
 *
 * Deadlines are set in DEADLINES below.
 */

const BASE = 'https://github.com/aero-modelling-iitbhu/Winter_Camp_2026/blob/main/week%203';

const FORMS = {
  quiz: 'https://script.google.com/macros/s/AKfycbzIV2H5SofbvfzTVy44NzqZNr2D9GPUn1Cospi6dkuBEWrXGnpkXn0wB0pIOwiJ4OLLsQ/exec',
  mission1: 'https://docs.google.com/forms/d/e/1FAIpQLSdTQlznVnNg66UDFMzCTVOmdQSy5DKs8kWPjD6kHgg-3GItcA/viewform',
  mission2: 'https://docs.google.com/forms/d/e/1FAIpQLScNbXDcVmhxSdmKHlv9DW2-HG1-j6NoOEtBZPulStAc2O7GCQ/viewform',
};

const DOCS = {
  handbook: `${BASE}/task1_electronic_components_handbook.md`,
  theory: `${BASE}/task2_runway_theory.md`,
  runway: `${BASE}/task2_project_runway.md`,
  // `/raw/` downloads the file: GitHub cannot preview PowerPoint files.
  slides: `${BASE.replace('/blob/', '/raw/')}/AMC_Winter_Camp26_Week3_Presentation.pptx`,
};

// ---------------------------------------------------------------------------
// Deadlines (end of day, IST)
// ---------------------------------------------------------------------------

const DEADLINES = {
  task1: { short: '20 Dec', full: '20 December 2026, 11:59 PM IST' },
  mission1: { short: '22 Dec', full: '22 December 2026, 11:59 PM IST' },
  /** Also the overall deadline for Week 3. */
  mission2: { short: '24 Dec', full: '24 December 2026, 11:59 PM IST' },
};

// ---------------------------------------------------------------------------
// Instructions
// ---------------------------------------------------------------------------

const instructionsGuide: InstructionsGuide = {
  intro:
    'Week 3 is about the **electronic parts** that make a drone work, and how a small electronic system fits together. **Task 1** is a handbook to read and check yourself on. In **Task 2, Project Runway**, you act as an engineer: you study a miniature smart runway, then find out what is wrong with it.',
  journey: [
    { icon: 'learn', title: 'Read', text: 'the Task 1 handbook, topic by topic.', anchor: 'tutorials' },
    { icon: 'check', title: 'Check yourself', text: 'with the five questions after each topic.', anchor: 'workflow' },
    { icon: 'build', title: 'Study', text: 'the Task 2 runway theory.', anchor: 'tutorials' },
    { icon: 'practise', title: 'Solve', text: 'the two Project Runway missions.' },
  ],
  tutorials: {
    heading: 'Read these first',
    intro: 'Both sheets are on GitHub.',
    items: [
      {
        software: 'Drone Electronics Handbook',
        tag: 'Task 1',
        title: 'Flight controller, ESC, motors, batteries, GPS, PID and more, with five Check Yourself questions after each topic.',
        url: DOCS.handbook,
        icon: 'learn',
      },
      {
        software: 'Runway Theory',
        tag: 'Task 2',
        title: 'The sample runway, what Arduino, IR sensors, LDR, LEDs and the buzzer do, and the logic the runway follows.',
        url: DOCS.theory,
        icon: 'build',
      },
    ],
    sessionMaterials: {
      heading: 'Session materials',
      intro: 'Used in the live session. Optional, but useful for revision.',
      items: [
        {
          software: 'Session Slides',
          tag: 'Presentation',
          title: 'The slides from the Week 3 session. Downloads a PowerPoint file.',
          url: DOCS.slides,
          icon: 'learn',
        },
      ],
    },
  },
  practice: {
    items: [
      {
        when: 'First',
        detail: 'Task 1 handbook',
        text: 'Read each topic **in order**. Focus on what each component does, what it connects to, and the terms used to describe it.',
        taskSlug: 'task-1',
      },
      {
        when: 'After each topic',
        detail: 'Check yourself',
        text: 'Try the five questions **without looking back**, then check them in the answer key at the end.',
        taskSlug: 'task-1',
      },
      {
        when: 'Before Task 2',
        detail: 'Runway theory',
        text: 'Learn how the sample runway works. The **Task 1 handbook** is also useful for Task 2.',
        taskSlug: 'task-2',
      },
      {
        when: 'Then',
        detail: 'Project Runway',
        text: 'Compare the two pictures with the sample runway, one position at a time.',
        taskSlug: 'task-2',
      },
    ],
    reminder: 'In Task 2, give a **reason** for every answer.',
  },
  tools: {
    intro: 'The parts you will meet in the sample runway.',
    items: [
      { icon: 'build', name: 'Arduino Uno', use: 'The main controller: it reads the sensors and controls the LEDs and buzzer.' },
      { icon: 'vision', name: 'IR obstacle sensor', use: 'Detects whether a model aircraft or object is in a zone of the runway.' },
      { icon: 'tune', name: 'LDR', alias: 'Light Dependent Resistor', use: 'Detects whether the surroundings are bright or dark.' },
      { icon: 'sketch', name: 'LEDs and resistors', use: 'Runway lighting and status lights. A resistor protects each LED.' },
      { icon: 'check', name: 'Buzzer', use: 'Gives an audible alert when the runway is occupied or something is wrong.' },
    ],
  },
  workflow: {
    intro: 'Task 1 is a handbook, followed by the Week 3 quiz. Task 2 has one submission form for each mission.',
    steps: [
      { title: 'Read', text: 'a topic of the handbook.' },
      { title: 'Try', text: 'its five Check Yourself questions without looking back.' },
      { title: 'Check', text: 'your answers in the answer key.' },
      { title: 'Study', text: 'the runway theory and the sample runway.' },
      { title: 'Answer', text: 'both missions of Project Runway, with a reason for each answer.' },
      { title: 'Submit', text: 'the Week 3 quiz and the two Project Runway forms from the **Submission** tab.' },
    ],
    checks: [
      'You tried the Check Yourself questions before reading the answers.',
      'You answered every question in the Task 2 forms.',
      'Every answer has a reason.',
    ],
  },
};

// ---------------------------------------------------------------------------
// Tasks
// ---------------------------------------------------------------------------

const taskOne: TaskPageContent = {
  slug: 'task-1',
  label: 'Task 1',
  title: 'Drone Electronics Handbook and Quiz',
  deadline: DEADLINES.task1,
  isOptional: false,
  skills: ['Drone electronics', 'Reading technical text', 'Self-checking'],
  summary:
    '**Understand the parts. Learn how they work together. Check your understanding.** The handbook explains the electronics of a drone, one topic at a time, with five questions after each topic.',
  resources: [
    { label: 'Open the handbook', url: DOCS.handbook },
  ],
  subtasks: [
    {
      code: '1',
      title: 'Read the handbook and check yourself',
      steps: [
        'Read each of the **16 topics** in order, from the big picture of a drone to system integration and troubleshooting.',
        'Then read **Part 2: types of drones and aircraft**: quadcopter, hexacopter, hybrid VTOL and FPV.',
        'After each topic, try the **five Check Yourself questions** without looking back.',
        'Check your answers in the **answer key** at the end of the handbook. There is also a glossary of terms.',
        'Then complete the **Week 3 quiz** from the **Submission** tab.',
      ],
    },
  ],
  designNotes: [
    'The handbook is also useful for Task 2.',
  ],
  hints:
    'Focus on what each component does, what it connects to, and the terms used to describe it.',
  selfCheck: [
    'You tried every set of five questions before reading the answers.',
    'You can say what each main part of a drone does.',
  ],
  deliverables: ['Your answers in the **Week 3 quiz**.'],
};

const taskTwo: TaskPageContent = {
  slug: 'task-2',
  label: 'Task 2',
  title: 'Project Runway',
  isOptional: false,
  deadline: {
    short: DEADLINES.mission2.short,
    full: `Mission 1 by ${DEADLINES.mission1.full}; Mission 2 by ${DEADLINES.mission2.full}`,
  },
  skills: ['Electronic components', 'Sensors', 'Reading circuit layouts', 'Troubleshooting'],
  summary:
    'The Aeronautics Engineering Team has built a miniature smart runway. It guides a model aircraft, detects whether the runway is occupied, and alerts the control tower. They gave you a sample runway to learn from, but their newer design has a fault: **one component has been wrongly chosen for its job.** There are **two missions, worth 50 points each, 100 in total**.',
  notice: '**Read the runway theory first.** It explains the sample runway, what each component does, and the logic it follows.',
  images: [
    { src: mission1Image, alt: 'Mission 1: the runway layout' },
    { src: mission2Image, alt: 'Mission 2: find the fault' },
  ],
  resources: [
    { label: 'Open the full problem statement', url: DOCS.runway },
    { label: 'Open the runway theory', url: DOCS.theory },
  ],
  subtasks: [
    {
      prefix: 'Mission',
      code: '1',
      title: `Read the runway layout (50 points, due ${DEADLINES.mission1.short})`,
      steps: [
        'Study the layout for Mission 1. Assume the runway is in a **dark environment** and the aircraft are **exactly as shown**.',
        'Which of the four IR sensors (**P1, P2, P3 and P4**) detect an aircraft?',
        'Is the **LDR** detecting a bright or a dark environment?',
        'Should the **buzzer** be activated?',
        '**Explain the reason** behind each of your answers.',
      ],
    },
    {
      prefix: 'Mission',
      code: '2',
      title: `Find the fault (50 points, due ${DEADLINES.mission2.short})`,
      steps: [
        'You are the **troubleshooting engineer**. Study the runway design and its numbered component positions.',
        'Which electronic component has been **incorrectly selected**?',
        'At which **numbered position** is it installed?',
        'Why is the component **unsuitable** for that function?',
        'Which component should **replace** it?',
        'How would the corrected component help the runway **operate as intended**?',
      ],
    },
  ],
  designNotes: [
    'Answer each mission in its own form on the **Submission** tab.',
    'The Task 1 handbook is also useful for this task.',
  ],
  hints:
    'Start from the sample runway in the theory. For each component, write down what it detects and what the Arduino does with that information. Then compare the two pictures with the sample, one position at a time.',
  selfCheck: [
    'Every answer has a reason. Mission 1 asks for one explicitly, and Mission 2 asks why.',
    'You answered every question in both forms.',
  ],
  deliverables: ['Your answers to **Mission 1** and **Mission 2**, each in its own form.'],
};

const objectives = `
By the end of Week 3, you should be able to:

- Name the main electronic parts of a drone and say what each one does.
- Explain how a small electronic system fits together, from sensors to controller to outputs.
- Read a circuit layout and work out what each sensor detects.
- Find a wrongly chosen component and explain why it is unsuitable.
`;

const requirements = `
- Complete **Task 1** (the handbook) and **Task 2** (Project Runway).
- Read the runway theory before you start Task 2.
`;

const expectedOutputs = `
**Task 1:** your answers in the Week 3 quiz.

**Task 2:** your answers to both missions, in one form per mission, with a reason for each answer.
`;

const evaluationCriteria = `
- **Task 2:** 100 points in total: Mission 1 is worth 50 points and Mission 2 is worth 50 points.
`;

// ---------------------------------------------------------------------------
// Submission
// ---------------------------------------------------------------------------

const submissionGuidelines = `
Complete the **Week 3 quiz** for Task 1, then answer **each mission of Task 2** in its own form below. Each form asks for your name, roll number, branch and institute email ID. The overall Week 3 deadline is **${DEADLINES.mission2.full}**.
`;

export const week3ComponentsContent: ReleasedWeekContent = {
  weekId: 3,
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
    taskPages: [taskOne, taskTwo],
    requirementsMarkdown: requirements,
    expectedOutputsMarkdown: expectedOutputs,
    evaluationCriteriaMarkdown: evaluationCriteria,
  },
  submission: {
    guidelinesMarkdown: submissionGuidelines,
    requiredDeliverables: [
      'Task 1: the Week 3 quiz.',
      'Task 2: your answers to Mission 1 and Mission 2, in one form each.',
    ],
    deadlineText: `Overall: ${DEADLINES.mission2.full}`,
    formUrl: '', // Unused: each task has its own form in `taskForms`.
    taskForms: [
      { label: 'Task 1', title: taskOne.title, deadline: DEADLINES.task1.full, url: FORMS.quiz },
      { label: 'Task 2: Mission 1', title: 'Runway Sensor Investigation', deadline: DEADLINES.mission1.full, url: FORMS.mission1 },
      { label: 'Task 2: Mission 2', title: 'Runway Troubleshooting Challenge', deadline: DEADLINES.mission2.full, url: FORMS.mission2 },
    ],
  },
};
