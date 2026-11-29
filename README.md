# FIRST Academy

**Interactive Robotics Learning Platform for FIRST Tech Challenge (FTC) Teams**

FIRST Academy is an interactive educational website I created using Replit AI to help rookie FTC team members learn robotics through structured lessons, interactive challenges, programming exercises, and robot component references.

The platform brings programming, mechanical design, electrical systems, CAD, and beginner robotics concepts together in one place, allowing students to learn at their own pace.

## Live Website and Demo

- [Visit FIRST Academy](https://firstacademyk.netlify.app/)
- [Watch Demo Video](https://www.youtube.com/watch?v=rKCTFYyErGM)

## Motivation

When students first join a robotics team, they need to learn many different technical skills, including programming, mechanical design, electrical systems, and computer-aided design.

Based on my experience in FIRST Robotics, I wanted to create a structured learning platform that helps new team members understand these concepts without feeling overwhelmed by scattered learning resources.

FIRST Academy is designed to supplement hands-on robotics experience and provide an accessible starting point for rookie FTC teams.

## Learning Academies

The platform includes five learning academies with 64 lessons and learning resources, including 63 numbered missions and an introductory FTC robot component reference.

| Academy | Lessons / Resources | Topics |
|---|---:|---|
| Rookie Academy | 7 | Robotics fundamentals and robot components |
| Programming Academy | 23 | Java, programming logic, and robot programming |
| Mechanical Academy | 12 | Chassis, drivetrains, gears, and mechanisms |
| Electrical Academy | 12 | Electrical components, power systems, and troubleshooting |
| CAD Academy | 10 | Sketches, part modeling, assemblies, and design concepts |
| **Total** | **64** | |

## Key Features

- **Structured Learning Missions:** Organized lessons covering five major robotics learning areas.
- **Interactive Challenges:** Activities that reinforce concepts through practical questions and exercises.
- **Programming Practice:** Interactive Java programming exercises and code-output prediction challenges.
- **Mission Control:** A centralized student dashboard for accessing missions and monitoring learning progress.
- **Progress Tracking:** Browser-based storage of completed missions and learning progress.
- **XP and Achievement Badges:** Rewards that encourage students to complete learning activities.
- **FTC Component Library:** A visual reference for common mechanical, electrical, control, sensor, and fastening components.
- **CAD Parts Library:** Reference materials for understanding mechanical parts and assemblies.
- **FTC Learning Resources:** Curated links to official documentation, programming references, CAD resources, and other educational materials.
- **Feedback System:** Allows users to report issues, suggest improvements, and provide ratings.

## Project Gallery

### Homepage and Student Dashboard

| Homepage | Mission Control |
|---|---|
| ![Homepage](images/first_academy_home.png) | ![Mission Control](images/mission_control.png) |

### Interactive Learning Academies

| Programming Practice | Mechanical Academy |
|---|---|
| ![Programming Challenge](images/interactive_programming_challenge.png) | ![Mechanical Academy](images/mechanical_lesson.png) |

| Electrical Academy | CAD Academy |
|---|---|
| ![Electrical Academy](images/electrical_lesson.png) | ![CAD Academy](images/cad_lesson.png) |

### Component Library and Learning Resources

| FTC Component Library | FTC Resources |
|---|---|
| ![FTC Component Library](images/know_your_ftc_part.png) | ![FTC Resources](images/ftc_resources.png) |

### Feedback System

<p align="center">
  <img src="images/feedback.png" alt="Feedback System" width="650">
</p>

## System Architecture

<p align="center">
  <img src="images/system_architecture.png" alt="FIRST Academy System Architecture" width="900">
</p>

FIRST Academy is a client-side web application hosted on Netlify.

The application uses React and TypeScript to provide an interactive learning experience. Structured learning content is organized into five academies, with Wouter handling navigation between application pages.

React Context manages learning progress, completed missions, XP, and achievement badges. Browser localStorage allows progress to persist between visits on the same browser.

Contact and feedback forms integrate with Formspree to receive user suggestions and issue reports.

Replit AI was used during application development rather than as a runtime AI service for students.

## Technologies Used

| Technology | Purpose |
|---|---|
| Replit AI | AI-assisted application development |
| React | Interactive web application |
| TypeScript | Application logic and structured learning content |
| Vite | Development environment and production builds |
| Tailwind CSS | Styling and responsive layouts |
| shadcn/ui | Reusable user interface components |
| Radix UI | User interface primitives |
| Lucide Icons | Interface icons |
| Wouter | Client-side routing |
| React Context | Application state and progress management |
| Browser localStorage | Persistent local learning progress |
| Formspree | Contact and feedback submissions |
| Netlify | Website hosting and deployment |
| GitHub | Source code management |

## AI-Assisted Development

FIRST Academy was created using Replit AI.

I defined the project requirements, selected the learning topics, organized the academy structure, and guided application development through iterative prompts and revisions.

Replit AI generated and refined the application code and assisted with developing educational content and interactive features. I used my robotics experience to review the generated materials, evaluate functionality, and guide improvements.

This project demonstrates how AI-assisted development can be used to transform an educational idea into a functional web application.

## My Contributions

- Conceived the idea for an interactive FTC robotics learning platform.
- Defined the application requirements and learning structure.
- Selected topics for all five learning academies.
- Guided Replit AI through iterative prompts and revisions.
- Reviewed and refined generated educational content and application features.
- Evaluated the website from the perspective of a rookie robotics team member.
- Guided the development of learning missions, interactive exercises, progress tracking, and component references.
- Shared the platform with the FTC community to encourage its use and collect feedback.

## Intended Impact

FIRST Academy aims to:

- Make robotics education more accessible to new FTC team members.
- Help rookie students develop foundational robotics knowledge.
- Provide additional learning resources for teams with limited access to experienced mentors.
- Encourage independent learning through interactive activities.
- Supplement existing robotics training and hands-on experience.
- Help students become more confident when joining a robotics team.

## What I Learned

Through this project, I gained experience in:

- Defining software application requirements.
- Breaking a large project into smaller development tasks.
- AI-assisted software development and iterative prompting.
- Reviewing and refining AI-generated content.
- Organizing technical knowledge into structured educational materials.
- Evaluating user experience and application functionality.
- Website deployment and source code management.
- Understanding the importance of user feedback in improving educational tools.

## Limitations and Future Improvements

- Further review and validation of educational content.
- Collecting feedback from more rookie FTC teams.
- Expanding interactive exercises and learning activities.
- Improving accessibility and mobile usability.
- Adding more visual explanations and robotics learning resources.
- Introducing optional cross-device progress synchronization.
- Updating educational content as FTC technologies and competition requirements evolve.

## Developer

Developed as a Grade 11 personal project using Replit AI, inspired by my experience in FIRST Robotics and my interest in helping new robotics students.

## Disclaimer

FIRST Academy is an independent student-created educational project and is not an official FIRST Robotics product.

The platform is intended to supplement official FTC documentation, mentor guidance, and hands-on robotics experience. Educational content should be cross-checked with current official FTC documentation and manufacturer guidelines, particularly for competition rules, hardware requirements, and electrical safety.
