import { INSTALLATION_GUIDES } from '../config/setupGuides';
import type { InstructionsGuide, ReleasedWeekContent, TaskPageContent } from './types';

/**
 * Week 1 — Computer-Aided Design (CAD).
 *
 * The Markdown below is rendered by `MarkdownRenderer`, which supports only
 * headings up to `###`, flat lists, tables, callouts, **bold** and links.
 * Do not wrap links in bold.
 *
 * TODO (coordinators): marking rubric.
 * TODO (coordinators): confirm the L-bracket dimension convention, hole
 * locations and fillet radius; pen holder handle size and bottom thickness;
 * keychain hole offset, ring diameters and ring cross-sections.
 */

// ---------------------------------------------------------------------------
// Deadlines (end of day, IST)
// ---------------------------------------------------------------------------

const DEADLINES = {
  task1: { short: '5 Dec', full: '5 December 2026, 11:59 PM IST' },
  task2: { short: '7 Dec', full: '7 December 2026, 11:59 PM IST' },
  /** Also the overall deadline for Week 1. */
  bonus: { short: '10 Dec', full: '10 December 2026, 11:59 PM IST' },
};

/** Submitted for every task, including the bonus. */
const TASK_DELIVERABLES = ['**.step file** of your model', '**Isometric view screenshot** of the completed model'];

// ---------------------------------------------------------------------------
// Instructions
// ---------------------------------------------------------------------------

const instructionsGuide: InstructionsGuide = {
  intro:
    'Welcome to Week 1! You will learn to build 3D models in CAD and complete **two core tasks**, with **one optional bonus challenge**. The goal is to understand how a part is built, not just to get the final shape.',
  journey: [
    { icon: 'setup', title: 'Set up', text: 'SolidWorks or Fusion 360.', anchor: 'installation' },
    { icon: 'learn', title: 'Learn', text: 'the basics with a video tutorial.', anchor: 'tutorials' },
    { icon: 'practise', title: 'Practise', text: 'the tools each task needs.', anchor: 'practise' },
    { icon: 'build', title: 'Build', text: 'your models using the briefs in the **Tasks** tab.' },
    {
      icon: 'check',
      title: 'Check and save',
      text: 'your work, then see the **Submission** tab.',
      anchor: 'workflow',
    },
  ],
  installation: {
    text: 'You only need **one** CAD program. Choose **SolidWorks** (preferred), or **Fusion 360** if SolidWorks is unavailable or unsuitable for your computer.',
    linkLabel: 'Open the SolidWorks / Fusion 360 installation guide',
    linkUrl: INSTALLATION_GUIDES.solidworksFusion360.url,
    footnote: 'You can also find this guide in **Pre-Camp Setup**.',
  },
  prerequisites: {
    intro:
      'Before you start the tasks, make sure you can tick off each point. If you are new to CAD, begin with the tutorials under Learning Resources.',
    items: [
      'You have SolidWorks **or** Fusion 360 installed.',
      'You can create a part, choose a sketch plane, draw and dimension a sketch, and save your project.',
      'You can view a model in isometric, front, top and side views.',
      'Your units are set to **millimetres (mm)**.',
    ],
  },
  tutorials: {
    intro:
      "You don't need to finish the whole course before starting. Learn the basic tools, then practise them.",
    items: [
      {
        software: 'SolidWorks',
        tag: 'Preferred',
        title: 'SolidWorks Complete Course for Beginners',
        url: 'https://youtu.be/8lHEizPf-wY?si=WEGp87t_BrtVRkMB',
      },
      {
        software: 'Fusion 360',
        tag: 'Alternative',
        title: 'Learn Autodesk Fusion in 30 Days',
        url: 'https://youtube.com/playlist?list=PLrZ2zKOtC_-C4rWfapgngoe9o2-ng8ZBr&si=3qGGT3v2gE4viqPz',
      },
    ],
  },
  practice: {
    items: [
      { when: 'First model', text: 'Draw a rectangle, dimension it, extrude it and save the file.' },
      {
        when: 'Before Task 1',
        detail: 'L-bracket',
        text: 'Sketch dimensions, Extrude, Extrude Cut and Fillet.',
        taskSlug: 'task-1',
      },
      {
        when: 'Before Task 2',
        detail: 'Pen holder',
        text: 'Cylinders, Revolve or Extrude, Shell, and Sweep for a curved handle.',
        taskSlug: 'task-2',
      },
      {
        when: 'Before the bonus',
        detail: 'Keychain',
        text: 'Text engraving, through-holes, rings using Sweep or Revolve, and positioning multiple components.',
        taskSlug: 'bonus',
      },
    ],
    reminder: 'Practise with the tutorial, but **do not copy a tutorial model as your final answer**.',
  },
  tools: {
    intro: 'Menu names can differ slightly between SolidWorks and Fusion 360.',
    items: [
      { icon: 'sketch', name: '2D Sketch and Dimensions', use: 'Creates accurately constrained profiles.' },
      { icon: 'extrude', name: 'Extrude', alias: 'Extruded Boss/Base', use: 'Turns a 2D profile into a 3D solid.' },
      { icon: 'cut', name: 'Extrude Cut', alias: 'Cut-Extrude', use: 'Makes holes and removes material.' },
      { icon: 'fillet', name: 'Fillet', use: 'Rounds sharp corners and edges.' },
      { icon: 'revolve', name: 'Revolve', use: 'Spins a profile around an axis to make round shapes.' },
      { icon: 'shell', name: 'Shell', use: 'Hollows a solid while keeping a set wall thickness.' },
      { icon: 'sweep', name: 'Sweep', use: 'Moves a profile along a path to form a handle or ring.' },
      { icon: 'pattern', name: 'Circular Pattern', use: 'Repeats a feature around an axis.' },
      { icon: 'text', name: 'Text and Engrave', use: 'Cuts recessed lettering into a part.' },
      { icon: 'assembly', name: 'Assembly', alias: 'Mates or Joints', use: 'Positions separate components, such as interlocked rings.' },
    ],
  },
  explore: {
    intro: 'Not part of Week 1. If you finish your tasks and want to try aerospace CAD:',
    links: [
      { label: 'Wing making in SolidWorks', url: 'https://youtu.be/WghUm2gDb-c?si=EnaqzlcfaJ8ow9gT' },
      { label: 'Wing making in Fusion 360', url: 'https://youtu.be/E2UXGXp1xfo?si=ZGt-_gyBkr-vHiyH' },
    ],
  },
  workflow: {
    intro:
      'Start with Task 1, then Task 2. Try the bonus challenge after both are complete. Follow these steps for each one:',
    steps: [
      { title: 'Read', text: 'the whole brief in the **Tasks** tab and note every dimension.' },
      { title: 'Sketch', text: 'a simple starting profile and dimension it in mm.' },
      { title: 'Build', text: 'the main solid using Extrude or Revolve.' },
      { title: 'Add details', text: 'such as holes, hollow sections, handles, fillets or text.' },
      { title: 'Check', text: 'the model using the list below.' },
      { title: 'Save', text: 'your work, export a **.step** file and take an isometric view screenshot.' },
    ],
    checks: [
      'All dimensions are in **mm**, not cm or inches.',
      'Holes cut fully through the specified faces.',
      'Hollowed walls have the required thickness.',
      'Parts that should connect have no gaps, overlaps or floating pieces.',
      'You have both the **.step** file and the isometric view screenshot.',
    ],
  },
  troubleshooting: {
    items: [
      { problem: 'Dimensions look wrong', fix: 'Check the sketch units and the dimensions on your base profile.' },
      { problem: "Hole doesn't go through", fix: 'Check the sketch plane, then set the cut depth or choose through-all.' },
      { problem: 'Fillet fails', fix: 'Use a smaller radius and check the selected edges leave enough material.' },
      { problem: 'Shell fails', fix: 'Check which face you selected to remove and whether the wall thickness is feasible.' },
      { problem: 'Handle is disconnected', fix: 'Check the sweep path and make sure both ends join the cup.' },
      { problem: 'Rings cut into each other or the tag', fix: 'Reposition the components and check the clearance from several views.' },
    ],
    help: '**Installation problem?** Revisit **Pre-Camp Setup**. **Stuck on a tool?** Go back to your tutorial under Learning Resources.',
  },
};

// ---------------------------------------------------------------------------
// Tasks
// ---------------------------------------------------------------------------

const objectives = `
By the end of Week 1, you should be able to:

- Create solid models from dimensioned sketches.
- Use standard modelling tools including Extrude, Cut, Fillet, Shell, and Sweep/Revolve.
- Build functional mechanical features such as mounting holes and handles.
- Check model dimensions and understand component placement.
- Organize and save an editable CAD design.
`;

const taskOne: TaskPageContent = {
  slug: 'task-1',
  label: 'Task 1',
  title: '90° L-Bracket',
  isOptional: false,
  deadline: DEADLINES.task1,
  deliverables: TASK_DELIVERABLES,
  skills: [
    '2D Sketching',
    'Extrude',
    'Extrude Cut',
    'Fillet',
  ],
  summary: 'Model a standard **90-degree L-bracket** with overall dimensions **80 mm × 60 mm × 40 mm**, a uniform **10 mm thickness**, and rounded outer corners so there are no sharp external edges.',
  subtasks: [
    {
      code: '1A',
      title: 'Main body',
      steps: [
        'Create the main **L-shaped solid body**.',
        'Ensure it forms a **90° angle** between the horizontal base and vertical face.',
        'Maintain the specified overall dimensions and **10 mm** material thickness.',
        'Apply suitable fillets to round the specified outer corners/edges without changing the essential dimensions.',
      ],
    },
    {
      code: '1B',
      title: 'Mounting holes',
      steps: [
        'Add **two through mounting holes**, each **Ø8 mm**.',
        'Place **one hole on the vertical face**.',
        'Place **one hole on the horizontal base**.',
        'Ensure both holes are clearly visible and pass completely through their respective faces.',
      ],
    },
  ],
  designNotes: [
    'Proposed dimension convention: **80 mm** is the horizontal leg length, **60 mm** the vertical leg height, and **40 mm** the shared bracket width/depth. This interpretation is awaiting coordinator confirmation and is not yet a strict grading rule.',
    'Hole centres and fillet radius are not prescribed. Choose sensible placements and fillets that preserve functionality, unless a reference drawing is later supplied.',
  ],
  hints: 'Look up 2D Sketching, Extrude, Extrude Cut, and Fillet.',
  selfCheck: [
    'L-bracket is a single, correctly formed 90° body.',
    'Overall dimensions are correct and thickness is **10 mm**.',
    'Exactly two **Ø8 mm** mounting holes are present, one on each specified face.',
    'Required outer corners/edges are rounded.',
    'Model opens and can be edited in the chosen CAD software.',
  ],
};

const taskTwo: TaskPageContent = {
  slug: 'task-2',
  label: 'Task 2',
  title: 'Cylindrical Desk Pen Holder',
  isOptional: false,
  deadline: DEADLINES.task2,
  deliverables: TASK_DELIVERABLES,
  skills: [
    'Revolve or Extrude',
    'Shell',
    'Sweep',
    'Circular Pattern (optional)',
  ],
  summary: 'Design a cylindrical **desk pen holder** that is **100 mm tall**, has an **80 mm outer diameter**, and is **hollow on the inside with a uniform 3 mm wall thickness**.',
  subtasks: [
    {
      code: '2A',
      title: 'Hollow cup',
      steps: [
        'Create a cylindrical main body with **100 mm** overall height and **Ø80 mm** external diameter.',
        'Hollow out the cup from the **top**, leaving an open top and a solid bottom.',
        'Use a uniform **3 mm wall thickness**. The intended inside diameter is therefore **74 mm**, assuming the walls are exactly 3 mm thick on both sides.',
        'A **3 mm bottom thickness** is a reasonable interpretation of uniform thickness unless a different base requirement is later specified.',
      ],
    },
    {
      code: '2B',
      title: 'C-shaped handle',
      steps: [
        'Add a functional **C-shaped handle** on one side of the cup.',
        'The handle should form a visible, comfortable gripping loop or curve.',
        'Connect the handle securely to the cup at **two attachment points** rather than leaving it floating.',
        'Ensure the handle does not block the cup opening or create unintended self-intersections.',
      ],
    },
  ],
  designNotes: [
    'Design freedom: handle diameter, offset, cross-section and exact attachment positions are not specified. Choose reasonable, aesthetically balanced dimensions.',
  ],
  hints: 'Look up Revolve, Shell, and Circular Pattern. **Sweep** is especially useful for creating the handle along a curved path. You do not need to use every hinted command if another clean modelling approach produces the correct result.',
  selfCheck: [
    'Outer diameter is **80 mm** and height is **100 mm**.',
    'Cup is open at the top and hollow inside.',
    'Wall thickness is uniform at **3 mm**.',
    'C-shaped handle is visible on one side and joins the cup at two locations.',
    'Completed model is an editable CAD design.',
  ],
};

const bonusTask: TaskPageContent = {
  slug: 'bonus',
  label: 'Bonus',
  title: 'Personalized Keychain with Interlocked Rings',
  isOptional: true,
  deadline: DEADLINES.bonus,
  deliverables: TASK_DELIVERABLES,
  notice: '**OPTIONAL BONUS** — attempt this only after completing both core tasks.',
  skills: [
    '2D Sketch',
    'Extrude',
    'Fillet',
    'Cut / Engrave',
    'Sweep or Revolve',
    'Assemblies / Joints',
  ],
  summary: 'Design a **personalized rectangular keychain** connected to **two physically interlocked key rings** in SolidWorks or Fusion 360.',
  subtasks: [
    {
      code: '3A',
      title: 'Personalized tag',
      steps: [
        'Create a rectangular tag with dimensions **60 mm × 25 mm × 4 mm** (length × width × thickness).',
        'Round all **four plan-view corners** to a **5 mm radius**.',
        'Apply a **1 mm fillet** to the top and bottom perimeter edges so that they are comfortable to touch.',
        'Cut a **Ø5 mm through-hole** centered across the width and located **near the left edge**.',
        'Add your **name** as text on the top face.',
        '**Engrave or cut** the text **1.5 mm deep** into the tag. The text must be **recessed**, not raised.',
      ],
    },
    {
      code: '3B',
      title: 'Interlocked rings',
      steps: [
        'Create a **small connector ring oriented vertically** and passing through the tag\'s **Ø5 mm hole**.',
        'Create a **larger ring oriented horizontally**, interlocked through the **inside of the small connector ring**.',
        'The tag and both rings should behave as **three separate geometrically valid components**, arranged so the rings are interlocked without unintentionally cutting into or merging with one another.',
        'Inspect the assembly from multiple angles to confirm the rings truly pass through each other as a keychain assembly.',
      ],
    },
  ],
  designNotes: [
    'Design freedom: the hole-to-edge distance, ring diameters and ring wire thickness are not specified. Choose values that preserve the specified tag dimensions and allow sensible physical clearance.',
  ],
  hints: 'Look up Sketching, Extrude, Fillet, Extrude Cut, Text/Engrave, Sweep, Revolve, and Assembly/Mate or Joint tools. For ring construction, a swept circular profile along a circular path is one possible technique. The smaller ring\'s material cross-section must be narrow enough to pass through the Ø5 mm tag hole with reasonable clearance.',
  selfCheck: [
    'Tag size is **60 × 25 × 4 mm**.',
    'Four corner radii are **5 mm**; top/bottom perimeter fillets are **1 mm**.',
    '**Ø5 mm** hole is through the tag and near the left end.',
    'Name is readable and recessed by **1.5 mm**.',
    'Small ring passes through the tag hole; large ring passes through the small ring.',
    'Rings appear interlocked in the 3D assembly and do not unintentionally intersect solid material.',
  ],
};

const requirements = `
- **Core:** Task 1 and Task 2.
- **Optional bonus:** Personalized Keychain with Interlocked Rings.
- Use **SolidWorks** (preferred) or **Fusion 360** (alternative).
- Use **millimetres (mm)** for all dimensions.
- Meet every dimension stated in the problem statements. Where a measurement is not specified, you have design freedom.
`;

const expectedOutputs = `
For **each task** you attempt, including the optional bonus, submit:

- A **.step file** of your model.
- An **isometric view screenshot** of the completed model.
`;

const evaluationCriteria = `
Submissions will be reviewed for:

- **Dimensional accuracy:** Required sizes, diameters, thicknesses, radii, and engraving depth.
- **Feature completeness:** Every specified sub-task and functional feature is present.
- **Geometry and functionality:** Clean solids, genuine through-holes, hollow regions, attached handles, and valid ring interlocking.
- **Model quality:** Sensible feature use and neat geometry.
- **Presentation:** A clear isometric view that makes the model easy to inspect.
`;

// ---------------------------------------------------------------------------
// Submission
// ---------------------------------------------------------------------------

const submissionGuidelines = `
Complete **Task 1 and Task 2** using SolidWorks or Fusion 360. You may additionally attempt the **Bonus CAD Challenge**. Each task has its own Google Form and deadline. The overall Week 1 deadline is **${DEADLINES.bonus.full}**.

### How to submit

1. Create a Google Drive folder for the task, using the folder name in the table below. Replace **yourname** with your own name.
2. Add your completed CAD files (**.step file**) and **isometric screenshots** of both sub-tasks.
3. Set sharing access to **Anyone with the link – Viewer**.
4. Open the form for that task below and paste your folder link.

| Task | Folder name | Include |
| --- | --- | --- |
| **Task 1** | \`yourname_week1_task_1\` | Task 1A and Task 1B |
| **Task 2** | \`yourname_week1_task_2\` | Task 2A and Task 2B |
| **Bonus** | \`yourname_week1_bonus\` | Task 3A and Task 3B |
`;

export const week1CadContent: ReleasedWeekContent = {
  weekId: 1,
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
      'Task 1: .step file and isometric view screenshot.',
      'Task 2: .step file and isometric view screenshot.',
      'Bonus (optional): .step file and isometric view screenshot.',
    ],
    deadlineText: `Overall: ${DEADLINES.bonus.full}`,
    formUrl: '', // Unused: each task has its own form in `taskForms`.
    taskForms: [
      {
        label: 'Task 1',
        title: taskOne.title,
        deadline: DEADLINES.task1.full,
        folderName: 'yourname_week1_task_1',
        url: 'https://docs.google.com/forms/d/e/1FAIpQLSdp3Vf_W2vWyxZysSue4S5GGUCN1rJePIn5nNUGp3ZTvHtzfw/viewform',
      },
      {
        label: 'Task 2',
        title: taskTwo.title,
        deadline: DEADLINES.task2.full,
        folderName: 'yourname_week1_task_2',
        url: 'https://docs.google.com/forms/d/e/1FAIpQLSc8G7tp7bBWD9Cyl1QtQ8DGmegMTPSKQ-xgeKlvwswhjYJGDg/viewform?usp=publish-editor',
      },
      {
        label: 'Bonus',
        title: bonusTask.title,
        deadline: DEADLINES.bonus.full,
        folderName: 'yourname_week1_bonus',
        url: 'https://docs.google.com/forms/d/e/1FAIpQLSedsmpvtC9Pb_A-hQ_jArAHxD-Z8GrZPCo1dk2U5nGF-2dBSQ/viewform?usp=publish-editor',
      },
    ],
  },
};
