---
title: "A Robot That Holds the Pads"
kicker: "Senior Capstone"
dek: "For my ECE 129 capstone, I lead a team building a stationary robot that presents pads for punches, kicks and knees, follows the fighter, and measures every strike."
summary: "Year-long capstone (Fall 2026 – Spring 2027): a pad-holding robot for solo Muay Thai and kickboxing training, with motorized arms, a rotating spine that follows the fighter, load-cell strike sensing and a coach voice."
status: "In progress"
period: "Sep 2026 – Jun 2027"
sortDate: 2026-11-17
role: "Project lead · concept & system architecture"
builtFor: "ECE 129A/B/C Capstone, UC Santa Cruz"
team: "5 students"
disciplines: ["Electrical", "Mechanical", "Software", "Business"]
tools: ["System architecture", "Motor drives & regen protection", "Load cells & bridge amplifiers", "Ultrasonic tracking", "Slip ring", "Control loops", "Stakeholder research"]
cover: "../../assets/capstone/physical-layout.svg"
coverAlt: "Physical layout drawing of the pad holder robot: heavy foot, rotating plate, metal spine, two pad arms, belly pad and low-kick pad"
coverCaption: "Physical layout, version 1: a heavy foot, a turntable plate, a tubular spine, two elbow-driven pad arms, a belly pad and a low-kick pad."
featured: true
---

Pad work is the heart of Muay Thai and kickboxing. It builds timing, power and reflexes, but it needs a partner who holds the pads and calls the strikes. A fighter training alone has only a heavy bag, which never moves and never talks back.

I train and coach Muay Thai, so I know the problem from both sides of the pads. For my senior capstone at UC Santa Cruz I pitched a machine to solve it, and my team took it on: **a stationary robot that holds and moves the pads, but never hits back.**

## Who it is for

| Who | Their problem |
|---|---|
| Fighters training solo | Early mornings, off-days, no partner: no real pad rounds |
| Busy gyms | One coach, twenty students, and everyone waits for pad time |
| Coaches | Holding pads round after round strains arms and shoulders |
| Beginners | Need someone calling strikes and reminding them “hands up, keep moving” |

We plan to check these needs with the UC Santa Cruz Muay Thai club and local gyms before locking the design.

## How a round works

The robot **calls** a combination out loud (“jab, cross, kick!”), **presents** the pads in the right place, the fighter **strikes**, load cells behind the pads **measure** force and reaction time, and the spine turns to **follow** the fighter as they circle. At the end of a round it can report how hard, how fast and how sharp the fighter was.

![System block diagram, draft 1: the inputs on the left, the main controller and its software modules in the middle, the drivers and outputs on the right, and the power chain below. Drawn from my hand sketch for the ECE 129A block diagram assignment.](../../assets/capstone/block-diagram.svg)

## Key design decisions so far

- **Stationary, not humanoid.** A fixed foot and a metal-tube spine are sturdy like a free-standing bag and far simpler than legs.
- **Presents, never strikes.** A safety and feasibility choice made on day one.
- **A spine that turns a full 360°**, continuously, on a turntable bearing, so a fighter circling one way never winds up the robot.
- **Wall power through a slip ring**, with mains AC kept outside the robot and the controller riding on the rotating plate, so only DC power crosses the slip ring.
- **One elbow motor per arm** with three poses: arms up for punches, inward for knees, outward on the rib side for kicks.
- **Pads that give and spring back.** A kick back-drives the motors and turns them into generators, so the drive electronics must absorb that energy. Latches carry the kick loads instead of the gearbox.

## Why it is an engineering problem

The robot packs most of an electrical engineering curriculum into one machine: motor drives with current sensing and torque limits, regenerative energy from kicks, load-cell signal conditioning, position and tracking control loops, a power system with a hardware E-stop, and a frame and arms that survive three minutes of full-power kicks.

| Target | Value |
|---|---|
| Time to move a pad to a new target | under 0.5 s |
| Strike data | force and reaction time on every hit |
| Durability | 3 minutes of full-power kicks, nothing breaks |
| Fighter height range | 5′0″ to 6′5″ |

## Status

We are in the framing quarter (ECE 129A): the concept, block diagram and physical layout are drafted, and the project proposal is due in December 2026. We build the subsystems in Winter 2027 and the full system in Spring 2027.
