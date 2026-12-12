---
title: "Sluggy Potter: A Robot That Hunts Signals"
kicker: "Mechatronics"
dek: "For UC Santa Cruz’s ECE 118 final project, my team of three built a fully autonomous robot that finds an opponent and its target towers by infrared and magnetic signals, then fires ping-pong balls at them. It passed its check-off on December 3, 2026. I built the sensing electronics and the power, and I designed the simpler robot we finally ran."
summary: "A fully autonomous ping-pong-ball robot for ECE 118 that passed its check-off. I built the analog detector boards that find an IR beacon and a track wire, wired and powered the robot, and designed Gloria Lite, the simplified robot that replaced our first design with two weeks to go."
status: "Complete"
period: "Nov 2026 – Dec 2026"
sortDate: 2026-12-03
role: "Sensing electronics, wiring & power; designed the final robot"
builtFor: "ECE 118 Introduction to Mechatronics, UC Santa Cruz"
team: "3 students: mechanical & CAD, firmware, electronics"
disciplines: ["Electrical", "Mechanical", "Software"]
tools: ["Op-amp active filters", "MCP6004", "LM7805 / 3.3 V regulators", "Perfboard soldering", "Uno32 (PIC32)", "Oscilloscope", "Onshape CAD", "Laser cutting", "3D printing"]
cover: "../../assets/sluggy/lite-ball-channel.jpg"
coverAlt: "Gloria Lite on the workbench: a tall plywood ball channel full of orange ping-pong balls, the flywheel shooter on the launch deck, and a blue drive wheel"
coverCaption: "Gloria Lite, our final robot: the ball channel, the flywheel shooter on the launch deck, and a drive wheel."
featured: true
---

The rules are short and unforgiving. Start near the middle of an 8 × 8 ft field, facing a random direction. In two minutes, with nobody touching the controls, hit the opponent robot twice with ping-pong balls and drop at least one ball through the correct hole in two of three “slime towers.” Leave the taped boundary, or stay stuck against a wall for more than five seconds, and the run is over.

That is the brief for *Sluggy Potter*, the final project of ECE 118, the mechatronics course at UC Santa Cruz. Teams of three get five weeks, a $150 budget beyond the parts kit, and a rule that every board on the robot must be soldered. No breadboards are allowed on the final machine. Our final robot cost **$85.25**.

## The result

On **December 3, 2026**, our robot passed the check-off. It had three trials and needed two; it passed the first and the third.

- **Trial 1:** it hit the opponent twice, found the tape border and shot both towers.
- **Trial 2:** a flywheel power wire came loose, so the robot could not shoot.
- **Trial 3:** it hit the opponent, scored on the first tower, missed the second tower’s banner, drove around an obstacle on the tape and scored on the last tower.

<figure class="fig fig-video reveal">
  <video controls playsinline preload="metadata" width="720" height="1280" poster="/media/sluggy/checkoff-run-poster.jpg" aria-label="Video: Gloria Lite’s check-off run on the competition field">
    <source src="/media/sluggy/checkoff-run.mp4" type="video/mp4" />
    Your browser cannot play this video. <a href="/media/sluggy/checkoff-run.mp4">Download it (MP4, 12 MB)</a>.
  </video>
  <figcaption><span class="fig-num">Video</span> A passing check-off run: the robot shoots at the towers, follows the tape and attacks the opponent robot, the one wearing round glasses.</figcaption>
</figure>

## Two robots

We built two robots. The first, **Gloria**, was ambitious: about 90 laser-cut plywood parts, three spring-loaded clips of five balls each, and a servo pusher on every clip feeding a ramp into the flywheel. It could shoot every hole of every tower by brute force. It also had too many parts to finish in time, and the balls kept jamming in the ramp and the clips.

![The real Gloria: its base following the tape on the test field, before the upper structure was added.](../../assets/sluggy/gloria-tape-test.jpg)

With two weeks left I proposed a much simpler machine and drew it myself: **Gloria Lite**. It has about 18 part types cut from two sheets of plywood. Ten balls wait in two stacked ramp runs. One ball always sits in a cup next to the flywheel, and a single servo paddle acts as a gate: when it opens, the next ball rolls in and pushes the waiting ball into the wheel. The shot leaves about 7.6 in. above the floor at 17°, out of the right side. Because the towers are always beside the robot as it follows the border, driving along the tape lines the launcher up with each hole. No turret or aiming motor is needed: the robot just stops.

I modeled the parts in Onshape, packed all 36 pieces onto two plywood sheets for the laser cutter, and cut the first sheet. The team built Gloria Lite in a few days, and the short ball path ended the jams.

The CAD shows the difference. In wood alone, Gloria is a dense block of shelves, ramps and three clip towers. Gloria Lite is a base, one tall ball channel and a launch deck. With everything added, Gloria carries 15 balls, three pusher servos and an ultrasonic sensor, while Gloria Lite carries 10 balls and a single gate servo. Both use the same flywheel shooter, drive wheels and electronics, so almost everything we had already built carried over.

![Gloria in CAD, wood only: about 90 laser-cut plywood parts.](../../assets/sluggy/gloria-cad-wood.jpg) ![Gloria in CAD with everything: motors, wheels, flywheel, boards and the three ball clips, inside the 11-inch starting cube.](../../assets/sluggy/gloria-cad-full.png)

![Gloria Lite in CAD, wood only: about 18 part types. The tall box is the ball channel; the launch deck holds the flywheel.](../../assets/sluggy/lite-cad-wood.jpg) ![Gloria Lite in CAD with everything: the flywheel shooter, the drive wheels and the other bought parts.](../../assets/sluggy/lite-cad-full.png)

![Gloria Lite on the field during the check-off run.](../../assets/sluggy/final-robot-field.jpg) ![A detector board on the side wall, the Uno32 stack, a motor driver and a front bump switch.](../../assets/sluggy/lite-side-wall.jpg) ![The front of the robot: the Uno32 stack, the drive H-bridge and the two front bump switches.](../../assets/sluggy/lite-front.jpg)

## The sensing problem

Nothing on the field shows up in a way a camera would see. The opponent carries an infrared beacon blinking at **2 kHz**. The target tower is marked by a **track wire** carrying a 24–26 kHz current two inches off the ground. The towers also carry IR emitters at 1.5 and 2.5 kHz that the robot must ignore. The robot has to hear the right frequency and reject the others.

That part was my job: the analog front ends that turn faint signals into a clean yes/no the microcontroller can read. Every detector was built and tuned on a breadboard first, then soldered onto perfboard.

![A practice slime tower: three holes, with the target marked by a banner below.](../../assets/sluggy/slime-tower.jpg)

**The beacon detector** finds the opponent. A phototransistor feeds a transimpedance amplifier, gain stages and three 2 kHz band-pass filters, then a peak detector and a comparator with hysteresis. It sees the beacon from about **six and a half feet**, almost the whole field, while the 1.5 and 2.5 kHz tower emitters stay dark beyond about ten inches.

![The 2 kHz beacon detector on the breadboard: gain stage, band-pass filters and comparator.](../../assets/sluggy/breadboard-prototype.jpg) ![The same beacon detector soldered onto a 3 1/8 × 2 in. perfboard.](../../assets/sluggy/beacon-board.jpg) ![The IR beacon detector head used to find the opponent robot.](../../assets/sluggy/beacon-head.jpg)

**The track wire detector** finds the target tower. A 10 mH coil and a 3.9 nF capacitor form a tank tuned to about 25 kHz, followed by op-amp gain, a band-pass filter, a peak detector and a Schmitt trigger. It took three revisions. The first version only reached about an inch. In revision B, the mid-rail reference measured 2.16 V instead of 1.65 V because the gain stage was loading the voltage divider, so I added a buffer amplifier. Revision C split the gain into three stages of 11, which kept each op-amp inside its bandwidth at 25 kHz and pushed the range past ten inches.

![Schematic of the track wire detector, revision B: LC tank, gain, band-pass filter, envelope detector and Schmitt trigger, with the buffered reference.](../../assets/sluggy/trackwire-schematic.svg)

![The track wire board on the robot’s right side wall, with the IR banner sensor below it.](../../assets/sluggy/trackwire-on-robot.jpg)

**The banner** marks the correct hole. I first designed a detector with two band-pass filters at 1.5 and 2.5 kHz for the tower emitters. When we learned that the banner reflects infrared instead of emitting it, we used a reflective IR sensor at banner height instead: its output changes when the banner’s black stripe passes in front of it.

![The first banner detector schematic: twin band-pass filters, summing amplifier, peak detector and Schmitt trigger. Built, then replaced by a reflective sensor.](../../assets/sluggy/banner-schematic.svg)

## Power and communication

Everything runs from one battery, a 3-cell LiFePO4 pack at about 10 V. The I/O board under the Uno32 has two halves, each with its own 3 A fuse: one feeds the drive motors and the logic boards, the other the flywheel and the servo, so a stalled motor on one side cannot starve the sensors on the other. I built the **5 V logic board**, an LM7805 regulator that feeds the tape sensors, the banner sensor and the 10 kΩ pull-ups of the bump switches, and each detector board has its own 3.3 V regulator. I also wired the robot.

Each sensor reaches the Uno32 as a digital yes/no line, so the firmware mostly reads high or low; the track wire board also sends its analog envelope. The Uno32 answers with PWM and direction lines to the two H-bridges and a pulse to the gate servo. It also reads the battery voltage, so it can scale the flywheel speed and keep the shot the same as the battery drains.

![Power and communication diagram of Gloria Lite. Thick lines carry power, thin lines carry signals, each labeled with its Uno32 I/O pin.](../../assets/sluggy/power-comms-diagram.svg)

![Schematic of the 5 V logic board: an LM7805 regulator with its capacitors, feeding the tape sensors and bump switches.](../../assets/sluggy/logic-hub-schematic.svg)

![The 5 V logic supply board: LM7805 regulator, power LED, and pull-ups with headers for the bump switches.](../../assets/sluggy/logic-5v-board.jpg)

## The code

The firmware is a state machine in C. Every 10 ms it checks for events (tape, track wire and banner, bumps, beacon, timers) and moves between searching, following the border, turning at corners, shooting and avoiding obstacles. The robot stops at a tower only when the track wire **and** the banner have both been seen for a short time, so one noisy reading cannot stop it. A tower is then ignored until the wire has been gone for a second, so the same tower is never shot twice.

![The robot’s top-level state machine: search for the border, follow it, turn at corners, shoot at towers, avoid obstacles, with the opponent attack at the start and the end.](../../assets/sluggy/state-machine.png)
