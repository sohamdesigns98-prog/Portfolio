**Active case study** · [`site/koolio-case-study.html`](../site/koolio-case-study.html)

<a id="active-main-content"></a>

[← All work](../site/work.html)

Product design / Ownpath

# Building Koolio

How seven design problems shaped a feature-rich AI audio creation platform into a more approachable experience.

[Overview](#active-overview) [Problem](#active-problem) [Research](#active-research) [Solution](#active-solution) [Impact](#active-impact) [Reflection](#active-reflection) [Links](#active-links)

How do you design a product with so many capabilities without asking users to understand everything at once?

Koolio brings recording, editing, AI-assisted enhancement and publishing together in one workspace. Each capability solves a meaningful problem for creators, but together they introduce a challenge: how to make the depth of an audio production tool accessible to someone who simply wants to tell a story. Our approach was to organise complexity around creative intent, rather than remove the capabilities that made the product valuable.

<a id="active-overview"></a>

<a id="active-overview-title"></a>

## Overview

Koolio helps independent creators transform raw recordings and written material into podcasts, audiobooks and audio stories. The redesign explored the entire creation journey, from the first interaction to the final output, with particular attention to semantic editing, discoverability and creative ownership.

My role involved product discovery, workflow mapping, conceptualisation and interaction design for key creation and editing workflows. The work was undertaken collaboratively with Ownpath and Koolio.

**Role**

Product discovery, workflow mapping and interaction design

**Team**

Ownpath and Koolio

Koolio transcript editor for The Bakersfield Three, with speaker lines above a multicoloured waveform

Transcript-first editing workspace.

<a id="active-problem"></a>

<a id="active-problem-title"></a>

## Problem

### Simplifying the experience without simplifying the product

Koolio already offered an extensive set of capabilities, from recording and transcript-based editing to AI-generated music, sound effects and direct publishing. While these features addressed genuine creator needs, the existing frontend was slow and difficult to use, and navigating it required users to understand both the platform and the underlying principles of audio production. The challenge was to establish a clearer hierarchy, reduce unnecessary decisions and make advanced functionality more discoverable, while preserving the creative flexibility and technical depth that made Koolio valuable.

<a id="active-research"></a>

<a id="active-research-title"></a>

## Research

### Understanding the product as a system

The kickoff and walkthrough established the full scope of Koolio's capabilities. Multiple creation paths converged into an editor that connected transcripts with audio, then continued into export and distribution. Collaboration, multilingual support and AI assistance differentiated the product. An infrastructure migration from AWS to GCP was also underway, making engineering dependencies relevant to the redesign.

Documenting workflows before designing screens helped expose the relationships between features. The central question became which capabilities should be prominent at each stage, rather than which features could be removed.

### Defining the role of AI

Stakeholder discussions established that editing should remain a creative activity. The Magic button was relatively new, word-level editing and speaker reassignment were reported as underused, and chunk-based editing was considered more relevant. The team questioned whether the transcript interaction borrowed from Descript should be simplified or improved. These were hypotheses to investigate, not conclusions about every creator.

### Understanding creators beyond the interface

**8–10**

Planned discovery interviews: 4–5 existing Koolio users and 4–5 potential users.

**5**

Planned usability participants. Later plans considered 6–7 returning participants and a separate group of three new users.

Recruitment plans, not verified completion counts.

The research plan combined exploratory interviews with existing and potential users and task-based usability evaluation of the redesigned experience. Recruitment sought creators with established workflows as well as people unfamiliar with Koolio. Interviews explored motivations, existing tools, audio quality expectations, editing habits and attitudes towards automation. The purpose was to establish behavioural differences rather than rely solely on demographics.

Competitive exploration considered Descript's document-like editing model and the different approaches to recording and generation represented by tools such as Wondercraft and Jellypod. Familiarity was valuable, but copying an interaction did not guarantee that it would be understandable in Koolio's context.

### Editing is often the work between creating and publishing

The primary persona that emerged was the side-gig creator. These creators manage content alongside other responsibilities, value speed and clear sound, and often see editing as necessary work rather than the main creative activity. They need dependable cleanup, transcript editing, straightforward music insertion, recovery mechanisms and practical export options. Their quality threshold is shaped by the purpose of their content rather than the standards of a professional audio engineer.

The exploratory voice-first persona placed greater emphasis on vocal clarity, noise reduction and the character of a performance. Professional musicians and audio engineers were not the primary target because their expectations of precision and multi-track control could lead the product towards a different interaction model.

### AI should assist without taking ownership

The research synthesis suggested that creators valued automation for repetitive work but wanted to retain judgment over content. Removing a filler word or a pause can change the rhythm and personality of a recording, whereas volume levelling is more readily understood as technical assistance. This distinction informed the need for preview, review and recovery. The smart-intern metaphor captured a useful direction: AI can perform work, but the creator remains responsible for deciding whether the result is right.

### Familiarity and reversibility reduce the learning curve

Transcript editing offered a familiar starting point for people who did not understand conventional audio timelines. Yet a fragmented transcript could be difficult to navigate, and a document-like presentation could also appear read-only. The opportunity was to connect familiar text interactions with the timing and consequences of audio editing. Reliable undo and autosave were equally important because uncertainty about losing work could discourage exploration.

<a id="active-solution"></a>

<a id="active-solution-title"></a>

## Solution

<a id="active-act-1"></a>

### Restructuring the product around three core workflows

We established creation, editing and publishing as a shared product spine. Recording, uploading and generating with AI represented different starting conditions, not three unrelated products. Each could converge into a common workspace where creators refined their content before deciding how to distribute it. This was an information architecture decision, not a requirement that creative work be strictly linear. Creators could return to recording, revise an earlier section or export more than once.

Progressive disclosure became a way to organise capabilities according to relevance. The dashboard could focus on starting or resuming work, while the editor exposed tools in the context of a selection or task. Publishing controls did not need to compete with the primary editing experience. This preserved depth while reducing the number of simultaneous decisions.

Koolio home with New project, Generate, Upload and Record, plus recent drafts

Returning-user dashboard.

<a id="active-act-2"></a>

### Designing onboarding around three creation methods

The proposed onboarding organised entry around three recognisable intentions: record now, upload audio and generate with AI. A creator with an existing file could begin with that file, while someone with written material could explore generation. The generation journey considered content input, output type, language, length and voice selection, including consent for voice cloning. Uploading and recording required processing and transcription states before arriving in the editor.

The design sought to bring users to an early moment of value, such as seeing their recording become an editable transcript. First-time users needed contextual guidance, while returning users needed access to projects and common actions. The same product could therefore support different levels of familiarity without requiring separate editing environments.

First project screen offering generate with AI, upload an audio track, or record a new track

Creation entry point.

<a id="active-act-3"></a>

### Simplifying the recording experience

Recording divides attention between performance and technology. We considered preparation, active recording and post-recording review as distinct states. Microphone selection and input feedback belong to preparation; recording status, elapsed time and essential controls matter during performance; confirmation and review become relevant once recording ends. Research also suggested reading assistance and live transcription as opportunities to reduce switching between scripts and the recording interface.

The transition into editing needed to communicate that the recording had been captured and give users a chance to review it. This was an application of visibility of system status and progressive disclosure to a moment where attention is particularly valuable.

Koolio recording in progress, with two live waveforms, a timer and Stop Recording

An active recording, with input visible and a control to stop.

<a id="active-act-4"></a>

### Designing a transcript-first editing workspace

The transcript-first workspace used familiar behaviours such as reading, selecting and searching to help creators navigate spoken content. Unlike a conventional document, however, audio occupies time. Removing a word may affect the alignment of other elements. The transcript and waveform therefore needed to remain connected representations of the same content, with a consistent relationship between selection, playback and edits.

Typography, spacing, speaker identification, timestamps and contextual controls were important to making the transcript both readable and visibly interactive. Core editing actions needed prominence, while specialised controls could appear when relevant. The audio view retained a more precise temporal representation for creators who needed it. This was a translation of an existing mental model, rather than an attempt to hide the nature of audio altogether.

Koolio audio view with separate lanes for three speakers and a music track

Audio view of the editing workspace. The transcript view opens the case study.

Choose a music track dialog over the Koolio editor, with library and generate options

Music insertion workflow.

<a id="active-act-5"></a>

### Making AI assistance transparent and controllable

The Magic button illustrated the tension between a compact interface and discoverability. Grouping AI capabilities reduced clutter, but a generic label did not necessarily tell creators where to find a particular operation. We explored how technical cleanup, content-altering edits and generation could be communicated according to their different consequences.

The proposed experience considered before-and-after previews, reviewable filler-word suggestions and non-destructive ignored states. These approaches would allow creators to understand what was changing before accepting an automated decision. Generation also introduced variable processing times, making progress, completion, errors and cancellation meaningful parts of the interaction rather than incidental loading states.

Koolio notifications listing a completed upload, a ready transcript and generated sound effects

Background-task notifications.

<a id="active-act-6"></a>

### Establishing consistent editing behaviours and system rules

An editor needs predictable rules across speech, music, effects and their representations in the transcript and waveform. A cut can affect timing; silencing can preserve it. Different audio types may need different overlap and editing constraints. These relationships determine whether an operation produces an understandable result, and therefore belong within interaction design as well as engineering.

Undo, redo and operation history were central to the proposed recovery model. They allow creators to reconsider changes rather than treat every action as final. Collaboration introduced related questions about permissions, comments and ownership. The design explored these capabilities without making them compete continuously with the primary editing surface.

Koolio version history with autosaved versions and restore actions

Version history interaction.

Comments panel open beside the Koolio transcript, with notes on tone and background noise

Comments and collaboration.

<a id="active-act-7"></a>

### Simplifying export and publishing

Export settings can introduce technical decisions about format, quality, normalisation and additional processing just when a creator wants to finish. The proposed hierarchy separated quick export from advanced configuration and direct publishing. Recommended settings could support creators who did not need technical control, while advanced options remained available to those who did.

Export and publishing were treated as distinct intentions: creating a file is different from distributing it to an audience. A review stage and clear completion state could help creators understand what had been produced and what would happen next. Supporting assets such as transcripts, show notes and cover art could complement the finished recording without becoming mandatory steps.

Optional step asking whether to generate show notes from the transcript, beside a podcast preview

An optional finishing step: generating show notes from the transcript.

Completion screen saying the first podcast is complete, with file size and duration

Completion state.

<a id="active-impact"></a>

<a id="active-impact-title"></a>

## Impact

### Evaluating the direction

The PRD describes task-based evaluation of onboarding, recording, transcript editing, AI-assisted cleanup, music and sound effects, and export. The testing plan also considered microcopy, discoverability and perceived control. The distinction between a promising interaction model and a validated production outcome matters: the available PRD does not establish that the original business and usability targets were achieved after launch.

### Product and usability success metrics

The original brief established these measurable objectives. They are targets, not achieved results.

**30%**

Reduction in core task completion time, across music creation, editing and thumbnail creation.

**25%**

Reduction in onboarding drop-off, through a simpler onboarding journey.

**20%**

Reduction in user errors across key actions, including music and thumbnail creation.

**40+**

Net Promoter Score target for user satisfaction.

Original objectives, not post-launch results.

The brief also set performance targets: major interface actions under 2 seconds, and background music generation under 10 seconds.

### What to validate next

Comparative task completion studies could measure whether common edits become faster and less error-prone. Product analytics could establish whether onboarding abandonment decreases and whether creators progress to export. Further evaluation could investigate AI discoverability, preview and undo behaviour, and recurring creation. The planned delivery sequence moved from discovery and prototyping through testing, branding, frontend development, backend integration and launch preparation; individual completion dates are not established for every milestone.

<a id="active-reflection"></a>

<a id="active-reflection-title"></a>

## Reflection

Koolio illustrates how complexity can be organised rather than simply removed. Information hierarchy is not only a visual relationship between elements; it is also a relationship between user intent and time. AI assistance becomes more meaningful when creators understand its contributions and can reconsider them. The ambition of the redesign was to make the product's capabilities easier to discover and control, so that more people could feel capable of creating audio.

<a id="active-links"></a>

<a id="active-links-title"></a>

## Links

[koolio.ai](https://www.koolio.ai/)

[Next: Kiwi](../site/kiwi-case-study.html)

[Back to all work](../site/work.html)

---

**Work listing** · [`site/work.html`](../site/work.html)

Koolio transcript editor with a waveform under the spoken text

<a id="work-card-koolio-title"></a>

## Koolio

<a id="work-card-koolio-role"></a>

Product design · Discovery, editing & publishing

<a id="work-card-koolio-description"></a>

A capable audio tool, organised around what someone came to make.

[Koolio](../site/koolio-case-study.html)


---

**Work modal preview · JavaScript content** · [`site/data/case-studies/work/koolio.js`](../site/data/case-studies/work/koolio.js)

Product design

Koolio

Koolio brings recording, transcript editing and publishing into one browser-based audio editor. The project organised those tools around the sequence creators already follow to make an audio piece.

[Read full case study](../site/koolio-case-study.html)

Koolio transcript editor with a waveform under the spoken text
