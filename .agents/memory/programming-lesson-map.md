---
name: Programming series lesson map
description: Mission IDs, XP totals, and unlock chain for the Programming Academy track.
---

## Lesson → Mission ID mapping

| Lesson | Mission ID | Title                                                     | XP  |
|--------|------------|-----------------------------------------------------------|-----|
| P1     | MSN-007    | Think Like a Programmer                                   | 100 |
| P2     | MSN-008    | Commands & Sequences                                      | 100 |
| P3     | MSN-009    | Variables                                                 | 100 |
| P4     | MSN-010    | Decisions                                                 | 100 |
| P5     | MSN-011    | Loops                                                     | 100 |
| P6     | MSN-012    | Java Basics                                               | 100 |
| P7     | MSN-013    | Java Variables & Data Types                               | 100 |
| P8     | MSN-014    | Methods: Reusable Robot Actions                           | 100 |
| P9     | MSN-015    | Classes & Objects: Your Robot in Code                     | 100 |
| P10    | MSN-016    | FTC SDK & OpModes                                         | 100 |
| P11    | MSN-017    | Controlling Motors – Making the Robot Move                | 100 |
| P12    | MSN-018    | Controlling Servos – Opening and Closing Robot Mechanisms | 100 |
| P13    | MSN-019    | Gamepads & Driver Controls – Driving Your FTC Robot       | 100 |
| P14    | MSN-020    | Sensors – Helping the Robot Make Decisions                | 100 |
| P15    | MSN-021    | Build Your First TeleOp Robot                             | 150 |
| P16    | MSN-022    | Build Your First Autonomous Program                       | 200 |
| P17    | MSN-056    | Arrays & ArrayLists                                       | 100 |
| Final  | MSN-023    | Programming Academy Final Challenge                       | 500 |

**Total: 17 lessons + Final, 1950 XP**

## Unlock chain

MSN-007 → … → MSN-022 → **MSN-056** → MSN-023 → MSN-005

MSN-056 was inserted between P16 (MSN-022) and the Final Challenge (MSN-023).
MSN-005 ("Engineering Notebook 101") is the terminal mission after the programming chain.

## Badge for MSN-056

- Badge key: `arrays-expert`
- Icon: 📦
- Label: Arrays Expert

## Watch out: apostrophes in subtitle strings

Single-quoted TS strings must escape apostrophes (`robot\'s`) — bare apostrophes silently break the esbuild transform (P14 bug).
