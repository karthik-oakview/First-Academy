import { useState } from 'react';
import { Link } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle,
  ChevronLeft,
  ExternalLink,
  RotateCcw,
  Wrench,
  XCircle,
} from 'lucide-react';
import { CornerCard } from '@/components/CornerCard';
import { FTCIcon, FTCPartCard, FTCIllustrationGrid } from '@/components/ftc';
import type { FTCIconName } from '@/components/ftc';
import { PageTransition } from '@/components/PageTransition';

type Part = {
  icon: FTCIconName;
  imageUrl?: string;
  title: string;
  description: string;
  uses: string[];
  source: string;
  sourceLabel: string;
};

type Category = {
  name: string;
  description: string;
  parts: Part[];
};

type IdentificationQuestion = {
  id: string;
  icon: FTCIconName;
  title: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

const SOURCE = {
  gobilda: {
    source: 'https://www.gobilda.com/',
    sourceLabel: 'Official goBILDA',
  },
  rev: {
    source: 'https://www.revrobotics.com/',
    sourceLabel: 'Official REV Robotics',
  },
  first: {
    source: 'https://www.firstinspires.org/robotics/ftc',
    sourceLabel: 'FIRST Tech Challenge',
  },
};

const CATEGORIES: Category[] = [
  {
    name: 'Mechanical',
    description: 'The structure and moving parts that give your robot shape, strength, and motion.',
    parts: [
      {
        icon: 'wheel',
        imageUrl: 'https://cdn11.bigcommerce.com/s-x56mtydx1w/images/stencil/2314w/products/2392/16644/3626-0014-0096-Ang1__29335.1776779177.jpg?c=1',
        title: 'Wheel',
        description: 'A round part that rolls on the field and turns motor rotation into robot movement.',
        uses: ['Drive trains', 'Odometry wheels'],
        source: 'https://www.gobilda.com/hogback-traction-wheel-96mm-diameter-50a-durometer/',
        sourceLabel: SOURCE.gobilda.sourceLabel,
      },
      {
        icon: 'mecanum-wheel',
        imageUrl: 'https://cdn11.bigcommerce.com/s-x56mtydx1w/images/stencil/2314w/products/2005/10986/Main__27402__15208.1701994274.jpg?c=1',
        title: 'Mecanum Wheel',
        description: 'A wheel with angled rollers that lets an FTC robot move sideways as well as forward and backward.',
        uses: ['Holonomic drive', 'Sideways movement'],
        source: 'https://www.gobilda.com/140mm-mecanum-wheel-set-70a-durometer-bearing-supported-rollers/',
        sourceLabel: SOURCE.gobilda.sourceLabel,
      },
      {
        icon: 'gear',
        imageUrl: 'https://cdn11.bigcommerce.com/s-x56mtydx1w/images/stencil/2314w/products/2256/15079/3201-0009-0001-Spur-Gear-Starter-Pack__01424.1752517049.jpg?c=1',
        title: 'Gear',
        description: 'A toothed wheel that transfers rotation and can trade motor speed for torque.',
        uses: ['Gear reductions', 'Arm and lift mechanisms'],
        source: 'https://www.gobilda.com/spur-gear-starter-pack-mod-0-8-8mm-rex-bore/',
        sourceLabel: SOURCE.gobilda.sourceLabel,
      },
      {
        icon: 'sprocket',
        imageUrl: 'https://cdn11.bigcommerce.com/s-x56mtydx1w/images/stencil/2314w/products/546/3441/3310-0014-0014_REV3__76025__13761.1701991900.jpg?c=1',
        title: 'Sprocket',
        description: 'A toothed wheel that drives a chain to transfer motion between separated shafts.',
        uses: ['Chain drive', 'Long-distance power transfer'],
        source: 'https://www.gobilda.com/8mm-pitch-steel-hub-mount-sprocket-14mm-bore-14-tooth/',
        sourceLabel: SOURCE.gobilda.sourceLabel,
      },
      {
        icon: 'timing-belt',
        imageUrl: 'https://cdn11.bigcommerce.com/s-x56mtydx1w/images/stencil/2314w/products/1289/6371/3412-0009-0410__14813__56903.1701992830.jpg?c=1',
        title: 'Timing Belt',
        description: 'A toothed belt that transfers motion without slipping between pulleys.',
        uses: ['Quiet mechanism drives', 'Synchronized shafts'],
        source: 'https://www.gobilda.com/5mm-pitch-htd-timing-belt-9mm-width-410mm-pitch-length-82-tooth/',
        sourceLabel: SOURCE.gobilda.sourceLabel,
      },
      {
        icon: 'shaft',
        imageUrl: 'https://cdn11.bigcommerce.com/s-x56mtydx1w/images/stencil/2314w/products/1444/7184/2106-4008-0720__14851__18749.1701993087.jpg?c=1',
        title: 'Shaft',
        description: 'A rod that carries rotation from a motor, gear, sprocket, or hub to another part.',
        uses: ['Wheel axles', 'Arm pivots'],
        source: 'https://www.gobilda.com/8mm-rex-shaft-with-e-clip-stainless-steel-72mm-length/',
        sourceLabel: SOURCE.gobilda.sourceLabel,
      },
      {
        icon: 'bearing',
        imageUrl: 'https://cdn11.bigcommerce.com/s-x56mtydx1w/images/stencil/2314w/products/1378/6752/1611-0514-4008__21146__60987.1701992952.jpg?c=1',
        title: 'Bearing',
        description: 'A support that lets a shaft rotate smoothly while keeping it centered.',
        uses: ['Wheel assemblies', 'Robot arms'],
        source: 'https://www.gobilda.com/1611-series-flanged-ball-bearing-8mm-rex-id-x-14mm-od-5mm-thickness-2-pack/',
        sourceLabel: SOURCE.gobilda.sourceLabel,
      },
      {
        icon: 'spacer',
        imageUrl: 'https://cdn11.bigcommerce.com/s-x56mtydx1w/images/stencil/320w/products/2090/11432/1530-0008-0430__13819__74872__94162.1710450896.jpg?c=1',
        title: 'Spacer',
        description: 'A small tube that sets the distance between parts and prevents unwanted side-to-side movement.',
        uses: ['Shaft alignment', 'Gear spacing'],
        source: 'https://www.gobilda.com/4mm-id-x-8mm-od-spacers-1/',
        sourceLabel: SOURCE.gobilda.sourceLabel,
      },
      {
        icon: 'channel',
        imageUrl: 'https://cdn11.bigcommerce.com/s-x56mtydx1w/images/stencil/320w/products/251/1906/1120-0001-0048__85877__57534.1701991429.jpg?c=1',
        title: 'Structural Channel',
        description: 'A strong beam used to build the frame and support mechanisms.',
        uses: ['Robot chassis', 'Arm structures'],
        source: 'https://www.gobilda.com/1120-series-u-channel',
        sourceLabel: SOURCE.gobilda.sourceLabel,
      },
      {
        icon: 'bracket',
        imageUrl: 'https://cdn11.bigcommerce.com/s-x56mtydx1w/images/stencil/2314w/products/1077/5294/1108-0001-0002__67792__76888.1701992489.jpg?c=1',
        title: 'Bracket',
        description: 'A connector that joins structural parts and helps create rigid assemblies.',
        uses: ['Frame corners', 'Motor and sensor mounts'],
        source: 'https://www.gobilda.com/1108-series-flat-pattern-bracket-1-2/',
        sourceLabel: SOURCE.gobilda.sourceLabel,
      },
      {
        icon: 'plate',
        imageUrl: 'https://cdn11.bigcommerce.com/s-x56mtydx1w/images/stencil/2314w/products/510/3329/2803-0039-0022__29294__32490.1701991863.jpg?c=1',
        title: 'Plate',
        description: 'A flat structural panel used as a frame side, deck, or mechanism support.',
        uses: ['Chassis sides', 'Electronics mounting'],
        source: 'https://www.gobilda.com/steel-channel-connector-plate-2-pack/',
        sourceLabel: SOURCE.gobilda.sourceLabel,
      },
    ],
  },
  {
    name: 'Electrical',
    description: 'The parts that supply power and turn electrical energy into movement.',
    parts: [
      {
        icon: 'dc-motor',
        title: 'DC Motor',
        description: 'An actuator that spins continuously to drive wheels and mechanisms.',
        uses: ['Drive trains', 'Arms, lifts, and intakes'],
        ...SOURCE.rev,
      },
      {
        icon: 'servo',
        title: 'Servo',
        description: 'A position-controlled actuator that moves to a commanded angle.',
        uses: ['Claws', 'Wrist and small mechanisms'],
        ...SOURCE.rev,
      },
      {
        icon: 'battery',
        title: 'Robot Battery',
        description: 'The rechargeable power source that supplies the robot’s motors and electronics.',
        uses: ['Powering the Control Hub', 'Powering motors'],
        ...SOURCE.rev,
      },
      {
        icon: 'wire',
        title: 'Power Cable',
        description: 'A cable that carries electrical power between the battery, hubs, motors, and servos.',
        uses: ['Battery connections', 'Motor and servo wiring'],
        ...SOURCE.rev,
      },
    ],
  },
  {
    name: 'Control & Electronics',
    description: 'The computers and connections that run programs and coordinate robot hardware.',
    parts: [
      {
        icon: 'controller',
        title: 'Control Hub',
        description: 'The robot’s main computer: it runs OpModes and controls motors, servos, and sensors.',
        uses: ['Running autonomous code', 'Managing hardware'],
        ...SOURCE.rev,
      },
      {
        icon: 'controller',
        title: 'Driver Hub',
        description: 'The driver-side device used to select an OpMode, view telemetry, and control the robot.',
        uses: ['Driver Station operation', 'Match telemetry'],
        ...SOURCE.first,
      },
      {
        icon: 'wire',
        title: 'USB Cable',
        description: 'A data cable used to configure, update, or connect FTC control components.',
        uses: ['Control Hub setup', 'Programming and diagnostics'],
        ...SOURCE.rev,
      },
    ],
  },
  {
    name: 'Sensors',
    description: 'Devices that give the robot information about its surroundings and its own motion.',
    parts: [
      {
        icon: 'color-sensor',
        title: 'Color Sensor',
        description: 'Detects color and reflected light from nearby objects or field markings.',
        uses: ['Line detection', 'Game-piece identification'],
        ...SOURCE.rev,
      },
      {
        icon: 'distance-sensor',
        title: 'Distance Sensor',
        description: 'Measures how far away an object is using reflected light or sound.',
        uses: ['Finding game pieces', 'Navigation and alignment'],
        ...SOURCE.rev,
      },
      {
        icon: 'touch-sensor',
        title: 'Touch Sensor',
        description: 'A simple switch that tells the program when a mechanism has pressed it.',
        uses: ['Lift limits', 'Mechanism homing'],
        ...SOURCE.rev,
      },
      {
        icon: 'imu',
        title: 'IMU',
        description: 'Measures orientation and acceleration so the robot can understand its heading and movement.',
        uses: ['Field-centric driving', 'Heading correction'],
        ...SOURCE.rev,
      },
      {
        icon: 'encoder',
        title: 'Encoder',
        description: 'Reports shaft rotation so code can estimate position, speed, and distance traveled.',
        uses: ['Motor position control', 'Odometry'],
        ...SOURCE.rev,
      },
    ],
  },
  {
    name: 'Hardware & Fasteners',
    description: 'Small parts that hold the robot together and keep adjustments secure.',
    parts: [
      {
        icon: 'bolt',
        title: 'Bolt',
        description: 'A threaded fastener that passes through parts and tightens with a nut.',
        uses: ['Frame assembly', 'Mounting components'],
        ...SOURCE.gobilda,
      },
      {
        icon: 'nut',
        title: 'Nut / Locknut',
        description: 'A threaded fastener that holds a bolt; a locknut resists loosening from vibration.',
        uses: ['Securing frame joints', 'Competition inspection'],
        ...SOURCE.gobilda,
      },
      {
        icon: 'washer',
        title: 'Washer',
        description: 'A thin disk that spreads clamping force and protects the surface under a fastener.',
        uses: ['Load distribution', 'Preventing fastener pull-through'],
        ...SOURCE.gobilda,
      },
      {
        icon: 'standoff',
        title: 'Standoff',
        description: 'A threaded spacer that keeps plates or electronics at a fixed distance apart.',
        uses: ['Electronics mounting', 'Parallel plates'],
        ...SOURCE.gobilda,
      },
      {
        icon: 'hub',
        title: 'Hub',
        description: 'A connector that attaches a wheel, gear, or pulley to a rotating shaft.',
        uses: ['Wheel mounting', 'Gear and pulley mounting'],
        ...SOURCE.gobilda,
      },
    ],
  },
];

const IDENTIFICATION_QUESTIONS: IdentificationQuestion[] = [
  {
    id: 'wheel',
    icon: 'mecanum-wheel',
    title: 'Mecanum Wheel',
    question: 'What is this?',
    options: ['Mecanum Wheel', 'Color Sensor', 'Sprocket', 'Servo'],
    answer: 'Mecanum Wheel',
    explanation: 'Angled rollers let a mecanum drivetrain move forward, sideways, and diagonally.',
  },
  {
    id: 'motor',
    icon: 'dc-motor',
    title: 'DC Motor',
    question: 'What is this?',
    options: ['Bearing', 'DC Motor', 'Control Hub', 'Distance Sensor'],
    answer: 'DC Motor',
    explanation: 'A DC motor provides continuous rotation for wheels and robot mechanisms.',
  },
  {
    id: 'hub',
    icon: 'controller',
    title: 'Control Hub',
    question: 'What is this?',
    options: ['Battery', 'Driver Hub', 'Control Hub', 'Gear'],
    answer: 'Control Hub',
    explanation: 'The Control Hub runs OpModes and connects the robot’s motors, servos, and sensors.',
  },
  {
    id: 'bearing',
    icon: 'bearing',
    title: 'Bearing',
    question: 'What is this?',
    options: ['Spacer', 'Bearing', 'Timing Belt', 'Washer'],
    answer: 'Bearing',
    explanation: 'A bearing supports a shaft and helps it rotate with much less friction.',
  },
  {
    id: 'battery',
    icon: 'battery',
    title: 'Robot Battery',
    question: 'What is this?',
    options: ['Robot Battery', 'Encoder', 'Bolt', 'Color Sensor'],
    answer: 'Robot Battery',
    explanation: 'The rechargeable robot battery supplies power to the Control Hub and motors.',
  },
  {
    id: 'sensor',
    icon: 'distance-sensor',
    title: 'Distance Sensor',
    question: 'What is this?',
    options: ['Servo', 'Distance Sensor', 'Shaft', 'Mecanum Wheel'],
    answer: 'Distance Sensor',
    explanation: 'A distance sensor reports how far away an object is for alignment and navigation.',
  },
  {
    id: 'gear',
    icon: 'gear',
    title: 'Gear',
    question: 'What is this?',
    options: ['Gear', 'Bracket', 'Touch Sensor', 'Battery'],
    answer: 'Gear',
    explanation: 'Gears transfer rotation through meshing teeth and can trade speed for torque.',
  },
  {
    id: 'servo',
    icon: 'servo',
    title: 'Servo',
    question: 'What is this?',
    options: ['DC Motor', 'Servo', 'Sprocket', 'IMU'],
    answer: 'Servo',
    explanation: 'A servo moves to a commanded position, making it useful for claws and small pivots.',
  },
  {
    id: 'encoder',
    icon: 'encoder',
    title: 'Encoder',
    question: 'What is this?',
    options: ['Encoder', 'Power Cable', 'Plate', 'Nut'],
    answer: 'Encoder',
    explanation: 'An encoder measures shaft rotation so software can estimate position and speed.',
  },
  {
    id: 'fastener',
    icon: 'bolt',
    title: 'Bolt',
    question: 'What is this?',
    options: ['Standoff', 'Bolt', 'Color Sensor', 'Hub'],
    answer: 'Bolt',
    explanation: 'A bolt passes through parts and tightens with a nut to hold the robot together.',
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

export default function KnowYourFTCRobot() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const question = IDENTIFICATION_QUESTIONS[questionIndex];
  const answered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.answer;
  const isLastQuestion = questionIndex === IDENTIFICATION_QUESTIONS.length - 1;

  function chooseAnswer(answer: string) {
    if (answered) return;
    setSelectedAnswer(answer);
    if (answer === question.answer) setScore((current) => current + 1);
  }

  function nextQuestion() {
    if (isLastQuestion) return;
    setQuestionIndex((current) => current + 1);
    setSelectedAnswer(null);
  }

  function resetQuiz() {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-amber-400/30 selection:text-amber-400">
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto flex h-16 items-center justify-between px-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-8 w-8 rounded bg-primary flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.3)]">
                <Wrench className="h-4 w-4 text-primary-foreground" aria-hidden />
              </div>
              <span className="font-mono font-bold text-lg tracking-widest uppercase group-hover:text-primary transition-colors">
                First Academy
              </span>
            </Link>
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
              Rookie Academy
            </span>
          </div>
        </nav>

        <main className="container mx-auto px-4 sm:px-6 py-12 md:py-16 max-w-6xl">
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="mb-8">
            <Link
              href="/rookie-academy"
              className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-widest hover:text-primary transition-colors group"
            >
              <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />
              Back to Rookie Academy
            </Link>
          </motion.div>

          <motion.div initial="hidden" animate="show" variants={fadeUp} className="mb-10">
            <CornerCard>
              <div className="p-6 md:p-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-flex items-center rounded-sm border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] text-amber-400 uppercase tracking-widest">
                    Rookie Starter Reference
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground/60 uppercase tracking-widest">
                    No mission progress
                  </span>
                </div>
                <h1 className="font-mono text-3xl md:text-5xl font-bold uppercase tracking-wider mb-4">
                  Know Your FTC Robot
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
                  Meet the parts that make an FTC robot work. Explore the major mechanical,
                  electrical, control, sensor, and fastener components before starting the
                  numbered Rookie Academy missions.
                </p>
              </div>
            </CornerCard>
          </motion.div>

          <div className="flex flex-col gap-12">
            {CATEGORIES.map((category) => (
              <section key={category.name} aria-labelledby={`${category.name}-heading`}>
                <div className="flex items-center gap-3 mb-4">
                  <h2 id={`${category.name}-heading`} className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">
                    {category.name}
                  </h2>
                  <span className="h-px flex-1 bg-border/40" />
                  <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest">
                    {category.parts.length} parts
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 max-w-3xl">
                  {category.description}
                </p>
                <FTCIllustrationGrid cols={{ sm: 1, md: 2, lg: 3 }}>
                  {category.parts.map((part) => (
                    <FTCPartCard
                      key={`${category.name}-${part.title}`}
                      icon={part.icon}
                      title={part.title}
                      description={part.description}
                      uses={part.uses}
                      iconSize={64}
                      imageUrl={part.imageUrl}
                      imageAlt={`${part.title} product photo from goBILDA`}
                      sourceUrl={part.source}
                      sourceLabel={part.sourceLabel}
                    />
                  ))}
                </FTCIllustrationGrid>
              </section>
            ))}

            <section aria-labelledby="identify-heading">
              <div className="flex items-center gap-3 mb-4">
                <h2 id="identify-heading" className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">
                  Can You Identify It?
                </h2>
                <span className="h-px flex-1 bg-border/40" />
                <span className="font-mono text-[10px] text-amber-400/80 uppercase tracking-widest">
                  {answered ? `${score} / ${questionIndex + 1}` : `${questionIndex + 1} / ${IDENTIFICATION_QUESTIONS.length}`}
                </span>
              </div>

              <CornerCard>
                <div className="p-6 md:p-10">
                  <div className="grid md:grid-cols-[220px_1fr] gap-8 items-center">
                    <div className="rounded-sm border border-border/40 bg-muted/20 p-5 flex items-center justify-center min-h-[190px]">
                      <FTCIcon name={question.icon} size={170} />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] text-amber-400 uppercase tracking-widest mb-3">
                        Part {questionIndex + 1} of {IDENTIFICATION_QUESTIONS.length}
                      </p>
                      <h3 className="font-mono text-2xl font-bold uppercase tracking-wider mb-2">
                        {question.question}
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-3 mt-6">
                        {question.options.map((option) => {
                          const isChosen = selectedAnswer === option;
                          const isRight = answered && option === question.answer;
                          const isWrong = answered && isChosen && !isCorrect;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => chooseAnswer(option)}
                              disabled={answered}
                              className={`text-left rounded-sm border px-4 py-3 font-mono text-sm transition-colors ${
                                isRight
                                  ? 'border-emerald-400/60 bg-emerald-400/10 text-emerald-300'
                                  : isWrong
                                    ? 'border-red-400/60 bg-red-400/10 text-red-300'
                                    : 'border-border/40 bg-card/40 text-foreground hover:border-amber-400/50 hover:text-amber-300'
                              } ${answered ? 'cursor-default' : 'cursor-pointer'}`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {answered && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-8 border-t border-border/30 pt-6 ${isCorrect ? 'text-emerald-300' : 'text-red-300'}`}
                    >
                      <div className="flex items-start gap-3">
                        {isCorrect
                          ? <CheckCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden />
                          : <XCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden />}
                        <div>
                          <p className="font-mono text-sm font-bold uppercase tracking-wider">
                            {isCorrect ? 'Correct' : `Not quite — the answer is ${question.answer}`}
                          </p>
                          <p className="text-sm text-muted-foreground leading-relaxed mt-1">
                            {question.explanation}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3 mt-5">
                        {!isLastQuestion && (
                          <button
                            type="button"
                            onClick={nextQuestion}
                            className="inline-flex items-center h-9 px-5 rounded-sm bg-amber-500 text-black font-mono text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all"
                          >
                            Next Part <ArrowRight className="h-3.5 w-3.5 ml-2" aria-hidden />
                          </button>
                        )}
                        {isLastQuestion && (
                          <button
                            type="button"
                            onClick={resetQuiz}
                            className="inline-flex items-center h-9 px-5 rounded-sm border border-amber-400/40 text-amber-300 font-mono text-xs uppercase tracking-widest hover:bg-amber-400/10 transition-colors"
                          >
                            <RotateCcw className="h-3.5 w-3.5 mr-2" aria-hidden /> Try Again
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>
              </CornerCard>
            </section>

            <CornerCard accent="muted">
              <div className="p-5 md:p-6">
                <p className="text-xs text-muted-foreground/70 leading-relaxed">
                  Part images and product information are provided for educational reference.
                  Product names and designs are trademarks of their respective owners. Visit the
                  official manufacturer or FIRST Tech Challenge documentation for current product information.
                </p>
              </div>
            </CornerCard>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}