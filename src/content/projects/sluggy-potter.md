---
title: "Sluggy Potter: A Robot That Hunts Signals It Cannot See"
kicker: "Mechatronics"
dek: "For UC Santa Cruz’s ECE 118 final project, my team of three is building a robot that finds towers and an opponent by infrared and magnetic signals, then fires ping-pong balls at them. I am responsible for the sensing electronics, the wiring and the power."
summary: "A fully autonomous ping-pong-ball robot for ECE 118. I built the analog detector boards that find an IR beacon, a track wire and a target banner, and I wired and powered the robot."
status: "In progress"
period: "Nov 2026 – Dec 2026"
sortDate: 2026-11-15
role: "Sensing electronics, wiring & power"
builtFor: "ECE 118 Introduction to Mechatronics, UC Santa Cruz"
team: "3 students: mechanical & CAD, firmware, electronics"
disciplines: ["Electrical", "Mechanical", "Software"]
tools: ["Op-amp active filters", "MCP6004", "LP2950 / LM7805 regulators", "Perfboard soldering", "Uno32 (PIC32)", "Oscilloscope", "Laser cutting", "3D printing"]
cover: "../../assets/sluggy/cad-iso-front.png"
coverAlt: "3D CAD model of the Sluggy Potter robot inside its 11-inch starting cube"
coverCaption: "The team’s CAD model of the robot: wood plates, a flywheel launcher on top, ball clips and an electronics bay, all inside the 11 × 11 × 11 in. starting cube."
featured: true
---

The rules are short and unforgiving. Start near the middle of an 8 × 8 ft field, facing a random direction. In two minutes, with nobody touching the controls, hit the opponent robot twice with ping-pong balls and drop at least one ball through the correct hole in two of three “slime towers.” Leave the taped boundary, or stay stuck against a wall for more than five seconds, and the run is over.

That is the brief for *Sluggy Potter*, the final project of ECE 118, the mechatronics course at UC Santa Cruz. Teams of three get five weeks, a $150 budget beyond the parts kit, and a rule that every board on the robot must be soldered. No breadboards are allowed on the final machine.

## The sensing problem

Nothing on the field shows up in a way a camera would see. The opponent carries an infrared beacon blinking at **2 kHz**. The target tower is marked by a **track wire** carrying a 24–26 kHz current two inches off the ground. The towers also carry IR emitters at 1.5 and 2.5 kHz that the robot must ignore. The robot has to hear the right frequency and reject the others.

That part is my job: the analog front ends that turn faint signals into a clean yes/no the microcontroller can read. I started with the 2 kHz beacon detector, first on a breadboard, then soldered on perfboard.

![The 2 kHz beacon detector on the breadboard: gain stage, band-pass filters and comparator.](../../assets/sluggy/breadboard-prototype.jpg) ![The same beacon detector soldered onto a 3 1/8 × 2 in. perfboard.](../../assets/sluggy/beacon-board.jpg) ![The IR beacon detector head used to find the opponent robot.](../../assets/sluggy/beacon-head.jpg)

## Three detector boards

**The beacon detector** finds the opponent. A phototransistor feeds a gain stage and a band-pass filter tuned to 2 kHz, followed by a peak detector and a comparator with hysteresis. On the bench it sees the 2 kHz beacon from about **seven feet** away, while the 1.5 and 2.5 kHz tower emitters stay dark beyond about ten inches.

**The track wire detector** finds the target tower. An LC tank circuit tuned near 25 kHz picks up the magnetic field around the wire, then op-amp gain, filtering, an envelope detector and a Schmitt trigger produce a digital output. On the first build the mid-rail reference measured 2.16 V instead of 1.65 V because the gain stage was loading the voltage divider, so revision B adds a buffer amplifier for the reference.

![Schematic of the track wire detector, revision B: LC tank, gain, band-pass filter, envelope detector and Schmitt trigger, with the buffered reference.](../../assets/sluggy/trackwire-schematic.svg)

**The banner detector** was meant to pick out the marked hole: two band-pass filters at 1.5 and 2.5 kHz in parallel and summed, with the 2 kHz beacon pushed down. When the course staff confirmed that the banner reflects infrared instead of emitting it, we switched to a reflective tape sensor at banner height.

![The banner detector schematic: twin band-pass filters, summing amplifier, peak detector and Schmitt trigger.](../../assets/sluggy/banner-schematic.svg) ![Perfboard layout of the banner detector.](../../assets/sluggy/banner-perfboard.svg)

## Power and wiring

Two motor drivers, four servos, a flywheel and three sensor boards all run from one 10 V LiFePO4 battery. I wired the robot and planned its power: which load sits on which fused half of the power distribution board, a second LM7805 regulator so the logic gets a clean 5 V away from the noisy servo rail, and pull-ups for the bump switches. I also built the **logic 5 V hub**, a small board that feeds the tape sensors, the ultrasonic sensor and the bump switches.

![Power wiring: the battery feeds the distribution board, and each fused half feeds its own group of loads.](../../assets/sluggy/power-wiring.svg)

![Schematic of the logic 5 V hub: an LM7805 regulator with its capacitors, feeding the tape sensors and bump switches.](../../assets/sluggy/logic-hub-schematic.svg)

![System block diagram: sensors on the left, the Uno32 controller and state machine in the middle, motor drivers and actuators on the right, and the power tree below.](../../assets/sluggy/block-diagram.png)

![The Uno32 and I/O board stack with motor drivers and a servo during bench bring-up.](../../assets/sluggy/uno32-stack.jpg)

![A practice slime tower: three holes, with the target marked by a banner below.](../../assets/sluggy/slime-tower.jpg)

## How the team works

Each of us owns a subsystem: mechanical design and CAD, firmware and the state machine, and electronics. A shared GitHub repository keeps the three in sync with a decision log, a pin map and a parts list against the $150 limit.

![The robot’s top-level state machine: find the border, follow it, shoot the towers, then find and shoot the other robot.](../../assets/sluggy/state-machine.png)

## Status

The detector boards are built and on the bench, and the robot is being assembled for the final check-off in early December 2026. I will update this page with the results.
