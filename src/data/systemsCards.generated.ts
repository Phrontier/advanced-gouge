import type { Card } from "../types";

export const primarySystemsCards: Card[] = [
  {
    id: "sys-pri-001",
    deckId: "systems-review",
    question: "What is the maximum crosswind component for the T-44C?",
    answer: "20 kts",
    type: "multiple_choice",
    choices: ["20 kts", "15 kts", "25 kts", "30 kts"],
    explanation: "Correct answer: 20 kts. Sources: T-44C systems.pdf p.1.",
    orderIndex: 1
  },
  {
    id: "sys-pri-002",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: The pilot's and copilot's shoulder harnesses [blank]?",
    answer: "will lock with a 2-3G deceleration",
    type: "multiple_choice",
    choices: ["will lock with a 2-3G deceleration", "will lock if 2-3 G's are pulled", "will lock with a 2-3G acceleration", "Can be manually locked by using the manual lock handle"],
    explanation: "Correct answer: will lock with a 2-3G deceleration. Sources: T-44C systems.pdf p.1.",
    orderIndex: 2
  },
  {
    id: "sys-pri-003",
    deckId: "systems-review",
    question: "After an engine failure after takeoff, what Vyse speed should you maintain?",
    answer: "110 KIAS",
    type: "multiple_choice",
    choices: ["110 KIAS", "91 KIAS", "102 KIAS", "120 KIAS"],
    explanation: "Correct answer: 110 KIAS. Sources: T-44C systems.pdf p.1.",
    orderIndex: 3
  },
  {
    id: "sys-pri-004",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: To carry passengers, the minimum crew is a(n)[blank] and a(n)[blank]?",
    answer: "Aircraft Commander, Student Naval Aviator",
    type: "multiple_choice",
    choices: ["Aircraft Commander, Student Naval Aviator", "control reverse propeller pitch and engine power when the aircraft is on deck", "31V", "18V"],
    explanation: "Correct answer: Aircraft Commander, Student Naval Aviator. Sources: T-44C systems.pdf p.1.",
    orderIndex: 4
  },
  {
    id: "sys-pri-005",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: In the T-44C, [blank]?",
    answer: "a relief tube and non-flushing lavatory (toilet) are located aft of the main entrance",
    type: "multiple_choice",
    choices: ["a relief tube and non-flushing lavatory (toilet) are located aft of the main entrance", "an audio control panel allows the observer to handle all communications", "the alternate static air inlet is located within the pressurized cabin", "non-flared landings are allowed but not to exceed 600fpm rate of descent"],
    explanation: "Correct answer: a relief tube and non-flushing lavatory (toilet) are located aft of the main entrance. Sources: T-44C systems.pdf p.1.",
    orderIndex: 5
  },
  {
    id: "sys-pri-006",
    deckId: "systems-review",
    question: "True or false: It is an acceptable practice to tow the aircraft with the control lock installed in the rudder?",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: T-44C systems.pdf p.1.",
    orderIndex: 6
  },
  {
    id: "sys-pri-007",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: The engine operating condition labeled MAX CONTINUOUS is used for [blank]?",
    answer: "emergency use at the discretion of the pilot",
    type: "multiple_choice",
    choices: ["emergency use at the discretion of the pilot", "1315 ft-lbs at 2200RPM", "1520 ft-lbs at 1900RPM", "If the flaps are up or at the approach position"],
    explanation: "Correct answer: emergency use at the discretion of the pilot. Sources: T-44C systems.pdf p.1.",
    orderIndex: 7
  },
  {
    id: "sys-pri-008",
    deckId: "systems-review",
    question: "In Albuquerque, NM (field elevation is 5355ft MSL) on an August afternoon (40C) your takeoff?",
    answer: "be ITT limited at 790C for 5 minutes on takeoff and 765C in the climb",
    type: "multiple_choice",
    choices: ["be ITT limited at 790C for 5 minutes on takeoff and 765C in the climb", "be torque limited at 1315ft-lb on takeoff and ITT limited at 790F in the climb", "allow you to keep ITT at 790C for the normal takeoff and climb to cruising altitude, due to", "790 C"],
    explanation: "Correct answer: be ITT limited at 790C for 5 minutes on takeoff and 765C in the climb. Sources: T-44C systems.pdf p.1.",
    orderIndex: 8
  },
  {
    id: "sys-pri-009",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: The power levers adjust the N1 speed governor in the fuel control unit and [blank]?",
    answer: "control reverse propeller pitch and engine power when the aircraft is on deck",
    type: "multiple_choice",
    choices: ["control reverse propeller pitch and engine power when the aircraft is on deck", "are used to start or stop the flow of fuel to the engine", "adjust the flight idle speed of the engine between approximately 51-73% N1", "are connected to the start control unit"],
    explanation: "Correct answer: control reverse propeller pitch and engine power when the aircraft is on deck. Sources: T-44C systems.pdf p.2.",
    orderIndex: 9
  },
  {
    id: "sys-pri-010",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: According to the NATOPS engine starting procedures, a start should be aborted if the ITT is likely to exceed [blank] or if there is no light off within [blank] seconds of placing the condition?",
    answer: "925C, 10 seconds",
    type: "multiple_choice",
    choices: ["925C, 10 seconds", "10 to 99 C", "Left; 6 seconds", "10 Hours before overhaul"],
    explanation: "Correct answer: 925C, 10 seconds. Sources: T-44C systems.pdf p.2.",
    orderIndex: 10
  },
  {
    id: "sys-pri-011",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: The oil cooler uses a thermal bypass valve to keep the oil at a normal temperature of [blank]?",
    answer: "10 to 99 C",
    type: "multiple_choice",
    choices: ["10 to 99 C", "790 C", "925 C", "1090 C"],
    explanation: "Correct answer: 10 to 99 C. Sources: T-44C systems.pdf p.2.",
    orderIndex: 11
  },
  {
    id: "sys-pri-012",
    deckId: "systems-review",
    question: "Choose the INCORRECT statement.",
    answer: "Fuel control heat warms the fuel just prior to the fuel control unit",
    type: "multiple_choice",
    choices: ["Fuel control heat warms the fuel just prior to the fuel control unit", "Windshield wipers should only be operated on wet glass", "The pilot, copilot, and observer all have demand type oxygen masks", "The mechanically-activated ice vanes decrease aircraft range when used"],
    explanation: "Correct answer: Fuel control heat warms the fuel just prior to the fuel control unit. Sources: T-44C systems.pdf p.2.",
    orderIndex: 12
  },
  {
    id: "sys-pri-013",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: Engine oil [blank] and the oil TANK contains [blank] of oil?",
    answer: "operates the prop pitch change mechanisms and torquemeter system, 9 quarts",
    type: "multiple_choice",
    choices: ["operates the prop pitch change mechanisms and torquemeter system, 9 quarts", "cools and lubricates the engine, 9 gallons", "cools and lubricates the engine, 14 quarts", "Operates the prop pitch change mechanism and torquemeter system, 14 quarts"],
    explanation: "Correct answer: operates the prop pitch change mechanisms and torquemeter system, 9 quarts. Sources: T-44C systems.pdf p.2.",
    orderIndex: 13
  },
  {
    id: "sys-pri-014",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: In the Seagull operating area, you are initiating the recovery from a power-off clean stall. While setting the maximum power you notice that the left engine is only producing 300 ft-lbs of torque, but shows normally increasing N1, ITT, and fuel flow. This is probably due to [blank]?",
    answer: "a left compressor progressive bleed valve stuck open",
    type: "multiple_choice",
    choices: ["a left compressor progressive bleed valve stuck open", "a right compressor progressive bleed valve stuck closed", "a left compressor progressive bleed valve stuck closed", "a right compressor progressive bleed valve stuck open"],
    explanation: "Correct answer: a left compressor progressive bleed valve stuck open. Sources: T-44C systems.pdf p.2.",
    orderIndex: 14
  },
  {
    id: "sys-pri-015",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: Extending the engine ice protection vanes in flight will [blank]?",
    answer: "Cause a slight decrease in torque and slight increase in ITT",
    type: "multiple_choice",
    choices: ["Cause a slight decrease in torque and slight increase in ITT", "not affect fuel range A.", "be automatic if the engine lip boot heat is turned on", "bypass the dual oil interface"],
    explanation: "Correct answer: Cause a slight decrease in torque and slight increase in ITT. Sources: T-44C systems.pdf p.3.",
    orderIndex: 15
  },
  {
    id: "sys-pri-016",
    deckId: "systems-review",
    question: "True or false: The power lever is directly connected to the Starter Control Unit?",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: T-44C systems.pdf p.3.",
    orderIndex: 16
  },
  {
    id: "sys-pri-017",
    deckId: "systems-review",
    question: "True or false: The power turbine is directly connected to the reduction gear box, which turns the propeller?",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: T-44C systems.pdf p.3.",
    orderIndex: 17
  },
  {
    id: "sys-pri-018",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: The propeller blades are driven to higher pitch angles by the action of [blank], such as when you [blank]?",
    answer: "Feather springs and blade shank counter weights, set 1900RPM after takeoff",
    type: "multiple_choice",
    choices: ["Feather springs and blade shank counter weights, set 1900RPM after takeoff", "oil pressure, set 2200RPM just prior to landing", "Feather", "oil pressure, set 1900RPM after takeoff"],
    explanation: "Correct answer: Feather springs and blade shank counter weights, set 1900RPM after takeoff. Sources: T-44C systems.pdf p.3.",
    orderIndex: 18
  },
  {
    id: "sys-pri-019",
    deckId: "systems-review",
    question: "Power lever movement from the beginning of the reverse range to full reverse will control the?",
    answer: "5 to -11 degrees",
    type: "multiple_choice",
    choices: ["5 to -11 degrees", "5 to -11 deg", "5", "5 Quarts"],
    explanation: "Correct answer: 5 to -11 degrees. Sources: T-44C systems.pdf p.3.",
    orderIndex: 19
  },
  {
    id: "sys-pri-020",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: The Yellow PROP REV NOT READY light will illuminate if [blank]?",
    answer: "the gear handle is down and the prop levers are not full forward",
    type: "multiple_choice",
    choices: ["the gear handle is down and the prop levers are not full forward", "the gear handle is down and condition levers are not high idle", "the gear handle is down and the power levers are aft of the idle position", "the gear handle is up and the prop levers are not full forward"],
    explanation: "Correct answer: the gear handle is down and the prop levers are not full forward. Sources: T-44C systems.pdf p.3.",
    orderIndex: 20
  },
  {
    id: "sys-pri-021",
    deckId: "systems-review",
    question: "True or false: After securing the right engine due to a physically jammed power lever (jammed mid-range, 650ft-lbs) you notice that the right prop failed to feather. The alternate prop feathering?",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: T-44C systems.pdf p.3.",
    orderIndex: 21
  },
  {
    id: "sys-pri-022",
    deckId: "systems-review",
    question: "During flight, the prop RPM increases to 2288 and cannot be reduced. This indicates a failure?",
    answer: "Primary governor",
    type: "multiple_choice",
    choices: ["Primary governor", "Primary prop governor", "Overspeed Governor", "31V"],
    explanation: "Correct answer: Primary governor. Sources: T-44C systems.pdf p.3.",
    orderIndex: 22
  },
  {
    id: "sys-pri-023",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: While cruising at 5000ft, the right engine flames out due to a failure of the engine driven high pressure fuel pump. The autofeather system is not armed. The right propeller [blank]?",
    answer: "will only feather if the prop lever is brought to the feather position",
    type: "multiple_choice",
    choices: ["will only feather if the prop lever is brought to the feather position", "will feather as soon as N1 drops below 25%", "will", "will eventually feather with no action taken by the aircrew"],
    explanation: "Correct answer: will only feather if the prop lever is brought to the feather position. Sources: T-44C systems.pdf p.4.",
    orderIndex: 23
  },
  {
    id: "sys-pri-024",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: If the right boost pump circuit breaker pops in flight, you will notice [blank]?",
    answer: "Perhaps an audible pop, but no annunciator light because it is dual powered",
    type: "multiple_choice",
    choices: ["Perhaps an audible pop, but no annunciator light because it is dual powered", "RH FUEL PRESSURE light illuminating momentarily", "Perhaps", "a FUEL CROSSFEED light"],
    explanation: "Correct answer: Perhaps an audible pop, but no annunciator light because it is dual powered. Sources: T-44C systems.pdf p.4.",
    orderIndex: 24
  },
  {
    id: "sys-pri-025",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: In flight, the left transfer pump circuit breaker has popped and will not reset. This means [blank]?",
    answer: "the left transfer pump is inoperative and up to 28 gallons of fuel on that side is unusable",
    type: "multiple_choice",
    choices: ["the left transfer pump is inoperative and up to 28 gallons of fuel on that side is unusable", "the crossfeed system will have to be used to make use of all the fuel", "the left transfer", "the left transfer pump will have to be used in override mode"],
    explanation: "Correct answer: the left transfer pump is inoperative and up to 28 gallons of fuel on that side is unusable. Sources: T-44C systems.pdf p.4.",
    orderIndex: 25
  },
  {
    id: "sys-pri-026",
    deckId: "systems-review",
    question: "A red \"RH NO FUEL TRANSFER\" light has been illuminated. The total fuel quantity on the right side is 300lbs and the right nacelle quantity is 300lbs. Select the correct statement?",
    answer: "All of the right wing fuel has been transferred to the right nacelle tank",
    type: "multiple_choice",
    choices: ["All of the right wing fuel has been transferred to the right nacelle tank", "All of", "The right 42 Gal float switch has failed", "the right transfer pump has failed"],
    explanation: "Correct answer: All of the right wing fuel has been transferred to the right nacelle tank. Sources: T-44C systems.pdf p.5.",
    orderIndex: 26
  },
  {
    id: "sys-pri-027",
    deckId: "systems-review",
    question: "Engine operation with the RH FUEL PRESSURE light illuminated (suction lift) is time-limited?",
    answer: "10 Hours before overhaul",
    type: "multiple_choice",
    choices: ["10 Hours before overhaul", "10 to 99 C", "925C, 10 seconds", "CRANE for 5 amp hours"],
    explanation: "Correct answer: 10 Hours before overhaul. Sources: T-44C systems.pdf p.5.",
    orderIndex: 27
  },
  {
    id: "sys-pri-028",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: When operating in suction lift, a rapid climb out will result in [blank] on the affected engine beginning at approximately 13,000 ft?",
    answer: "a gradual power loss, followed by a complete power loss if the climb is continued",
    type: "multiple_choice",
    choices: ["a gradual power loss, followed by a complete power loss if the climb is continued", "Immediate flame out", "a gradual", "up to 28 gallons of fuel being trapped in the wing"],
    explanation: "Correct answer: a gradual power loss, followed by a complete power loss if the climb is continued. Sources: T-44C systems.pdf p.5.",
    orderIndex: 28
  },
  {
    id: "sys-pri-029",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: Loss of the Number 2 fuel bus (such as a popped right fuel panel/bus circuit breaker) would cause [blank]?",
    answer: "B and C are correct",
    type: "multiple_choice",
    choices: ["B and C are correct", "The RH NO FUEL TRANSFER light to illuminate", "the right fuel gauge to read zero and result in the loss of the right transfer pump", "up to 28 gallons of fuel being trapped in the wing"],
    explanation: "Correct answer: B and C are correct. Sources: T-44C systems.pdf p.5.",
    orderIndex: 29
  },
  {
    id: "sys-pri-030",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: In flight you shut down the left engine due to a chip light. You then decide to use single-engine crossfeed from the left engine to maximize your range. The [blank]?",
    answer: "Right engine's boost pump is off and the crossfeed is open",
    type: "multiple_choice",
    choices: ["Right engine's boost pump is off and the crossfeed is open", "Right engine's boost pump is on and the crossfeed is open A.", "left engine's boost pump is on and the crossfeed is closed", "left engine's bost pump is off and the crossfeed is open"],
    explanation: "Correct answer: Right engine's boost pump is off and the crossfeed is open. Sources: T-44C systems.pdf p.5.",
    orderIndex: 30
  },
  {
    id: "sys-pri-031",
    deckId: "systems-review",
    question: "True or false: The elevator trim tab is an anti-servo tab that moves in the same direction as the elevator?",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: T-44C systems.pdf p.5.",
    orderIndex: 31
  },
  {
    id: "sys-pri-032",
    deckId: "systems-review",
    question: "Which system is not affected by a landing gear squat switch?",
    answer: "Pitot Heat",
    type: "multiple_choice",
    choices: ["Pitot Heat", "Pressurization", "Landing Gear Circuits", "Engine Inlet Lip Boot"],
    explanation: "Correct answer: Pitot Heat. Sources: T-44C systems.pdf p.12, T-44C systems.pdf p.6.",
    orderIndex: 32
  },
  {
    id: "sys-pri-033",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: When actuating the landing gear, coasting and over-travel are prevented by [blank] and?",
    answer: "Limit switches",
    type: "multiple_choice",
    choices: ["Limit switches", "Dynamic braking and limit switches", "the ITT limit of 790 C before the torque limit", "reach the ITT limit of 790 C before the torque limit"],
    explanation: "Correct answer: Limit switches. Sources: T-44C systems.pdf p.6.",
    orderIndex: 33
  },
  {
    id: "sys-pri-034",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: The flight hour meter is automatically activated when airborne via the [blank]?",
    answer: "right squat switch",
    type: "multiple_choice",
    choices: ["right squat switch", "PROP SYNC switch; right main uplock switch", "right wing", "90% N1 switch"],
    explanation: "Correct answer: right squat switch. Sources: T-44C systems.pdf p.6.",
    orderIndex: 34
  },
  {
    id: "sys-pri-035",
    deckId: "systems-review",
    question: "When required to make a gear-up landing?",
    answer: "normal braking is possible from the pilot and copilot's side, and the tires will be in contact with the runway",
    type: "multiple_choice",
    choices: ["normal braking is possible from the pilot and copilot's side, and the tires will be in contact with the runway", "normal braking is not possible due to the squat switches being inoperative", "normal braking is possible, but the tires will not be in contact with the runway", "from the wing tank on one side to the engine on the other side"],
    explanation: "Correct answer: normal braking is possible from the pilot and copilot's side, and the tires will be in contact with the runway. Sources: T-44C systems.pdf p.6.",
    orderIndex: 35
  },
  {
    id: "sys-pri-036",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: With the CABIN TEMP MODE switch in MAN COOL position, rorating the CABIN TEMP control knob to the full decrease position will [blank]?",
    answer: "have no effect on the heat exchanger bypass valve position",
    type: "multiple_choice",
    choices: ["have no effect on the heat exchanger bypass valve position", "ensure maximum cooling of the cabin", "reset the MANUAL TEMP control to full decrease", "disable the electric windshield heat"],
    explanation: "Correct answer: have no effect on the heat exchanger bypass valve position. Sources: T-44C systems.pdf p.7.",
    orderIndex: 36
  },
  {
    id: "sys-pri-037",
    deckId: "systems-review",
    question: "The pressurization system outflow and safety valves share whic function in common?",
    answer: "Negative pressure relief so that atmospheric pressure does not exceed cabin pressure",
    type: "multiple_choice",
    choices: ["Negative pressure relief so that atmospheric pressure does not exceed cabin pressure", "Negative pressure relief so that cabin pressure does not exceed atmospheric pressure", "Cabin climb and descent rate control", "Cabin altitude control"],
    explanation: "Correct answer: Negative pressure relief so that atmospheric pressure does not exceed cabin pressure. Sources: T-44C systems.pdf p.7.",
    orderIndex: 37
  },
  {
    id: "sys-pri-038",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: The pneumatic system provides suction (vacuum) which can be used to [blank]?",
    answer: "operate the rate gyro for the turn needle",
    type: "multiple_choice",
    choices: ["operate the rate gyro for the turn needle", "provide air data computer information", "deflate the cabin door seal", "provide vacuum to close the safety valve"],
    explanation: "Correct answer: operate the rate gyro for the turn needle. Sources: T-44C systems.pdf p.7.",
    orderIndex: 38
  },
  {
    id: "sys-pri-039",
    deckId: "systems-review",
    question: "After securing the gang bar, following execution of the Smoke/Fire of Unknown Origin?",
    answer: "None",
    type: "multiple_choice",
    choices: ["None", "31V", "18V", "7:1"],
    explanation: "Correct answer: None. Sources: T-44C systems.pdf p.7.",
    orderIndex: 39
  },
  {
    id: "sys-pri-040",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: The auxiliary battery is located in the avionics bay and provides [blank] power to the Avionics?",
    answer: "24 VDC",
    type: "multiple_choice",
    choices: ["24 VDC", "28VDC", "31V", "18V"],
    explanation: "Correct answer: 24 VDC. Sources: T-44C systems.pdf p.7.",
    orderIndex: 40
  },
  {
    id: "sys-pri-041",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: The engine fire extinguishers are activated by power from the [blank] Bus?",
    answer: "Hot Battery Bus",
    type: "multiple_choice",
    choices: ["Hot Battery Bus", "Right main Bus, generator control box", "Call for an APU to charge the battery", "No initial equipment loss, battery discharging"],
    explanation: "Correct answer: Hot Battery Bus. Sources: T-44C systems.pdf p.8.",
    orderIndex: 41
  },
  {
    id: "sys-pri-042",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: After shutting down the left engine you observe the battery ammeter indicating a 50 amp discharge (no other failures observed). This would indicate [blank]?",
    answer: "A Failure of the right current limiter",
    type: "multiple_choice",
    choices: ["A Failure of the right current limiter", "normal operation because the left generator control box failed when the engine shut", "right wing", "right main uplock"],
    explanation: "Correct answer: A Failure of the right current limiter. Sources: T-44C systems.pdf p.8.",
    orderIndex: 42
  },
  {
    id: "sys-pri-043",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: After levelling off at 20,000ft, you do the cruise checklist and notice the right fuel quantity gauge reading zero in the total and nacelle positions. There are no annunciator lights illuminated. A possible cause is [blank]?",
    answer: "the No.2 fuel (panel) bus circuit breaker has popped",
    type: "multiple_choice",
    choices: ["the No.2 fuel (panel) bus circuit breaker has popped", "a current limiter failure", "a generator failure", "a transfer pump failure"],
    explanation: "Correct answer: the No.2 fuel (panel) bus circuit breaker has popped. Sources: T-44C systems.pdf p.8.",
    orderIndex: 43
  },
  {
    id: "sys-pri-044",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: During the preflight inspection, you notice the main battery voltage is reading 21 volts. You should [blank]?",
    answer: "Call for an APU to start the left engine",
    type: "multiple_choice",
    choices: ["Call for an APU to start the left engine", "Call for an APU to start the right engine", "perform a battery start of the right and left engines", "performa a battery start of the left engine then an APU start of the right engine"],
    explanation: "Correct answer: Call for an APU to start the left engine. Sources: T-44C systems.pdf p.8.",
    orderIndex: 44
  },
  {
    id: "sys-pri-045",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: The right generator is failing internally and the output voltage is dropping. The unit that senses this under-voltage and disconnects the generator from the [blank] bus is called the [blank]?",
    answer: "Right main Bus, generator control box",
    type: "multiple_choice",
    choices: ["Right main Bus, generator control box", "Right Main, generator control box", "battery, generator control box", "Right main, DC-to-DC converter"],
    explanation: "Correct answer: Right main Bus, generator control box. Sources: T-44C systems.pdf p.9.",
    orderIndex: 45
  },
  {
    id: "sys-pri-046",
    deckId: "systems-review",
    question: "You and the copilot have acted quickly to reduce electrical loads following a dual generator failure. The battery is assumed to be fully charged and the battery ammeter is showing a 40?",
    answer: "60 minutes",
    type: "multiple_choice",
    choices: ["60 minutes", "be ITT limited at 790C for 5 minutes on takeoff and 765C in the climb", "5", "4"],
    explanation: "Correct answer: 60 minutes. Sources: T-44C systems.pdf p.9.",
    orderIndex: 46
  },
  {
    id: "sys-pri-047",
    deckId: "systems-review",
    question: "In the unlikely event of a dual generator failure and a depleted main battery, the auxiliary?",
    answer: "Com-1",
    type: "multiple_choice",
    choices: ["Com-1", "7:1", "15:1", "1 1/4 gpm, 500 pph"],
    explanation: "Correct answer: Com-1. Sources: T-44C systems.pdf p.9.",
    orderIndex: 47
  },
  {
    id: "sys-pri-048",
    deckId: "systems-review",
    question: "In a dual-generator failure with a depleted main battery, what can the auxiliary battery power?",
    answer: "RTU",
    type: "multiple_choice",
    choices: ["RTU", "31V", "18V", "7:1"],
    explanation: "Correct answer: RTU. Sources: T-44C systems.pdf p.9.",
    orderIndex: 48
  },
  {
    id: "sys-pri-049",
    deckId: "systems-review",
    question: "The RH GEN OUT light has illuminated. You notice that the copilots PFD has gone dark. The?",
    answer: "ESIS",
    type: "multiple_choice",
    choices: ["ESIS", "31V", "18V", "7:1"],
    explanation: "Correct answer: ESIS. Sources: T-44C systems.pdf p.9.",
    orderIndex: 49
  },
  {
    id: "sys-pri-050",
    deckId: "systems-review",
    question: "What are the four sources of DC power on the T-44C?",
    answer: "2. 28 V, 250 amp starter gen left",
    type: "multiple_choice",
    choices: ["2. 28 V, 250 amp starter gen left", "The left No.2 subpanel (feeder) circuit breaker may be reset once in flight", "left seat", "14ft 2.6in"],
    explanation: "Correct answer: 2. 28 V, 250 amp starter gen left. Sources: T-44C systems.pdf p.9.",
    orderIndex: 50
  },
  {
    id: "sys-pri-051",
    deckId: "systems-review",
    question: "What is the T-44C Systems value for Gen control box overvoltage protection at?",
    answer: "31V",
    type: "multiple_choice",
    choices: ["31V", "24 VDC", "28VDC", "18V"],
    explanation: "Correct answer: 31V. Sources: T-44C systems.pdf p.9.",
    orderIndex: 51
  },
  {
    id: "sys-pri-052",
    deckId: "systems-review",
    question: "What are the main purposes of the T-44C main battery?",
    answer: "2. power for start",
    type: "multiple_choice",
    choices: ["2. power for start", "Call for an APU to start the left engine", "14ft 2.6in", "power lever"],
    explanation: "Correct answer: 2. power for start. Sources: T-44C systems.pdf p.9.",
    orderIndex: 52
  },
  {
    id: "sys-pri-053",
    deckId: "systems-review",
    question: "Items dual powered by hot batt and fuel bus?",
    answer: "Boost pumps, firewall valves, crossfeed valve",
    type: "multiple_choice",
    choices: ["Boost pumps, firewall valves, crossfeed valve", "Crossfeed valve, boost pump, firewall valve", "pump and the crossfeed valve can be closed to identify the failed boost", "A boost pump failure; the crossfeed valve can be closed to identify the failed pump"],
    explanation: "Correct answer: Boost pumps, firewall valves, crossfeed valve. Sources: T-44C systems.pdf p.9.",
    orderIndex: 53
  },
  {
    id: "sys-pri-054",
    deckId: "systems-review",
    question: "How many amps is the current limiter slow-blow fuse?",
    answer: "325",
    type: "multiple_choice",
    choices: ["325", "5", "4", "30"],
    explanation: "Correct answer: 325. Sources: T-44C systems.pdf p.9.",
    orderIndex: 54
  },
  {
    id: "sys-pri-055",
    deckId: "systems-review",
    question: "Gen fail + opposite side current limiter?",
    answer: "No initial equipment loss, battery discharging",
    type: "multiple_choice",
    choices: ["No initial equipment loss, battery discharging", "Failed side equipment loss, no battery discharge", "No equipment is lost, but the generators cannot operate in parallel", "Hot Battery Bus"],
    explanation: "Correct answer: No initial equipment loss, battery discharging. Sources: T-44C systems.pdf p.9.",
    orderIndex: 55
  },
  {
    id: "sys-pri-056",
    deckId: "systems-review",
    question: "Gen fail + same side current limiter?",
    answer: "Failed side equipment loss, no battery discharge",
    type: "multiple_choice",
    choices: ["Failed side equipment loss, no battery discharge", "No initial equipment loss, battery discharging", "No equipment is lost, but the generators cannot operate in parallel", "Hot Battery Bus"],
    explanation: "Correct answer: Failed side equipment loss, no battery discharge. Sources: T-44C systems.pdf p.9.",
    orderIndex: 56
  },
  {
    id: "sys-pri-057",
    deckId: "systems-review",
    question: "What is the T-44C Systems value for Avionics master switch fail?",
    answer: "pull master power CB",
    type: "multiple_choice",
    choices: ["pull master power CB", "power lever", "Armed, both power levers above 90%", "Inability to achieve high power settings"],
    explanation: "Correct answer: pull master power CB. Sources: T-44C systems.pdf p.9.",
    orderIndex: 57
  },
  {
    id: "sys-pri-058",
    deckId: "systems-review",
    question: "What type of engine is installed on the T-44C?",
    answer: "PT6A- 37B",
    type: "multiple_choice",
    choices: ["PT6A- 37B", "5", "4", "30"],
    explanation: "Correct answer: PT6A- 37B. Sources: T-44C systems.pdf p.9.",
    orderIndex: 58
  },
  {
    id: "sys-pri-059",
    deckId: "systems-review",
    question: "What is the T-44C engine compression ratio?",
    answer: "7:1",
    type: "multiple_choice",
    choices: ["7:1", "15:1", "Com-1", "4.7 PSID relief"],
    explanation: "Correct answer: 7:1. Sources: T-44C systems.pdf p.10.",
    orderIndex: 59
  },
  {
    id: "sys-pri-060",
    deckId: "systems-review",
    question: "What percent of engine air is used for combustion, and what is the remaining air used for?",
    answer: "25, 75, cooling",
    type: "multiple_choice",
    choices: ["25, 75, cooling", "62-75% N1", "5", "4"],
    explanation: "Correct answer: 25, 75, cooling. Sources: T-44C systems.pdf p.10.",
    orderIndex: 60
  },
  {
    id: "sys-pri-061",
    deckId: "systems-review",
    question: "What is the reduction gearbox ratio?",
    answer: "15:1",
    type: "multiple_choice",
    choices: ["15:1", "15", "7:1", "Com-1"],
    explanation: "Correct answer: 15:1. Sources: T-44C systems.pdf p.10.",
    orderIndex: 61
  },
  {
    id: "sys-pri-062",
    deckId: "systems-review",
    question: "33,000 and 28,500 rpm turbine reduces to?",
    answer: "2200, 1900 rpm prop",
    type: "multiple_choice",
    choices: ["2200, 1900 rpm prop", "1900-2100 rpm", "2420 RPM", "<800 rpm"],
    explanation: "Correct answer: 2200, 1900 rpm prop. Sources: T-44C systems.pdf p.10.",
    orderIndex: 62
  },
  {
    id: "sys-pri-063",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: Oil to fuel heater valves begin to close at [blank] and fully close at [blank]?",
    answer: "70, 90 F",
    type: "multiple_choice",
    choices: ["70, 90 F", "95 deg F", "90% N1 switch", "Armed, both power levers above 90%"],
    explanation: "Correct answer: 70, 90 F. Sources: T-44C systems.pdf p.10.",
    orderIndex: 63
  },
  {
    id: "sys-pri-064",
    deckId: "systems-review",
    question: "What blade angle corresponds to flight idle?",
    answer: "15 deg",
    type: "multiple_choice",
    choices: ["15 deg", "blade angle 15 to -5 deg", "15", "15:1"],
    explanation: "Correct answer: 15 deg. Sources: T-44C systems.pdf p.10.",
    orderIndex: 64
  },
  {
    id: "sys-pri-065",
    deckId: "systems-review",
    question: "What blade-angle range defines reverse?",
    answer: "5 to -11 deg",
    type: "multiple_choice",
    choices: ["5 to -11 deg", "5 to -11 degrees", "blade angle 15 to -5 deg", "dead prop windmilling, live engine takeoff power, 5 deg bank angle into"],
    explanation: "Correct answer: 5 to -11 deg. Sources: T-44C systems.pdf p.10.",
    orderIndex: 65
  },
  {
    id: "sys-pri-066",
    deckId: "systems-review",
    question: "What does each fire extinguisher contain?",
    answer: "2.5 lbs of Halon 1211",
    type: "multiple_choice",
    choices: ["2.5 lbs of Halon 1211", "5", "5 Quarts", "14ft 2.6in"],
    explanation: "Correct answer: 2.5 lbs of Halon 1211. Sources: T-44C systems.pdf p.10.",
    orderIndex: 66
  },
  {
    id: "sys-pri-067",
    deckId: "systems-review",
    question: "If you lose all electrical what will remain?",
    answer: "Wet compass and turn indicator",
    type: "multiple_choice",
    choices: ["Wet compass and turn indicator", "operate the rate gyro for the turn needle", "turn electric heat to GRND MAX and observe a generator load increase", "drops below 410 +/- 50 it will turn off autofeather for opposite engine"],
    explanation: "Correct answer: Wet compass and turn indicator. Sources: T-44C systems.pdf p.10.",
    orderIndex: 67
  },
  {
    id: "sys-pri-068",
    deckId: "systems-review",
    question: "At what N1 range does the compressor bleed valve operate?",
    answer: "62-75% N1",
    type: "multiple_choice",
    choices: ["62-75% N1", "N1", "79% N1", "90% N1 switch"],
    explanation: "Correct answer: 62-75% N1. Sources: T-44C systems.pdf p.10.",
    orderIndex: 68
  },
  {
    id: "sys-pri-069",
    deckId: "systems-review",
    question: "A compressive bleed valve stuck open will cause?",
    answer: "Inability to achieve high power settings",
    type: "multiple_choice",
    choices: ["Inability to achieve high power settings", "power lever", "pull master power CB", "Armed, both power levers above 90%"],
    explanation: "Correct answer: Inability to achieve high power settings. Sources: T-44C systems.pdf p.10.",
    orderIndex: 69
  },
  {
    id: "sys-pri-070",
    deckId: "systems-review",
    question: "What is the T-44C Systems value for The power lever is connected to?",
    answer: "Cam box- 11inch rod +beta linkage- FCU",
    type: "multiple_choice",
    choices: ["Cam box- 11inch rod +beta linkage- FCU", "Propeller Linkage Failure", "Right main Bus, generator control box", "5"],
    explanation: "Correct answer: Cam box- 11inch rod +beta linkage- FCU. Sources: T-44C systems.pdf p.10.",
    orderIndex: 70
  },
  {
    id: "sys-pri-071",
    deckId: "systems-review",
    question: "What is the prop lever connected to?",
    answer: "Primary prop governor",
    type: "multiple_choice",
    choices: ["Primary prop governor", "Primary governor", "Overspeed Governor", "2200, 1900 rpm prop"],
    explanation: "Correct answer: Primary prop governor. Sources: T-44C systems.pdf p.10.",
    orderIndex: 71
  },
  {
    id: "sys-pri-072",
    deckId: "systems-review",
    question: "What is the condition lever connected to?",
    answer: "starter control unit",
    type: "multiple_choice",
    choices: ["starter control unit", "engine start control unit", "Fuel control heat warms the fuel just prior to the fuel control unit", "Right main Bus, generator control box"],
    explanation: "Correct answer: starter control unit. Sources: T-44C systems.pdf p.10.",
    orderIndex: 72
  },
  {
    id: "sys-pri-073",
    deckId: "systems-review",
    question: "What does the condition lever do?",
    answer: "Cutoff fuel supply and control idle speeds",
    type: "multiple_choice",
    choices: ["Cutoff fuel supply and control idle speeds", "Fuel control heat warms the fuel just prior to the fuel control unit", "starter control unit", "engine start control unit"],
    explanation: "Correct answer: Cutoff fuel supply and control idle speeds. Sources: T-44C systems.pdf p.10.",
    orderIndex: 73
  },
  {
    id: "sys-pri-074",
    deckId: "systems-review",
    question: "What is considered a feathered prop?",
    answer: "<800 rpm",
    type: "multiple_choice",
    choices: ["<800 rpm", "2420 RPM", "2332 rpm", "1900-2100 rpm"],
    explanation: "Correct answer: <800 rpm. Sources: T-44C systems.pdf p.10.",
    orderIndex: 74
  },
  {
    id: "sys-pri-075",
    deckId: "systems-review",
    question: "What is the T-44C Systems value for Crossfeed set up Feeding boost?",
    answer: "pump and transfer on + crossfeed on. Receiving tank boost pump off",
    type: "multiple_choice",
    choices: ["pump and transfer on + crossfeed on. Receiving tank boost pump off", "feeding side boost pump on, receiving side boost pump off", "Right engine's boost pump is off and the crossfeed is open", "Crossfeed valve, boost pump, firewall valve"],
    explanation: "Correct answer: pump and transfer on + crossfeed on. Receiving tank boost pump off. Sources: T-44C systems.pdf p.10.",
    orderIndex: 75
  },
  {
    id: "sys-pri-076",
    deckId: "systems-review",
    question: "What is the T-44C Systems value for Gear up, flaps up,?",
    answer: "dead prop windmilling, live engine takeoff power, 5 deg bank angle into",
    type: "multiple_choice",
    choices: ["dead prop windmilling, live engine takeoff power, 5 deg bank angle into", "blade angle 15 to -5 deg", "5 to -11 deg", "You may not be able to obtain takeoff power"],
    explanation: "Correct answer: dead prop windmilling, live engine takeoff power, 5 deg bank angle into. Sources: T-44C systems.pdf p.10.",
    orderIndex: 76
  },
  {
    id: "sys-pri-077",
    deckId: "systems-review",
    question: "Vmca conditions live engine NWS deg of turn?",
    answer: "12 L, 14 R, with brakes 48 deg",
    type: "multiple_choice",
    choices: ["12 L, 14 R, with brakes 48 deg", "15 deg", "14 qtz", "43 deg"],
    explanation: "Correct answer: 12 L, 14 R, with brakes 48 deg. Sources: T-44C systems.pdf p.10.",
    orderIndex: 77
  },
  {
    id: "sys-pri-078",
    deckId: "systems-review",
    question: "What switch position does the landing gear warning system use?",
    answer: "79% N1",
    type: "multiple_choice",
    choices: ["79% N1", "if both power levers are retarded below 79% N1", "will activate if both power levers are retarded below the 79% N1 position", "N1"],
    explanation: "Correct answer: 79% N1. Sources: T-44C systems.pdf p.10.",
    orderIndex: 78
  },
  {
    id: "sys-pri-079",
    deckId: "systems-review",
    question: "What prevents the landing gear from trying to extend when pulling 3 Gs in flight?",
    answer: "the jackscrews in each actuator",
    type: "multiple_choice",
    choices: ["the jackscrews in each actuator", "31V", "18V", "7:1"],
    explanation: "Correct answer: the jackscrews in each actuator. Sources: T-44C systems.pdf p.10.",
    orderIndex: 79
  },
  {
    id: "sys-pri-080",
    deckId: "systems-review",
    question: "What has priority over the cockpit electric heater to prevent high generator loading?",
    answer: "propeller de-ice",
    type: "multiple_choice",
    choices: ["propeller de-ice", "Propeller Linkage Failure", "control reverse propeller pitch and engine power when the aircraft is on deck", "31V"],
    explanation: "Correct answer: propeller de-ice. Sources: T-44C systems.pdf p.10.",
    orderIndex: 80
  },
  {
    id: "sys-pri-081",
    deckId: "systems-review",
    question: "What is the T-44C Systems value for Autoignition solenoid when the failed engine?",
    answer: "drops below 410 +/- 50 it will turn off autofeather for opposite engine",
    type: "multiple_choice",
    choices: ["drops below 410 +/- 50 it will turn off autofeather for opposite engine", "drops below 200 +/- 40 it will cause autofeather system to activate", "Call for an APU to start the left engine", "operate the rate gyro for the turn needle"],
    explanation: "Correct answer: drops below 410 +/- 50 it will turn off autofeather for opposite engine. Sources: T-44C systems.pdf p.10.",
    orderIndex: 81
  },
  {
    id: "sys-pri-082",
    deckId: "systems-review",
    question: "What is the T-44C Systems value for Autofeather solenoid When failed engine?",
    answer: "drops below 200 +/- 40 it will cause autofeather system to activate",
    type: "multiple_choice",
    choices: ["drops below 200 +/- 40 it will cause autofeather system to activate", "drops below 410 +/- 50 it will turn off autofeather for opposite engine", "will activate if both power levers are retarded below the 79% N1 position", "Deactivation of the autofeather system"],
    explanation: "Correct answer: drops below 200 +/- 40 it will cause autofeather system to activate. Sources: T-44C systems.pdf p.10.",
    orderIndex: 82
  },
  {
    id: "sys-pri-083",
    deckId: "systems-review",
    question: "Can you operate weather radar on deck?",
    answer: "yes",
    type: "multiple_choice",
    choices: ["yes", "31V", "18V", "7:1"],
    explanation: "Correct answer: yes. Sources: T-44C systems.pdf p.10.",
    orderIndex: 83
  },
  {
    id: "sys-pri-084",
    deckId: "systems-review",
    question: "A loadmeter reading of 0.4 would indicate an output current of?",
    answer: "100 amps",
    type: "multiple_choice",
    choices: ["100 amps", "250 amps", "325 amps", "42 amps"],
    explanation: "Correct answer: 100 amps. Sources: T-44C systems.pdf p.10.",
    orderIndex: 84
  },
  {
    id: "sys-pri-085",
    deckId: "systems-review",
    question: "What is the compressor speed at 100%?",
    answer: "37,500",
    type: "multiple_choice",
    choices: ["37,500", "1 1/4 gpm, 500 pph", "5", "4"],
    explanation: "Correct answer: 37,500. Sources: T-44C systems.pdf p.10.",
    orderIndex: 85
  },
  {
    id: "sys-pri-086",
    deckId: "systems-review",
    question: "When does the fuel collector pump return fuel to the nacelle tank when?",
    answer: "fuel drain collector is full and when electrical power is on",
    type: "multiple_choice",
    choices: ["fuel drain collector is full and when electrical power is on", "having to worry about power problems but you will get a fuel imbalance", "control reverse propeller pitch and engine power when the aircraft is on deck", "power lever"],
    explanation: "Correct answer: fuel drain collector is full and when electrical power is on. Sources: T-44C systems.pdf p.10.",
    orderIndex: 86
  },
  {
    id: "sys-pri-087",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: On takeoff out of Navy corpus you are normally [blank] limited. As you climb you become [blank]?",
    answer: "torque, ITT",
    type: "multiple_choice",
    choices: ["torque, ITT", "the ITT limit of 790 C before the torque limit", "decrease in torque, increase in ITT. Range 10-12%", "reach the ITT limit of 790 C before the torque limit"],
    explanation: "Correct answer: torque, ITT. Sources: T-44C systems.pdf p.10.",
    orderIndex: 87
  },
  {
    id: "sys-pri-088",
    deckId: "systems-review",
    question: "What propeller components drive the prop toward feather?",
    answer: "feathering spring and bladeshank counterweights",
    type: "multiple_choice",
    choices: ["feathering spring and bladeshank counterweights", "of both AUTOFEATHER ARMED lights but no prop feathering", "31V", "18V"],
    explanation: "Correct answer: feathering spring and bladeshank counterweights. Sources: T-44C systems.pdf p.11.",
    orderIndex: 88
  },
  {
    id: "sys-pri-089",
    deckId: "systems-review",
    question: "What RPM range does the prop governor test reset to?",
    answer: "1900-2100 rpm",
    type: "multiple_choice",
    choices: ["1900-2100 rpm", "2200, 1900 rpm prop", "2420 RPM", "<800 rpm"],
    explanation: "Correct answer: 1900-2100 rpm. Sources: T-44C systems.pdf p.11.",
    orderIndex: 89
  },
  {
    id: "sys-pri-090",
    deckId: "systems-review",
    question: "At what RPM does the fuel topping governor activate?",
    answer: "2332 rpm",
    type: "multiple_choice",
    choices: ["2332 rpm", "2420 RPM", "<800 rpm", "1900-2100 rpm"],
    explanation: "Correct answer: 2332 rpm. Sources: T-44C systems.pdf p.11.",
    orderIndex: 90
  },
  {
    id: "sys-pri-091",
    deckId: "systems-review",
    question: "What RPM limit does the overspeed governor maintain?",
    answer: "2288 +/- 40",
    type: "multiple_choice",
    choices: ["2288 +/- 40", "drops below 200 +/- 40 it will cause autofeather system to activate", "5", "4"],
    explanation: "Correct answer: 2288 +/- 40. Sources: T-44C systems.pdf p.11.",
    orderIndex: 91
  },
  {
    id: "sys-pri-092",
    deckId: "systems-review",
    question: "Autofeather test allows what switch to be bypassed?",
    answer: "90% N1 switch",
    type: "multiple_choice",
    choices: ["90% N1 switch", "N1", "79% N1", "70, 90 F"],
    explanation: "Correct answer: 90% N1 switch. Sources: T-44C systems.pdf p.11.",
    orderIndex: 92
  },
  {
    id: "sys-pri-093",
    deckId: "systems-review",
    question: "The prop synchrophaser will recenter when?",
    answer: "When prop sync switch is moved to off",
    type: "multiple_choice",
    choices: ["When prop sync switch is moved to off", "PROP SYNC switch; right main uplock switch", "Prop Sync, Right Main Uplock", "90% N1 switch"],
    explanation: "Correct answer: When prop sync switch is moved to off. Sources: T-44C systems.pdf p.11.",
    orderIndex: 93
  },
  {
    id: "sys-pri-094",
    deckId: "systems-review",
    question: "What is the T-44C Systems value for 3 unique items on overspeed governor?",
    answer: "test solenoid, auto feather solenoid, synchrophaser",
    type: "multiple_choice",
    choices: ["test solenoid, auto feather solenoid, synchrophaser", "will only feather if the prop lever is brought to the feather position", "Feather springs and blade shank counter weights, set 1900RPM after takeoff", "31V"],
    explanation: "Correct answer: test solenoid, auto feather solenoid, synchrophaser. Sources: T-44C systems.pdf p.11.",
    orderIndex: 94
  },
  {
    id: "sys-pri-095",
    deckId: "systems-review",
    question: "What is the T-44C oil system capacity?",
    answer: "14 qtz",
    type: "multiple_choice",
    choices: ["14 qtz", "14 Quarts", "9 qtz, 5 measurable", "14 Quarts, 5 Quarts measurable"],
    explanation: "Correct answer: 14 qtz. Sources: T-44C systems.pdf p.11.",
    orderIndex: 95
  },
  {
    id: "sys-pri-096",
    deckId: "systems-review",
    question: "What is the T-44C oil tank capacity?",
    answer: "9 qtz, 5 measurable",
    type: "multiple_choice",
    choices: ["9 qtz, 5 measurable", "14 Quarts, 5 Quarts measurable", "5", "14 qtz"],
    explanation: "Correct answer: 9 qtz, 5 measurable. Sources: T-44C systems.pdf p.11.",
    orderIndex: 96
  },
  {
    id: "sys-pri-097",
    deckId: "systems-review",
    question: "Which float switches will de-energize the transfer pump?",
    answer: "51 and 59 gallon",
    type: "multiple_choice",
    choices: ["51 and 59 gallon", "5", "4", "30"],
    explanation: "Correct answer: 51 and 59 gallon. Sources: T-44C systems.pdf p.11.",
    orderIndex: 97
  },
  {
    id: "sys-pri-098",
    deckId: "systems-review",
    question: "What does the transfer pump do?",
    answer: "Transfer fuel from the center tank to the nacelle tank",
    type: "multiple_choice",
    choices: ["Transfer fuel from the center tank to the nacelle tank", "All of the right wing fuel has been transferred to the right nacelle tank", "NO FUEL TRANSFER annunciator light", "from the wing tank on one side to the engine on the other side"],
    explanation: "Correct answer: Transfer fuel from the center tank to the nacelle tank. Sources: T-44C systems.pdf p.11.",
    orderIndex: 98
  },
  {
    id: "sys-pri-099",
    deckId: "systems-review",
    question: "What does Crossfeed function do? Feed fuel?",
    answer: "from the wing tank on one side to the engine on the other side",
    type: "multiple_choice",
    choices: ["from the wing tank on one side to the engine on the other side", "Transfer fuel from the center tank to the nacelle tank", "feeding side boost pump on, receiving side boost pump off", "pump and transfer on + crossfeed on. Receiving tank boost pump off"],
    explanation: "Correct answer: from the wing tank on one side to the engine on the other side. Sources: T-44C systems.pdf p.11.",
    orderIndex: 99
  },
  {
    id: "sys-pri-100",
    deckId: "systems-review",
    question: "What is the transfer pump rate?",
    answer: "1 1/4 gpm, 500 pph",
    type: "multiple_choice",
    choices: ["1 1/4 gpm, 500 pph", "4", "7:1", "15:1"],
    explanation: "Correct answer: 1 1/4 gpm, 500 pph. Sources: T-44C systems.pdf p.11.",
    orderIndex: 100
  },
  {
    id: "sys-pri-101",
    deckId: "systems-review",
    question: "How many fuel drains each wing?",
    answer: "5",
    type: "multiple_choice",
    choices: ["5", "5 Quarts", "5 to -11 deg", "5 to -11 degrees"],
    explanation: "Correct answer: 5. Sources: T-44C systems.pdf p.11.",
    orderIndex: 101
  },
  {
    id: "sys-pri-102",
    deckId: "systems-review",
    question: "What pressure does the boost pump provide?",
    answer: "30",
    type: "multiple_choice",
    choices: ["30", "5", "4", "15"],
    explanation: "Correct answer: 30. Sources: T-44C systems.pdf p.11.",
    orderIndex: 102
  },
  {
    id: "sys-pri-103",
    deckId: "systems-review",
    question: "If transfer pump circuit breaker pops what light will illuminate?",
    answer: "none",
    type: "multiple_choice",
    choices: ["none", "31V", "18V", "7:1"],
    explanation: "Correct answer: none. Sources: T-44C systems.pdf p.11.",
    orderIndex: 103
  },
  {
    id: "sys-pri-104",
    deckId: "systems-review",
    question: "What items on left fuel bus are available if fuel panel CB pops?",
    answer: "Crossfeed valve, boost pump, firewall valve",
    type: "multiple_choice",
    choices: ["Crossfeed valve, boost pump, firewall valve", "Boost pumps, firewall valves, crossfeed valve", "pump and the crossfeed valve can be closed to identify the failed boost", "A boost pump failure; the crossfeed valve can be closed to identify the failed pump"],
    explanation: "Correct answer: Crossfeed valve, boost pump, firewall valve. Sources: T-44C systems.pdf p.11.",
    orderIndex: 104
  },
  {
    id: "sys-pri-105",
    deckId: "systems-review",
    question: "What switch is only on copilot yoke?",
    answer: "Go around switch",
    type: "multiple_choice",
    choices: ["Go around switch", "90% N1 switch", "right squat switch", "When prop sync switch is moved to off"],
    explanation: "Correct answer: Go around switch. Sources: T-44C systems.pdf p.11.",
    orderIndex: 105
  },
  {
    id: "sys-pri-106",
    deckId: "systems-review",
    question: "Where is pilots go-around around switch?",
    answer: "power lever",
    type: "multiple_choice",
    choices: ["power lever", "Advance the power lever farther forward than normal", "pull master power CB", "Armed, both power levers above 90%"],
    explanation: "Correct answer: power lever. Sources: T-44C systems.pdf p.11.",
    orderIndex: 106
  },
  {
    id: "sys-pri-107",
    deckId: "systems-review",
    question: "How many degrees of aileron trim-tab travel are available?",
    answer: "15",
    type: "multiple_choice",
    choices: ["15", "15:1", "15 deg", "15,500ft"],
    explanation: "Correct answer: 15. Sources: T-44C systems.pdf p.11.",
    orderIndex: 107
  },
  {
    id: "sys-pri-108",
    deckId: "systems-review",
    question: "In the event both electric trim switches are activated which takes priority?",
    answer: "left seat",
    type: "multiple_choice",
    choices: ["left seat", "left seat brake pedals", "can only be set with the left seat brake pedals", "Left; 6 seconds"],
    explanation: "Correct answer: left seat. Sources: T-44C systems.pdf p.11.",
    orderIndex: 108
  },
  {
    id: "sys-pri-109",
    deckId: "systems-review",
    question: "What flap setting is used for approach flaps?",
    answer: "35%",
    type: "multiple_choice",
    choices: ["35%", "5", "4", "30"],
    explanation: "Correct answer: 35%. Sources: T-44C systems.pdf p.11.",
    orderIndex: 109
  },
  {
    id: "sys-pri-110",
    deckId: "systems-review",
    question: "What prevents overtravel of the flaps?",
    answer: "Dynamic braking and limit switches",
    type: "multiple_choice",
    choices: ["Dynamic braking and limit switches", "Limit switches", "the ITT limit of 790 C before the torque limit", "reach the ITT limit of 790 C before the torque limit"],
    explanation: "Correct answer: Dynamic braking and limit switches. Sources: T-44C systems.pdf p.11.",
    orderIndex: 110
  },
  {
    id: "sys-pri-111",
    deckId: "systems-review",
    question: "What is the T-44C Systems value for Right squat switch (FORTLESS)?",
    answer: "T- Transponder mode c standby",
    type: "multiple_choice",
    choices: ["T- Transponder mode c standby", "925 C", "1090 C", "10 to 99 C"],
    explanation: "Correct answer: T- Transponder mode c standby. Sources: T-44C systems.pdf p.11.",
    orderIndex: 111
  },
  {
    id: "sys-pri-112",
    deckId: "systems-review",
    question: "What is the T-44C Systems value for Left squat switch (LEAP)?",
    answer: "E- electric heater in grnd max",
    type: "multiple_choice",
    choices: ["E- electric heater in grnd max", "turn electric heat to GRND MAX and observe a generator load increase", "turn on the electric heat to \"GRND MAX\" and observe a generator load increase", "GRD MAX- gen voltage"],
    explanation: "Correct answer: E- electric heater in grnd max. Sources: T-44C systems.pdf p.11.",
    orderIndex: 112
  },
  {
    id: "sys-pri-113",
    deckId: "systems-review",
    question: "What is the recommended manual landing gear extension speed?",
    answer: "120 kias",
    type: "multiple_choice",
    choices: ["120 kias", "91 KIAS", "102 KIAS", "145 KIAS"],
    explanation: "Correct answer: 120 kias. Sources: T-44C systems.pdf p.11.",
    orderIndex: 113
  },
  {
    id: "sys-pri-114",
    deckId: "systems-review",
    question: "Which switch prevents landing gear retraction on the ground?",
    answer: "Right squat switch",
    type: "multiple_choice",
    choices: ["Right squat switch", "PROP SYNC switch; right main uplock switch", "right wing", "90% N1 switch"],
    explanation: "Correct answer: Right squat switch. Sources: T-44C systems.pdf p.11.",
    orderIndex: 114
  },
  {
    id: "sys-pri-115",
    deckId: "systems-review",
    question: "If the PROP SYNC light illuminates when prop sync switch is placed to ON which landing gear?",
    answer: "right main uplock",
    type: "multiple_choice",
    choices: ["right main uplock", "Prop Sync, Right Main Uplock", "PROP SYNC switch; right main uplock switch", "Right main Bus, generator control box"],
    explanation: "Correct answer: right main uplock. Sources: T-44C systems.pdf p.12.",
    orderIndex: 115
  },
  {
    id: "sys-pri-116",
    deckId: "systems-review",
    question: "How many heating elements operate with electric heat in NORM?",
    answer: "4",
    type: "multiple_choice",
    choices: ["4", "4.7 PSID relief", "1 1/4 gpm, 500 pph", "5"],
    explanation: "Correct answer: 4. Sources: T-44C systems.pdf p.12.",
    orderIndex: 116
  },
  {
    id: "sys-pri-117",
    deckId: "systems-review",
    question: "What automatically turns off the electric heater?",
    answer: "windshield heat",
    type: "multiple_choice",
    choices: ["windshield heat", "deice, windshield wipers, air conditioner, electric heat, vent blower", "windshield deice, windshield wipers, air conditioner, electric heat, vent blower", "Pitot Heat"],
    explanation: "Correct answer: windshield heat. Sources: T-44C systems.pdf p.12.",
    orderIndex: 117
  },
  {
    id: "sys-pri-118",
    deckId: "systems-review",
    question: "Which valve keeps cabin pressure from exceeding 4.9 PSID?",
    answer: "safety valve",
    type: "multiple_choice",
    choices: ["safety valve", "fume elimination; opens the safety valve and ram air door", "fume elimination, open the safety valve and the ram air door to allow airflow", "outflow valve"],
    explanation: "Correct answer: safety valve. Sources: T-44C systems.pdf p.12.",
    orderIndex: 118
  },
  {
    id: "sys-pri-119",
    deckId: "systems-review",
    question: "What cabin climb/descent rate range is controlled by the rate knob?",
    answer: "50 to 2000fpm",
    type: "multiple_choice",
    choices: ["50 to 2000fpm", "500 fpm", "700 fpm", "800 fpm"],
    explanation: "Correct answer: 50 to 2000fpm. Sources: T-44C systems.pdf p.12.",
    orderIndex: 119
  },
  {
    id: "sys-pri-120",
    deckId: "systems-review",
    question: "True or false: With the cabin temp mode in auto moving the manual cabin temp Inr/dec switch will have?",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: T-44C systems.pdf p.12.",
    orderIndex: 120
  },
  {
    id: "sys-pri-121",
    deckId: "systems-review",
    question: "Where is the air used to pressurize the main cabin taken from?",
    answer: "the compressor section and ambient air from the engine compartment",
    type: "multiple_choice",
    choices: ["the compressor section and ambient air from the engine compartment", "from the wing tank on one side to the engine on the other side", "engine start control unit", "compressor progressive bleed valve"],
    explanation: "Correct answer: the compressor section and ambient air from the engine compartment. Sources: T-44C systems.pdf p.12.",
    orderIndex: 121
  },
  {
    id: "sys-pri-122",
    deckId: "systems-review",
    question: "What type of valve are the safety and outflow?",
    answer: "negative relief",
    type: "multiple_choice",
    choices: ["negative relief", "Negative pressure relief so that atmospheric pressure does not exceed cabin pressure", "4.7 PSID relief", "a relief tube and non-flushing lavatory (toilet) are located aft of the main entrance"],
    explanation: "Correct answer: negative relief. Sources: T-44C systems.pdf p.12.",
    orderIndex: 122
  },
  {
    id: "sys-pri-123",
    deckId: "systems-review",
    question: "What completes this T-44C Systems statement: To avoid excessive pressure burp after takeoff, the [blank] landing gear squat switch opens to remove electrical power from the preset and safety valve solenoid and actuates a time delay?",
    answer: "Left; 6 seconds",
    type: "multiple_choice",
    choices: ["Left; 6 seconds", "left seat", "925C, 10 seconds", "387.6 US Gallons"],
    explanation: "Correct answer: Left; 6 seconds. Sources: T-44C systems.pdf p.12.",
    orderIndex: 123
  },
  {
    id: "sys-pri-124",
    deckId: "systems-review",
    question: "What engine indications will you notice when the ice vanes are extended in flight?",
    answer: "decrease in torque, increase in ITT. Range 10-12%",
    type: "multiple_choice",
    choices: ["decrease in torque, increase in ITT. Range 10-12%", "Cause a slight decrease in torque and slight increase in ITT", "torque, ITT", "the ITT limit of 790 C before the torque limit"],
    explanation: "Correct answer: decrease in torque, increase in ITT. Range 10-12%. Sources: T-44C systems.pdf p.12.",
    orderIndex: 124
  },
  {
    id: "sys-pri-125",
    deckId: "systems-review",
    question: "With a boost pump failed, what is the effect of flying with the crossfeed valve open?",
    answer: "having to worry about power problems but you will get a fuel imbalance",
    type: "multiple_choice",
    choices: ["having to worry about power problems but you will get a fuel imbalance", "You may not be able to obtain takeoff power", "fuel drain collector is full and when electrical power is on", "will activate if both power levers are retarded below the 79% N1 position"],
    explanation: "Correct answer: having to worry about power problems but you will get a fuel imbalance. Sources: T-44C systems.pdf p.12.",
    orderIndex: 125
  },
  {
    id: "sys-pri-126",
    deckId: "systems-review",
    question: "What is the T-44C length?",
    answer: "35ft 6in",
    type: "multiple_choice",
    choices: ["35ft 6in", "14ft 2.6in", "50ft 2.9 in", "20 kts"],
    explanation: "Correct answer: 35ft 6in. Sources: T-44C systems.pdf p.1.",
    orderIndex: 126
  },
  {
    id: "sys-pri-127",
    deckId: "systems-review",
    question: "What is the T-44C height?",
    answer: "14ft 2.6in",
    type: "multiple_choice",
    choices: ["14ft 2.6in", "35ft 6in", "50ft 2.9 in", "20 kts"],
    explanation: "Correct answer: 14ft 2.6in. Sources: T-44C systems.pdf p.1.",
    orderIndex: 127
  },
  {
    id: "sys-pri-128",
    deckId: "systems-review",
    question: "What is the T-44C wingspan?",
    answer: "50ft 2.9 in",
    type: "multiple_choice",
    choices: ["50ft 2.9 in", "35ft 6in", "14ft 2.6in", "20 kts"],
    explanation: "Correct answer: 50ft 2.9 in. Sources: T-44C systems.pdf p.1.",
    orderIndex: 128
  },
  {
    id: "sys-pri-129",
    deckId: "systems-review",
    question: "What type of landings are required in the T-44C?",
    answer: "flared",
    type: "multiple_choice",
    choices: ["flared", "non-flared", "power-off", "touch-and-go only"],
    explanation: "Correct answer: flared. Sources: T-44C systems.pdf p.1.",
    orderIndex: 129
  },
  {
    id: "sys-pri-130",
    deckId: "systems-review",
    question: "What is the maximum T-44C sink rate at touchdown?",
    answer: "600fpm",
    type: "multiple_choice",
    choices: ["600fpm", "500fpm", "700fpm", "800fpm"],
    explanation: "Correct answer: 600fpm. Sources: T-44C systems.pdf p.1.",
    orderIndex: 130
  },
  {
    id: "sys-pri-131",
    deckId: "systems-review",
    question: "What is the maximum ramp weight of the T-44C?",
    answer: "9710lbs",
    type: "multiple_choice",
    choices: ["9710lbs", "9650lbs", "9168lbs", "9900lbs"],
    explanation: "Correct answer: 9710lbs. Sources: T-44C systems.pdf p.1.",
    orderIndex: 131
  },
  {
    id: "sys-pri-132",
    deckId: "systems-review",
    question: "What is the maximum takeoff weight of the T-44C?",
    answer: "9650lbs",
    type: "multiple_choice",
    choices: ["9650lbs", "9710lbs", "9168lbs", "9900lbs"],
    explanation: "Correct answer: 9650lbs. Sources: T-44C systems.pdf p.1.",
    orderIndex: 132
  },
  {
    id: "sys-pri-133",
    deckId: "systems-review",
    question: "What is the maximum landing weight of the T-44C?",
    answer: "9168lbs",
    type: "multiple_choice",
    choices: ["9168lbs", "9710lbs", "9650lbs", "9900lbs"],
    explanation: "Correct answer: 9168lbs. Sources: T-44C systems.pdf p.1.",
    orderIndex: 133
  },
  {
    id: "sys-pri-134",
    deckId: "systems-review",
    question: "What is T-44C Vmo below 15,500 ft MSL?",
    answer: "227KIAS",
    type: "multiple_choice",
    choices: ["227KIAS", "220KIAS", "145KIAS", "110KIAS"],
    explanation: "Correct answer: 227KIAS. Sources: T-44C systems.pdf p.1.",
    orderIndex: 134
  },
  {
    id: "sys-pri-135",
    deckId: "systems-review",
    question: "Above what altitude does T-44C Vmo begin decreasing?",
    answer: "15,500ft",
    type: "multiple_choice",
    choices: ["15,500ft", "13,000ft", "18,500ft", "31,000ft"],
    explanation: "Correct answer: 15,500ft. Sources: T-44C systems.pdf p.1.",
    orderIndex: 135
  },
  {
    id: "sys-pri-136",
    deckId: "systems-review",
    question: "How much does T-44C Vmo decrease per 1,000 ft above 15,500 ft MSL?",
    answer: "4KIAS",
    type: "multiple_choice",
    choices: ["4KIAS", "5KIAS", "10KIAS", "20KIAS"],
    explanation: "Correct answer: 4KIAS. Sources: T-44C systems.pdf p.1.",
    orderIndex: 136
  },
  {
    id: "sys-pri-137",
    deckId: "systems-review",
    question: "If the compressor progressive bleed valve fails to close completely, what may happen during takeoff?",
    answer: "You may not be able to obtain takeoff power",
    type: "multiple_choice",
    choices: ["You may not be able to obtain takeoff power", "The engine will immediately flame out", "The propeller will feather automatically", "The boost pump will fail"],
    explanation: "Correct answer: You may not be able to obtain takeoff power. Sources: T-44C systems.pdf p.1.",
    orderIndex: 137
  },
  {
    id: "sys-pri-138",
    deckId: "systems-review",
    question: "If the compressor progressive bleed valve fails to close completely, what may be required for cruise power?",
    answer: "Advance the power lever farther forward than normal",
    type: "multiple_choice",
    choices: ["Advance the power lever farther forward than normal", "Retard the condition lever to low idle", "Open the crossfeed valve", "Turn the prop sync switch off"],
    explanation: "Correct answer: Advance the power lever farther forward than normal. Sources: T-44C systems.pdf p.1.",
    orderIndex: 138
  },
  {
    id: "sys-pri-139",
    deckId: "systems-review",
    question: "What is the maximum ITT allowed on start?",
    answer: "1090 C",
    type: "multiple_choice",
    choices: ["1090 C", "925 C", "790 C", "765 C"],
    explanation: "Correct answer: 1090 C. Sources: T-44C systems.pdf p.1.",
    orderIndex: 139
  },
  {
    id: "sys-pri-140",
    deckId: "systems-review",
    question: "During start, when should the condition lever be moved to FUEL CUTOFF for rising ITT?",
    answer: "925 C",
    type: "multiple_choice",
    choices: ["925 C", "1090 C", "790 C", "765 C"],
    explanation: "Correct answer: 925 C. Sources: T-44C systems.pdf p.1.",
    orderIndex: 140
  },
  {
    id: "sys-pri-141",
    deckId: "systems-review",
    question: "What prevents compressor stalls at low N1 speeds?",
    answer: "Compressor progressive bleed valve",
    type: "multiple_choice",
    choices: ["Compressor progressive bleed valve", "Electrically controlled bleed air valve", "Flow control valve", "Fuel control heat"],
    explanation: "Correct answer: Compressor progressive bleed valve. Sources: T-44C systems.pdf p.1.",
    orderIndex: 141
  },
  {
    id: "sys-pri-142",
    deckId: "systems-review",
    question: "What is the maximum takeoff torque at 2200 RPM on a standard day at sea level?",
    answer: "1315 ft-lbs",
    type: "multiple_choice",
    choices: ["1315 ft-lbs", "1520 ft-lbs", "2500 ft-lbs", "790 ft-lbs"],
    explanation: "Correct answer: 1315 ft-lbs. Sources: T-44C systems.pdf p.1.",
    orderIndex: 142
  },
  {
    id: "sys-pri-143",
    deckId: "systems-review",
    question: "What is the maximum takeoff torque at 1900 RPM on a standard day at sea level?",
    answer: "1520 ft-lbs",
    type: "multiple_choice",
    choices: ["1520 ft-lbs", "1315 ft-lbs", "2500 ft-lbs", "790 ft-lbs"],
    explanation: "Correct answer: 1520 ft-lbs. Sources: T-44C systems.pdf p.1.",
    orderIndex: 143
  },
  {
    id: "sys-pri-144",
    deckId: "systems-review",
    question: "What is each engine oil system's total capacity?",
    answer: "14 Quarts",
    type: "multiple_choice",
    choices: ["14 Quarts", "9 quarts", "5 Quarts", "20 quarts"],
    explanation: "Correct answer: 14 Quarts. Sources: T-44C systems.pdf p.1.",
    orderIndex: 144
  },
  {
    id: "sys-pri-145",
    deckId: "systems-review",
    question: "How much oil in the tank is measurable by the dipstick?",
    answer: "5 Quarts",
    type: "multiple_choice",
    choices: ["5 Quarts", "14 Quarts", "9 quarts", "20 quarts"],
    explanation: "Correct answer: 5 Quarts. Sources: T-44C systems.pdf p.1.",
    orderIndex: 145
  },
  {
    id: "sys-pri-146",
    deckId: "systems-review",
    question: "What does power lever movement in the flight (alpha) range control?",
    answer: "N1",
    type: "multiple_choice",
    choices: ["N1", "propeller blade angle", "fuel cutoff only", "starter-generator output"],
    explanation: "Correct answer: N1. Sources: T-44C systems.pdf p.2.",
    orderIndex: 146
  },
  {
    id: "sys-pri-147",
    deckId: "systems-review",
    question: "What does power lever movement in the beta range control?",
    answer: "prop pitch (blade angle)",
    type: "multiple_choice",
    choices: ["prop pitch (blade angle)", "N1", "fuel cutoff only", "starter-generator output"],
    explanation: "Correct answer: prop pitch (blade angle). Sources: T-44C systems.pdf p.2.",
    orderIndex: 147
  },
  {
    id: "sys-pri-148",
    deckId: "systems-review",
    question: "On a very hot day at El Paso, what limit will you probably reach first on takeoff?",
    answer: "the ITT limit of 790 C before the torque limit",
    type: "multiple_choice",
    choices: ["the ITT limit of 790 C before the torque limit", "the torque limit of 1315 ft-lb before the ITT limit", "the ITT limit of 790 deg F before the torque limit", "the torque limiter due to high density altitude"],
    explanation: "Correct answer: the ITT limit of 790 C before the torque limit. Sources: T-44C systems.pdf p.2.",
    orderIndex: 148
  },
  {
    id: "sys-pri-149",
    deckId: "systems-review",
    question: "From the beginning of reverse range to full reverse, what blade-angle range is controlled?",
    answer: "5 to -11 degrees",
    type: "multiple_choice",
    choices: ["5 to -11 degrees", "15 to -5 degrees", "25 to 35 degrees", "87 degrees"],
    explanation: "Correct answer: 5 to -11 degrees. Sources: T-44C systems.pdf p.3.",
    orderIndex: 149
  },
  {
    id: "sys-pri-150",
    deckId: "systems-review",
    question: "What happens to N1 as the power lever moves from the beginning of reverse range to full reverse?",
    answer: "Increase N1 RPM",
    type: "multiple_choice",
    choices: ["Increase N1 RPM", "Decrease N1 RPM", "Feather the propeller", "Disarm autofeather"],
    explanation: "Correct answer: Increase N1 RPM. Sources: T-44C systems.pdf p.3.",
    orderIndex: 150
  },
  {
    id: "sys-pri-151",
    deckId: "systems-review",
    question: "If propeller RPM increases to 2200 RPM and the prop lever cannot reduce it, what has failed?",
    answer: "Propeller Linkage Failure",
    type: "multiple_choice",
    choices: ["Propeller Linkage Failure", "Primary governor", "Overspeed governor", "Fuel topping governor"],
    explanation: "Correct answer: Propeller Linkage Failure. Sources: T-44C systems.pdf p.3.",
    orderIndex: 151
  },
  {
    id: "sys-pri-152",
    deckId: "systems-review",
    question: "With autofeather armed, what happens if a power lever is retarded to idle to simulate an engine failure?",
    answer: "Deactivation of the autofeather system",
    type: "multiple_choice",
    choices: ["Deactivation of the autofeather system", "The right prop feathers", "The left AUTOFEATHER ARMED light flashes", "Only the right AUTOFEATHER ARMED light extinguishes"],
    explanation: "Correct answer: Deactivation of the autofeather system. Sources: T-44C systems.pdf p.3.",
    orderIndex: 152
  },
  {
    id: "sys-pri-153",
    deckId: "systems-review",
    question: "Above what propeller speed can reduction gearbox and/or engine power turbine damage occur?",
    answer: "2420 RPM",
    type: "multiple_choice",
    choices: ["2420 RPM", "2332 RPM", "2288 RPM", "2200 RPM"],
    explanation: "Correct answer: 2420 RPM. Sources: T-44C systems.pdf p.3.",
    orderIndex: 153
  },
  {
    id: "sys-pri-154",
    deckId: "systems-review",
    question: "What drives propeller blades toward lower blade angles?",
    answer: "Oil Pressure",
    type: "multiple_choice",
    choices: ["Oil Pressure", "Feathering spring", "Blade shank counterweights", "Return springs"],
    explanation: "Correct answer: Oil Pressure. Sources: T-44C systems.pdf p.3.",
    orderIndex: 154
  },
  {
    id: "sys-pri-155",
    deckId: "systems-review",
    question: "What does the PROP GOVERNOR TEST switch test?",
    answer: "Overspeed Governor",
    type: "multiple_choice",
    choices: ["Overspeed Governor", "Primary governor", "Fuel topping governor", "Propeller synchrophaser"],
    explanation: "Correct answer: Overspeed Governor. Sources: T-44C systems.pdf p.3.",
    orderIndex: 155
  },
  {
    id: "sys-pri-156",
    deckId: "systems-review",
    question: "What does a yellow FUEL CROSSFEED light with a flashing fault warning indicate?",
    answer: "A boost pump failure; the crossfeed valve can be closed to identify the failed pump",
    type: "multiple_choice",
    choices: ["A boost pump failure; the crossfeed valve can be closed to identify the failed pump", "A crossfeed valve failure", "A transfer pump failure", "A normal suction-lift indication"],
    explanation: "Correct answer: A boost pump failure; the crossfeed valve can be closed to identify the failed pump. Sources: T-44C systems.pdf p.4.",
    orderIndex: 156
  },
  {
    id: "sys-pri-157",
    deckId: "systems-review",
    question: "If one nacelle tank reads lower with no annunciators and switches normal, what may have failed?",
    answer: "the nacelle low-level float switch; transfer override should not be used",
    type: "multiple_choice",
    choices: ["the nacelle low-level float switch; transfer override should not be used", "the transfer pump; use transfer override", "the boost pump; open crossfeed", "nothing; this is always normal"],
    explanation: "Correct answer: the nacelle low-level float switch; transfer override should not be used. Sources: T-44C systems.pdf p.4.",
    orderIndex: 157
  },
  {
    id: "sys-pri-158",
    deckId: "systems-review",
    question: "What is the good news and bad news of using suction lift instead of crossfeed after a boost pump failure?",
    answer: "all fuel remains usable, but the engine can lose power or flame out in a rapid climb above 13,000 ft",
    type: "multiple_choice",
    choices: ["all fuel remains usable, but the engine can lose power or flame out in a rapid climb above 13,000 ft", "range is normal with no bad news", "crossfeed must stay open and fuel imbalance is impossible", "gravity feed begins when the nacelle tank falls below 3/8 full"],
    explanation: "Correct answer: all fuel remains usable, but the engine can lose power or flame out in a rapid climb above 13,000 ft. Sources: T-44C systems.pdf p.4.",
    orderIndex: 158
  },
  {
    id: "sys-pri-159",
    deckId: "systems-review",
    question: "To extend range single-engine using crossfeed, how should the boost pumps be configured?",
    answer: "feeding side boost pump on, receiving side boost pump off",
    type: "multiple_choice",
    choices: ["feeding side boost pump on, receiving side boost pump off", "feeding side boost pump off, receiving side boost pump on", "both boost pumps on", "both boost pumps off"],
    explanation: "Correct answer: feeding side boost pump on, receiving side boost pump off. Sources: T-44C systems.pdf p.5.",
    orderIndex: 159
  },
  {
    id: "sys-pri-160",
    deckId: "systems-review",
    question: "If the right transfer pump circuit breaker pops and cannot be reset, what is the correct result?",
    answer: "the RH transfer pump is inoperative; up to 28 gallons are unusable; no RH NO FUEL TRANSFER light",
    type: "multiple_choice",
    choices: ["the RH transfer pump is inoperative; up to 28 gallons are unusable; no RH NO FUEL TRANSFER light", "the RH transfer pump operates in override", "the RH NO FUEL TRANSFER light illuminates after 30 seconds", "the right boost pump suctions fuel from the wing tanks"],
    explanation: "Correct answer: the RH transfer pump is inoperative; up to 28 gallons are unusable; no RH NO FUEL TRANSFER light. Sources: T-44C systems.pdf p.5.",
    orderIndex: 160
  },
  {
    id: "sys-pri-161",
    deckId: "systems-review",
    question: "Which brake pedals can set the parking brake?",
    answer: "left seat brake pedals",
    type: "multiple_choice",
    choices: ["left seat brake pedals", "right seat brake pedals", "either left or right seat brake pedals", "neither seat; it is electrically set"],
    explanation: "Correct answer: left seat brake pedals. Sources: T-44C systems.pdf p.6.",
    orderIndex: 161
  },
  {
    id: "sys-pri-162",
    deckId: "systems-review",
    question: "When augmented by main wheel braking, how far can the nosewheel deflect left or right of center?",
    answer: "48 degrees",
    type: "multiple_choice",
    choices: ["48 degrees", "43 degrees", "15 degrees", "87 degrees"],
    explanation: "Correct answer: 48 degrees. Sources: T-44C systems.pdf p.6.",
    orderIndex: 162
  },
  {
    id: "sys-pri-163",
    deckId: "systems-review",
    question: "With a nose gear unsafe indication, when will the wheels-up warning system activate?",
    answer: "if both power levers are retarded below 79% N1",
    type: "multiple_choice",
    choices: ["if both power levers are retarded below 79% N1", "any time the gear handle is down", "only with full flaps", "only when one power lever is below 85% N1"],
    explanation: "Correct answer: if both power levers are retarded below 79% N1. Sources: T-44C systems.pdf p.6.",
    orderIndex: 163
  },
  {
    id: "sys-pri-164",
    deckId: "systems-review",
    question: "Which switch can help troubleshoot an unsafe right main landing gear with the handle down?",
    answer: "PROP SYNC switch; right main uplock switch",
    type: "multiple_choice",
    choices: ["PROP SYNC switch; right main uplock switch", "GRND MAX heat; generator load", "PROP GOVERNOR TEST switch; left main uplock", "Cabin dump switch; safety valve"],
    explanation: "Correct answer: PROP SYNC switch; right main uplock switch. Sources: T-44C systems.pdf p.10, T-44C systems.pdf p.6.",
    orderIndex: 164
  },
  {
    id: "sys-pri-165",
    deckId: "systems-review",
    question: "How can an unsafe left main landing gear be checked with the gear handle down?",
    answer: "turn electric heat to GRND MAX and observe a generator load increase",
    type: "multiple_choice",
    choices: ["turn electric heat to GRND MAX and observe a generator load increase", "turn PROP SYNC on and observe the PROP SYNC light", "press WARNING HORN SILENCE", "place CABIN PRESS CONTROL to DUMP"],
    explanation: "Correct answer: turn electric heat to GRND MAX and observe a generator load increase. Sources: T-44C systems.pdf p.6.",
    orderIndex: 165
  },
  {
    id: "sys-pri-166",
    deckId: "systems-review",
    question: "When will the landing gear WARNING HORN SILENCE button work?",
    answer: "If the flaps are up or at the approach position",
    type: "multiple_choice",
    choices: ["If the flaps are up or at the approach position", "Only with full flaps", "Only below 79% N1", "Only with the gear handle up"],
    explanation: "Correct answer: If the flaps are up or at the approach position. Sources: T-44C systems.pdf p.6.",
    orderIndex: 166
  },
  {
    id: "sys-pri-167",
    deckId: "systems-review",
    question: "When may CABIN PRESS CONTROL be placed to DUMP, and what does it do?",
    answer: "fume elimination; opens the safety valve and ram air door",
    type: "multiple_choice",
    choices: ["fume elimination; opens the safety valve and ram air door", "normal climb; closes the safety valve", "gear troubleshooting; opens the outflow valve only", "emergency descent; closes the ram air door"],
    explanation: "Correct answer: fume elimination; opens the safety valve and ram air door. Sources: T-44C systems.pdf p.7.",
    orderIndex: 167
  },
  {
    id: "sys-pri-168",
    deckId: "systems-review",
    question: "What output is each T-44C starter-generator rated to provide?",
    answer: "28VDC with a rated output of 250 amps",
    type: "multiple_choice",
    choices: ["28VDC with a rated output of 250 amps", "24 VDC with a rated output of 42 amps", "28 VAC with a rated output of 250 amps", "24 VDC for 5 amp-hours"],
    explanation: "Correct answer: 28VDC with a rated output of 250 amps. Sources: T-44C systems.pdf p.7.",
    orderIndex: 168
  },
  {
    id: "sys-pri-169",
    deckId: "systems-review",
    question: "Which DC bus is always powered when the main battery is connected?",
    answer: "the hot battery bus",
    type: "multiple_choice",
    choices: ["the hot battery bus", "the avionics essential bus", "the No. 1 fuel bus", "the main avionics bus"],
    explanation: "Correct answer: the hot battery bus. Sources: T-44C systems.pdf p.8, T-44C systems.pdf p.9.",
    orderIndex: 169
  },
  {
    id: "sys-pri-170",
    deckId: "systems-review",
    question: "If the right current limiter fails while both generators are online, what equipment is lost?",
    answer: "No equipment is lost, but the generators cannot operate in parallel",
    type: "multiple_choice",
    choices: ["No equipment is lost, but the generators cannot operate in parallel", "The copilot PFD is lost", "The right fuel quantity gauge goes to zero", "All right-side buses are deenergized"],
    explanation: "Correct answer: No equipment is lost, but the generators cannot operate in parallel. Sources: T-44C systems.pdf p.8.",
    orderIndex: 170
  },
  {
    id: "sys-pri-171",
    deckId: "systems-review",
    question: "At what voltage does generator control box undervoltage protection activate?",
    answer: "18V",
    type: "multiple_choice",
    choices: ["18V", "20V", "24V", "31V"],
    explanation: "Correct answer: 18V. Sources: T-44C systems.pdf p.9.",
    orderIndex: 171
  },
  {
    id: "sys-pri-172",
    deckId: "systems-review",
    question: "What shaft horsepower is the T-44C engine rated at?",
    answer: "550",
    type: "multiple_choice",
    choices: ["550", "750", "850", "1,315"],
    explanation: "Correct answer: 550. Sources: T-44C systems.pdf p.9.",
    orderIndex: 172
  },
  {
    id: "sys-pri-173",
    deckId: "systems-review",
    question: "Where is the T-44C manufactured?",
    answer: "Wichita, Kansas",
    type: "multiple_choice",
    choices: ["Wichita, Kansas", "Beechcraft, Texas", "Corpus Christi, Texas", "Pensacola, Florida"],
    explanation: "Correct answer: Wichita, Kansas. Sources: T-44C systems.pdf p.9.",
    orderIndex: 173
  },
  {
    id: "sys-pri-174",
    deckId: "systems-review",
    question: "Where is the external power receptacle located?",
    answer: "right wing",
    type: "multiple_choice",
    choices: ["right wing", "left wing", "nose baggage compartment", "aft fuselage"],
    explanation: "Correct answer: right wing. Sources: T-44C systems.pdf p.10.",
    orderIndex: 174
  },
  {
    id: "sys-pri-175",
    deckId: "systems-review",
    question: "What is the total T-44C fuel system capacity?",
    answer: "387.6 US Gallons",
    type: "multiple_choice",
    choices: ["387.6 US Gallons", "384 US Gallons", "300 lbs", "28 gallons"],
    explanation: "Correct answer: 387.6 US Gallons. Sources: T-44C systems.pdf p.11.",
    orderIndex: 175
  },
  {
    id: "sys-pri-176",
    deckId: "systems-review",
    question: "How much of the T-44C fuel system capacity is usable?",
    answer: "384 US Gallons",
    type: "multiple_choice",
    choices: ["384 US Gallons", "387.6 US Gallons", "300 lbs", "28 gallons"],
    explanation: "Correct answer: 384 US Gallons. Sources: T-44C systems.pdf p.11.",
    orderIndex: 176
  },
  {
    id: "sys-pri-177",
    deckId: "systems-review",
    question: "How many degrees is full flaps?",
    answer: "43 deg",
    type: "multiple_choice",
    choices: ["43 deg", "35%", "15 deg", "48 degrees"],
    explanation: "Correct answer: 43 deg. Sources: T-44C systems.pdf p.11.",
    orderIndex: 177
  },
  {
    id: "sys-pri-178",
    deckId: "systems-review",
    question: "How can the left gear uplock be checked?",
    answer: "GRD MAX; observe generator voltage/load",
    type: "multiple_choice",
    choices: ["GRD MAX; observe generator voltage/load", "PROP SYNC; observe right main uplock", "Pull the master power circuit breaker", "Use the landing gear warning horn silence button"],
    explanation: "Correct answer: GRD MAX; observe generator voltage/load. Sources: T-44C systems.pdf p.12.",
    orderIndex: 178
  },
  {
    id: "sys-pri-179",
    deckId: "systems-review",
    question: "Which valve ensures cabin pressure does not exceed 4.7 PSID?",
    answer: "outflow valve",
    type: "multiple_choice",
    choices: ["outflow valve", "safety valve", "ambient air solenoid", "flow control valve"],
    explanation: "Correct answer: outflow valve. Sources: T-44C systems.pdf p.12.",
    orderIndex: 179
  },
  {
    id: "sys-pri-180",
    deckId: "systems-review",
    question: "When windshield heat is active, what surface temperature does the controller maintain?",
    answer: "95 deg F",
    type: "multiple_choice",
    choices: ["95 deg F", "70 deg F", "90 deg F", "10 to 99 C"],
    explanation: "Correct answer: 95 deg F. Sources: T-44C systems.pdf p.12.",
    orderIndex: 180
  },
  {
    id: "sys-pri-181",
    deckId: "systems-review",
    question: "What are the wet-compass big five items?",
    answer: "windshield deice, windshield wipers, air conditioner, electric heat, vent blower",
    type: "multiple_choice",
    choices: ["windshield deice, windshield wipers, air conditioner, electric heat, vent blower", "windshield heat, prop deice, cabin heat, vent blower, pitot heat", "wet compass, turn indicator, ESIS, RTU, audio panel", "air conditioner, cabin dump, safety valve, outflow valve, ram air door"],
    explanation: "Correct answer: windshield deice, windshield wipers, air conditioner, electric heat, vent blower. Sources: T-44C systems.pdf p.12.",
    orderIndex: 181
  },
];

export const systemsCaiCards: Card[] = [
  {
    id: "sys-cai-001",
    deckId: "systems-cai-questions",
    question: "What company manufactures the T-44C?",
    answer: "Beech",
    type: "multiple_choice",
    choices: ["Beech", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Beech. Sources: Sys CAI Questions.pdf.",
    orderIndex: 1
  },
  {
    id: "sys-cai-002",
    deckId: "systems-cai-questions",
    question: "What is the primary mission of the T-44C?",
    answer: "Multi-engine training",
    type: "multiple_choice",
    choices: ["Multi-engine training", "The battery; An external power source (GPU); The opposite engine’s generator", "Close the crossfeed valve and allow the engine on the high fuel side to suction lift", "3; 1"],
    explanation: "Correct answer: Multi-engine training. Sources: Sys CAI Questions.pdf.",
    orderIndex: 2
  },
  {
    id: "sys-cai-003",
    deckId: "systems-cai-questions",
    question: "(T/F) the student/observer audio control panel has the capability to transmit on the UHF radio...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 3
  },
  {
    id: "sys-cai-004",
    deckId: "systems-cai-questions",
    question: "The wing span of the T-44C is?",
    answer: "50’ 2.9”",
    type: "multiple_choice",
    choices: ["50’ 2.9”", "2", "50; 2000", "Select the left Line Select Key No. 2"],
    explanation: "Correct answer: 50’ 2.9”. Sources: Sys CAI Questions.pdf.",
    orderIndex: 4
  },
  {
    id: "sys-cai-005",
    deckId: "systems-cai-questions",
    question: "What is the max ramp weight?",
    answer: "9710",
    type: "multiple_choice",
    choices: ["9710", "7", "1", "2"],
    explanation: "Correct answer: 9710. Sources: Sys CAI Questions.pdf.",
    orderIndex: 5
  },
  {
    id: "sys-cai-006",
    deckId: "systems-cai-questions",
    question: "What is the max TO weight?",
    answer: "9650",
    type: "multiple_choice",
    choices: ["9650", "7", "1", "2"],
    explanation: "Correct answer: 9650. Sources: Sys CAI Questions.pdf.",
    orderIndex: 6
  },
  {
    id: "sys-cai-007",
    deckId: "systems-cai-questions",
    question: "The max airspeed during landing gear retraction (V ) is _____. LO",
    answer: "145 KIAS",
    type: "multiple_choice",
    choices: ["145 KIAS", "91 KIAS", "102 KIAS", "120 KIAS"],
    explanation: "Correct answer: 145 KIAS. Sources: Sys CAI Questions.pdf.",
    orderIndex: 7
  },
  {
    id: "sys-cai-008",
    deckId: "systems-cai-questions",
    question: "The min safe one engine inoperative (V ) airspeed is _____? SSE",
    answer: "91 KIAS",
    type: "multiple_choice",
    choices: ["91 KIAS", "102 KIAS", "120 KIAS", "145 KIAS"],
    explanation: "Correct answer: 91 KIAS. Sources: Sys CAI Questions.pdf.",
    orderIndex: 8
  },
  {
    id: "sys-cai-009",
    deckId: "systems-cai-questions",
    question: "While recovering from an unusual attitude during a routine basic instrument syllabus flight, you inadvertently push the yoke forward too fast resulting in both you and your IP hitting your heads on the overhead. More than likely…..",
    answer: "You exceeded the -1g limitation so you should abort the flight and have the aircraft inspected",
    type: "multiple_choice",
    choices: ["You exceeded the -1g limitation so you should abort the flight and have the aircraft inspected", "A flight plan adjustment may be in order since you just lost 28 gallons of usable fuel", "From the ALT knob on the Flight Guidance Panel", "What airspeed the aircraft will be at in ~10 seconds"],
    explanation: "Correct answer: You exceeded the -1g limitation so you should abort the flight and have the aircraft inspected. Sources: Sys CAI Questions.pdf.",
    orderIndex: 9
  },
  {
    id: "sys-cai-010",
    deckId: "systems-cai-questions",
    question: "Maximum altitude is _____ feet.",
    answer: "31000",
    type: "multiple_choice",
    choices: ["31000", "7", "1", "2"],
    explanation: "Correct answer: 31000. Sources: Sys CAI Questions.pdf.",
    orderIndex: 10
  },
  {
    id: "sys-cai-011",
    deckId: "systems-cai-questions",
    question: "If the surface area of the cabin door was 1000 square inches and the aircraft was pressurized to the maximum differential, what would the force on the door be?",
    answer: "4700 lbs",
    type: "multiple_choice",
    choices: ["4700 lbs", "7", "1", "2"],
    explanation: "Correct answer: 4700 lbs. Sources: Sys CAI Questions.pdf.",
    orderIndex: 11
  },
  {
    id: "sys-cai-012",
    deckId: "systems-cai-questions",
    question: "Max sink rate at ground contact is _____ FPM.",
    answer: "600",
    type: "multiple_choice",
    choices: ["600", "7", "1", "2"],
    explanation: "Correct answer: 600. Sources: Sys CAI Questions.pdf.",
    orderIndex: 12
  },
  {
    id: "sys-cai-013",
    deckId: "systems-cai-questions",
    question: "Max XW component is _____ knots.",
    answer: "20",
    type: "multiple_choice",
    choices: ["20", "The oil system capacity is 20 qts", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°", "7"],
    explanation: "Correct answer: 20. Sources: Sys CAI Questions.pdf.",
    orderIndex: 13
  },
  {
    id: "sys-cai-014",
    deckId: "systems-cai-questions",
    question: "(T/F) Passengers may be carried onboard when the crew consists of a PIC and a SNA...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 14
  },
  {
    id: "sys-cai-015",
    deckId: "systems-cai-questions",
    question: "What is the minimum crew without passengers?",
    answer: "PIC and a copilot",
    type: "multiple_choice",
    choices: ["PIC and a copilot", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: PIC and a copilot. Sources: Sys CAI Questions.pdf.",
    orderIndex: 15
  },
  {
    id: "sys-cai-016",
    deckId: "systems-cai-questions",
    question: "(T/F) the pilot and copilot shoulder harnesses have an inertial reel which may be locked using the lock/unlock manual control...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 16
  },
  {
    id: "sys-cai-017",
    deckId: "systems-cai-questions",
    question: "(T/F) Passenger seats are NOT equipped with shoulder harnesses...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 17
  },
  {
    id: "sys-cai-018",
    deckId: "systems-cai-questions",
    question: "The pilot and copilot AV-8 life preservers are stored _____.",
    answer: "In the pockets of the seat backs",
    type: "multiple_choice",
    choices: ["In the pockets of the seat backs", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: In the pockets of the seat backs. Sources: Sys CAI Questions.pdf.",
    orderIndex: 18
  },
  {
    id: "sys-cai-019",
    deckId: "systems-cai-questions",
    question: "The T-44C is equipped with a Type II liferaft that has a max capacity of _____ people.",
    answer: "7",
    type: "multiple_choice",
    choices: ["7", "5 o 7", "The autopilot disconnects; The FD goes to wings level and 7° nose up", "1"],
    explanation: "Correct answer: 7. Sources: Sys CAI Questions.pdf.",
    orderIndex: 19
  },
  {
    id: "sys-cai-020",
    deckId: "systems-cai-questions",
    question: "(T/F) Two 2.5 pound bromotrifluoromethane hand-type fire extinguishers are installed in the AC. One is stored beneath the pilot seat; another is stored just forward of the airstair door...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 20
  },
  {
    id: "sys-cai-021",
    deckId: "systems-cai-questions",
    question: "(T/F) a first aid kit is provided in the aircraft and may be removed in the event of an emergency...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 21
  },
  {
    id: "sys-cai-022",
    deckId: "systems-cai-questions",
    question: "The ELT will activate automatically whenever the AC is exposed to a force between _____ g’s.",
    answer: "5 o 7",
    type: "multiple_choice",
    choices: ["5 o 7", "7", "5", "5; -11"],
    explanation: "Correct answer: 5 o 7. Sources: Sys CAI Questions.pdf.",
    orderIndex: 22
  },
  {
    id: "sys-cai-023",
    deckId: "systems-cai-questions",
    question: "An activated ELT will automatically transmit a tone on frequency(s) _____.",
    answer: "121.5 (VHF); 243.0 (UHF); 406.028 (MHz)",
    type: "multiple_choice",
    choices: ["121.5 (VHF); 243.0 (UHF); 406.028 (MHz)", "5", "5 o 7", "5; -11"],
    explanation: "Correct answer: 121.5 (VHF); 243.0 (UHF); 406.028 (MHz). Sources: Sys CAI Questions.pdf.",
    orderIndex: 23
  },
  {
    id: "sys-cai-024",
    deckId: "systems-cai-questions",
    question: "In the aircraft, DC power is produced by two engine-driven 28 volt, _____ ampere starter-generators.",
    answer: "250",
    type: "multiple_choice",
    choices: ["250", "7", "1", "2"],
    explanation: "Correct answer: 250. Sources: Sys CAI Questions.pdf.",
    orderIndex: 24
  },
  {
    id: "sys-cai-025",
    deckId: "systems-cai-questions",
    question: "(T/F) To obtain bus voltage readings you need to depress the spring-loaded switch on the load Voltmeter...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 25
  },
  {
    id: "sys-cai-026",
    deckId: "systems-cai-questions",
    question: "The main battery is rated at _____ volts and _____ amp hours.",
    answer: "24; 42",
    type: "multiple_choice",
    choices: ["24; 42", "7", "1", "2"],
    explanation: "Correct answer: 24; 42. Sources: Sys CAI Questions.pdf.",
    orderIndex: 26
  },
  {
    id: "sys-cai-027",
    deckId: "systems-cai-questions",
    question: "Which of the following is NOT provided by the generator control boxes (panels)?",
    answer: "Current limiting",
    type: "multiple_choice",
    choices: ["Current limiting", "Both current limiters are intact", "Advance to 2200 RPM; Remain at the current RPM", "The generator is putting out 28V electrical current"],
    explanation: "Correct answer: Current limiting. Sources: Sys CAI Questions.pdf.",
    orderIndex: 27
  },
  {
    id: "sys-cai-028",
    deckId: "systems-cai-questions",
    question: "A loadmeter reading of 0.4 would indicate an output current (amperes) of _____.",
    answer: "100",
    type: "multiple_choice",
    choices: ["100", "7", "1", "2"],
    explanation: "Correct answer: 100. Sources: Sys CAI Questions.pdf.",
    orderIndex: 28
  },
  {
    id: "sys-cai-029",
    deckId: "systems-cai-questions",
    question: "During an interior preflight you notice that the battery voltage reads 20V. What is your best course of action?",
    answer: "Notify MX to bring a GPU to assist with starting the engines",
    type: "multiple_choice",
    choices: ["Notify MX to bring a GPU to assist with starting the engines", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Notify MX to bring a GPU to assist with starting the engines. Sources: Sys CAI Questions.pdf.",
    orderIndex: 29
  },
  {
    id: "sys-cai-030",
    deckId: "systems-cai-questions",
    question: "The external DC power can be applied through a receptacle in the _____ wing just outboard of the nacelle.",
    answer: "Right",
    type: "multiple_choice",
    choices: ["Right", "Right squat switch", "Right main uplock switch", "3; 1"],
    explanation: "Correct answer: Right. Sources: Sys CAI Questions.pdf.",
    orderIndex: 30
  },
  {
    id: "sys-cai-031",
    deckId: "systems-cai-questions",
    question: "What DC bus is always powered if the battery is connected?",
    answer: "Hot Battery Bus",
    type: "multiple_choice",
    choices: ["Hot Battery Bus", "The battery has a charge that is less than 50%", "The fuel drain collector tank is full; The battery is on", "The battery; An external power source (GPU); The opposite engine’s generator"],
    explanation: "Correct answer: Hot Battery Bus. Sources: Sys CAI Questions.pdf.",
    orderIndex: 31
  },
  {
    id: "sys-cai-032",
    deckId: "systems-cai-questions",
    question: "What item on the Hot Battery Bus is NOT dual powered?",
    answer: "Fire extinguishers",
    type: "multiple_choice",
    choices: ["Fire extinguishers", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Fire extinguishers. Sources: Sys CAI Questions.pdf.",
    orderIndex: 32
  },
  {
    id: "sys-cai-033",
    deckId: "systems-cai-questions",
    question: "The FAULT WARNING light will flash _____.",
    answer: "Only when a red annunciator light illuminates",
    type: "multiple_choice",
    choices: ["Only when a red annunciator light illuminates", "Press the fault warning light", "False; Only if a prop linkage fails", "3; 1"],
    explanation: "Correct answer: Only when a red annunciator light illuminates. Sources: Sys CAI Questions.pdf.",
    orderIndex: 33
  },
  {
    id: "sys-cai-034",
    deckId: "systems-cai-questions",
    question: "While flying on a night mission a LH GEN OUT light illuminates full bright and the FAULT WARNING light starts flashing. In order to dim the LH GEN OUT light, you should first _____.",
    answer: "Press the fault warning light",
    type: "multiple_choice",
    choices: ["Press the fault warning light", "Only when a red annunciator light illuminates", "3; 1", "15;1"],
    explanation: "Correct answer: Press the fault warning light. Sources: Sys CAI Questions.pdf.",
    orderIndex: 34
  },
  {
    id: "sys-cai-035",
    deckId: "systems-cai-questions",
    question: "What interior lights would extinguish if the MASTER COCKPIT LIGHTS switch was set to the OFF position?",
    answer: "Radio panel lights",
    type: "multiple_choice",
    choices: ["Radio panel lights", "Running lights", "From the ALT knob on the Flight Guidance Panel", "The pilot tunes the preset number into the radio with preset tune mode enabled"],
    explanation: "Correct answer: Radio panel lights. Sources: Sys CAI Questions.pdf.",
    orderIndex: 35
  },
  {
    id: "sys-cai-036",
    deckId: "systems-cai-questions",
    question: "What exterior lights are NOT installed on the T-44C?",
    answer: "Running lights",
    type: "multiple_choice",
    choices: ["Running lights", "Radio panel lights", "3; 1", "15;1"],
    explanation: "Correct answer: Running lights. Sources: Sys CAI Questions.pdf.",
    orderIndex: 36
  },
  {
    id: "sys-cai-037",
    deckId: "systems-cai-questions",
    question: "(T/F) The landing and taxi lights will be automatically switched off if the landing gear is retracted with the lights on...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 37
  },
  {
    id: "sys-cai-038",
    deckId: "systems-cai-questions",
    question: "A blown current limiter would _____.",
    answer: "Prevent two generators from operating in parallel",
    type: "multiple_choice",
    choices: ["Prevent two generators from operating in parallel", "When an ILS/DME is from a co-located VOR", "From the ALT knob on the Flight Guidance Panel", "Two outboard segments on the LH prop are inoperative"],
    explanation: "Correct answer: Prevent two generators from operating in parallel. Sources: Sys CAI Questions.pdf.",
    orderIndex: 38
  },
  {
    id: "sys-cai-039",
    deckId: "systems-cai-questions",
    question: "Given a LH GEN OUT light illuminated, a normal generator voltage, and the generator switch in the RESET position, a _____ failure is indicated.",
    answer: "Generator control",
    type: "multiple_choice",
    choices: ["Generator control", "Starter control unit", "The generator is putting out 28V electrical current", "The battery; An external power source (GPU); The opposite engine’s generator"],
    explanation: "Correct answer: Generator control. Sources: Sys CAI Questions.pdf.",
    orderIndex: 39
  },
  {
    id: "sys-cai-040",
    deckId: "systems-cai-questions",
    question: "Following a generator failure, you notice a slight charge (5 amps) on the battery volt/ammeter and no other equipment failures are noted. This indicates _____.",
    answer: "Both current limiters are intact",
    type: "multiple_choice",
    choices: ["Both current limiters are intact", "Abnormal generator paralleling exists; One of the current limiters has failed", "Current limiting", "Advance to 2200 RPM; Remain at the current RPM"],
    explanation: "Correct answer: Both current limiters are intact. Sources: Sys CAI Questions.pdf.",
    orderIndex: 40
  },
  {
    id: "sys-cai-041",
    deckId: "systems-cai-questions",
    question: "With a failed right generator and failed left current limiter which of the following buses would be deenergized?",
    answer: "No buses will be deenergized",
    type: "multiple_choice",
    choices: ["No buses will be deenergized", "What airspeed the aircraft will be at in ~10 seconds", "Oil pressure will be increased in the prop dome and blade angle will decrease", "A configuration error page on the RTu will display or the RTU displays will be blank"],
    explanation: "Correct answer: No buses will be deenergized. Sources: Sys CAI Questions.pdf.",
    orderIndex: 41
  },
  {
    id: "sys-cai-042",
    deckId: "systems-cai-questions",
    question: "Given a left generator load of 0.7, a right generator load of 0.5, and the air conditioning in AUTO, which statement is most correct?",
    answer: "Abnormal generator paralleling exists; One of the current limiters has failed",
    type: "multiple_choice",
    choices: ["Abnormal generator paralleling exists; One of the current limiters has failed", "One of the boost pumps has failed", "Both current limiters are intact", "The electric elevator trim has failed"],
    explanation: "Correct answer: Abnormal generator paralleling exists; One of the current limiters has failed. Sources: Sys CAI Questions.pdf.",
    orderIndex: 42
  },
  {
    id: "sys-cai-043",
    deckId: "systems-cai-questions",
    question: "(T/F) Subpanel feeder circuit breakers should never be reset in flight...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 43
  },
  {
    id: "sys-cai-044",
    deckId: "systems-cai-questions",
    question: "Essential circuit breakers may be reset a maximum of _____ time(s) in flight.",
    answer: "1",
    type: "multiple_choice",
    choices: ["1", "3; 1", "15;1", "Left Line Select Key No.1"],
    explanation: "Correct answer: 1. Sources: Sys CAI Questions.pdf.",
    orderIndex: 44
  },
  {
    id: "sys-cai-045",
    deckId: "systems-cai-questions",
    question: "The PT6A-34B engine is rated at _____ shp.",
    answer: "550",
    type: "multiple_choice",
    choices: ["550", "7", "1", "2"],
    explanation: "Correct answer: 550. Sources: Sys CAI Questions.pdf.",
    orderIndex: 45
  },
  {
    id: "sys-cai-046",
    deckId: "systems-cai-questions",
    question: "(T/F) The compressor is connected to the power turbine by a common shaft...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 46
  },
  {
    id: "sys-cai-047",
    deckId: "systems-cai-questions",
    question: "The compressor section is comprised of a _____ stage axial compressor and a _____ stage centrifugal compressor.",
    answer: "3; 1",
    type: "multiple_choice",
    choices: ["3; 1", "1", "15;1", "Left Line Select Key No.1"],
    explanation: "Correct answer: 3; 1. Sources: Sys CAI Questions.pdf.",
    orderIndex: 47
  },
  {
    id: "sys-cai-048",
    deckId: "systems-cai-questions",
    question: "The speed of the compressor is _____ at 100%.",
    answer: "37,500 RPM",
    type: "multiple_choice",
    choices: ["37,500 RPM", "18,500 MSL", "Attempt to adjust prop RPM", "Advance to 2200 RPM; Remain at the current RPM"],
    explanation: "Correct answer: 37,500 RPM. Sources: Sys CAI Questions.pdf.",
    orderIndex: 48
  },
  {
    id: "sys-cai-049",
    deckId: "systems-cai-questions",
    question: "Approximately _____% of the intake air is mixed with fuel to form a combustible gas.",
    answer: "25",
    type: "multiple_choice",
    choices: ["25", "7", "1", "2"],
    explanation: "Correct answer: 25. Sources: Sys CAI Questions.pdf.",
    orderIndex: 49
  },
  {
    id: "sys-cai-050",
    deckId: "systems-cai-questions",
    question: "The combustion chamber contains _____ fuel spray nozzles.",
    answer: "14",
    type: "multiple_choice",
    choices: ["14", "12; 14", "7", "1"],
    explanation: "Correct answer: 14. Sources: Sys CAI Questions.pdf.",
    orderIndex: 50
  },
  {
    id: "sys-cai-051",
    deckId: "systems-cai-questions",
    question: "(T/F) The power turbine is directly connected to the reduction gear box, which turns the propeller...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 51
  },
  {
    id: "sys-cai-052",
    deckId: "systems-cai-questions",
    question: "With the prop rotating at 2200 RPM the speed of the power turbine is _____ RPM.",
    answer: "33000",
    type: "multiple_choice",
    choices: ["33000", "7", "1", "2"],
    explanation: "Correct answer: 33000. Sources: Sys CAI Questions.pdf.",
    orderIndex: 52
  },
  {
    id: "sys-cai-053",
    deckId: "systems-cai-questions",
    question: "The reduction gear box provides a reduction ratio of _____:_____.",
    answer: "15;1",
    type: "multiple_choice",
    choices: ["15;1", "1", "15", "3; 1"],
    explanation: "Correct answer: 15;1. Sources: Sys CAI Questions.pdf.",
    orderIndex: 53
  },
  {
    id: "sys-cai-054",
    deckId: "systems-cai-questions",
    question: "The reduction gear box uses a _____ stage planetary type reduction system.",
    answer: "2",
    type: "multiple_choice",
    choices: ["2", "50’ 2.9”", "Select the left Line Select Key No. 2", "7"],
    explanation: "Correct answer: 2. Sources: Sys CAI Questions.pdf.",
    orderIndex: 54
  },
  {
    id: "sys-cai-055",
    deckId: "systems-cai-questions",
    question: "(T/F) The oil to fuel heater senses the fuel temp and starts to bypass the oil at 70 deg F, at 90 deg F the oil totally bypasses the heater core...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 55
  },
  {
    id: "sys-cai-056",
    deckId: "systems-cai-questions",
    question: "The Fuel Drain Collector pump returns fuel back to the nacelle fuel tank any time _____.",
    answer: "The fuel drain collector tank is full; The battery is on",
    type: "multiple_choice",
    choices: ["The fuel drain collector tank is full; The battery is on", "Close the crossfeed valve and allow the engine on the high fuel side to suction lift", "Hot Battery Bus", "The prop levers full forward"],
    explanation: "Correct answer: The fuel drain collector tank is full; The battery is on. Sources: Sys CAI Questions.pdf.",
    orderIndex: 56
  },
  {
    id: "sys-cai-057",
    deckId: "systems-cai-questions",
    question: "(T/F) The fuel drain collector system collects residual fuel from the fuel manifold flow divider after engine shutdown...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 57
  },
  {
    id: "sys-cai-058",
    deckId: "systems-cai-questions",
    question: "A starter can receive power from _____.",
    answer: "The battery; An external power source (GPU); The opposite engine’s generator",
    type: "multiple_choice",
    choices: ["The battery; An external power source (GPU); The opposite engine’s generator", "Pilot’s", "Hot Battery Bus", "Generator control"],
    explanation: "Correct answer: The battery; An external power source (GPU); The opposite engine’s generator. Sources: Sys CAI Questions.pdf.",
    orderIndex: 58
  },
  {
    id: "sys-cai-059",
    deckId: "systems-cai-questions",
    question: "Starters are limited to 40 sec on, 60 sec off for two cycles, then 40 sec on, and _____ minutes off.",
    answer: "30",
    type: "multiple_choice",
    choices: ["30", "30 minutes", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°", "7"],
    explanation: "Correct answer: 30. Sources: Sys CAI Questions.pdf.",
    orderIndex: 59
  },
  {
    id: "sys-cai-060",
    deckId: "systems-cai-questions",
    question: "With the starter switch in the IGN and ENG START position, which of the following statements are NOT true...",
    answer: "The generator is putting out 28V electrical current",
    type: "multiple_choice",
    choices: ["The generator is putting out 28V electrical current", "Abnormal generator paralleling exists; One of the current limiters has failed", "Current limiting", "Generator control"],
    explanation: "Correct answer: The generator is putting out 28V electrical current. Sources: Sys CAI Questions.pdf.",
    orderIndex: 60
  },
  {
    id: "sys-cai-061",
    deckId: "systems-cai-questions",
    question: "The autoignition system will activate the ignitors any time the system is armed and torque drops below _____ (+/- 50) ft-lbs.",
    answer: "410",
    type: "multiple_choice",
    choices: ["410", "7", "1", "2"],
    explanation: "Correct answer: 410. Sources: Sys CAI Questions.pdf.",
    orderIndex: 61
  },
  {
    id: "sys-cai-062",
    deckId: "systems-cai-questions",
    question: "Which of the following actions will NOT occur with the autoignition system armed and a power loss below 410 (+/-50) ft-lbs...",
    answer: "The starter will energize",
    type: "multiple_choice",
    choices: ["The starter will energize", "Starter control unit", "No buses will be deenergized", "What airspeed the aircraft will be at in ~10 seconds"],
    explanation: "Correct answer: The starter will energize. Sources: Sys CAI Questions.pdf.",
    orderIndex: 62
  },
  {
    id: "sys-cai-063",
    deckId: "systems-cai-questions",
    question: "(T/F) With a loss of DC power the engine torquemeters will still be operative...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 63
  },
  {
    id: "sys-cai-064",
    deckId: "systems-cai-questions",
    question: "Max N allowed during engine reversing is _____. 1",
    answer: "86%",
    type: "multiple_choice",
    choices: ["86%", "7", "1", "2"],
    explanation: "Correct answer: 86%. Sources: Sys CAI Questions.pdf.",
    orderIndex: 64
  },
  {
    id: "sys-cai-065",
    deckId: "systems-cai-questions",
    question: "Max power available from the engines for takeoff is the definition for _____.",
    answer: "Max allowable power",
    type: "multiple_choice",
    choices: ["Max allowable power", "GRD MAX", "The tests are automatic upon power up", "Power levers above the 79% switches, gear up, approach flaps"],
    explanation: "Correct answer: Max allowable power. Sources: Sys CAI Questions.pdf.",
    orderIndex: 65
  },
  {
    id: "sys-cai-066",
    deckId: "systems-cai-questions",
    question: "Power lever movement is the beta range controls which of the following?",
    answer: "Propeller pitch",
    type: "multiple_choice",
    choices: ["Propeller pitch", "Propeller deice", "Excessive pitch chevrons will appear on the attitude indicator", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°"],
    explanation: "Correct answer: Propeller pitch. Sources: Sys CAI Questions.pdf.",
    orderIndex: 66
  },
  {
    id: "sys-cai-067",
    deckId: "systems-cai-questions",
    question: "In the reverse range propeller movement is from _____ to _____ degrees of blade angle.",
    answer: "5; -11",
    type: "multiple_choice",
    choices: ["5; -11", "5", "5 o 7", "121.5 (VHF); 243.0 (UHF); 406.028 (MHz)"],
    explanation: "Correct answer: 5; -11. Sources: Sys CAI Questions.pdf.",
    orderIndex: 67
  },
  {
    id: "sys-cai-068",
    deckId: "systems-cai-questions",
    question: "The condition levers are connected directly to the _____ and are used to start and stop the flow of fuel and adjust idle N RPM. 1",
    answer: "Starter control unit",
    type: "multiple_choice",
    choices: ["Starter control unit", "Generator control", "The starter will energize", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN"],
    explanation: "Correct answer: Starter control unit. Sources: Sys CAI Questions.pdf.",
    orderIndex: 68
  },
  {
    id: "sys-cai-069",
    deckId: "systems-cai-questions",
    question: "The condition levers in the LOW IDLE position maintain engine idle N speed of _____ to _____% at sea 1 level.",
    answer: "51; 54",
    type: "multiple_choice",
    choices: ["51; 54", "51 gallon; 59 gallon", "7", "1"],
    explanation: "Correct answer: 51; 54. Sources: Sys CAI Questions.pdf.",
    orderIndex: 69
  },
  {
    id: "sys-cai-070",
    deckId: "systems-cai-questions",
    question: "Which of the following statements about the oil system is NOT correct?",
    answer: "The oil system capacity is 20 qts",
    type: "multiple_choice",
    choices: ["The oil system capacity is 20 qts", "20", "Activate the emergency braking system", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°"],
    explanation: "Correct answer: The oil system capacity is 20 qts. Sources: Sys CAI Questions.pdf.",
    orderIndex: 70
  },
  {
    id: "sys-cai-071",
    deckId: "systems-cai-questions",
    question: "Air is passed through the oil cooler and cools the engine oil to maintain a proper temp of _____ to _____ degrees C.",
    answer: "10; 99",
    type: "multiple_choice",
    choices: ["10; 99", "10", "What airspeed the aircraft will be at in ~10 seconds", "7"],
    explanation: "Correct answer: 10; 99. Sources: Sys CAI Questions.pdf.",
    orderIndex: 71
  },
  {
    id: "sys-cai-072",
    deckId: "systems-cai-questions",
    question: "Warning of an external left engine compartment fire is indicated by which of the following?",
    answer: "LH FIRE annunciator lights; LH FIRE EXT PUSH TO EXT lights on the instrument panel; Flashing fault warning light",
    type: "multiple_choice",
    choices: ["LH FIRE annunciator lights; LH FIRE EXT PUSH TO EXT lights on the instrument panel; Flashing fault warning light", "Press the fault warning light", "Radio panel lights", "Only when a red annunciator light illuminates"],
    explanation: "Correct answer: LH FIRE annunciator lights; LH FIRE EXT PUSH TO EXT lights on the instrument panel; Flashing fault warning light. Sources: Sys CAI Questions.pdf.",
    orderIndex: 72
  },
  {
    id: "sys-cai-073",
    deckId: "systems-cai-questions",
    question: "(T/F) A flame surveillance system that detects external engine fire is installed on each engine. The system uses three photocells that detect infrared radiation...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 73
  },
  {
    id: "sys-cai-074",
    deckId: "systems-cai-questions",
    question: "(T/F) The left hand extinguishing agent may be transferred to the right engine if required...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 74
  },
  {
    id: "sys-cai-075",
    deckId: "systems-cai-questions",
    question: "During an engine fire on the ground you inadvertently secure the battery and generators before you press the FIRE EXT PUSH TO EXT button. What will happen?",
    answer: "The fire extinguishing system will still operate, but the light in the FIRE EXT PUSH TO EXT button will be; extinguished.",
    type: "multiple_choice",
    choices: ["The fire extinguishing system will still operate, but the light in the FIRE EXT PUSH TO EXT button will be; extinguished.", "No buses will be deenergized", "What airspeed the aircraft will be at in ~10 seconds", "Oil pressure will be increased in the prop dome and blade angle will decrease"],
    explanation: "Correct answer: The fire extinguishing system will still operate, but the light in the FIRE EXT PUSH TO EXT button will be; extinguished.. Sources: Sys CAI Questions.pdf.",
    orderIndex: 75
  },
  {
    id: "sys-cai-076",
    deckId: "systems-cai-questions",
    question: "Which prop system components drive the propeller toward feather pitch?",
    answer: "Bladeshank counterweights; Feathering spring",
    type: "multiple_choice",
    choices: ["Bladeshank counterweights; Feathering spring", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Bladeshank counterweights; Feathering spring. Sources: Sys CAI Questions.pdf.",
    orderIndex: 76
  },
  {
    id: "sys-cai-077",
    deckId: "systems-cai-questions",
    question: "The props are hydraulically controlled, _____ speed, full feathering, and reversible.",
    answer: "Constant",
    type: "multiple_choice",
    choices: ["Constant", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Constant. Sources: Sys CAI Questions.pdf.",
    orderIndex: 77
  },
  {
    id: "sys-cai-078",
    deckId: "systems-cai-questions",
    question: "While on short final for landing, the pilot advances the prop levers to the full forward position. Which of the following statements is correct?",
    answer: "Oil pressure will be increased in the prop dome and blade angle will decrease",
    type: "multiple_choice",
    choices: ["Oil pressure will be increased in the prop dome and blade angle will decrease", "No buses will be deenergized", "What airspeed the aircraft will be at in ~10 seconds", "A configuration error page on the RTu will display or the RTU displays will be blank"],
    explanation: "Correct answer: Oil pressure will be increased in the prop dome and blade angle will decrease. Sources: Sys CAI Questions.pdf.",
    orderIndex: 78
  },
  {
    id: "sys-cai-079",
    deckId: "systems-cai-questions",
    question: "The full aft position on the prop levers is placarded FEATHER and positions the prop to _____ degrees of blade angle.",
    answer: "87",
    type: "multiple_choice",
    choices: ["87", "7", "1", "2"],
    explanation: "Correct answer: 87. Sources: Sys CAI Questions.pdf.",
    orderIndex: 79
  },
  {
    id: "sys-cai-080",
    deckId: "systems-cai-questions",
    question: "(T/F) the PROP GOV TEST switch resets the overspeed governor to maintain RPM from 1900 to 2100 for test purposes...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 80
  },
  {
    id: "sys-cai-081",
    deckId: "systems-cai-questions",
    question: "During flight the right prop RPM increases to 2332 RPM. This indicates a failure of which of the following?",
    answer: "Primary governor; Overspeed governor",
    type: "multiple_choice",
    choices: ["Primary governor; Overspeed governor", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Primary governor; Overspeed governor. Sources: Sys CAI Questions.pdf.",
    orderIndex: 81
  },
  {
    id: "sys-cai-082",
    deckId: "systems-cai-questions",
    question: "The normal operating range for the prop is from _____ to _____ RPM.",
    answer: "1800; 2200",
    type: "multiple_choice",
    choices: ["1800; 2200", "2200", "Advance to 2200 RPM; Remain at the current RPM", "7"],
    explanation: "Correct answer: 1800; 2200. Sources: Sys CAI Questions.pdf.",
    orderIndex: 82
  },
  {
    id: "sys-cai-083",
    deckId: "systems-cai-questions",
    question: "The pneumatic section of the primary governor begins to act as a fuel topping governor when the propeller RPM exceeds _____.",
    answer: "2332",
    type: "multiple_choice",
    choices: ["2332", "7", "1", "2"],
    explanation: "Correct answer: 2332. Sources: Sys CAI Questions.pdf.",
    orderIndex: 83
  },
  {
    id: "sys-cai-084",
    deckId: "systems-cai-questions",
    question: "Which condition is not a requirement for the autofeather system to feather an inoperative engine’s propeller?",
    answer: "The prop levers full forward",
    type: "multiple_choice",
    choices: ["The prop levers full forward", "Attempt to adjust prop RPM", "False; Only if a prop linkage fails", "The prop syn switch is moved to the OFF position"],
    explanation: "Correct answer: The prop levers full forward. Sources: Sys CAI Questions.pdf.",
    orderIndex: 84
  },
  {
    id: "sys-cai-085",
    deckId: "systems-cai-questions",
    question: "The TEST position of the autofeather switch allows which of the following switches to be bypassed?",
    answer: "90% N1",
    type: "multiple_choice",
    choices: ["90% N1", "7", "1", "2"],
    explanation: "Correct answer: 90% N1. Sources: Sys CAI Questions.pdf.",
    orderIndex: 85
  },
  {
    id: "sys-cai-086",
    deckId: "systems-cai-questions",
    question: "The _____ prop may not fully feather with the prop sync switch on.",
    answer: "Right",
    type: "multiple_choice",
    choices: ["Right", "Right squat switch", "Right main uplock switch", "3; 1"],
    explanation: "Correct answer: Right. Sources: Sys CAI Questions.pdf.",
    orderIndex: 86
  },
  {
    id: "sys-cai-087",
    deckId: "systems-cai-questions",
    question: "The prop synchrophaser actuator will recenter when?",
    answer: "The prop syn switch is moved to the OFF position",
    type: "multiple_choice",
    choices: ["The prop syn switch is moved to the OFF position", "Left squat switch", "Right squat switch", "Bleed Air Valve switch"],
    explanation: "Correct answer: The prop syn switch is moved to the OFF position. Sources: Sys CAI Questions.pdf.",
    orderIndex: 87
  },
  {
    id: "sys-cai-088",
    deckId: "systems-cai-questions",
    question: "While conducting a routine training flight the right prop suddenly advances to 2288 RPM. Your first action should be?",
    answer: "Attempt to adjust prop RPM",
    type: "multiple_choice",
    choices: ["Attempt to adjust prop RPM", "37,500 RPM", "The prop levers full forward", "False; Only if a prop linkage fails"],
    explanation: "Correct answer: Attempt to adjust prop RPM. Sources: Sys CAI Questions.pdf.",
    orderIndex: 88
  },
  {
    id: "sys-cai-089",
    deckId: "systems-cai-questions",
    question: "(T/F) If the primary governor fails the prop will either feather or remain at the current RPM setting...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 89
  },
  {
    id: "sys-cai-090",
    deckId: "systems-cai-questions",
    question: "If the prop linkage fails the prop will _____.",
    answer: "Advance to 2200 RPM; Remain at the current RPM",
    type: "multiple_choice",
    choices: ["Advance to 2200 RPM; Remain at the current RPM", "2200", "37,500 RPM", "1800; 2200"],
    explanation: "Correct answer: Advance to 2200 RPM; Remain at the current RPM. Sources: Sys CAI Questions.pdf.",
    orderIndex: 90
  },
  {
    id: "sys-cai-091",
    deckId: "systems-cai-questions",
    question: "A prop linkage failure will result in the prop either remaining at the last RPM setting or advancing to _____ RPM",
    answer: "2200",
    type: "multiple_choice",
    choices: ["2200", "1800; 2200", "Advance to 2200 RPM; Remain at the current RPM", "7"],
    explanation: "Correct answer: 2200. Sources: Sys CAI Questions.pdf.",
    orderIndex: 91
  },
  {
    id: "sys-cai-092",
    deckId: "systems-cai-questions",
    question: "The total fuel system capacity is _____ gallons, of which _____ gallons are usable.",
    answer: "387.6; 384",
    type: "multiple_choice",
    choices: ["387.6; 384", "4; 6", "7", "1"],
    explanation: "Correct answer: 387.6; 384. Sources: Sys CAI Questions.pdf.",
    orderIndex: 92
  },
  {
    id: "sys-cai-093",
    deckId: "systems-cai-questions",
    question: "Which of the following fuel system components are not dual powered?",
    answer: "Transfer pumps",
    type: "multiple_choice",
    choices: ["Transfer pumps", "One of the boost pumps has failed", "3; 1", "15;1"],
    explanation: "Correct answer: Transfer pumps. Sources: Sys CAI Questions.pdf.",
    orderIndex: 93
  },
  {
    id: "sys-cai-094",
    deckId: "systems-cai-questions",
    question: "Which of the following float switches will deenergize the transfer pump?",
    answer: "51 gallon; 59 gallon",
    type: "multiple_choice",
    choices: ["51 gallon; 59 gallon", "51; 54", "7", "1"],
    explanation: "Correct answer: 51 gallon; 59 gallon. Sources: Sys CAI Questions.pdf.",
    orderIndex: 94
  },
  {
    id: "sys-cai-095",
    deckId: "systems-cai-questions",
    question: "(T/F) The transfer pump is located in the nacelle tank and transfers fuel from the center section tank to the nacelle tank?",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 95
  },
  {
    id: "sys-cai-096",
    deckId: "systems-cai-questions",
    question: "Which of the following actions does not occur when the transfer pump switch is placed in the OVERRIDE position?",
    answer: "The output rate of the pump is increased",
    type: "multiple_choice",
    choices: ["The output rate of the pump is increased", "Oil pressure will be increased in the prop dome and blade angle will decrease", "3; 1", "15;1"],
    explanation: "Correct answer: The output rate of the pump is increased. Sources: Sys CAI Questions.pdf.",
    orderIndex: 96
  },
  {
    id: "sys-cai-097",
    deckId: "systems-cai-questions",
    question: "The boost pumps provide a pressure of approximately _____ psi to the engine driven high pressure pump.",
    answer: "30",
    type: "multiple_choice",
    choices: ["30", "30 minutes", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°", "7"],
    explanation: "Correct answer: 30. Sources: Sys CAI Questions.pdf.",
    orderIndex: 97
  },
  {
    id: "sys-cai-098",
    deckId: "systems-cai-questions",
    question: "How many fuel drains are on each wing?",
    answer: "5",
    type: "multiple_choice",
    choices: ["5", "5 o 7", "5; -11", "121.5 (VHF); 243.0 (UHF); 406.028 (MHz)"],
    explanation: "Correct answer: 5. Sources: Sys CAI Questions.pdf.",
    orderIndex: 98
  },
  {
    id: "sys-cai-099",
    deckId: "systems-cai-questions",
    question: "(T/F) The purge valve opens to vent air and excess fuel any time the starter switch is placed in the IGNITION and START position...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 99
  },
  {
    id: "sys-cai-100",
    deckId: "systems-cai-questions",
    question: "AVGAS is an emergency fuel and continuous use AVGAS is limited to _____ hours between overhaul.",
    answer: "150",
    type: "multiple_choice",
    choices: ["150", "7", "1", "2"],
    explanation: "Correct answer: 150. Sources: Sys CAI Questions.pdf.",
    orderIndex: 100
  },
  {
    id: "sys-cai-101",
    deckId: "systems-cai-questions",
    question: "The crossfeed valve is located on the outboard valve of the _____ wheel well.",
    answer: "Left",
    type: "multiple_choice",
    choices: ["Left", "Left squat switch", "Left Line Select Key No.1", "Select the left Line Select Key No. 2"],
    explanation: "Correct answer: Left. Sources: Sys CAI Questions.pdf.",
    orderIndex: 101
  },
  {
    id: "sys-cai-102",
    deckId: "systems-cai-questions",
    question: "While on a normal cross-country flight you suddenly get a flashing MASTER CAUTION light and a FUEL CROSSFEED annunciator light. Which of the following statements are true?",
    answer: "One of the boost pumps has failed",
    type: "multiple_choice",
    choices: ["One of the boost pumps has failed", "Abnormal generator paralleling exists; One of the current limiters has failed", "The electric elevator trim has failed", "Transfer pumps"],
    explanation: "Correct answer: One of the boost pumps has failed. Sources: Sys CAI Questions.pdf.",
    orderIndex: 102
  },
  {
    id: "sys-cai-103",
    deckId: "systems-cai-questions",
    question: "A failed transfer pump will leave up to _____ gallons of fuel trapped in the center section tank.",
    answer: "28",
    type: "multiple_choice",
    choices: ["28", "A flight plan adjustment may be in order since you just lost 28 gallons of usable fuel", "7", "1"],
    explanation: "Correct answer: 28. Sources: Sys CAI Questions.pdf.",
    orderIndex: 103
  },
  {
    id: "sys-cai-104",
    deckId: "systems-cai-questions",
    question: "In the middle of a 4 hour cross-country, a RH TRANSFER annunciator illuminates. Following the proper procedures you find 600 lbs of fuel in the right wing (total) and 300 lbs of fuel in the right nacelle tank. When you position the transfer pump switch to OVERRIDE, the light remains on. Which of the following is most correct?",
    answer: "A flight plan adjustment may be in order since you just lost 28 gallons of usable fuel",
    type: "multiple_choice",
    choices: ["A flight plan adjustment may be in order since you just lost 28 gallons of usable fuel", "28", "No buses will be deenergized", "From the ALT knob on the Flight Guidance Panel"],
    explanation: "Correct answer: A flight plan adjustment may be in order since you just lost 28 gallons of usable fuel. Sources: Sys CAI Questions.pdf.",
    orderIndex: 104
  },
  {
    id: "sys-cai-105",
    deckId: "systems-cai-questions",
    question: "(T/F) To identify which boost pump has failed, after the crossfeed valve has opened, you should place the crossfeed switch in the OPEN position...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 105
  },
  {
    id: "sys-cai-106",
    deckId: "systems-cai-questions",
    question: "After a boost pump failure, a rapid climbout using suction lift will cause a gradual power loss on the affected engine beginning at approximately _____ feet.",
    answer: "13000",
    type: "multiple_choice",
    choices: ["13000", "7", "1", "2"],
    explanation: "Correct answer: 13000. Sources: Sys CAI Questions.pdf.",
    orderIndex: 106
  },
  {
    id: "sys-cai-107",
    deckId: "systems-cai-questions",
    question: "While on a cross country with no divert fields, the left boost pump fails and the crossfeed opens. After an hour of flying in this condition, a significant fuel imbalance begins to develop. Which of the following is the best course of action?",
    answer: "Close the crossfeed valve and allow the engine on the high fuel side to suction lift",
    type: "multiple_choice",
    choices: ["Close the crossfeed valve and allow the engine on the high fuel side to suction lift", "The fuel drain collector tank is full; The battery is on", "Safety valve", "Multi-engine training"],
    explanation: "Correct answer: Close the crossfeed valve and allow the engine on the high fuel side to suction lift. Sources: Sys CAI Questions.pdf.",
    orderIndex: 107
  },
  {
    id: "sys-cai-108",
    deckId: "systems-cai-questions",
    question: "You may use suction lift for up to _____ hours before the engine-driven boost pump must be overhauled.",
    answer: "10",
    type: "multiple_choice",
    choices: ["10", "10; 99", "What airspeed the aircraft will be at in ~10 seconds", "7"],
    explanation: "Correct answer: 10. Sources: Sys CAI Questions.pdf.",
    orderIndex: 108
  },
  {
    id: "sys-cai-109",
    deckId: "systems-cai-questions",
    question: "Which of the following flight controls is NOT a primary flight control?",
    answer: "Wing flaps",
    type: "multiple_choice",
    choices: ["Wing flaps", "FLAP; WING FLAP MOTOR", "Power levers above the 79% switches, gear up, approach flaps", "3; 1"],
    explanation: "Correct answer: Wing flaps. Sources: Sys CAI Questions.pdf.",
    orderIndex: 109
  },
  {
    id: "sys-cai-110",
    deckId: "systems-cai-questions",
    question: "The primary flight controls are normally (in the training mission) _____ operated but can also be operated by electric servo motors in the AP/YD mode.",
    answer: "Mechanically",
    type: "multiple_choice",
    choices: ["Mechanically", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Mechanically. Sources: Sys CAI Questions.pdf.",
    orderIndex: 110
  },
  {
    id: "sys-cai-111",
    deckId: "systems-cai-questions",
    question: "(T/F) A Go Around button is located on both the pilot’s and the copilot’s yokes...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 111
  },
  {
    id: "sys-cai-112",
    deckId: "systems-cai-questions",
    question: "(T/F) The rudder pedals are adjustable to an infinite number of positions to accommodate any size pilot...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 112
  },
  {
    id: "sys-cai-113",
    deckId: "systems-cai-questions",
    question: "You steer the nosewheel with the _____.",
    answer: "Rudder pedals",
    type: "multiple_choice",
    choices: ["Rudder pedals", "Rudder", "3; 1", "15;1"],
    explanation: "Correct answer: Rudder pedals. Sources: Sys CAI Questions.pdf.",
    orderIndex: 113
  },
  {
    id: "sys-cai-114",
    deckId: "systems-cai-questions",
    question: "Which of the following secondary controls are NOT installed on the T-44C?",
    answer: "Spoilers",
    type: "multiple_choice",
    choices: ["Spoilers", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Spoilers. Sources: Sys CAI Questions.pdf.",
    orderIndex: 114
  },
  {
    id: "sys-cai-115",
    deckId: "systems-cai-questions",
    question: "(T/F) On the T-44C, wing flaps are considered a secondary flight control...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 115
  },
  {
    id: "sys-cai-116",
    deckId: "systems-cai-questions",
    question: "The elevator trim tab incorporates _____ action to increase the effective surface area thereby increasing the manual force required to deflect the elevator.",
    answer: "Anti-servo",
    type: "multiple_choice",
    choices: ["Anti-servo", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Anti-servo. Sources: Sys CAI Questions.pdf.",
    orderIndex: 116
  },
  {
    id: "sys-cai-117",
    deckId: "systems-cai-questions",
    question: "In the event that both electric trim switches are activated simultaneously which switch would take priority?",
    answer: "Pilot’s",
    type: "multiple_choice",
    choices: ["Pilot’s", "A drift angle pointer that shows the pilot the aircraft’s course across the ground.", "Pilot alternate static air", "Tests are automatic when the pilot turns the V/UHF Transceiver on"],
    explanation: "Correct answer: Pilot’s. Sources: Sys CAI Questions.pdf.",
    orderIndex: 117
  },
  {
    id: "sys-cai-118",
    deckId: "systems-cai-questions",
    question: "(T/F) Aileron trim tabs are located on both ailerons to reduce the control pressure in the roll axis...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 118
  },
  {
    id: "sys-cai-119",
    deckId: "systems-cai-questions",
    question: "The aileron trim tab is adjusted by the trim wheel on the control pedestal with the amount of deflection indicated in relative units. Full travel of the control wheel is equivalent to _____ degrees of up and down tab movement.",
    answer: "15",
    type: "multiple_choice",
    choices: ["15", "15;1", "7", "1"],
    explanation: "Correct answer: 15. Sources: Sys CAI Questions.pdf.",
    orderIndex: 119
  },
  {
    id: "sys-cai-120",
    deckId: "systems-cai-questions",
    question: "With the left engine inoperative, which direction should the rudder trim control wheel be turned?",
    answer: "Right",
    type: "multiple_choice",
    choices: ["Right", "Right squat switch", "Right main uplock switch", "3; 1"],
    explanation: "Correct answer: Right. Sources: Sys CAI Questions.pdf.",
    orderIndex: 120
  },
  {
    id: "sys-cai-121",
    deckId: "systems-cai-questions",
    question: "When the rudder trim control wheel is turned to the left which side of the rudder will the trim tab move to?",
    answer: "Right",
    type: "multiple_choice",
    choices: ["Right", "Right squat switch", "Right main uplock switch", "3; 1"],
    explanation: "Correct answer: Right. Sources: Sys CAI Questions.pdf.",
    orderIndex: 121
  },
  {
    id: "sys-cai-122",
    deckId: "systems-cai-questions",
    question: "The APPROACH position on the flap handle is equivalent to _____ percent of flap travel.",
    answer: "35",
    type: "multiple_choice",
    choices: ["35", "7", "1", "2"],
    explanation: "Correct answer: 35. Sources: Sys CAI Questions.pdf.",
    orderIndex: 122
  },
  {
    id: "sys-cai-123",
    deckId: "systems-cai-questions",
    question: "The DOWN position on the flap handle is equivalent to _____ degrees.",
    answer: "43",
    type: "multiple_choice",
    choices: ["43", "7", "1", "2"],
    explanation: "Correct answer: 43. Sources: Sys CAI Questions.pdf.",
    orderIndex: 123
  },
  {
    id: "sys-cai-124",
    deckId: "systems-cai-questions",
    question: "Which of the following CBs, when tripped, will prevent flap actuation?",
    answer: "FLAP; WING FLAP MOTOR",
    type: "multiple_choice",
    choices: ["FLAP; WING FLAP MOTOR", "Wing flaps", "Deactivates the landing gear motor and prevents overtravel of the gear.", "3; 1"],
    explanation: "Correct answer: FLAP; WING FLAP MOTOR. Sources: Sys CAI Questions.pdf.",
    orderIndex: 124
  },
  {
    id: "sys-cai-125",
    deckId: "systems-cai-questions",
    question: "The aircraft should never be towed with the _____ installed as serious steering linkage damage can result.",
    answer: "Rudder",
    type: "multiple_choice",
    choices: ["Rudder", "Rudder pedals", "3; 1", "15;1"],
    explanation: "Correct answer: Rudder. Sources: Sys CAI Questions.pdf.",
    orderIndex: 125
  },
  {
    id: "sys-cai-126",
    deckId: "systems-cai-questions",
    question: "Which of the following items is NOT positively locked by the flight control lock?",
    answer: "Wing flaps",
    type: "multiple_choice",
    choices: ["Wing flaps", "FLAP; WING FLAP MOTOR", "Power levers above the 79% switches, gear up, approach flaps", "3; 1"],
    explanation: "Correct answer: Wing flaps. Sources: Sys CAI Questions.pdf.",
    orderIndex: 126
  },
  {
    id: "sys-cai-127",
    deckId: "systems-cai-questions",
    question: "The landing gear system is retractable, tricycle type and _____ operated.",
    answer: "Electrically",
    type: "multiple_choice",
    choices: ["Electrically", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Electrically. Sources: Sys CAI Questions.pdf.",
    orderIndex: 127
  },
  {
    id: "sys-cai-128",
    deckId: "systems-cai-questions",
    question: "To prevent coasting and overtravel of the landing gear, the T-44C uses which of the following?",
    answer: "Dynamic braking; Limit switches",
    type: "multiple_choice",
    choices: ["Dynamic braking; Limit switches", "Activate the emergency braking system", "Power levers above the 79% switches, gear up, approach flaps", "3; 1"],
    explanation: "Correct answer: Dynamic braking; Limit switches. Sources: Sys CAI Questions.pdf.",
    orderIndex: 128
  },
  {
    id: "sys-cai-129",
    deckId: "systems-cai-questions",
    question: "Which of the following situations will NOT illuminate the two red bulbs in the landing gear control switch?",
    answer: "Power levers above the 79% switches, gear up, approach flaps",
    type: "multiple_choice",
    choices: ["Power levers above the 79% switches, gear up, approach flaps", "The tests are automatic upon power up", "An error message or code appears on the identification screen after power up.", "Wing flaps"],
    explanation: "Correct answer: Power levers above the 79% switches, gear up, approach flaps. Sources: Sys CAI Questions.pdf.",
    orderIndex: 129
  },
  {
    id: "sys-cai-130",
    deckId: "systems-cai-questions",
    question: "Normal landing gear extension time is _____ to _____ seconds.",
    answer: "4; 6",
    type: "multiple_choice",
    choices: ["4; 6", "4", "387.6; 384", "Select the ENT key, then the 4 key, followed by the ENT key"],
    explanation: "Correct answer: 4; 6. Sources: Sys CAI Questions.pdf.",
    orderIndex: 130
  },
  {
    id: "sys-cai-131",
    deckId: "systems-cai-questions",
    question: "Under which of the following conditions will the red WHEELS UP light and the light in the gear handle illuminate simultaneously?",
    answer: "Both power levers below the 79% N1 switch with the gear up; Flaps extended beyond the approach position with the gear up",
    type: "multiple_choice",
    choices: ["Both power levers below the 79% N1 switch with the gear up; Flaps extended beyond the approach position with the gear up", "Power levers above the 79% switches, gear up, approach flaps", "The tests are automatic upon power up", "The prop syn switch is moved to the OFF position"],
    explanation: "Correct answer: Both power levers below the 79% N1 switch with the gear up; Flaps extended beyond the approach position with the gear up. Sources: Sys CAI Questions.pdf.",
    orderIndex: 131
  },
  {
    id: "sys-cai-132",
    deckId: "systems-cai-questions",
    question: "(T/F) With the flaps up in flight, the WHEELS UP light on the glareshield can be extinguished by pressing the WARN HORN SILENCE button on the copilot subpanel...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 132
  },
  {
    id: "sys-cai-133",
    deckId: "systems-cai-questions",
    question: "Which of the following switches prevents the landing gear from being retracted on the ground?",
    answer: "Right squat switch",
    type: "multiple_choice",
    choices: ["Right squat switch", "Left squat switch", "Right main uplock switch", "Right"],
    explanation: "Correct answer: Right squat switch. Sources: Sys CAI Questions.pdf.",
    orderIndex: 133
  },
  {
    id: "sys-cai-134",
    deckId: "systems-cai-questions",
    question: "Which switch opens the ambient air solenoids in flight and allows the cabin to pressurize?",
    answer: "Left squat switch",
    type: "multiple_choice",
    choices: ["Left squat switch", "Right squat switch", "Left", "Bleed Air Valve switch"],
    explanation: "Correct answer: Left squat switch. Sources: Sys CAI Questions.pdf.",
    orderIndex: 134
  },
  {
    id: "sys-cai-135",
    deckId: "systems-cai-questions",
    question: "If the PROP SYNC annunciator light illuminates when the prop sync switch is placed to the ON position, which landing gear switch is OPEN?",
    answer: "Right main uplock switch",
    type: "multiple_choice",
    choices: ["Right main uplock switch", "Right squat switch", "Right", "Left squat switch"],
    explanation: "Correct answer: Right main uplock switch. Sources: Sys CAI Questions.pdf.",
    orderIndex: 135
  },
  {
    id: "sys-cai-136",
    deckId: "systems-cai-questions",
    question: "(T/F) While holding the electric heater switch in the GRD MAX position, the generator load remains the same as the generator load with the switch in the NORM position. This is an indication of the left main gear in the up position...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 136
  },
  {
    id: "sys-cai-137",
    deckId: "systems-cai-questions",
    question: "The landing gear up limit switch does which of the following functions?",
    answer: "Deactivates the g-meter when the landing gear is extended",
    type: "multiple_choice",
    choices: ["Deactivates the g-meter when the landing gear is extended", "Deactivates the landing gear motor and prevents overtravel of the gear.", "Power levers above the 79% switches, gear up, approach flaps", "3; 1"],
    explanation: "Correct answer: Deactivates the g-meter when the landing gear is extended. Sources: Sys CAI Questions.pdf.",
    orderIndex: 137
  },
  {
    id: "sys-cai-138",
    deckId: "systems-cai-questions",
    question: "The landing gear down limit switch does which of the following functions?",
    answer: "Deactivates the landing gear motor and prevents overtravel of the gear.",
    type: "multiple_choice",
    choices: ["Deactivates the landing gear motor and prevents overtravel of the gear.", "Deactivates the g-meter when the landing gear is extended", "FLAP; WING FLAP MOTOR", "Power levers above the 79% switches, gear up, approach flaps"],
    explanation: "Correct answer: Deactivates the landing gear motor and prevents overtravel of the gear.. Sources: Sys CAI Questions.pdf.",
    orderIndex: 138
  },
  {
    id: "sys-cai-139",
    deckId: "systems-cai-questions",
    question: "The recommended airspeed for manually extending the landing gear is _____ KIAS.",
    answer: "120",
    type: "multiple_choice",
    choices: ["120", "7", "1", "2"],
    explanation: "Correct answer: 120. Sources: Sys CAI Questions.pdf.",
    orderIndex: 139
  },
  {
    id: "sys-cai-140",
    deckId: "systems-cai-questions",
    question: "(T/F) After takeoff on a long cross-country, a failure of the electric motor leaves the landing gear down and locked. Under these circumstances manual retraction of the landing gear is possible...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 140
  },
  {
    id: "sys-cai-141",
    deckId: "systems-cai-questions",
    question: "(T/F) With a loss of brakes while attempting to taxi the pilot should activate the emergency air brake system to bring the aircraft to a stop...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 141
  },
  {
    id: "sys-cai-142",
    deckId: "systems-cai-questions",
    question: "Which of the following steps is NOT a proper procedure to be performed in the event of a wheel brake failure?",
    answer: "Activate the emergency braking system",
    type: "multiple_choice",
    choices: ["Activate the emergency braking system", "Dynamic braking; Limit switches", "The oil system capacity is 20 qts", "3; 1"],
    explanation: "Correct answer: Activate the emergency braking system. Sources: Sys CAI Questions.pdf.",
    orderIndex: 142
  },
  {
    id: "sys-cai-143",
    deckId: "systems-cai-questions",
    question: "The amount of nose wheel steering available by using the rudder pedals only (no brakes) is _____ deg left and _____ deg right.",
    answer: "12; 14",
    type: "multiple_choice",
    choices: ["12; 14", "14", "7", "1"],
    explanation: "Correct answer: 12; 14. Sources: Sys CAI Questions.pdf.",
    orderIndex: 143
  },
  {
    id: "sys-cai-144",
    deckId: "systems-cai-questions",
    question: "(T/F) While in flight, pressing the rudder pedals will move the nose wheel slightly within the wheel well...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 144
  },
  {
    id: "sys-cai-145",
    deckId: "systems-cai-questions",
    question: "The pressurization control system controls only the _____ of air from the pressure vessel to achieve a pressure differential.",
    answer: "Outflow",
    type: "multiple_choice",
    choices: ["Outflow", "Outflow valve; Safety valve", "3; 1", "15;1"],
    explanation: "Correct answer: Outflow. Sources: Sys CAI Questions.pdf.",
    orderIndex: 145
  },
  {
    id: "sys-cai-146",
    deckId: "systems-cai-questions",
    question: "Air used to pressure the main cabin is taken from which of the following areas?",
    answer: "Bleed air from the compressor section and ambient air",
    type: "multiple_choice",
    choices: ["Bleed air from the compressor section and ambient air", "Bleed Air Valve switch", "Pilot alternate static air", "When an ILS/DME is from a co-located VOR"],
    explanation: "Correct answer: Bleed air from the compressor section and ambient air. Sources: Sys CAI Questions.pdf.",
    orderIndex: 146
  },
  {
    id: "sys-cai-147",
    deckId: "systems-cai-questions",
    question: "Which of the following components contain a preadjusted valve to ensure that the cabin pressure differential does not exceed 4.9 psi?",
    answer: "Safety valve",
    type: "multiple_choice",
    choices: ["Safety valve", "Outflow valve; Safety valve", "Bleed Air Valve switch", "Close the crossfeed valve and allow the engine on the high fuel side to suction lift"],
    explanation: "Correct answer: Safety valve. Sources: Sys CAI Questions.pdf.",
    orderIndex: 147
  },
  {
    id: "sys-cai-148",
    deckId: "systems-cai-questions",
    question: "The rate knob on the cabin pressure controller allows the operator to control the cabin rate of climb from _____ fpm to _____ fpm.",
    answer: "50; 2000",
    type: "multiple_choice",
    choices: ["50; 2000", "50’ 2.9”", "The battery has a charge that is less than 50%", "7"],
    explanation: "Correct answer: 50; 2000. Sources: Sys CAI Questions.pdf.",
    orderIndex: 148
  },
  {
    id: "sys-cai-149",
    deckId: "systems-cai-questions",
    question: "Which of the following components incorporate a negative relief valve to ensure that the cabin pressure differential remains positive?",
    answer: "Outflow valve; Safety valve",
    type: "multiple_choice",
    choices: ["Outflow valve; Safety valve", "Safety valve", "Outflow", "Bleed Air Valve switch"],
    explanation: "Correct answer: Outflow valve; Safety valve. Sources: Sys CAI Questions.pdf.",
    orderIndex: 149
  },
  {
    id: "sys-cai-150",
    deckId: "systems-cai-questions",
    question: "(T/F) Moving the cabin pressure controller switch to the DUMP position will open the safety valve and completely relieve all cabin pressure...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 150
  },
  {
    id: "sys-cai-151",
    deckId: "systems-cai-questions",
    question: "Prior to takeoff, with both engines running, the safety valve is in the _____ position, and the outflow valve is in the _____ position.",
    answer: "Open; closed",
    type: "multiple_choice",
    choices: ["Open; closed", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Open; closed. Sources: Sys CAI Questions.pdf.",
    orderIndex: 151
  },
  {
    id: "sys-cai-152",
    deckId: "systems-cai-questions",
    question: "To avoid excessive pressure bump after takeoff, the _____ Landing Gear Squat Switch opens to remove electrical power from the Preset and Safety Valve Solenoid actuates a time delay relay.",
    answer: "Left",
    type: "multiple_choice",
    choices: ["Left", "Left squat switch", "Left Line Select Key No.1", "Select the left Line Select Key No. 2"],
    explanation: "Correct answer: Left. Sources: Sys CAI Questions.pdf.",
    orderIndex: 152
  },
  {
    id: "sys-cai-153",
    deckId: "systems-cai-questions",
    question: "How many heating elements are activated in flight with the Electric Heat Switch in the NORM position?",
    answer: "4",
    type: "multiple_choice",
    choices: ["4", "4; 6", "Select the ENT key, then the 4 key, followed by the ENT key", "7"],
    explanation: "Correct answer: 4. Sources: Sys CAI Questions.pdf.",
    orderIndex: 153
  },
  {
    id: "sys-cai-154",
    deckId: "systems-cai-questions",
    question: "The switch that actuates a solenoid in the flow control unit of the engine to bring warm compressed air to the cabin is?",
    answer: "Bleed Air Valve switch",
    type: "multiple_choice",
    choices: ["Bleed Air Valve switch", "Bleed air from the compressor section and ambient air", "Safety valve", "Left squat switch"],
    explanation: "Correct answer: Bleed Air Valve switch. Sources: Sys CAI Questions.pdf.",
    orderIndex: 154
  },
  {
    id: "sys-cai-155",
    deckId: "systems-cai-questions",
    question: "(T/F) With the Mode Selector switch in the AUTO position, moving the MANUAL TEMP INCR/DECR switch will have no effect on the cabin temp...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 155
  },
  {
    id: "sys-cai-156",
    deckId: "systems-cai-questions",
    question: "On a very cold day, maximum heating while on the ground may be obtained by positioning the electric heat switch in which of the following positions?",
    answer: "GRD MAX",
    type: "multiple_choice",
    choices: ["GRD MAX", "Max allowable power", "3; 1", "15;1"],
    explanation: "Correct answer: GRD MAX. Sources: Sys CAI Questions.pdf.",
    orderIndex: 156
  },
  {
    id: "sys-cai-157",
    deckId: "systems-cai-questions",
    question: "While operating on a cold winter morning with the electric heat on, your aircraft encounters icing conditions. Which of the following items, when turned on, will secure the electric heater?",
    answer: "Windshield heat",
    type: "multiple_choice",
    choices: ["Windshield heat", "Windshield heat; Windshield wipers", "3; 1", "15;1"],
    explanation: "Correct answer: Windshield heat. Sources: Sys CAI Questions.pdf.",
    orderIndex: 157
  },
  {
    id: "sys-cai-158",
    deckId: "systems-cai-questions",
    question: "(T/F) To prevent electrical system overload from occurring, the Electric Heater will be locked out if either the windshield heat, prop deice, and engine lip boot heat are operated simultaneously with the electric heater...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 158
  },
  {
    id: "sys-cai-159",
    deckId: "systems-cai-questions",
    question: "The oxygen supply cylinder is located behind the aft pressure bulkhead and has a maximum capacity of _____ cubic feet.",
    answer: "49",
    type: "multiple_choice",
    choices: ["49", "7", "1", "2"],
    explanation: "Correct answer: 49. Sources: Sys CAI Questions.pdf.",
    orderIndex: 159
  },
  {
    id: "sys-cai-160",
    deckId: "systems-cai-questions",
    question: "When not in use the diluter demand regulator masks should be stowed with the regulator lever in which of the following positions?",
    answer: "100%",
    type: "multiple_choice",
    choices: ["100%", "7", "1", "2"],
    explanation: "Correct answer: 100%. Sources: Sys CAI Questions.pdf.",
    orderIndex: 160
  },
  {
    id: "sys-cai-161",
    deckId: "systems-cai-questions",
    question: "When the windshield heat is activated a controller will maintain a windshield surface temperature of _____°F.",
    answer: "95",
    type: "multiple_choice",
    choices: ["95", "7", "1", "2"],
    explanation: "Correct answer: 95. Sources: Sys CAI Questions.pdf.",
    orderIndex: 161
  },
  {
    id: "sys-cai-162",
    deckId: "systems-cai-questions",
    question: "Which of the following indications will you notice on the engine instruments when the ice vanes are extended in flight?",
    answer: "Decrease in torque, increase in ITT",
    type: "multiple_choice",
    choices: ["Decrease in torque, increase in ITT", "Oil pressure will be increased in the prop dome and blade angle will decrease", "3; 1", "15;1"],
    explanation: "Correct answer: Decrease in torque, increase in ITT. Sources: Sys CAI Questions.pdf.",
    orderIndex: 162
  },
  {
    id: "sys-cai-163",
    deckId: "systems-cai-questions",
    question: "During the propeller deice ground test, you notice during the third cycle that the amperage is 6 amps. Assuming that the first cycle powered the RH prop outboard segments, which of the following statements is correct?",
    answer: "Two outboard segments on the LH prop are inoperative",
    type: "multiple_choice",
    choices: ["Two outboard segments on the LH prop are inoperative", "Attempt to adjust prop RPM", "The prop levers full forward", "An ID is enunciated on the RTU"],
    explanation: "Correct answer: Two outboard segments on the LH prop are inoperative. Sources: Sys CAI Questions.pdf.",
    orderIndex: 163
  },
  {
    id: "sys-cai-164",
    deckId: "systems-cai-questions",
    question: "Which of the following items when activated will NOT cause the standby compass to display invalid magnetic headings?",
    answer: "Propeller deice",
    type: "multiple_choice",
    choices: ["Propeller deice", "Propeller pitch", "3; 1", "15;1"],
    explanation: "Correct answer: Propeller deice. Sources: Sys CAI Questions.pdf.",
    orderIndex: 164
  },
  {
    id: "sys-cai-165",
    deckId: "systems-cai-questions",
    question: "(T/F) The windshield anti-ice heat must be secured in order for the standby wet compass to provide accurate heading information...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 165
  },
  {
    id: "sys-cai-166",
    deckId: "systems-cai-questions",
    question: "With the left engine failed in icing conditions, the pneumatic system will _____.",
    answer: "Work normally",
    type: "multiple_choice",
    choices: ["Work normally", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Work normally. Sources: Sys CAI Questions.pdf.",
    orderIndex: 166
  },
  {
    id: "sys-cai-167",
    deckId: "systems-cai-questions",
    question: "The ESIS has an _____ that connects to the aircraft Pitot-Static System and provides baro corrected altitude, airspeed, mach number, and vertical speed information.",
    answer: "Internal data computer",
    type: "multiple_choice",
    choices: ["Internal data computer", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Internal data computer. Sources: Sys CAI Questions.pdf.",
    orderIndex: 167
  },
  {
    id: "sys-cai-168",
    deckId: "systems-cai-questions",
    question: "What provides static air to the air data computer if the primary static ports become blocked?",
    answer: "Pilot alternate static air",
    type: "multiple_choice",
    choices: ["Pilot alternate static air", "Pilot’s", "Bleed Air Valve switch", "Bleed air from the compressor section and ambient air"],
    explanation: "Correct answer: Pilot alternate static air. Sources: Sys CAI Questions.pdf.",
    orderIndex: 168
  },
  {
    id: "sys-cai-169",
    deckId: "systems-cai-questions",
    question: "What does the trend vector show on the ASI?",
    answer: "What airspeed the aircraft will be at in ~10 seconds",
    type: "multiple_choice",
    choices: ["What airspeed the aircraft will be at in ~10 seconds", "No buses will be deenergized", "Oil pressure will be increased in the prop dome and blade angle will decrease", "A configuration error page on the RTu will display or the RTU displays will be blank"],
    explanation: "Correct answer: What airspeed the aircraft will be at in ~10 seconds. Sources: Sys CAI Questions.pdf.",
    orderIndex: 169
  },
  {
    id: "sys-cai-170",
    deckId: "systems-cai-questions",
    question: "(T/F) the airspeed tape auto adjusts and shows the V /M airspeed for the current altitude the MO MO aircraft is at...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 170
  },
  {
    id: "sys-cai-171",
    deckId: "systems-cai-questions",
    question: "The airspeed tape has 4 fixed airspeed references that do not change. From the list below, select two fo those airspeeds...",
    answer: "Vfe Dn; Vfe App",
    type: "multiple_choice",
    choices: ["Vfe Dn; Vfe App", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Vfe Dn; Vfe App. Sources: Sys CAI Questions.pdf.",
    orderIndex: 171
  },
  {
    id: "sys-cai-172",
    deckId: "systems-cai-questions",
    question: "What is the significance of the bar under the triangle on top of the attitude indicator as marked by the yellow arrow?",
    answer: "It is a slip/skid indicator that has replaced the conventional “ball” in an inclinometer",
    type: "multiple_choice",
    choices: ["It is a slip/skid indicator that has replaced the conventional “ball” in an inclinometer", "The battery has a charge that is less than 50%", "Yaw Damper has been turned on.", "One of the boost pumps has failed"],
    explanation: "Correct answer: It is a slip/skid indicator that has replaced the conventional “ball” in an inclinometer. Sources: Sys CAI Questions.pdf.",
    orderIndex: 172
  },
  {
    id: "sys-cai-173",
    deckId: "systems-cai-questions",
    question: "What occurs when the attitude indicator exceeds +30° nose up or -20° nose down?",
    answer: "Excessive pitch chevrons will appear on the attitude indicator",
    type: "multiple_choice",
    choices: ["Excessive pitch chevrons will appear on the attitude indicator", "A configuration error page on the RTu will display or the RTU displays will be blank", "Propeller pitch", "The starter will energize"],
    explanation: "Correct answer: Excessive pitch chevrons will appear on the attitude indicator. Sources: Sys CAI Questions.pdf.",
    orderIndex: 173
  },
  {
    id: "sys-cai-174",
    deckId: "systems-cai-questions",
    question: "When does the declutter function occur on the ADI?",
    answer: "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°",
    type: "multiple_choice",
    choices: ["When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°", "20", "30", "30 minutes"],
    explanation: "Correct answer: When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°. Sources: Sys CAI Questions.pdf.",
    orderIndex: 174
  },
  {
    id: "sys-cai-175",
    deckId: "systems-cai-questions",
    question: "How does the pilot change the altitude assignment in the pre-select altitude window?",
    answer: "From the ALT knob on the Flight Guidance Panel",
    type: "multiple_choice",
    choices: ["From the ALT knob on the Flight Guidance Panel", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN", "Radio panel lights", "An ID is enunciated on the RTU"],
    explanation: "Correct answer: From the ALT knob on the Flight Guidance Panel. Sources: Sys CAI Questions.pdf.",
    orderIndex: 175
  },
  {
    id: "sys-cai-176",
    deckId: "systems-cai-questions",
    question: "The pilot notices a yellow line under the altimeter setting on the pilot’s PFD. What does this yellow line indicate?",
    answer: "The pilot and co-pilot’s altimeter settings are different by more than .02 inHg on each respective PFD",
    type: "multiple_choice",
    choices: ["The pilot and co-pilot’s altimeter settings are different by more than .02 inHg on each respective PFD", "Pilot’s", "By selecting TEST on the Radar menu", "Tests are automatic when the pilot turns the V/UHF Transceiver on"],
    explanation: "Correct answer: The pilot and co-pilot’s altimeter settings are different by more than .02 inHg on each respective PFD. Sources: Sys CAI Questions.pdf.",
    orderIndex: 176
  },
  {
    id: "sys-cai-177",
    deckId: "systems-cai-questions",
    question: "When does radio altitude start to come into view on the ADI?",
    answer: "2500 ft AGL",
    type: "multiple_choice",
    choices: ["2500 ft AGL", "7", "1", "2"],
    explanation: "Correct answer: 2500 ft AGL. Sources: Sys CAI Questions.pdf.",
    orderIndex: 177
  },
  {
    id: "sys-cai-178",
    deckId: "systems-cai-questions",
    question: "At what altitude does the brown scale, indicating the ground, come into view on the altimeter tape?",
    answer: "270’",
    type: "multiple_choice",
    choices: ["270’", "7", "1", "2"],
    explanation: "Correct answer: 270’. Sources: Sys CAI Questions.pdf.",
    orderIndex: 178
  },
  {
    id: "sys-cai-179",
    deckId: "systems-cai-questions",
    question: "What does the blue bar indicate on the altimeter tape?",
    answer: "Decision height; Minimum descent altitude",
    type: "multiple_choice",
    choices: ["Decision height; Minimum descent altitude", "Sets the FD command bars to the current aircraft altitude", "3; 1", "15;1"],
    explanation: "Correct answer: Decision height; Minimum descent altitude. Sources: Sys CAI Questions.pdf.",
    orderIndex: 179
  },
  {
    id: "sys-cai-180",
    deckId: "systems-cai-questions",
    question: "What does the green circle represent on the HSI?",
    answer: "A drift angle pointer that shows the pilot the aircraft’s course across the ground.",
    type: "multiple_choice",
    choices: ["A drift angle pointer that shows the pilot the aircraft’s course across the ground.", "Pilot’s", "Pilot alternate static air", "The battery has a charge that is less than 50%"],
    explanation: "Correct answer: A drift angle pointer that shows the pilot the aircraft’s course across the ground.. Sources: Sys CAI Questions.pdf.",
    orderIndex: 180
  },
  {
    id: "sys-cai-181",
    deckId: "systems-cai-questions",
    question: "How does the pilot test the Weather Radar?",
    answer: "By selecting TEST on the Radar menu",
    type: "multiple_choice",
    choices: ["By selecting TEST on the Radar menu", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN", "By selecting the adjacent Line Select Key twice", "An ID is enunciated on the RTU"],
    explanation: "Correct answer: By selecting TEST on the Radar menu. Sources: Sys CAI Questions.pdf.",
    orderIndex: 181
  },
  {
    id: "sys-cai-182",
    deckId: "systems-cai-questions",
    question: "How does the pilot bring up the Radar menu?",
    answer: "By selecting the RADAR key on the DCP; By selecting the right LSK 2 key labeled RADAR on the PFD",
    type: "multiple_choice",
    choices: ["By selecting the RADAR key on the DCP; By selecting the right LSK 2 key labeled RADAR on the PFD", "By selecting TEST on the Radar menu", "By selecting the adjacent Line Select Key twice", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN"],
    explanation: "Correct answer: By selecting the RADAR key on the DCP; By selecting the right LSK 2 key labeled RADAR on the PFD. Sources: Sys CAI Questions.pdf.",
    orderIndex: 182
  },
  {
    id: "sys-cai-183",
    deckId: "systems-cai-questions",
    question: "What happens to the Weather Radar 60 seconds after the aircraft has landed if it was on and transmitting in flight?",
    answer: "Automatically goes to STBY",
    type: "multiple_choice",
    choices: ["Automatically goes to STBY", "The autopilot disconnects; The FD goes to wings level and 7° nose up", "3; 1", "15;1"],
    explanation: "Correct answer: Automatically goes to STBY. Sources: Sys CAI Questions.pdf.",
    orderIndex: 183
  },
  {
    id: "sys-cai-184",
    deckId: "systems-cai-questions",
    question: "What color on the Weather Radar display represents the most precipitation?",
    answer: "Magenta",
    type: "multiple_choice",
    choices: ["Magenta", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Magenta. Sources: Sys CAI Questions.pdf.",
    orderIndex: 184
  },
  {
    id: "sys-cai-185",
    deckId: "systems-cai-questions",
    question: "What color on the Weather Radar display represents the least amount of precipitation?",
    answer: "Green",
    type: "multiple_choice",
    choices: ["Green", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Green. Sources: Sys CAI Questions.pdf.",
    orderIndex: 185
  },
  {
    id: "sys-cai-186",
    deckId: "systems-cai-questions",
    question: "What is the minimum time the ESIS will operate with 50% charge?",
    answer: "30 minutes",
    type: "multiple_choice",
    choices: ["30 minutes", "30", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°", "7"],
    explanation: "Correct answer: 30 minutes. Sources: Sys CAI Questions.pdf.",
    orderIndex: 186
  },
  {
    id: "sys-cai-187",
    deckId: "systems-cai-questions",
    question: "What NAV source is the ESIS configured to receive NAV information from when selected from the submenu?",
    answer: "NAV1",
    type: "multiple_choice",
    choices: ["NAV1", "The NAV1 Main Display Page on the RTU", "The Preset Page which is accessed from the NAV1 Main Display Page", "It is automatic when an ILS frequency is tuned into the NAV1 receiver"],
    explanation: "Correct answer: NAV1. Sources: Sys CAI Questions.pdf.",
    orderIndex: 187
  },
  {
    id: "sys-cai-188",
    deckId: "systems-cai-questions",
    question: "How does the pilot bring up the CDI and glide slope indicator on the ESIS?",
    answer: "It is automatic when an ILS frequency is tuned into the NAV1 receiver",
    type: "multiple_choice",
    choices: ["It is automatic when an ILS frequency is tuned into the NAV1 receiver", "NAV1", "The tests are automatic upon power up", "The NAV1 Main Display Page on the RTU"],
    explanation: "Correct answer: It is automatic when an ILS frequency is tuned into the NAV1 receiver. Sources: Sys CAI Questions.pdf.",
    orderIndex: 188
  },
  {
    id: "sys-cai-189",
    deckId: "systems-cai-questions",
    question: "Select the functions of the adjustment knob on the ESIS when the Menu page is not displayed.",
    answer: "When turned it adjusts the barometric pressure setting; When pushed it sets standard barometric setting",
    type: "multiple_choice",
    choices: ["When turned it adjusts the barometric pressure setting; When pushed it sets standard barometric setting", "Yaw Damper has been turned on.", "Sets the FD command bars to the current aircraft altitude", "It is automatic when an ILS frequency is tuned into the NAV1 receiver"],
    explanation: "Correct answer: When turned it adjusts the barometric pressure setting; When pushed it sets standard barometric setting. Sources: Sys CAI Questions.pdf.",
    orderIndex: 189
  },
  {
    id: "sys-cai-190",
    deckId: "systems-cai-questions",
    question: "Select all the functions of the adjustment knob on the ESIS after the menu button has been selected.",
    answer: "The knob is pushed to select a menu item; The knob is turned to scroll through the menu items",
    type: "multiple_choice",
    choices: ["The knob is pushed to select a menu item; The knob is turned to scroll through the menu items", "Select the MAN key", "Left Line Select Key No.1", "Yaw Damper has been turned on."],
    explanation: "Correct answer: The knob is pushed to select a menu item; The knob is turned to scroll through the menu items. Sources: Sys CAI Questions.pdf.",
    orderIndex: 190
  },
  {
    id: "sys-cai-191",
    deckId: "systems-cai-questions",
    question: "(T/F) For flight, the proper position for the ESIS ON/ARMED/OFF switch is OFF until an electrical problem is experienced, at which time the pilot can select the ON/ARM position...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 191
  },
  {
    id: "sys-cai-192",
    deckId: "systems-cai-questions",
    question: "How is the battery source tested on the ESIS?",
    answer: "By selecting the ON/ARMED/OFF switch to TEST and ensuring the AUX TEST light illuminates for 5; seconds or more.",
    type: "multiple_choice",
    choices: ["By selecting the ON/ARMED/OFF switch to TEST and ensuring the AUX TEST light illuminates for 5; seconds or more.", "By selecting TEST on the Radar menu", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN", "Only when a red annunciator light illuminates"],
    explanation: "Correct answer: By selecting the ON/ARMED/OFF switch to TEST and ensuring the AUX TEST light illuminates for 5; seconds or more.. Sources: Sys CAI Questions.pdf.",
    orderIndex: 192
  },
  {
    id: "sys-cai-193",
    deckId: "systems-cai-questions",
    question: "The AUX BATT switch is moved to the TEST position and AUX TEST light illuminates for 2 seconds. What does this indicate?",
    answer: "The battery has a charge that is less than 50%",
    type: "multiple_choice",
    choices: ["The battery has a charge that is less than 50%", "It is a slip/skid indicator that has replaced the conventional “ball” in an inclinometer", "50’ 2.9”", "50; 2000"],
    explanation: "Correct answer: The battery has a charge that is less than 50%. Sources: Sys CAI Questions.pdf.",
    orderIndex: 193
  },
  {
    id: "sys-cai-194",
    deckId: "systems-cai-questions",
    question: "How is the actual ESIS system tested?",
    answer: "The tests are automatic upon power up",
    type: "multiple_choice",
    choices: ["The tests are automatic upon power up", "Power levers above the 79% switches, gear up, approach flaps", "Tests are automatic when the pilot turns the V/UHF Transceiver on", "An error message or code appears on the identification screen after power up."],
    explanation: "Correct answer: The tests are automatic upon power up. Sources: Sys CAI Questions.pdf.",
    orderIndex: 194
  },
  {
    id: "sys-cai-195",
    deckId: "systems-cai-questions",
    question: "How does the pilot know when the ESIS failed a test?",
    answer: "An error message or code appears on the identification screen after power up.",
    type: "multiple_choice",
    choices: ["An error message or code appears on the identification screen after power up.", "The tests are automatic upon power up", "Power levers above the 79% switches, gear up, approach flaps", "A configuration error page on the RTu will display or the RTU displays will be blank"],
    explanation: "Correct answer: An error message or code appears on the identification screen after power up.. Sources: Sys CAI Questions.pdf.",
    orderIndex: 195
  },
  {
    id: "sys-cai-196",
    deckId: "systems-cai-questions",
    question: "(T/F) It is important that the aircraft is not moved while the ALIGNING countdown timer is displayed and counting down...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 196
  },
  {
    id: "sys-cai-197",
    deckId: "systems-cai-questions",
    question: "What would a pilot see if the airspeed portion of the ESIS failed?",
    answer: "Depending on what has failed on the airspeed tape:; A red X over a blanked out airspeed tape and window; ii. A red boxed IAS over the airspeed display",
    type: "multiple_choice",
    choices: ["Depending on what has failed on the airspeed tape:; A red X over a blanked out airspeed tape and window; ii. A red boxed IAS over the airspeed display", "Yaw Damper has been turned on.", "One of the boost pumps has failed", "The NAV1 Main Display Page on the RTU"],
    explanation: "Correct answer: Depending on what has failed on the airspeed tape:; A red X over a blanked out airspeed tape and window; ii. A red boxed IAS over the airspeed display. Sources: Sys CAI Questions.pdf.",
    orderIndex: 197
  },
  {
    id: "sys-cai-198",
    deckId: "systems-cai-questions",
    question: "How must the pilot react to this warning on the ESIS?",
    answer: "The pilot needs to recycle the power to the ESIS in the air, but only if in straight and level, un-accelerated; flight",
    type: "multiple_choice",
    choices: ["The pilot needs to recycle the power to the ESIS in the air, but only if in straight and level, un-accelerated; flight", "Pilot alternate static air", "False; Only if a prop linkage fails", "Pilot’s"],
    explanation: "Correct answer: The pilot needs to recycle the power to the ESIS in the air, but only if in straight and level, un-accelerated; flight. Sources: Sys CAI Questions.pdf.",
    orderIndex: 198
  },
  {
    id: "sys-cai-199",
    deckId: "systems-cai-questions",
    question: "(T/F) The needle on the turn and slip indicator is called an inclinometer...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 199
  },
  {
    id: "sys-cai-200",
    deckId: "systems-cai-questions",
    question: "(T/F) The standby compass is used for emergencies only...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 200
  },
  {
    id: "sys-cai-201",
    deckId: "systems-cai-questions",
    question: "What items need to be turned off to ensure accurate reading from the magnetic compass?",
    answer: "Windshield heat; Windshield wipers",
    type: "multiple_choice",
    choices: ["Windshield heat; Windshield wipers", "Windshield heat", "3; 1", "15;1"],
    explanation: "Correct answer: Windshield heat; Windshield wipers. Sources: Sys CAI Questions.pdf.",
    orderIndex: 201
  },
  {
    id: "sys-cai-202",
    deckId: "systems-cai-questions",
    question: "Select the correct statement(s).",
    answer: "The Autopilot System allows automatic control of the aircraft through two axes of the aircraft; The Autopilot also includes automatic electric trim",
    type: "multiple_choice",
    choices: ["The Autopilot System allows automatic control of the aircraft through two axes of the aircraft; The Autopilot also includes automatic electric trim", "The electric elevator trim has failed", "Generator control", "Starter control unit"],
    explanation: "Correct answer: The Autopilot System allows automatic control of the aircraft through two axes of the aircraft; The Autopilot also includes automatic electric trim. Sources: Sys CAI Questions.pdf.",
    orderIndex: 202
  },
  {
    id: "sys-cai-203",
    deckId: "systems-cai-questions",
    question: "How does the pilot know that an IDENT transmission is being sent from the aircraft’s transponder?",
    answer: "An ID is enunciated on the RTU",
    type: "multiple_choice",
    choices: ["An ID is enunciated on the RTU", "The NAV1 Main Display Page on the RTU", "A configuration error page on the RTu will display or the RTU displays will be blank", "Yaw Damper has been turned on."],
    explanation: "Correct answer: An ID is enunciated on the RTU. Sources: Sys CAI Questions.pdf.",
    orderIndex: 203
  },
  {
    id: "sys-cai-204",
    deckId: "systems-cai-questions",
    question: "When would a pilot utilize the DME Hold function on the RTU?",
    answer: "When an ILS/DME is from a co-located VOR",
    type: "multiple_choice",
    choices: ["When an ILS/DME is from a co-located VOR", "From the ALT knob on the Flight Guidance Panel", "Prevent two generators from operating in parallel", "Bleed air from the compressor section and ambient air"],
    explanation: "Correct answer: When an ILS/DME is from a co-located VOR. Sources: Sys CAI Questions.pdf.",
    orderIndex: 204
  },
  {
    id: "sys-cai-205",
    deckId: "systems-cai-questions",
    question: "(T/F) The NAV ½ Function Key on the RTU selects both COMM2 and NAV2 for tuning...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 205
  },
  {
    id: "sys-cai-206",
    deckId: "systems-cai-questions",
    question: "(T/F) in order to change a frequency in the RTU the frequency must be in a tune window...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 206
  },
  {
    id: "sys-cai-207",
    deckId: "systems-cai-questions",
    question: "From the Top Level Page of the RTU, how is each subcomponent Main Display Page displayed?",
    answer: "By selecting the adjacent Line Select Key twice",
    type: "multiple_choice",
    choices: ["By selecting the adjacent Line Select Key twice", "Left Line Select Key No.1", "Select the left Line Select Key No. 2", "Select the ENT key, then the 4 key, followed by the ENT key"],
    explanation: "Correct answer: By selecting the adjacent Line Select Key twice. Sources: Sys CAI Questions.pdf.",
    orderIndex: 207
  },
  {
    id: "sys-cai-208",
    deckId: "systems-cai-questions",
    question: "To select the active communication frequency in use on the RTU, what key must be selected?",
    answer: "Left Line Select Key No.1",
    type: "multiple_choice",
    choices: ["Left Line Select Key No.1", "Select the left Line Select Key No. 2", "By selecting the adjacent Line Select Key twice", "Select the MAN key"],
    explanation: "Correct answer: Left Line Select Key No.1. Sources: Sys CAI Questions.pdf.",
    orderIndex: 208
  },
  {
    id: "sys-cai-209",
    deckId: "systems-cai-questions",
    question: "How many preset communication frequencies can the COMM1 radio hold?",
    answer: "20",
    type: "multiple_choice",
    choices: ["20", "The oil system capacity is 20 qts", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°", "7"],
    explanation: "Correct answer: 20. Sources: Sys CAI Questions.pdf.",
    orderIndex: 209
  },
  {
    id: "sys-cai-210",
    deckId: "systems-cai-questions",
    question: "How can the pilot use preset frequencies stored in the RTU’s COm memory?",
    answer: "The pilot tunes the preset number into the radio with preset tune mode enabled",
    type: "multiple_choice",
    choices: ["The pilot tunes the preset number into the radio with preset tune mode enabled", "Select the PRE key to put the V/UHF Transceiver into preset mode.", "Pilot’s", "Radio panel lights"],
    explanation: "Correct answer: The pilot tunes the preset number into the radio with preset tune mode enabled. Sources: Sys CAI Questions.pdf.",
    orderIndex: 210
  },
  {
    id: "sys-cai-211",
    deckId: "systems-cai-questions",
    question: "Where must a pilot go to change the sensitivity level of the marker beacons?",
    answer: "The NAV1 Main Display Page on the RTU",
    type: "multiple_choice",
    choices: ["The NAV1 Main Display Page on the RTU", "The Preset Page which is accessed from the NAV1 Main Display Page", "A configuration error page on the RTu will display or the RTU displays will be blank", "An ID is enunciated on the RTU"],
    explanation: "Correct answer: The NAV1 Main Display Page on the RTU. Sources: Sys CAI Questions.pdf.",
    orderIndex: 211
  },
  {
    id: "sys-cai-212",
    deckId: "systems-cai-questions",
    question: "From where can the pilot change the navigation frequencies for NAV1 that is stored in the RTU’s memory?",
    answer: "The Preset Page which is accessed from the NAV1 Main Display Page",
    type: "multiple_choice",
    choices: ["The Preset Page which is accessed from the NAV1 Main Display Page", "The NAV1 Main Display Page on the RTU", "A configuration error page on the RTu will display or the RTU displays will be blank", "NAV1"],
    explanation: "Correct answer: The Preset Page which is accessed from the NAV1 Main Display Page. Sources: Sys CAI Questions.pdf.",
    orderIndex: 212
  },
  {
    id: "sys-cai-213",
    deckId: "systems-cai-questions",
    question: "What is the first step if the pilot wanted to directly tune the active NAV1 frequency?",
    answer: "Select the left Line Select Key No. 2",
    type: "multiple_choice",
    choices: ["Select the left Line Select Key No. 2", "Left Line Select Key No.1", "By selecting the adjacent Line Select Key twice", "Select the MAN key"],
    explanation: "Correct answer: Select the left Line Select Key No. 2. Sources: Sys CAI Questions.pdf.",
    orderIndex: 213
  },
  {
    id: "sys-cai-214",
    deckId: "systems-cai-questions",
    question: "How is the RTU system tested?",
    answer: "System is automatic when power is applied to the RTU system; By selecting the TEST button on each individual component’s control layer that comprises the RTU; system",
    type: "multiple_choice",
    choices: ["System is automatic when power is applied to the RTU system; By selecting the TEST button on each individual component’s control layer that comprises the RTU; system", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN", "By selecting TEST on the Radar menu", "An ID is enunciated on the RTU"],
    explanation: "Correct answer: System is automatic when power is applied to the RTU system; By selecting the TEST button on each individual component’s control layer that comprises the RTU; system. Sources: Sys CAI Questions.pdf.",
    orderIndex: 214
  },
  {
    id: "sys-cai-215",
    deckId: "systems-cai-questions",
    question: "What indications are shown if the RTU system does not successfully complete the pre-flight test?",
    answer: "A configuration error page on the RTu will display or the RTU displays will be blank",
    type: "multiple_choice",
    choices: ["A configuration error page on the RTu will display or the RTU displays will be blank", "The NAV1 Main Display Page on the RTU", "No buses will be deenergized", "An ID is enunciated on the RTU"],
    explanation: "Correct answer: A configuration error page on the RTu will display or the RTU displays will be blank. Sources: Sys CAI Questions.pdf.",
    orderIndex: 215
  },
  {
    id: "sys-cai-216",
    deckId: "systems-cai-questions",
    question: "(T/F) A successful self test of the RTU is indicated to the pilot when the normal RTU display comes into view...",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Sys CAI Questions.pdf.",
    orderIndex: 216
  },
  {
    id: "sys-cai-217",
    deckId: "systems-cai-questions",
    question: "When would the pilot “acknowledge” when using the Squelch/Acknowledge switch?",
    answer: "To acknowledge errors shown on the display",
    type: "multiple_choice",
    choices: ["To acknowledge errors shown on the display", "The NAV1 Main Display Page on the RTU", "A configuration error page on the RTu will display or the RTU displays will be blank", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN"],
    explanation: "Correct answer: To acknowledge errors shown on the display. Sources: Sys CAI Questions.pdf.",
    orderIndex: 217
  },
  {
    id: "sys-cai-218",
    deckId: "systems-cai-questions",
    question: "The V/UHF Transceiver is currently monitoring VHF Guard of 121.5. What are the three steps required to change this so the V/UHF Transceiver is monitoring UHF Guard 243.0 instead?",
    answer: "Select the ENT key, then the 4 key, followed by the ENT key",
    type: "multiple_choice",
    choices: ["Select the ENT key, then the 4 key, followed by the ENT key", "By selecting the adjacent Line Select Key twice", "Select the MAN key", "Left Line Select Key No.1"],
    explanation: "Correct answer: Select the ENT key, then the 4 key, followed by the ENT key. Sources: Sys CAI Questions.pdf.",
    orderIndex: 218
  },
  {
    id: "sys-cai-219",
    deckId: "systems-cai-questions",
    question: "The pilot wants to enter preset channel 4 into the V/UHF Transceiver. What is the first step?",
    answer: "Select the PRE key to put the V/UHF Transceiver into preset mode.",
    type: "multiple_choice",
    choices: ["Select the PRE key to put the V/UHF Transceiver into preset mode.", "Tests are automatic when the pilot turns the V/UHF Transceiver on", "The pilot tunes the preset number into the radio with preset tune mode enabled", "Select the MAN key"],
    explanation: "Correct answer: Select the PRE key to put the V/UHF Transceiver into preset mode.. Sources: Sys CAI Questions.pdf.",
    orderIndex: 219
  },
  {
    id: "sys-cai-220",
    deckId: "systems-cai-questions",
    question: "What is the first step to manually enter a frequency into the V/UHF Transceiver?",
    answer: "Select the MAN key",
    type: "multiple_choice",
    choices: ["Select the MAN key", "Left Line Select Key No.1", "Select the left Line Select Key No. 2", "By selecting the adjacent Line Select Key twice"],
    explanation: "Correct answer: Select the MAN key. Sources: Sys CAI Questions.pdf.",
    orderIndex: 220
  },
  {
    id: "sys-cai-221",
    deckId: "systems-cai-questions",
    question: "How are preset frequencies loaded into the V/UHF Transceiver’s database?",
    answer: "By maintenance via the loader interface",
    type: "multiple_choice",
    choices: ["By maintenance via the loader interface", "By selecting TEST on the Radar menu", "By selecting the adjacent Line Select Key twice", "Select the ENT key, then the 4 key, followed by the ENT key"],
    explanation: "Correct answer: By maintenance via the loader interface. Sources: Sys CAI Questions.pdf.",
    orderIndex: 221
  },
  {
    id: "sys-cai-222",
    deckId: "systems-cai-questions",
    question: "How is the V/UHF Transceiver tested?",
    answer: "Tests are automatic when the pilot turns the V/UHF Transceiver on",
    type: "multiple_choice",
    choices: ["Tests are automatic when the pilot turns the V/UHF Transceiver on", "Select the PRE key to put the V/UHF Transceiver into preset mode.", "The tests are automatic upon power up", "The autopilot is connected to either FGC depending on what the pilot selects."],
    explanation: "Correct answer: Tests are automatic when the pilot turns the V/UHF Transceiver on. Sources: Sys CAI Questions.pdf.",
    orderIndex: 222
  },
  {
    id: "sys-cai-223",
    deckId: "systems-cai-questions",
    question: "How does the pilot know when the V/UHF Transceiver has failed a test or is no longer working properly?",
    answer: "A warning message is displayed; An error message is displayed and the GO LED light extinguishes",
    type: "multiple_choice",
    choices: ["A warning message is displayed; An error message is displayed and the GO LED light extinguishes", "Press the fault warning light", "An error message or code appears on the identification screen after power up.", "Only when a red annunciator light illuminates"],
    explanation: "Correct answer: A warning message is displayed; An error message is displayed and the GO LED light extinguishes. Sources: Sys CAI Questions.pdf.",
    orderIndex: 223
  },
  {
    id: "sys-cai-224",
    deckId: "systems-cai-questions",
    question: "(T/F) When using the Audio Control Panel from the Observer’s seat, the student must be careful not to inadvertently transmit over the radios when talking to crewmembers in the cockpit...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 224
  },
  {
    id: "sys-cai-225",
    deckId: "systems-cai-questions",
    question: "What does the green TX light on the Audio Control Panel indicate?",
    answer: "A transmission is being made",
    type: "multiple_choice",
    choices: ["A transmission is being made", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: A transmission is being made. Sources: Sys CAI Questions.pdf.",
    orderIndex: 225
  },
  {
    id: "sys-cai-226",
    deckId: "systems-cai-questions",
    question: "(T/F) TACAN frequencies can be controlled through the RTU Control Panel...",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Sys CAI Questions.pdf.",
    orderIndex: 226
  },
  {
    id: "sys-cai-227",
    deckId: "systems-cai-questions",
    question: "How would the pilot bring up the TACAN as the navigation source on the PFD?",
    answer: "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN",
    type: "multiple_choice",
    choices: ["By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN", "By selecting TEST on the Radar menu", "The NAV1 Main Display Page on the RTU", "To acknowledge errors shown on the display"],
    explanation: "Correct answer: By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN. Sources: Sys CAI Questions.pdf.",
    orderIndex: 227
  },
  {
    id: "sys-cai-228",
    deckId: "systems-cai-questions",
    question: "Select the correct statements.",
    answer: "The autopilot system allows automatic control of the aircraft through two axes of the aircraft.; The autopilot system also includes automatic electric trim.",
    type: "multiple_choice",
    choices: ["The autopilot system allows automatic control of the aircraft through two axes of the aircraft.; The autopilot system also includes automatic electric trim.", "The electric elevator trim has failed", "Generator control", "Starter control unit"],
    explanation: "Correct answer: The autopilot system allows automatic control of the aircraft through two axes of the aircraft.; The autopilot system also includes automatic electric trim.. Sources: Sys CAI Questions.pdf.",
    orderIndex: 228
  },
  {
    id: "sys-cai-229",
    deckId: "systems-cai-questions",
    question: "What does the annunciator YD mean?",
    answer: "Yaw Damper has been turned on.",
    type: "multiple_choice",
    choices: ["Yaw Damper has been turned on.", "250 amps", "325 amps", "100 amps"],
    explanation: "Correct answer: Yaw Damper has been turned on.. Sources: Sys CAI Questions.pdf.",
    orderIndex: 229
  },
  {
    id: "sys-cai-230",
    deckId: "systems-cai-questions",
    question: "Can the Flight Director be used without the autopilot engaged?",
    answer: "Yes",
    type: "multiple_choice",
    choices: ["Yes", "3; 1", "15;1", "4; 6"],
    explanation: "Correct answer: Yes. Sources: Sys CAI Questions.pdf.",
    orderIndex: 230
  },
  {
    id: "sys-cai-231",
    deckId: "systems-cai-questions",
    question: "When using the autopilot, at what altitude does half-bank mode automatically engage?",
    answer: "18,500 MSL",
    type: "multiple_choice",
    choices: ["18,500 MSL", "37,500 RPM", "7", "1"],
    explanation: "Correct answer: 18,500 MSL. Sources: Sys CAI Questions.pdf.",
    orderIndex: 231
  },
  {
    id: "sys-cai-232",
    deckId: "systems-cai-questions",
    question: "When is the altitude alert heard?",
    answer: "Anytime within 1000 feet of the set altitude; Anytime there is a 300 feet or more deviation from a set altitude",
    type: "multiple_choice",
    choices: ["Anytime within 1000 feet of the set altitude; Anytime there is a 300 feet or more deviation from a set altitude", "When an ILS/DME is from a co-located VOR", "Decision height; Minimum descent altitude", "From the ALT knob on the Flight Guidance Panel"],
    explanation: "Correct answer: Anytime within 1000 feet of the set altitude; Anytime there is a 300 feet or more deviation from a set altitude. Sources: Sys CAI Questions.pdf.",
    orderIndex: 232
  },
  {
    id: "sys-cai-233",
    deckId: "systems-cai-questions",
    question: "What does the first detent on the YD/AP Disconnect button disconnect?",
    answer: "Autopilot and yaw damper",
    type: "multiple_choice",
    choices: ["Autopilot and yaw damper", "250 amps", "325 amps", "100 amps"],
    explanation: "Correct answer: Autopilot and yaw damper. Sources: Sys CAI Questions.pdf.",
    orderIndex: 233
  },
  {
    id: "sys-cai-234",
    deckId: "systems-cai-questions",
    question: "Pressing and holding down the FD Sync button when the autopilot is not engaged _____.",
    answer: "Sets the FD command bars to the current aircraft altitude",
    type: "multiple_choice",
    choices: ["Sets the FD command bars to the current aircraft altitude", "Current limiting", "Both current limiters are intact", "Decision height; Minimum descent altitude"],
    explanation: "Correct answer: Sets the FD command bars to the current aircraft altitude. Sources: Sys CAI Questions.pdf.",
    orderIndex: 234
  },
  {
    id: "sys-cai-235",
    deckId: "systems-cai-questions",
    question: "How many go Around buttons are there in the cockpit?",
    answer: "2",
    type: "multiple_choice",
    choices: ["2", "50’ 2.9”", "Select the left Line Select Key No. 2", "7"],
    explanation: "Correct answer: 2. Sources: Sys CAI Questions.pdf.",
    orderIndex: 235
  },
  {
    id: "sys-cai-236",
    deckId: "systems-cai-questions",
    question: "What happens when either GA button is pressed?",
    answer: "The autopilot disconnects; The FD goes to wings level and 7° nose up",
    type: "multiple_choice",
    choices: ["The autopilot disconnects; The FD goes to wings level and 7° nose up", "7", "5 o 7", "Autopilot and yaw damper"],
    explanation: "Correct answer: The autopilot disconnects; The FD goes to wings level and 7° nose up. Sources: Sys CAI Questions.pdf.",
    orderIndex: 236
  },
  {
    id: "sys-cai-237",
    deckId: "systems-cai-questions",
    question: "What does the red TRIM warning on the PFD indicate?",
    answer: "The electric elevator trim has failed",
    type: "multiple_choice",
    choices: ["The electric elevator trim has failed", "One of the boost pumps has failed", "Abnormal generator paralleling exists; One of the current limiters has failed", "Yaw Damper has been turned on."],
    explanation: "Correct answer: The electric elevator trim has failed. Sources: Sys CAI Questions.pdf.",
    orderIndex: 237
  },
  {
    id: "sys-cai-238",
    deckId: "systems-cai-questions",
    question: "What could the FD caution on the Copilot’s PFD signify?",
    answer: "The current display is sourced from the No. 1 (cross-side) FGC; The No. 2 FGC has failed; 240.",
    type: "multiple_choice",
    choices: ["The current display is sourced from the No. 1 (cross-side) FGC; The No. 2 FGC has failed; 240.", "Abnormal generator paralleling exists; One of the current limiters has failed", "Left Line Select Key No.1", "One of the boost pumps has failed"],
    explanation: "Correct answer: The current display is sourced from the No. 1 (cross-side) FGC; The No. 2 FGC has failed; 240.. Sources: Sys CAI Questions.pdf.",
    orderIndex: 238
  },
];

export const systemsPracticeTestCards: Card[] = [
  {
    id: "sys-prac-001",
    deckId: "systems-practice-test",
    question: "After experencing an engine failure after takeoff you adjust the nose attitude of the T-44C to maintain the Vyse..",
    answer: "1O KIAS",
    type: "multiple_choice",
    choices: ["1O KIAS", "(one engine inoperative best rate of cimb) speed of", "86 KIAS", "91 KIAS"],
    explanation: "Correct answer: 1O KIAS. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.1.",
    orderIndex: 1
  },
  {
    id: "sys-prac-002",
    deckId: "systems-practice-test",
    question: "The emergency exit hatch (located at the third cabin window on the right side of the fuselage) can be opened when the aircraft is pressurized..",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.1.",
    orderIndex: 2
  },
  {
    id: "sys-prac-003",
    deckId: "systems-practice-test",
    question: "The T-44C has a starter generator located on each engine...",
    answer: "that provides 28 vdc with a rated output of 250 amps",
    type: "multiple_choice",
    choices: ["that provides 28 vdc with a rated output of 250 amps", "between the axial and centrifugal compressor", "that provides 24 vdc with a rated output of 42 amps", "ff the N2 reduction gear box"],
    explanation: "Correct answer: that provides 28 vdc with a rated output of 250 amps. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.1.",
    orderIndex: 3
  },
  {
    id: "sys-prac-004",
    deckId: "systems-practice-test",
    question: "The Auxiliary Battery is located in the avionics bay and provides power to the Avionics Essential Bus for approximately 30 minutes when DC (main battery and both generators) power is lost..",
    answer: "24 VDC",
    type: "multiple_choice",
    choices: ["24 VDC", "25 VDC", "26 VAC", "28 VDC"],
    explanation: "Correct answer: 24 VDC. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.1.",
    orderIndex: 4
  },
  {
    id: "sys-prac-005",
    deckId: "systems-practice-test",
    question: "Which is NOT a function of the generator control box?",
    answer: "Voltage regulation at 24.25=0.8 vdc",
    type: "multiple_choice",
    choices: ["Voltage regulation at 24.25=0.8 vdc", "Automatic paralleling", "Reverse current protection", "Under voltage protection"],
    explanation: "Correct answer: Voltage regulation at 24.25=0.8 vdc. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.2.",
    orderIndex: 5
  },
  {
    id: "sys-prac-006",
    deckId: "systems-practice-test",
    question: "The engine fire extinguishers are activated by power from the..",
    answer: "hot battery bus",
    type: "multiple_choice",
    choices: ["hot battery bus", "subpanel busses", "battery bus", "fuel busses and the hot battery bus"],
    explanation: "Correct answer: hot battery bus. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.2.",
    orderIndex: 6
  },
  {
    id: "sys-prac-007",
    deckId: "systems-practice-test",
    question: "In cruise flight (650 ft Ib torque) the boost pump switches are selected on and the crossfeed switch is selected to auto. When the left boost pump circuit breaker trips, you will see on the annunciator panel..",
    answer: "no flashing foult warning light, only the left and right green auto ignition armed lights that were there since",
    type: "multiple_choice",
    choices: ["no flashing foult warning light, only the left and right green auto ignition armed lights that were there since", "a flashing fault warning and a left fuel pressure warning light (red]", "a flashing fault warning and a crossfeed light (yellow)", "a flashing fault warning and a left no fuel transfer light (red)"],
    explanation: "Correct answer: no flashing foult warning light, only the left and right green auto ignition armed lights that were there since. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.2.",
    orderIndex: 7
  },
  {
    id: "sys-prac-008",
    deckId: "systems-practice-test",
    question: "When the right cumrent limiter fails (both generators operating) what electrical equipment is lost?",
    answer: "No equipment will be lost, but the generators cannot operate in parallel (possible load meter split)",
    type: "multiple_choice",
    choices: ["No equipment will be lost, but the generators cannot operate in parallel (possible load meter split)", "Right main bus, No. 2 & 3 avionies busses, No. 2 fuel bus and No. 2 inverter", "The No. 1 & 2 subpanel busses", "Baggage door light and the right fuel pressure light"],
    explanation: "Correct answer: No equipment will be lost, but the generators cannot operate in parallel (possible load meter split). Sources: Systems Practice Test (150 Questions) - Answers.pdf p.2.",
    orderIndex: 8
  },
  {
    id: "sys-prac-009",
    deckId: "systems-practice-test",
    question: "After shutting down the left engine you observe the battery amp meter indicates a 50 amp discharge (no other failures are observed). This would indicate..",
    answer: "a failure of the right current limiter.",
    type: "multiple_choice",
    choices: ["a failure of the right current limiter.", "both current limiters are working.", "normal operation because the left generator control box failed when the engine shut down.", "a failure of the left current limiter."],
    explanation: "Correct answer: a failure of the right current limiter.. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.3.",
    orderIndex: 9
  },
  {
    id: "sys-prac-010",
    deckId: "systems-practice-test",
    question: "Each inverter can convert aircraft DC power to AC power providing power to the aircraft's torque meters..",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.3.",
    orderIndex: 10
  },
  {
    id: "sys-prac-011",
    deckId: "systems-practice-test",
    question: "After leveling off at 20.000 feet, you do the cruise checklist and notice the right fuel quantity gauge reading zero in total and nacelle positions. There are no annunciator panel lights illuminated. A possible cause is..",
    answer: "the no. 2 fuel (panel] bus circuit breaker has tripped",
    type: "multiple_choice",
    choices: ["the no. 2 fuel (panel] bus circuit breaker has tripped", "a generator failure", "a current limiter failure", "an inverter failure"],
    explanation: "Correct answer: the no. 2 fuel (panel] bus circuit breaker has tripped. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.3.",
    orderIndex: 11
  },
  {
    id: "sys-prac-012",
    deckId: "systems-practice-test",
    question: "Select the incorrect statement.",
    answer: "The left no. 2 subpanel (feeder) circuit breaker may be reset once in flight.",
    type: "multiple_choice",
    choices: ["The left no. 2 subpanel (feeder) circuit breaker may be reset once in flight.", "The surface deice circuit breaker may be pulled then reset in flight.", "Nonessential circuit breakers may not be reset in flight.", "Essential circuit breakers may be reset once."],
    explanation: "Correct answer: The left no. 2 subpanel (feeder) circuit breaker may be reset once in flight.. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.3.",
    orderIndex: 12
  },
  {
    id: "sys-prac-013",
    deckId: "systems-practice-test",
    question: "Which of the following DC busses are always powered if the main battery is connected?",
    answer: "The hot battery bus",
    type: "multiple_choice",
    choices: ["The hot battery bus", "The left main bus", "The right main bus", "The battery bus"],
    explanation: "Correct answer: The hot battery bus. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.4.",
    orderIndex: 13
  },
  {
    id: "sys-prac-014",
    deckId: "systems-practice-test",
    question: "Compressor stalls at low N1 are prevented by the..",
    answer: "compressor progressive bleed valve",
    type: "multiple_choice",
    choices: ["compressor progressive bleed valve", "electrically controlled bleed air valve", "flux capacitor", "flow control valve"],
    explanation: "Correct answer: compressor progressive bleed valve. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.4.",
    orderIndex: 14
  },
  {
    id: "sys-prac-015",
    deckId: "systems-practice-test",
    question: "The maximum torque allowed for takeoff on a standard day at sea level is _..",
    answer: "1315 f Ib at 2200 грm",
    type: "multiple_choice",
    choices: ["1315 f Ib at 2200 грm", "limited by the torque limiter", "limited by the bleed air valve", "1315 ft lb at 1900 гpm"],
    explanation: "Correct answer: 1315 f Ib at 2200 грm. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.4.",
    orderIndex: 15
  },
  {
    id: "sys-prac-016",
    deckId: "systems-practice-test",
    question: "During preflight inspection you notice the main battery voltage is 21 volts. You should..",
    answer: "call for an APU to start the left engine",
    type: "multiple_choice",
    choices: ["call for an APU to start the left engine", "call for an APU to start the right engine", "perform o battery start of the right and left engine", "perform a battery start of the left engine then on APU start of the right engine"],
    explanation: "Correct answer: call for an APU to start the left engine. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.4.",
    orderIndex: 16
  },
  {
    id: "sys-prac-017",
    deckId: "systems-practice-test",
    question: "The oil system has a total capacity of of which in the oil tank can be measured by the oil dipstick..",
    answer: "14 quarts; 5 quarts",
    type: "multiple_choice",
    choices: ["14 quarts; 5 quarts", "9 quarts; 5 quarts", "14 gallons; 5 gallons", "14 liters; 5 liters"],
    explanation: "Correct answer: 14 quarts; 5 quarts. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.5.",
    orderIndex: 17
  },
  {
    id: "sys-prac-018",
    deckId: "systems-practice-test",
    question: "At Albuquerque, NM (elevation 5355 ft msl) on an August aftemoon (38°C) your takeoff will..",
    answer: ") be ITT limited at 790°C for 5 minutes on takeoff and then 765°C in the climb",
    type: "multiple_choice",
    choices: [") be ITT limited at 790°C for 5 minutes on takeoff and then 765°C in the climb", "be torque limited at 1315 ft Ib on tokeoff and ITT limited at 790°F in the climb", "be allowed to keep the ITT at 790°C for the normal takeoff and climb to altitude because of the high density", "altitude"],
    explanation: "Correct answer: ) be ITT limited at 790°C for 5 minutes on takeoff and then 765°C in the climb. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.5.",
    orderIndex: 18
  },
  {
    id: "sys-prac-019",
    deckId: "systems-practice-test",
    question: "According to the NATOPS engine starting procedures, a start should be aborted if the ITT is likely to exceed or if there is no light off within seconds of placing the conditions lever into low idle...",
    answer: "925°C; 10",
    type: "multiple_choice",
    choices: ["925°C; 10", "925°F; 10", "1090°C; 10", "1090°F; 10"],
    explanation: "Correct answer: 925°C; 10. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.5.",
    orderIndex: 19
  },
  {
    id: "sys-prac-020",
    deckId: "systems-practice-test",
    question: "The ITT gauges are calibrated in degrees centigrade and sense the hot gasses..",
    answer: "between the N1 and N2 turbines",
    type: "multiple_choice",
    choices: ["between the N1 and N2 turbines", "in the exhaust stacks", "in the combustion chamber prior to the N1 compressor furbine", "between the axial and centrifugal compressors"],
    explanation: "Correct answer: between the N1 and N2 turbines. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.5.",
    orderIndex: 20
  },
  {
    id: "sys-prac-021",
    deckId: "systems-practice-test",
    question: "The power turbine is directly connected to the reduction gear box which tums the propeller..",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.6.",
    orderIndex: 21
  },
  {
    id: "sys-prac-022",
    deckId: "systems-practice-test",
    question: "The power levers adjust the N1 speed governor in the fuel control unit and..",
    answer: "control reverse propeller pitch and engine power",
    type: "multiple_choice",
    choices: ["control reverse propeller pitch and engine power", "adjust the idle speed of the engine between approximately 50-67% N1", "are used to start or stop the flow of fuel to the engine", "control reverse propeller pitch and engine power when the left squat switch is open"],
    explanation: "Correct answer: control reverse propeller pitch and engine power. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.6.",
    orderIndex: 22
  },
  {
    id: "sys-prac-023",
    deckId: "systems-practice-test",
    question: "Select the TRUE statement",
    answer: "The T-44C engine fire detector system delects infrared radiation.",
    type: "multiple_choice",
    choices: ["The T-44C engine fire detector system delects infrared radiation.", "The fire detector system will operate with the battery and generators in the OFF position.", "The fire extinguisher agent consists of two pounds of carbon dioxide.", "The fire extinguisher squib connot be fired unless the battery is in the ON position."],
    explanation: "Correct answer: The T-44C engine fire detector system delects infrared radiation.. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.6.",
    orderIndex: 23
  },
  {
    id: "sys-prac-024",
    deckId: "systems-practice-test",
    question: "The oil cooler, by use of a thermal bypass valve, keeps the oil at a normal temperature of !..",
    answer: "10 to 99 degrees C",
    type: "multiple_choice",
    choices: ["10 to 99 degrees C", "10 to 99 degrees F", "21 to 32 degrees C", "70 to 90 degrees F"],
    explanation: "Correct answer: 10 to 99 degrees C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.6.",
    orderIndex: 24
  },
  {
    id: "sys-prac-025",
    deckId: "systems-practice-test",
    question: "While flying you observe the left propeller RPM increase to 2200 RPM and the left prop lever will not reduce the left propeller RPM. The problem must be a..",
    answer: "prop linkage failure",
    type: "multiple_choice",
    choices: ["prop linkage failure", "fuel control unit malfunction", "primary governor failure", "flameout of the left engine"],
    explanation: "Correct answer: prop linkage failure. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.7.",
    orderIndex: 25
  },
  {
    id: "sys-prac-026",
    deckId: "systems-practice-test",
    question: "You have the auto feather system switch in the armed position, and both green AUTO FEATHERARMED lights are illuminated, your instructor retards the right power lever to the idle position to simulate an engine failure, this..",
    answer: "deactivation of the autofeather system",
    type: "multiple_choice",
    choices: ["deactivation of the autofeather system", "the left AUTOFEATHER ARMED light to flash", "the right AUTOFEATHER ARMED light to extinguish and the right prop to feather", "nly the right AUTOFEATHER ARMED light to extinguish"],
    explanation: "Correct answer: deactivation of the autofeather system. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.7.",
    orderIndex: 26
  },
  {
    id: "sys-prac-027",
    deckId: "systems-practice-test",
    question: "With the PROP GOV TEST switch held in the TEST position, the prop proper operation. goveror(s) may be tested for..",
    answer: "ver speed",
    type: "multiple_choice",
    choices: ["ver speed", "primary", "primary and over speed", "fuel topping"],
    explanation: "Correct answer: ver speed. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.7.",
    orderIndex: 27
  },
  {
    id: "sys-prac-028",
    deckId: "systems-practice-test",
    question: "Reduction gearbox and/or engine power turbine damage will occur with propeller speeds in excess of RPM...",
    answer: "2420",
    type: "multiple_choice",
    choices: ["2420", "1900", "2288", "2332"],
    explanation: "Correct answer: 2420. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.8.",
    orderIndex: 28
  },
  {
    id: "sys-prac-029",
    deckId: "systems-practice-test",
    question: "The prop blades are driven to lower blade angles by the action of..",
    answer: "il pressure",
    type: "multiple_choice",
    choices: ["il pressure", "il pressure and counterweights", "il pressure and return springs", "counterweights and feather return springs"],
    explanation: "Correct answer: il pressure. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.8.",
    orderIndex: 29
  },
  {
    id: "sys-prac-030",
    deckId: "systems-practice-test",
    question: "ARHNO FUEL TRANSFER light (red) has illuminated. Total fuel quantity on the right is 300 lb and right nacelle quantity is 300 lb..",
    answer: "All of the fuel hos been transferred to the right nocelle tank.",
    type: "multiple_choice",
    choices: ["All of the fuel hos been transferred to the right nocelle tank.", "Select the correct statement", "The right 42 gal float switch has failed.", "The left transfer pump has failed"],
    explanation: "Correct answer: All of the fuel hos been transferred to the right nocelle tank.. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.9.",
    orderIndex: 30
  },
  {
    id: "sys-prac-031",
    deckId: "systems-practice-test",
    question: "To extend your range when single engine, crossfeeding requires the crossfeed valve open..",
    answer: "and the feeding side boost pump on and the receiving engine boost pump off",
    type: "multiple_choice",
    choices: ["and the feeding side boost pump on and the receiving engine boost pump off", "and the feeding side boost pump off and the receiving engine boost pump on", "and the feeding side boost pump on and the receiving engine boost pump on", "and the feeding side boost pump off and the receiving nacelle tank boost pump on"],
    explanation: "Correct answer: and the feeding side boost pump on and the receiving engine boost pump off. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.9.",
    orderIndex: 31
  },
  {
    id: "sys-prac-032",
    deckId: "systems-practice-test",
    question: "During flight, the right transfer pump circuit breaker pops and cannot be reset..",
    answer: "inoperative.",
    type: "multiple_choice",
    choices: ["inoperative.", "Select the correct statement.", "Up to 28 gallons of fuel cannot be transferred from the right wing fuel system and the RH transfer pump is", "The RH transfer pump is operational in the override position."],
    explanation: "Correct answer: inoperative.. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.10.",
    orderIndex: 32
  },
  {
    id: "sys-prac-033",
    deckId: "systems-practice-test",
    question: "When operating on suction lift, a rapid climb out will result in _ on the affected engine beginning at approximately 13,000 feet...",
    answer: "a gradual power (forque] loss followed by complete power loss (if the climb is continued)",
    type: "multiple_choice",
    choices: ["a gradual power (forque] loss followed by complete power loss (if the climb is continued)", "up to 28 gallons to be trapped in the wing", "a flame out", "a fuel transfer failure"],
    explanation: "Correct answer: a gradual power (forque] loss followed by complete power loss (if the climb is continued). Sources: Systems Practice Test (150 Questions) - Answers.pdf p.10.",
    orderIndex: 33
  },
  {
    id: "sys-prac-034",
    deckId: "systems-practice-test",
    question: "Loss of the Number 2 fuel bus (such as a popped right fuel panel bus circur breaker) would cause..",
    answer: "B and C are correct",
    type: "multiple_choice",
    choices: ["B and C are correct", "the RH NO FUEL TRANSFER light to illuminate", "the right fuel gauge to read zero and a loss of the right transfer pump", "the right fuel gauge to read zero and up to 28 gallons of fuel to be trapped in the wing"],
    explanation: "Correct answer: B and C are correct. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.10.",
    orderIndex: 34
  },
  {
    id: "sys-prac-035",
    deckId: "systems-practice-test",
    question: "When nose wheel steering is augmented by main wheel braking, the nose wheel can be deflected up to left or nght of center..",
    answer: "48°",
    type: "multiple_choice",
    choices: ["48°", "12°", "14°", "24°"],
    explanation: "Correct answer: 48°. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.11.",
    orderIndex: 35
  },
  {
    id: "sys-prac-036",
    deckId: "systems-practice-test",
    question: "The gear handle is in the down position with the power levers at the 85% N1 position and the flaps are up. The nose gear indicates unsafe down. The Wheels Up warning system..",
    answer: "will activate if both power levers ore retarded below the 79% N1 position",
    type: "multiple_choice",
    choices: ["will activate if both power levers ore retarded below the 79% N1 position", "will activate when N1 drops below 79% if a engine flames out and the power lever of the failed engine is", "retarded below 79% N1", "will activate immediately"],
    explanation: "Correct answer: will activate if both power levers ore retarded below the 79% N1 position. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.11.",
    orderIndex: 36
  },
  {
    id: "sys-prac-037",
    deckId: "systems-practice-test",
    question: "Which system is not affected by a landing gear squat switch?",
    answer: "Pitot heat",
    type: "multiple_choice",
    choices: ["Pitot heat", "Engine inlet lip boot heat", "Landing gear circuits", "Pressurization"],
    explanation: "Correct answer: Pitot heat. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.11.",
    orderIndex: 37
  },
  {
    id: "sys-prac-038",
    deckId: "systems-practice-test",
    question: "When actuating the landing gear, coasting and over travel are prevented by and dynamic braking..",
    answer: "limit switches",
    type: "multiple_choice",
    choices: ["limit switches", "acton.", "a jackscrew actuator", "an up lock switch"],
    explanation: "Correct answer: limit switches. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.12.",
    orderIndex: 38
  },
  {
    id: "sys-prac-039",
    deckId: "systems-practice-test",
    question: "Choose the INCORRECT statement.",
    answer: "Fuel control heat warms the fuel just prior to the fuel control unit.",
    type: "multiple_choice",
    choices: ["Fuel control heat warms the fuel just prior to the fuel control unit.", "A mechanically activated ice vane decreases aircraft range when used.", "The pilat, copilot and observer all have demand type oxygen masks.", "Windshield wipers should only be operated on wet glass."],
    explanation: "Correct answer: Fuel control heat warms the fuel just prior to the fuel control unit.. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.12.",
    orderIndex: 39
  },
  {
    id: "sys-prac-040",
    deckId: "systems-practice-test",
    question: "Select the CORRECT statement",
    answer: "PITOT heat should not be used continuously while the aircraft is on the ground (except for takeoff roll).",
    type: "multiple_choice",
    choices: ["PITOT heat should not be used continuously while the aircraft is on the ground (except for takeoff roll).", "Windshield heat is limited to 95°F on the ground because of a squat switch.", "Proper operation of the electrothermal boot attached to the engine air intake lip may be checked prier to", "takeoff."],
    explanation: "Correct answer: PITOT heat should not be used continuously while the aircraft is on the ground (except for takeoff roll).. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.12, Systems Practice Test (150 Questions) - Answers.pdf p.24, Systems Practice Test (150 Questions) - Answers.pdf p.44.",
    orderIndex: 40
  },
  {
    id: "sys-prac-041",
    deckId: "systems-practice-test",
    question: "Suction (vacuum) in the pneumatic air system is used for operation of the..",
    answer: "turn and slip indicator",
    type: "multiple_choice",
    choices: ["turn and slip indicator", "cabin door inflation", "fuel flow instruments", "pilots air data computer"],
    explanation: "Correct answer: turn and slip indicator. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.13.",
    orderIndex: 41
  },
  {
    id: "sys-prac-042",
    deckId: "systems-practice-test",
    question: "The autopilot must not be used..",
    answer: "below 180 feet on on approach with approach flaps",
    type: "multiple_choice",
    choices: ["below 180 feet on on approach with approach flaps", "below 500 feet on an approach with approach flaps", "below 1500 feet in cruise", "for category l approach operations"],
    explanation: "Correct answer: below 180 feet on on approach with approach flaps. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.13.",
    orderIndex: 42
  },
  {
    id: "sys-prac-043",
    deckId: "systems-practice-test",
    question: "The Electronic Standby Instrument System (ESIS) provides a visual display of attitude and slip/skid computed from an intemal 3 axis inertial cluster. Baro corrected altitude, air speed, Mach number and vertical speed..",
    answer: "its own internal ADC attached to the pilots pitot static system",
    type: "multiple_choice",
    choices: ["its own internal ADC attached to the pilots pitot static system", "information come from", "a remotely select Pilot or Copilot ADC", "the Pilots Air Data Computer (ADC)"],
    explanation: "Correct answer: its own internal ADC attached to the pilots pitot static system. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.13.",
    orderIndex: 43
  },
  {
    id: "sys-prac-044",
    deckId: "systems-practice-test",
    question: "The Traffic Advisory System (TAS) will detect, track and provide resolution commands when a Traffic Advisory (TA)..",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.14.",
    orderIndex: 44
  },
  {
    id: "sys-prac-045",
    deckId: "systems-practice-test",
    question: "If the pilot's ISO/EMER/Normal switch on the audio control panel is switched to ISO/EMER..",
    answer: "both A and C",
    type: "multiple_choice",
    choices: ["both A and C", "the pilot will not be able to hear the copilot or observer on ICS", "neither the pilot, copilot, or observer will be able to communicate over ICS", "defaults transmission to the COMM 1 radio"],
    explanation: "Correct answer: both A and C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.14.",
    orderIndex: 45
  },
  {
    id: "sys-prac-046",
    deckId: "systems-practice-test",
    question: "The FMS must not be used for navigation unless it is receiving suitable navigation information from at least..",
    answer: "any one of the above",
    type: "multiple_choice",
    choices: ["any one of the above", "ne VOR/DME", "two DME stations", "the GPS"],
    explanation: "Correct answer: any one of the above. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.14.",
    orderIndex: 46
  },
  {
    id: "sys-prac-047",
    deckId: "systems-practice-test",
    question: "On your cross-country overight stay in Las Vegas the forecast is for hail so you ask the base operator to hangar..",
    answer: "50 ft, 2.9 inches",
    type: "multiple_choice",
    choices: ["50 ft, 2.9 inches", "your T-44CC. He asks what the wingspan is. You say _", "25 f, 6 inches", "35 ft, 6 inches"],
    explanation: "Correct answer: 50 ft, 2.9 inches. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.15.",
    orderIndex: 47
  },
  {
    id: "sys-prac-048",
    deckId: "systems-practice-test",
    question: "Just before leaving the hangarto go flying on your RI event, the CDO asks your instructor if you could take the CNATRA secretary (civilian passenger) to NAS Kingsville in conjunction with your flight. This would be ok as long..",
    answer: "aircraft commander; student naval aviator",
    type: "multiple_choice",
    choices: ["aircraft commander; student naval aviator", "as your instructor is a(n)_ _and you are a(n)", "pilot in command; student naval aviator", "aircraft commander; full Lieutenant"],
    explanation: "Correct answer: aircraft commander; student naval aviator. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.15.",
    orderIndex: 48
  },
  {
    id: "sys-prac-049",
    deckId: "systems-practice-test",
    question: "The starter generator is rated at and is located_..",
    answer: "28 volts/250 amps; on the accessory section",
    type: "multiple_choice",
    choices: ["28 volts/250 amps; on the accessory section", "28 volts/250 amps; on the reduction gearbox", "42 amp-hr; on the reduction gearbox", "250 volts/28 amps; on the accessory section"],
    explanation: "Correct answer: 28 volts/250 amps; on the accessory section. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.16.",
    orderIndex: 49
  },
  {
    id: "sys-prac-050",
    deckId: "systems-practice-test",
    question: "Illumination of the INST INV OUT light on the annunciator panel means..",
    answer: "the torquemeters are frozen at the last position",
    type: "multiple_choice",
    choices: ["the torquemeters are frozen at the last position", "the torquemeters are dead (dropped to zero)", "the left PFD altitude readout is erroneous", "certain portions of the MFD are inoperative"],
    explanation: "Correct answer: the torquemeters are frozen at the last position. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.16.",
    orderIndex: 50
  },
  {
    id: "sys-prac-051",
    deckId: "systems-practice-test",
    question: "1 or 0.2 between volt-loadmeters. What has probably occurred?",
    answer: "B or C",
    type: "multiple_choice",
    choices: ["B or C", "The right fuel bus circuit breaker has popped", "A current limiter has failed.", "The autoparalleling function of the generator control box is not working."],
    explanation: "Correct answer: B or C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.16.",
    orderIndex: 51
  },
  {
    id: "sys-prac-052",
    deckId: "systems-practice-test",
    question: "The cabin door observer light receives ts power from the..",
    answer: "hot battery bus",
    type: "multiple_choice",
    choices: ["hot battery bus", "subpanel bus No. 2", "battery bus", "right main bus"],
    explanation: "Correct answer: hot battery bus. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.17.",
    orderIndex: 52
  },
  {
    id: "sys-prac-053",
    deckId: "systems-practice-test",
    question: "You are doing a current limiter check as part of the generator failure procedure airbome. You notice the battery volt/ammeter showing a discharge but no other equipment failures or problems are noticed except for the RH..",
    answer: "the left current limiter has failed",
    type: "multiple_choice",
    choices: ["the left current limiter has failed", "GEN OUT light. This could mean", "the right current limiter has failed", "the right starter somehow got engaged"],
    explanation: "Correct answer: the left current limiter has failed. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.17.",
    orderIndex: 53
  },
  {
    id: "sys-prac-054",
    deckId: "systems-practice-test",
    question: "Normal oil pressure is..",
    answer: "85 to 100 psig provided the N1 is above 72 percent",
    type: "multiple_choice",
    choices: ["85 to 100 psig provided the N1 is above 72 percent", "10 to 99 psig on the ground", "40 to 100 psig provided the N1 is above 72 percent", "85 to 100 psig on the ground"],
    explanation: "Correct answer: 85 to 100 psig provided the N1 is above 72 percent. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.17.",
    orderIndex: 54
  },
  {
    id: "sys-prac-055",
    deckId: "systems-practice-test",
    question: "Ib torque will result in..",
    answer: "both AUTOFEATHER ARMED lights to extinguish",
    type: "multiple_choice",
    choices: ["both AUTOFEATHER ARMED lights to extinguish", "nly the RH AUTOFEATHER ARMED light to extinguish", "the LH AUTOIGNITION ARMED light to illuminate", "no change in the annunciator lights"],
    explanation: "Correct answer: both AUTOFEATHER ARMED lights to extinguish. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.18.",
    orderIndex: 55
  },
  {
    id: "sys-prac-056",
    deckId: "systems-practice-test",
    question: "The fuel quantity indicator fuel probes are..",
    answer: "DC powered",
    type: "multiple_choice",
    choices: ["DC powered", "float types and require no power", "AC powered", "vernatherm elements"],
    explanation: "Correct answer: DC powered. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.18.",
    orderIndex: 56
  },
  {
    id: "sys-prac-057",
    deckId: "systems-practice-test",
    question: "Compressor stalls at N1 RPM are prevented by the..",
    answer: "low; compressor progressive bleed valve",
    type: "multiple_choice",
    choices: ["low; compressor progressive bleed valve", "high; compressor progressive bleed valve", "compressor progressive bleed valve", "have no effect on the heat exchanger bypass valve position"],
    explanation: "Correct answer: low; compressor progressive bleed valve. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.18.",
    orderIndex: 57
  },
  {
    id: "sys-prac-058",
    deckId: "systems-practice-test",
    question: "In flight with no annunciator lights illumnated, all fuel panel switches in the correct position, and left and right fuel totals each reading 600 lb. you do a periodic check of the fuel and notice the nacelle tanks reading 320 lb left,..",
    answer: "B or D",
    type: "multiple_choice",
    choices: ["B or D", "200 Ib right. This could indicate a", "right transfer pump failure", "right transfer pump circuit breaker tripped"],
    explanation: "Correct answer: B or D. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.19.",
    orderIndex: 58
  },
  {
    id: "sys-prac-059",
    deckId: "systems-practice-test",
    question: "With a boost pump failed, flying with the crossfeed valve open would allow you to..",
    answer: "climb without having to worry about power problems but you will get o fuel imbulance",
    type: "multiple_choice",
    choices: ["climb without having to worry about power problems but you will get o fuel imbulance", "climb without having to worry about power problems but with a ten-hour limit", "btain the maximum range as long as the valve is left open", "btain the maximum ronge os long as the left engine is on suction lift"],
    explanation: "Correct answer: climb without having to worry about power problems but you will get o fuel imbulance. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.19.",
    orderIndex: 59
  },
  {
    id: "sys-prac-060",
    deckId: "systems-practice-test",
    question: "You shut the left engine down for a fuel leak. You decide to use fuel from the left nacelle tank to maximize your range. The..",
    answer: "right engine's boost pump is off and the crossfeed is open",
    type: "multiple_choice",
    choices: ["right engine's boost pump is off and the crossfeed is open", "right engine's boost pump is on and the crossfeed is open", "left engine's boost pump is on and the crossfeed is closed", "left engine's boost pump is off and the crossfeed is open"],
    explanation: "Correct answer: right engine's boost pump is off and the crossfeed is open. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.19.",
    orderIndex: 60
  },
  {
    id: "sys-prac-061",
    deckId: "systems-practice-test",
    question: "illuminated. This means..",
    answer: "Ithe gear handle is down and the prop levers are not full forward",
    type: "multiple_choice",
    choices: ["Ithe gear handle is down and the prop levers are not full forward", "the gear hondle is down and the power levers are below 79 percent position", "the gear handle is down and the conditions levers are not at high idle", "the geor handle is down but not all the gear came down properly"],
    explanation: "Correct answer: Ithe gear handle is down and the prop levers are not full forward. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.20.",
    orderIndex: 61
  },
  {
    id: "sys-prac-062",
    deckId: "systems-practice-test",
    question: "After a long leg to your cross-country refueling stop, you taxi in with a total of 300 pounds each side. After shutting down, the base operator says he has no jet fuel for you but does have avgas. It would..",
    answer: "not be ok to take the avgas as it is an \"emergency fuel\"",
    type: "multiple_choice",
    choices: ["not be ok to take the avgas as it is an \"emergency fuel\"", "be ok to take the avges provided the last engine overhaul was less than 150 hours ago", "be ok to take the avgas and log the time to be prorated against the overhaul time", "not be ok to take the avgas as it is more expensive than jet fuel"],
    explanation: "Correct answer: not be ok to take the avgas as it is an \"emergency fuel\". Sources: Systems Practice Test (150 Questions) - Answers.pdf p.21.",
    orderIndex: 62
  },
  {
    id: "sys-prac-063",
    deckId: "systems-practice-test",
    question: "The crossfeed valve..",
    answer: "A and B are correct",
    type: "multiple_choice",
    choices: ["A and B are correct", "A will open automatically (if in auto) when a boost pump fails", "should not be open in flight with all systems operating normally", "can be opened to transfer fuel from one nacelle tank to the other nacelle tank"],
    explanation: "Correct answer: A and B are correct. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.21.",
    orderIndex: 63
  },
  {
    id: "sys-prac-064",
    deckId: "systems-practice-test",
    question: "While cruising at 5000 ft, the right engine flames out due to failure of the engine driven high-pressure fuel pump..",
    answer: "will only feather if appropriate action is taken by the aircrem",
    type: "multiple_choice",
    choices: ["will only feather if appropriate action is taken by the aircrem", "The autofeather system is not armed. The right propeller _", "will feather as soon as the N1 slows down and engine oil pressure drops", "will eventually feather with no action taken by the aircrew"],
    explanation: "Correct answer: will only feather if appropriate action is taken by the aircrem. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.21.",
    orderIndex: 64
  },
  {
    id: "sys-prac-065",
    deckId: "systems-practice-test",
    question: "In flight, the aircraft suddenly swerves, noise level changes, one engine's torque goes up, prop rpm goes down..",
    answer: "A prop is feathering",
    type: "multiple_choice",
    choices: ["A prop is feathering", "but N1 is unchanged. What is happening?", "A propeller is overspeeding", "An overspeed governor is failing."],
    explanation: "Correct answer: A prop is feathering. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.22.",
    orderIndex: 65
  },
  {
    id: "sys-prac-066",
    deckId: "systems-practice-test",
    question: "The prop blades are driven to higher pitch (blade angle) by the action of _..",
    answer: "counter weights and feather return springs",
    type: "multiple_choice",
    choices: ["counter weights and feather return springs", "increasing oil pressure", "feather return springs and increasing oil pressure", "counter weights and increasing oil pressure"],
    explanation: "Correct answer: counter weights and feather return springs. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.22.",
    orderIndex: 66
  },
  {
    id: "sys-prac-067",
    deckId: "systems-practice-test",
    question: "The elevator trim tab is called anti-servo because..",
    answer: "when the elevator is moved, the tab moves in the same direction",
    type: "multiple_choice",
    choices: ["when the elevator is moved, the tab moves in the same direction", "when trimmed, it moves opposite the way a servo tab would", "when the elevator is moved, the tab moves in the opposite direction", "it makes the elevator less effective when moved (than a servo tab would)"],
    explanation: "Correct answer: when the elevator is moved, the tab moves in the same direction. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.23.",
    orderIndex: 67
  },
  {
    id: "sys-prac-068",
    deckId: "systems-practice-test",
    question: "You have lowered the gear handle with the power levers at 94 percent N1 and flaps up. The gear handle lights did not extinguish and only the nose and left main gear are indicating green (down)...",
    answer: "will activate if both power levers are retarded below the 79 percent switches",
    type: "multiple_choice",
    choices: ["will activate if both power levers are retarded below the 79 percent switches", "The gear waming system", "will activate if an engine flames out and the N1 spools down below 79 percent", "will octivate immediately"],
    explanation: "Correct answer: will activate if both power levers are retarded below the 79 percent switches. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.23.",
    orderIndex: 68
  },
  {
    id: "sys-prac-069",
    deckId: "systems-practice-test",
    question: "You just took off with a 17 knot right crosswind component, are banked into the wind and are using top (left)) rudder to maintain runway alignment. When you raise the gear..",
    answer: "the nose gear will automatically center",
    type: "multiple_choice",
    choices: ["the nose gear will automatically center", "the nose gear may be cocked 14 degrees to the right", "the nose gear may be cocked 12 degrees to the left", "the nose gear will not fully retract"],
    explanation: "Correct answer: the nose gear will automatically center. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.23.",
    orderIndex: 69
  },
  {
    id: "sys-prac-070",
    deckId: "systems-practice-test",
    question: "Operation of the is not affected by a landing gear squat switch..",
    answer: "pitot heat",
    type: "multiple_choice",
    choices: ["pitot heat", "landing geor circuits", "pressurization system", "engine inlet lip boot heaters"],
    explanation: "Correct answer: pitot heat. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.24.",
    orderIndex: 70
  },
  {
    id: "sys-prac-071",
    deckId: "systems-practice-test",
    question: "The high generator loading..",
    answer: "propeller de-ice",
    type: "multiple_choice",
    choices: ["propeller de-ice", "fuel control heat", "pitot heat", "stall transducer heat"],
    explanation: "Correct answer: propeller de-ice. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.24.",
    orderIndex: 71
  },
  {
    id: "sys-prac-072",
    deckId: "systems-practice-test",
    question: "The environmental system safety valve in the rear pressure bulkhead provides..",
    answer: "A and B",
    type: "multiple_choice",
    choices: ["A and B", "positive pressure relief at 4.9 psid", "negative pressure relief (to prevent atmospheric pressure exceeding cabin pressure)", "positive pressure relief at 4.7 psid"],
    explanation: "Correct answer: A and B. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.25.",
    orderIndex: 72
  },
  {
    id: "sys-prac-073",
    deckId: "systems-practice-test",
    question: "Suction (vacuum) in the pneumatic system is used for operation of the..",
    answer: "cabin pressure controller and the outflow and safety valves",
    type: "multiple_choice",
    choices: ["cabin pressure controller and the outflow and safety valves", "fuel flow instruments", "cabin door inflation", "ADC-1, ADC-2, and the ESIS ADC"],
    explanation: "Correct answer: cabin pressure controller and the outflow and safety valves. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.25.",
    orderIndex: 73
  },
  {
    id: "sys-prac-074",
    deckId: "systems-practice-test",
    question: "Extending the engine ice protection vanes in flight will_..",
    answer: "cause a slight decrease in torque and a slight increase in ITT",
    type: "multiple_choice",
    choices: ["cause a slight decrease in torque and a slight increase in ITT", "bypass the dual oil interface", "not prevent supercooled water droplets from collecting on the FOD screen", "be automatic if the engine lip boot heat is turned on"],
    explanation: "Correct answer: cause a slight decrease in torque and a slight increase in ITT. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.25.",
    orderIndex: 74
  },
  {
    id: "sys-prac-075",
    deckId: "systems-practice-test",
    question: "The ESIS has an internal 3-axis inertial sensor cluster for attitude and slip/skid..",
    answer: "and uses AHRS-1 for heading information",
    type: "multiple_choice",
    choices: ["and uses AHRS-1 for heading information", "and uses ADC-1 for altitude, airspeed, and vertical speed", "and has an internal gyrocompass system for heading information", "but cannot obtain alternate static air source input"],
    explanation: "Correct answer: and uses AHRS-1 for heading information. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.26.",
    orderIndex: 75
  },
  {
    id: "sys-prac-076",
    deckId: "systems-practice-test",
    question: "The airspeed tape will show a red indication at the maximum airspeed (VMO) of..",
    answer: "227 KIAS and will self-adjust above 15,500 ft for mach 0.48 limit",
    type: "multiple_choice",
    choices: ["227 KIAS and will self-adjust above 15,500 ft for mach 0.48 limit", "227 KIAS at sea level and will self-adjust from there up", "227 KIAS and will self-adjust above 15,500 for lower g-limit available", "will activate immediately"],
    explanation: "Correct answer: 227 KIAS and will self-adjust above 15,500 ft for mach 0.48 limit. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.26.",
    orderIndex: 76
  },
  {
    id: "sys-prac-077",
    deckId: "systems-practice-test",
    question: "When at zero angle of bank, exceeding 30 deg nose up or 20 deg nose down..",
    answer: "A and B",
    type: "multiple_choice",
    choices: ["A and B", "the excessive pitch chevrons will appear", "declutter will occur", "the gyro could possibly tumble"],
    explanation: "Correct answer: A and B. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.26.",
    orderIndex: 77
  },
  {
    id: "sys-prac-078",
    deckId: "systems-practice-test",
    question: "The RH GEN OUT light has illuminated. You notice that the copilot's PFD has gone dark and the #2 INV OUT light has illuminated..",
    answer: "The right current limiter has failed and you need to reduce the load on the left generator",
    type: "multiple_choice",
    choices: ["The right current limiter has failed and you need to reduce the load on the left generator", "The left current limiter has failed and you have lost the fire extinguishers", "The right current limiter has failed and you have lost the fire extinguishers", "The left current limiter has failed and you need to reduce the load on the left generator"],
    explanation: "Correct answer: The right current limiter has failed and you need to reduce the load on the left generator. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.27.",
    orderIndex: 78
  },
  {
    id: "sys-prac-079",
    deckId: "systems-practice-test",
    question: "If the NAV-1 circuit breaker trips, you will also lose..",
    answer: "ADF-1 copability on pilot's and copilot's PFD's",
    type: "multiple_choice",
    choices: ["ADF-1 copability on pilot's and copilot's PFD's", "FMS required navigation performance", "NAV-2 capability on pilot's and copilot's PFD's", "TACAN capability on pilot's and copilot's PFD's"],
    explanation: "Correct answer: ADF-1 copability on pilot's and copilot's PFD's. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.27.",
    orderIndex: 79
  },
  {
    id: "sys-prac-080",
    deckId: "systems-practice-test",
    question: "The autopilot can be used..",
    answer: "n an approach flap approach down to 180 ft AGL",
    type: "multiple_choice",
    choices: ["n an approach flap approach down to 180 ft AGL", "n a full flap approach down to 180 AGL", "after takeoff as soon as climbing above 180 AGL", "n takeoff and landing as long as just the yow damper is used"],
    explanation: "Correct answer: n an approach flap approach down to 180 ft AGL. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.27.",
    orderIndex: 80
  },
  {
    id: "sys-prac-081",
    deckId: "systems-practice-test",
    question: "The MFD has a key but that function is not available on that unit in the T-44CC..",
    answer: "WX",
    type: "multiple_choice",
    choices: ["WX", "AUX", "TERR", "MAP"],
    explanation: "Correct answer: WX. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.28.",
    orderIndex: 81
  },
  {
    id: "sys-prac-082",
    deckId: "systems-practice-test",
    question: "deselect that feature on your retum to NAS Corpus. You_..",
    answer: "will have no terrain warmings available at all enroute or af NAS Corpus",
    type: "multiple_choice",
    choices: ["will have no terrain warmings available at all enroute or af NAS Corpus", "will still obtain terrain warnings on short final into NAS Corpus", "will still have visual, but not aural, warnings available while enroute", "will have aural, but not visual, warnings available enroute and on short final into NAS Corpus"],
    explanation: "Correct answer: will have no terrain warmings available at all enroute or af NAS Corpus. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.28.",
    orderIndex: 82
  },
  {
    id: "sys-prac-083",
    deckId: "systems-practice-test",
    question: "To use a preset frequency in the V/UHF transceiver you must first..",
    answer: "press the PRE key",
    type: "multiple_choice",
    choices: ["press the PRE key", "press the ENT key", "press the MAN key", "press the 4 key"],
    explanation: "Correct answer: press the PRE key. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.28.",
    orderIndex: 83
  },
  {
    id: "sys-prac-084",
    deckId: "systems-practice-test",
    question: "In order to use the CDU to tune a COMM radio, NAVAID, ortranspond eryou push..",
    answer: "the TUN button",
    type: "multiple_choice",
    choices: ["the TUN button", "the IDX button", "the LEGS button", "you cannot use the CDU to tune those items"],
    explanation: "Correct answer: the TUN button. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.29.",
    orderIndex: 84
  },
  {
    id: "sys-prac-085",
    deckId: "systems-practice-test",
    question: "The weather radar will detect weather out to 300 nm but when WX+T is selected, the range is active out to nm and the highest precipitation and turbulence show as a color..",
    answer: "50; magenta",
    type: "multiple_choice",
    choices: ["50; magenta", "50; green", "300; green", "300; magento"],
    explanation: "Correct answer: 50; magenta. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.29.",
    orderIndex: 85
  },
  {
    id: "sys-prac-086",
    deckId: "systems-practice-test",
    question: "The maximum allowable ramp weight is and the maximum landing weight is..",
    answer: "9710 lb; 9168 lb",
    type: "multiple_choice",
    choices: ["9710 lb; 9168 lb", "9168 lb; 8400 lb", "9650 lb; 9168 lb", "9710 lb; 9650 lb"],
    explanation: "Correct answer: 9710 lb; 9168 lb. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.29.",
    orderIndex: 86
  },
  {
    id: "sys-prac-087",
    deckId: "systems-practice-test",
    question: "The yaw damper..",
    answer: "A and C",
    type: "multiple_choice",
    choices: ["A and C", "is always engaged if the autopilot is engoged", "is automatically engaged above 18,000 f", "con be used by itself"],
    explanation: "Correct answer: A and C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.30.",
    orderIndex: 87
  },
  {
    id: "sys-prac-088",
    deckId: "systems-practice-test",
    question: "The maximum torque allowed for takeoff is..",
    answer: "1315 ft-lb and can be used unless limited by density altitude or temperature",
    type: "multiple_choice",
    choices: ["1315 ft-lb and can be used unless limited by density altitude or temperature", "limited by the torque limiter", "1520 ft-lb and can be used on a low altitude, cold day takeoff", "is limited by the dual oil interface"],
    explanation: "Correct answer: 1315 ft-lb and can be used unless limited by density altitude or temperature. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.30.",
    orderIndex: 88
  },
  {
    id: "sys-prac-089",
    deckId: "systems-practice-test",
    question: "You have landed at your cross-country overight stop and hail is forecast You ask the base operator to hangar your aircraft. He asks how high, wide and long the plane is You say..",
    answer: "about 14.3 ft high, 50.3 ft wide, and 35.5 ft long",
    type: "multiple_choice",
    choices: ["about 14.3 ft high, 50.3 ft wide, and 35.5 ft long", "about 13.4 ft high, 50.3 ft wide, and 35.5 ft long", "about 14.3 ft high, 35.5 ft wide, and 55 ft long", "about 15.5 ft high, 53.5 ft wide, and 37 ft long"],
    explanation: "Correct answer: about 14.3 ft high, 50.3 ft wide, and 35.5 ft long. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.30.",
    orderIndex: 89
  },
  {
    id: "sys-prac-090",
    deckId: "systems-practice-test",
    question: "The maxımum cross-wind component for landing is kts, unless the flaps are full down, in which case it KtS..",
    answer: "20;20",
    type: "multiple_choice",
    choices: ["20;20", "15; 20", "20; 10", "20; 15"],
    explanation: "Correct answer: 20;20. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.31.",
    orderIndex: 90
  },
  {
    id: "sys-prac-091",
    deckId: "systems-practice-test",
    question: "The V/UHF radio can be used for transmitting by the..",
    answer: "pilot and copilot",
    type: "multiple_choice",
    choices: ["pilot and copilot", "pilot, copilot, and observer", "pilot and observer", "copilot and observer"],
    explanation: "Correct answer: pilot and copilot. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.31.",
    orderIndex: 91
  },
  {
    id: "sys-prac-092",
    deckId: "systems-practice-test",
    question: "The T-44CC aircraft ELT must be tumed ON as part of preflight..",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.31.",
    orderIndex: 92
  },
  {
    id: "sys-prac-093",
    deckId: "systems-practice-test",
    question: "The pilot's and co-pilot's shoulder hamesses..",
    answer: "will lock with a 2 to 3 G deceleration",
    type: "multiple_choice",
    choices: ["will lock with a 2 to 3 G deceleration", "will lock if 2 to 3 radial G's are pulled", "will lock with a 2 to 3 lateral G's are pulled", "can be manually locked by using the manual lock handle"],
    explanation: "Correct answer: will lock with a 2 to 3 G deceleration. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.31.",
    orderIndex: 93
  },
  {
    id: "sys-prac-094",
    deckId: "systems-practice-test",
    question: "You and the co-pilot have acted quickly to reduce electrical loads following a dual generator failure The battery ammeter is showing a 40 amp discharge. The main battery should last about _ and the auxiliary..",
    answer: "I one hour; 30 minutes",
    type: "multiple_choice",
    choices: ["I one hour; 30 minutes", "battery should last for if needed", "½ hour ; 30 minutes", "½ hour; 2.5 hours"],
    explanation: "Correct answer: I one hour; 30 minutes. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.32.",
    orderIndex: 94
  },
  {
    id: "sys-prac-095",
    deckId: "systems-practice-test",
    question: "During pre-flight inspection, you notice the main battery voltage is 19 volts. Your best course of action is to..",
    answer: "call for an APU to charge the battery",
    type: "multiple_choice",
    choices: ["call for an APU to charge the battery", "stort the right engine first using the battery", "call for an APU to start the left engine", "call for an APU to start the right engine"],
    explanation: "Correct answer: call for an APU to charge the battery. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.32.",
    orderIndex: 95
  },
  {
    id: "sys-prac-096",
    deckId: "systems-practice-test",
    question: "The right generator is failing intemally and the output voltage is dropping. The unit that senses this and disconnects the generator from the bus at a certain under-voltage is called the _..",
    answer: "right main; generator contral box (panel)",
    type: "multiple_choice",
    choices: ["right main; generator contral box (panel)", "battery; generator control box (panel)", "right main; DC-to-DC converter", "left main; paralleling circuit"],
    explanation: "Correct answer: right main; generator contral box (panel). Sources: Systems Practice Test (150 Questions) - Answers.pdf p.32.",
    orderIndex: 96
  },
  {
    id: "sys-prac-097",
    deckId: "systems-practice-test",
    question: "If the right current limiter fails in flight, the aircrew would notice..",
    answer: "possibly nothing, possibly a load-meter split greater than 0.1 to 0.2 load",
    type: "multiple_choice",
    choices: ["possibly nothing, possibly a load-meter split greater than 0.1 to 0.2 load", "the battery to show a discharge", "a failure of the co-pilot's PFD", "the right fuel quantity gauge go to zero"],
    explanation: "Correct answer: possibly nothing, possibly a load-meter split greater than 0.1 to 0.2 load. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.33.",
    orderIndex: 97
  },
  {
    id: "sys-prac-098",
    deckId: "systems-practice-test",
    question: "The DC-to-DC converters ensurea constant28DCto the during periods of high DC demand..",
    answer: "PFD and AHRS",
    type: "multiple_choice",
    choices: ["PFD and AHRS", "such as an airbome engine start", "PFD and RTU", "AHRS and ADC"],
    explanation: "Correct answer: PFD and AHRS. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.33.",
    orderIndex: 98
  },
  {
    id: "sys-prac-099",
    deckId: "systems-practice-test",
    question: "Ifthe engine compressor progressive bleed valve fails to close completely..",
    answer: "both C and D are possible",
    type: "multiple_choice",
    choices: ["both C and D are possible", "a compressor stall could occur at high rpm", "a compressor stall could occur at low гpm", "you may not be able to obtain takeoff power"],
    explanation: "Correct answer: both C and D are possible. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.34.",
    orderIndex: 99
  },
  {
    id: "sys-prac-100",
    deckId: "systems-practice-test",
    question: "The engine operating condition labeled MAX. CONTINUOUS is used for..",
    answer: "emergency use at the discretion of the pilot",
    type: "multiple_choice",
    choices: ["emergency use at the discretion of the pilot", "long range cruising", "normal cruising after the climb is completed", "exlending TBO [time between overhauls)"],
    explanation: "Correct answer: emergency use at the discretion of the pilot. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.34.",
    orderIndex: 100
  },
  {
    id: "sys-prac-101",
    deckId: "systems-practice-test",
    question: "Engine oil _ and the oil tank contains of oil..",
    answer: "perates the prop pitch change mechanism and torquemeter system; 9 quarts",
    type: "multiple_choice",
    choices: ["perates the prop pitch change mechanism and torquemeter system; 9 quarts", "cools and lubricates the engine; 9 gallons", "cools and lubricates the engine; 14 quarts", "perates the prop pitch change mechanism and torquemeter system; 14 quarts"],
    explanation: "Correct answer: perates the prop pitch change mechanism and torquemeter system; 9 quarts. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.34.",
    orderIndex: 101
  },
  {
    id: "sys-prac-102",
    deckId: "systems-practice-test",
    question: "NATOPS start procedures state the maximum ITT on start to be but you will put the condition lever to..",
    answer: "1090 deg C; 925 deg C",
    type: "multiple_choice",
    choices: ["1090 deg C; 925 deg C", "FUEL CUTOFF if the ITT appears likely to exceed", "790 deg C; 1090 deg C", "925 deg C for 2 seconds; 790 deg C"],
    explanation: "Correct answer: 1090 deg C; 925 deg C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.35.",
    orderIndex: 102
  },
  {
    id: "sys-prac-103",
    deckId: "systems-practice-test",
    question: "The propeller blades are driven to higher pitch angles by the action of ,such as when you..",
    answer: "return springs and counter weights; select 1900 rpm after takeoff",
    type: "multiple_choice",
    choices: ["return springs and counter weights; select 1900 rpm after takeoff", "il pressure; select high rpm with the prop levers just before landing", "il pressure; select 1900 rpm at about 300 feet after tokeoff", "return springs and counter weights; select high rpm just before landing"],
    explanation: "Correct answer: return springs and counter weights; select 1900 rpm after takeoff. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.35.",
    orderIndex: 103
  },
  {
    id: "sys-prac-104",
    deckId: "systems-practice-test",
    question: "The PROP GOVERNOR TEST switch enables testing of the..",
    answer: "verspeed governor",
    type: "multiple_choice",
    choices: ["verspeed governor", "torque and ITT", "fuel topping governor", "primary governor"],
    explanation: "Correct answer: verspeed governor. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.36.",
    orderIndex: 104
  },
  {
    id: "sys-prac-105",
    deckId: "systems-practice-test",
    question: "raise the gear you accidentally knocked the left power lever to idle and the left torque went to 100 ft-lbs. This will..",
    answer: "extinguishing of both AUTOFEATHER ARMED lights but no prop feathering",
    type: "multiple_choice",
    choices: ["extinguishing of both AUTOFEATHER ARMED lights but no prop feathering", "result in", "extinguishing of the LH AUTOFEATHER ARMED light and feathering of the right prop", "extinguishing of both AUTOFEATHER ARMED lights and feathering of the right prop"],
    explanation: "Correct answer: extinguishing of both AUTOFEATHER ARMED lights but no prop feathering. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.36.",
    orderIndex: 105
  },
  {
    id: "sys-prac-106",
    deckId: "systems-practice-test",
    question: "The yellow PROP REV NOT READY light will illuminate if _..",
    answer: "the gear handle is down and the prop levers are not full forward",
    type: "multiple_choice",
    choices: ["the gear handle is down and the prop levers are not full forward", "the gear handle is up and condition levers are not at high idle", "the gear handle is down and the power levers are aft of the idle position", "the gear hendle is up and the prop levers are not full forward"],
    explanation: "Correct answer: the gear handle is down and the prop levers are not full forward. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.36.",
    orderIndex: 106
  },
  {
    id: "sys-prac-107",
    deckId: "systems-practice-test",
    question: "While performing a tum pattem in the Seagull area the yellow FUEL CROSSFEED light illuminates and the fault..",
    answer: "ailure of a boost pump; close the crossfeed valve to identify the foiled pump",
    type: "multiple_choice",
    choices: ["ailure of a boost pump; close the crossfeed valve to identify the foiled pump", "waring light is flashing. This indicates", "failure of the crossfeed valve", "failure of a boost pump and an engine is in suction lift mode"],
    explanation: "Correct answer: ailure of a boost pump; close the crossfeed valve to identify the foiled pump. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.37.",
    orderIndex: 107
  },
  {
    id: "sys-prac-108",
    deckId: "systems-practice-test",
    question: "If the right boost pump circuit breaker pops (trips) in flight, you will notice..",
    answer: "perhaps an audible pop but no annunciator lights",
    type: "multiple_choice",
    choices: ["perhaps an audible pop but no annunciator lights", "a flashing fault warning light", "a FUEL CROSSFEED light", "RH FUEL PRESSURE light illuminating momentarily"],
    explanation: "Correct answer: perhaps an audible pop but no annunciator lights. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.37.",
    orderIndex: 108
  },
  {
    id: "sys-prac-109",
    deckId: "systems-practice-test",
    question: "nacelle left side, 600 total200 nacelle right side. No annunciator lights are illuminated and all fuel switches and..",
    answer: "the right nacelle low level (42 gallon) float switch has failed but transfer override should regain transfer",
    type: "multiple_choice",
    choices: ["the right nacelle low level (42 gallon) float switch has failed but transfer override should regain transfer", "circuit breakers are in their normal positions. This could mean ]", "nothing, this could be normal", "the right transfer pump has failed"],
    explanation: "Correct answer: the right nacelle low level (42 gallon) float switch has failed but transfer override should regain transfer. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.37.",
    orderIndex: 109
  },
  {
    id: "sys-prac-110",
    deckId: "systems-practice-test",
    question: "On a cross country, the left boost pump failed. After referring to the appropriate checklist, you decide to use..",
    answer: "above 13K",
    type: "multiple_choice",
    choices: ["above 13K", "suction lift for the left engine. You have", "access to all the fuel; you have to log the time and could lose power and eventually flame out in a rapid climb", "to rely on gravity feed which will kick in when the nacelle tank falls below 3/8 full"],
    explanation: "Correct answer: above 13K. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.38.",
    orderIndex: 110
  },
  {
    id: "sys-prac-111",
    deckId: "systems-practice-test",
    question: "When trimming the elevator electrically, operator must pull down on the dual-element thumb switch to trim up and push up the switch to trim down. This is because the elevator trim tab is an anti-servo tab and operates..",
    answer: "False",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: False. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.38.",
    orderIndex: 111
  },
  {
    id: "sys-prac-112",
    deckId: "systems-practice-test",
    question: "The flight guidance system can be coupled to either the pilot's or copilot's Flight Guidance Computer (FGC)..",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.38.",
    orderIndex: 112
  },
  {
    id: "sys-prac-113",
    deckId: "systems-practice-test",
    question: "In order for the landing gear to operate electrically..",
    answer: "the right squat switch/safety switch must be opened (weight off the wheels)",
    type: "multiple_choice",
    choices: ["the right squat switch/safety switch must be opened (weight off the wheels)", "the left squat switch/safety switch must be opened (weight off the wheels)", "the left squat switch/safety switch must be closed (weight on the wheels)", "the right squat switch/safety switch must be closed (weight on the wheels)"],
    explanation: "Correct answer: the right squat switch/safety switch must be opened (weight off the wheels). Sources: Systems Practice Test (150 Questions) - Answers.pdf p.38.",
    orderIndex: 113
  },
  {
    id: "sys-prac-114",
    deckId: "systems-practice-test",
    question: "The flight hour meter is automatically activated when airbome via the..",
    answer: "right squat switch",
    type: "multiple_choice",
    choices: ["right squat switch", "right current limiter", "left squat switch", "left uplock switch"],
    explanation: "Correct answer: right squat switch. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.39.",
    orderIndex: 114
  },
  {
    id: "sys-prac-115",
    deckId: "systems-practice-test",
    question: "The parking brake..",
    answer: "can only be set with the left seat brake pedals",
    type: "multiple_choice",
    choices: ["can only be set with the left seat brake pedals", "con only be set with the right seat broke pedals", "con be set with either right or left seat brake pedals", "incorperales o compulerizd anti-lock system for wat runwoys"],
    explanation: "Correct answer: can only be set with the left seat brake pedals. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.39.",
    orderIndex: 115
  },
  {
    id: "sys-prac-116",
    deckId: "systems-practice-test",
    question: "You were using considerable left nosewheel steering/rudder to counter a crosswind on takeoff roll. As you rotate..",
    answer: "the nosewheel will be automatically centered and nosewheel steering disengaged",
    type: "multiple_choice",
    choices: ["the nosewheel will be automatically centered and nosewheel steering disengaged", "and become airbome and raise the gear,", "you must release the electric NWS switch so the nosewheel will center", "you must step on the brakes to stop wheel rotation in the wheel wells"],
    explanation: "Correct answer: the nosewheel will be automatically centered and nosewheel steering disengaged. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.39.",
    orderIndex: 116
  },
  {
    id: "sys-prac-117",
    deckId: "systems-practice-test",
    question: "The landing gear WARN HORN SILENCE button will work _..",
    answer: "if the flops are up",
    type: "multiple_choice",
    choices: ["if the flops are up", "if the flaps are up or at the approach position", "if the power levers are below the 79% position in any flap position", "if the flaps are down and the power levers are above the 79% position"],
    explanation: "Correct answer: if the flops are up. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.40.",
    orderIndex: 117
  },
  {
    id: "sys-prac-118",
    deckId: "systems-practice-test",
    question: "With the CABIN TEMP MODE switch in MAN COOL position rotating the CABIN TEMP switch to the full decrease..",
    answer: "have no effect on the heat exchanger bypass valve position",
    type: "multiple_choice",
    choices: ["have no effect on the heat exchanger bypass valve position", "position will", "ensure maximum cooling of the cabin", "reset the MANUAL TEMP control to full decrease"],
    explanation: "Correct answer: have no effect on the heat exchanger bypass valve position. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.40.",
    orderIndex: 118
  },
  {
    id: "sys-prac-119",
    deckId: "systems-practice-test",
    question: "Putting the CABIN PRESS DUMP TEST switch to the DUMP position could be done and would..",
    answer: "for smoke and fume elimination; open the safety valve and ram air door to allow air to flow through the cabin",
    type: "multiple_choice",
    choices: ["for smoke and fume elimination; open the safety valve and ram air door to allow air to flow through the cabin", "to reset the outflow valve and restore normal pressurization", "to test the pressurization system before takeoff, close the safety valve", "to troubleshoot an unsafe right main gear on down selection; help determine if the right main geor has"],
    explanation: "Correct answer: for smoke and fume elimination; open the safety valve and ram air door to allow air to flow through the cabin. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.40.",
    orderIndex: 119
  },
  {
    id: "sys-prac-120",
    deckId: "systems-practice-test",
    question: "Rain is forecast for your first cross-country refueling stop. Before takeoff you could..",
    answer: "test the windshield wipers if you asked the line crew to throw some water on the windshield first (perhaps",
    type: "multiple_choice",
    choices: ["test the windshield wipers if you asked the line crew to throw some water on the windshield first (perhaps", "test the wipers in the SLOW mode as long as the line crew has a fan on the windshield", "before engine stort,", "go ahead and test the windshield wipers even though it is not raining here"],
    explanation: "Correct answer: test the windshield wipers if you asked the line crew to throw some water on the windshield first (perhaps. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.41.",
    orderIndex: 120
  },
  {
    id: "sys-prac-121",
    deckId: "systems-practice-test",
    question: "The pneumatic system provides suction (vacuum) which can be used to..",
    answer: "A and C",
    type: "multiple_choice",
    choices: ["A and C", "deflate the wing leading edge boots", "deflate the cabin door seal", "operate the rate gyro for the tum needle"],
    explanation: "Correct answer: A and C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.41.",
    orderIndex: 121
  },
  {
    id: "sys-prac-122",
    deckId: "systems-practice-test",
    question: "A small green circle on the HSl shows..",
    answer: "the aircraft's drift angle",
    type: "multiple_choice",
    choices: ["the aircraft's drift angle", "½ BANK has been selected on the FGP", "compass errors (comparator) if it turns red", "the deviation from course (set on the CDI)"],
    explanation: "Correct answer: the aircraft's drift angle. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.41.",
    orderIndex: 122
  },
  {
    id: "sys-prac-123",
    deckId: "systems-practice-test",
    question: "Setting the AHRS NORM switch to the number 2 position on the reversionary panel would be done if..",
    answer: "the left side heading and attitude information becomes unusable",
    type: "multiple_choice",
    choices: ["the left side heading and attitude information becomes unusable", "the left side altitude and airspeed information becomes unusable", "the right side altitude and airspeed information becomes unusable", "the right side heading and attitude information becomes unusable"],
    explanation: "Correct answer: the left side heading and attitude information becomes unusable. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.42.",
    orderIndex: 123
  },
  {
    id: "sys-prac-124",
    deckId: "systems-practice-test",
    question: "The ALTERNATE position of the pilot emergency static air source switch provides..",
    answer: "static air pressure information to ADC1 and the ESIS ADC",
    type: "multiple_choice",
    choices: ["static air pressure information to ADC1 and the ESIS ADC", "static air pressure information to ADC1 and ADC2", "static air pressure information to the ADCs selected on the reversionary ponel", "pitot and static air pressure information to ADC1 only"],
    explanation: "Correct answer: static air pressure information to ADC1 and the ESIS ADC. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.42.",
    orderIndex: 124
  },
  {
    id: "sys-prac-125",
    deckId: "systems-practice-test",
    question: "To set or check the \"V speeds\" (V1, V2, Vref, VT, VR) for display on the airspeed scale, you would first press the..",
    answer: "REFS button on the DCP",
    type: "multiple_choice",
    choices: ["REFS button on the DCP", "FORMAT LSK (line select key on the PFD)", "NAV/BRG button on the DCP", "SPEED knob on the FGP (can be done by either pilot)"],
    explanation: "Correct answer: REFS button on the DCP. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.42.",
    orderIndex: 125
  },
  {
    id: "sys-prac-126",
    deckId: "systems-practice-test",
    question: "Airbomne with the weather radar in WX mode the range is . - Switching to the WX+T mode will provide a range of This can be displayed on the HSI if it is in the mode..",
    answer: "Weather",
    type: "multiple_choice",
    choices: ["Weather", "50 nm; 300 nm; 120 arc", "50 nm; 300 nm; 360", "300 nm; 50 nm; 120 arc"],
    explanation: "Correct answer: Weather. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.43.",
    orderIndex: 126
  },
  {
    id: "sys-prac-127",
    deckId: "systems-practice-test",
    question: "The ADF system is contained within the and to navigate using the ADF you would use the..",
    answer: "NAV-1 receiver; single needle",
    type: "multiple_choice",
    choices: ["NAV-1 receiver; single needle", "NAV-2 receiver; single needle", "NAV.1 receiver; single needle and CDI", "NAV-2 receiver; double needle"],
    explanation: "Correct answer: NAV-1 receiver; single needle. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.43.",
    orderIndex: 127
  },
  {
    id: "sys-prac-128",
    deckId: "systems-practice-test",
    question: "The yaw damper (YD)_ and uses the to keep the..",
    answer: "can be engoged separately from the AP; rudder servo; yaw rate zero",
    type: "multiple_choice",
    choices: ["can be engoged separately from the AP; rudder servo; yaw rate zero", "cannot be engaged separately from the AP, rudder servo; yaw rate zero", "can be engoged separately from the AP; aileron servo; CDI centered in NAV mode", "cannot be engaged separately from the AP; cileron servo; aircraft on the heading bug"],
    explanation: "Correct answer: can be engoged separately from the AP; rudder servo; yaw rate zero. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.43.",
    orderIndex: 128
  },
  {
    id: "sys-prac-129",
    deckId: "systems-practice-test",
    question: "In flight the electric elevator trim activates in the nose up direction and it is not your instructor doing it. A good..",
    answer: "reaker betore releasing the butfor",
    type: "multiple_choice",
    choices: ["reaker betore releasing the butfor", "push the red AP/YD discornect button to the first detent, controi the otfitude while asking your instructer to course of action would be to", "push and hold the red AP/YD disconnect button to the bottom (second) detent and pull the PITCH TRIM circui pull the MASTER POWER circuit breaker", "grab the manual elevator trim wheel and stop it from turning any more then retrim"],
    explanation: "Correct answer: reaker betore releasing the butfor. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.44.",
    orderIndex: 129
  },
  {
    id: "sys-prac-130",
    deckId: "systems-practice-test",
    question: "Before flight, manual position updates to the FMS can be made on the page on the CDU..",
    answer: "POS INIT",
    type: "multiple_choice",
    choices: ["POS INIT", "PERF", "FPLN", "DEP ARR"],
    explanation: "Correct answer: POS INIT. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.44.",
    orderIndex: 130
  },
  {
    id: "sys-prac-131",
    deckId: "systems-practice-test",
    question: "When either go-around switch is pressed..",
    answer: "A and C",
    type: "multiple_choice",
    choices: ["A and C", "the autopilot disconnects", "the flight director command bars pitch to the current aircraft attitude", "the flight director command bars pitch to 7 degrees nose up"],
    explanation: "Correct answer: A and C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.45.",
    orderIndex: 131
  },
  {
    id: "sys-prac-132",
    deckId: "systems-practice-test",
    question: "The T-44CC flight management system (FMS) uses to compute present position...",
    answer: "blended inputs from both VORs, DME, and GPS",
    type: "multiple_choice",
    choices: ["blended inputs from both VORs, DME, and GPS", "GPS only", "FPLN and RAIM information", "inertial navigation sensors and multiple DME interrogation"],
    explanation: "Correct answer: blended inputs from both VORs, DME, and GPS. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.45.",
    orderIndex: 132
  },
];

export const systemsReviewQuestionCards: Card[] = [
  {
    id: "sys-rev-001",
    deckId: "systems-review-questions",
    question: "WING SPAN..",
    answer: "50 FT 2.9 IN",
    type: "multiple_choice",
    choices: ["50 FT 2.9 IN", "14 FT 2.6 IN", "50", "3-9"],
    explanation: "Correct answer: 50 FT 2.9 IN. Sources: Systems Review Questions.docx.pdf p.1.",
    orderIndex: 1
  },
  {
    id: "sys-rev-002",
    deckId: "systems-review-questions",
    question: "MAX RAMP WEIGHT..",
    answer: "9710 LBS",
    type: "multiple_choice",
    choices: ["9710 LBS", "9168 LBS", "49", "70"],
    explanation: "Correct answer: 9710 LBS. Sources: Systems Review Questions.docx.pdf p.1.",
    orderIndex: 2
  },
  {
    id: "sys-rev-003",
    deckId: "systems-review-questions",
    question: "MAX LAND WEIGHT..",
    answer: "9168 LBS",
    type: "multiple_choice",
    choices: ["9168 LBS", "9710 LBS", "49", "70"],
    explanation: "Correct answer: 9168 LBS. Sources: Systems Review Questions.docx.pdf p.1.",
    orderIndex: 3
  },
  {
    id: "sys-rev-004",
    deckId: "systems-review-questions",
    question: "VMO and (changes ___KIAS per ___ ft above ___MSL",
    answer: "227 KIAS, 4 KIAS/1000’ ABOVE 15,500 ft MSL",
    type: "multiple_choice",
    choices: ["227 KIAS, 4 KIAS/1000’ ABOVE 15,500 ft MSL", "4.7", "4.9", "110 KIAS"],
    explanation: "Correct answer: 227 KIAS, 4 KIAS/1000’ ABOVE 15,500 ft MSL. Sources: Systems Review Questions.docx.pdf p.1.",
    orderIndex: 4
  },
  {
    id: "sys-rev-005",
    deckId: "systems-review-questions",
    question: "Landing Limitations? (3)..",
    answer: "flared landings only; max sink rate = 600 fpm; max xwind = 20 kts",
    type: "multiple_choice",
    choices: ["flared landings only; max sink rate = 600 fpm; max xwind = 20 kts", "15 kts", "25 kts", "30 kts"],
    explanation: "Correct answer: flared landings only; max sink rate = 600 fpm; max xwind = 20 kts. Sources: Systems Review Questions.docx.pdf p.1.",
    orderIndex: 5
  },
  {
    id: "sys-rev-006",
    deckId: "systems-review-questions",
    question: "Min crew with passengers?",
    answer: "AC COMMANDER +; 2nd o pilot, IUT, PIU, SNA",
    type: "multiple_choice",
    choices: ["AC COMMANDER +; 2nd o pilot, IUT, PIU, SNA", "1st = disconnect auto pilot and YD; 2nd = disconnect ELECTRIC TRIM", "49", "70"],
    explanation: "Correct answer: AC COMMANDER +; 2nd o pilot, IUT, PIU, SNA. Sources: Systems Review Questions.docx.pdf p.1.",
    orderIndex: 6
  },
  {
    id: "sys-rev-007",
    deckId: "systems-review-questions",
    question: "ELT has _____ battery. Transmit for ___ hours",
    answer: "Self-contained battery; 48 hrs",
    type: "multiple_choice",
    choices: ["Self-contained battery; 48 hrs", "48 either side", "BATTERY POWER; 42 amp hours for 10 minutes", "Yes as long as gens good; 24 V, battery no longer charging"],
    explanation: "Correct answer: Self-contained battery; 48 hrs. Sources: Systems Review Questions.docx.pdf p.1.",
    orderIndex: 7
  },
  {
    id: "sys-rev-008",
    deckId: "systems-review-questions",
    question: "Rubber door seal pressure provided by____",
    answer: "Pneumatic air (bleed air? Pg 1-10 workbook)",
    type: "multiple_choice",
    choices: ["Pneumatic air (bleed air? Pg 1-10 workbook)", "49", "70", "No"],
    explanation: "Correct answer: Pneumatic air (bleed air? Pg 1-10 workbook). Sources: Systems Review Questions.docx.pdf p.1.",
    orderIndex: 8
  },
  {
    id: "sys-rev-009",
    deckId: "systems-review-questions",
    question: "DO NOT OPEN _____ WHILE AIRCRAFT PRESSURIZED",
    answer: "Emergency Exit Hatch",
    type: "multiple_choice",
    choices: ["Emergency Exit Hatch", "7:1", "3-9", "NAV 1"],
    explanation: "Correct answer: Emergency Exit Hatch. Sources: Systems Review Questions.docx.pdf p.1.",
    orderIndex: 9
  },
  {
    id: "sys-rev-010",
    deckId: "systems-review-questions",
    question: "4 sources of DC POWER..",
    answer: "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp",
    type: "multiple_choice",
    choices: ["Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp", "250 amps", "325 amps", "100 amps"],
    explanation: "Correct answer: Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp. Sources: Systems Review Questions.docx.pdf p.1.",
    orderIndex: 10
  },
  {
    id: "sys-rev-011",
    deckId: "systems-review-questions",
    question: "HOT BAT BUS single powered?",
    answer: "L/R fire exting; Threshold lights",
    type: "multiple_choice",
    choices: ["L/R fire exting; Threshold lights", "L/R GEN OUT light and; Flashing FAULT WARN", "XFEED VALVE; L/R BOOST PUMP; L/R FIREWALL SHUTOFF", "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp"],
    explanation: "Correct answer: L/R fire exting; Threshold lights. Sources: Systems Review Questions.docx.pdf p.2.",
    orderIndex: 11
  },
  {
    id: "sys-rev-012",
    deckId: "systems-review-questions",
    question: "HOT BAT BUS Dual powered?",
    answer: "XFEED VALVE; L/R BOOST PUMP; L/R FIREWALL SHUTOFF",
    type: "multiple_choice",
    choices: ["XFEED VALVE; L/R BOOST PUMP; L/R FIREWALL SHUTOFF", "L/R fire exting; Threshold lights", "L/R GEN OUT light and; Flashing FAULT WARN", "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp"],
    explanation: "Correct answer: XFEED VALVE; L/R BOOST PUMP; L/R FIREWALL SHUTOFF. Sources: Systems Review Questions.docx.pdf p.2.",
    orderIndex: 12
  },
  {
    id: "sys-rev-013",
    deckId: "systems-review-questions",
    question: "GEN malfunction: first indications?",
    answer: "L/R GEN OUT light and; Flashing FAULT WARN",
    type: "multiple_choice",
    choices: ["L/R GEN OUT light and; Flashing FAULT WARN", "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp", "L/R fire exting; Threshold lights", "XFEED VALVE; L/R BOOST PUMP; L/R FIREWALL SHUTOFF"],
    explanation: "Correct answer: L/R GEN OUT light and; Flashing FAULT WARN. Sources: Systems Review Questions.docx.pdf p.2.",
    orderIndex: 13
  },
  {
    id: "sys-rev-014",
    deckId: "systems-review-questions",
    question: "Single Gen failure: steps?",
    answer: "Turn gen off, attempt reset; Unsuccessful? Turn gen off and perform current; limiter check –see page 2-12",
    type: "multiple_choice",
    choices: ["Turn gen off, attempt reset; Unsuccessful? Turn gen off and perform current; limiter check –see page 2-12", "Not initially; Discharging –see page 2-13", "14 FT 2.6 IN", "50 FT 2.9 IN"],
    explanation: "Correct answer: Turn gen off, attempt reset; Unsuccessful? Turn gen off and perform current; limiter check –see page 2-12. Sources: Systems Review Questions.docx.pdf p.2.",
    orderIndex: 14
  },
  {
    id: "sys-rev-015",
    deckId: "systems-review-questions",
    question: "Dual Gen failure: If both lights on and gen do not reset you are running on ____ power exclusively. o Last for ____ amp hours, as few as ____ minutes",
    answer: "BATTERY POWER; 42 amp hours for 10 minutes",
    type: "multiple_choice",
    choices: ["BATTERY POWER; 42 amp hours for 10 minutes", "250 amps", "325 amps", "100 amps"],
    explanation: "Correct answer: BATTERY POWER; 42 amp hours for 10 minutes. Sources: Systems Review Questions.docx.pdf p.2.",
    orderIndex: 15
  },
  {
    id: "sys-rev-016",
    deckId: "systems-review-questions",
    question: "Dual Current Limiter Fail: All equipment still powered?",
    answer: "Yes as long as gens good; 24 V, battery no longer charging",
    type: "multiple_choice",
    choices: ["Yes as long as gens good; 24 V, battery no longer charging", "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp", "No", "Yes"],
    explanation: "Correct answer: Yes as long as gens good; 24 V, battery no longer charging. Sources: Systems Review Questions.docx.pdf p.2.",
    orderIndex: 16
  },
  {
    id: "sys-rev-017",
    deckId: "systems-review-questions",
    question: "Gen fail with OPPOSITE side current limiter: equipment lost?",
    answer: "Not initially; Discharging –see page 2-13",
    type: "multiple_choice",
    choices: ["Not initially; Discharging –see page 2-13", "DOES NOT", "14 FT 2.6 IN", "50 FT 2.9 IN"],
    explanation: "Correct answer: Not initially; Discharging –see page 2-13. Sources: Systems Review Questions.docx.pdf p.2.",
    orderIndex: 17
  },
  {
    id: "sys-rev-018",
    deckId: "systems-review-questions",
    question: "Compression ratio =..",
    answer: "7:1",
    type: "multiple_choice",
    choices: ["7:1", "4.7", "NAV 1", "C-OM 1; R-TU; A-UDIO (PILOT); N-AV 1; E-SIS"],
    explanation: "Correct answer: 7:1. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 18
  },
  {
    id: "sys-rev-019",
    deckId: "systems-review-questions",
    question: "When N1 reads 100%, Gas gen/comp speed=..",
    answer: "37,500 rpm",
    type: "multiple_choice",
    choices: ["37,500 rpm", "2200 rpm", "1900 rpm", "2332 rpm"],
    explanation: "Correct answer: 37,500 rpm. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 19
  },
  {
    id: "sys-rev-020",
    deckId: "systems-review-questions",
    question: "When N1 reads 101.5%, Gas gen/comp speed=..",
    answer: "38,000 rpm",
    type: "multiple_choice",
    choices: ["38,000 rpm", "2200 rpm", "1900 rpm", "2332 rpm"],
    explanation: "Correct answer: 38,000 rpm. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 20
  },
  {
    id: "sys-rev-021",
    deckId: "systems-review-questions",
    question: "Approx. ____% intake air mixed with fuel",
    answer: "25%",
    type: "multiple_choice",
    choices: ["25%", "87; 15; -5; -11; 25-35", "49", "70"],
    explanation: "Correct answer: 25%. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 21
  },
  {
    id: "sys-rev-022",
    deckId: "systems-review-questions",
    question: "_____ fuel nozzles (___primary and ____ secondary)",
    answer: "14, 10 primary, 4 secondary; 2 igniter plugs",
    type: "multiple_choice",
    choices: ["14, 10 primary, 4 secondary; 2 igniter plugs", "14 FT 2.6 IN", "14", "4.7"],
    explanation: "Correct answer: 14, 10 primary, 4 secondary; 2 igniter plugs. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 22
  },
  {
    id: "sys-rev-023",
    deckId: "systems-review-questions",
    question: "RGB directly connected to _____",
    answer: "Power turbine",
    type: "multiple_choice",
    choices: ["Power turbine", "BATTERY POWER; 42 amp hours for 10 minutes", "System armed; BOTH power leverS above 90% N1", "Both power levers retarded below 79% N1 rpm; FLAPS beyond apprch"],
    explanation: "Correct answer: Power turbine. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 23
  },
  {
    id: "sys-rev-024",
    deckId: "systems-review-questions",
    question: "Power turbine at 33,000 rpm, prop spd:..",
    answer: "2200 rpm",
    type: "multiple_choice",
    choices: ["2200 rpm", "1900 rpm", "2332 rpm", "1800-2200"],
    explanation: "Correct answer: 2200 rpm. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 24
  },
  {
    id: "sys-rev-025",
    deckId: "systems-review-questions",
    question: "Power turbine at 28,500 rpm, prop spd:..",
    answer: "1900 rpm",
    type: "multiple_choice",
    choices: ["1900 rpm", "2200 rpm", "2332 rpm", "37,500 rpm"],
    explanation: "Correct answer: 1900 rpm. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 25
  },
  {
    id: "sys-rev-026",
    deckId: "systems-review-questions",
    question: "OIL fuel heater: begins to bypass at _____, full bypass at ____.",
    answer: "F; 70 DEGREES; 90 DEGREES F",
    type: "multiple_choice",
    choices: ["F; 70 DEGREES; 90 DEGREES F", "70", "System armed; BOTH power leverS above 90% N1", "49"],
    explanation: "Correct answer: F; 70 DEGREES; 90 DEGREES F. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 26
  },
  {
    id: "sys-rev-027",
    deckId: "systems-review-questions",
    question: "STUDY diagram power quadrant fig 3-3 controls pg..",
    answer: "3-9",
    type: "multiple_choice",
    choices: ["3-9", "4.9", "50 FT 2.9 IN", "Chart on 3-12; Takeoff = max allowable"],
    explanation: "Correct answer: 3-9. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 27
  },
  {
    id: "sys-rev-028",
    deckId: "systems-review-questions",
    question: "Power Lever connected to..",
    answer: "Cam box -> FCU and beta linkages",
    type: "multiple_choice",
    choices: ["Cam box -> FCU and beta linkages", "7:1", "3-9", "NAV 1"],
    explanation: "Correct answer: Cam box -> FCU and beta linkages. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 28
  },
  {
    id: "sys-rev-029",
    deckId: "systems-review-questions",
    question: "Condition Lever connected to..",
    answer: "SCU (starter control unit)",
    type: "multiple_choice",
    choices: ["SCU (starter control unit)", "7:1", "3-9", "NAV 1"],
    explanation: "Correct answer: SCU (starter control unit). Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 29
  },
  {
    id: "sys-rev-030",
    deckId: "systems-review-questions",
    question: "Power Lever ranges: What power lever cntrls o A = o B = o REVERSE =..",
    answer: "A = N1 ONLY; B = BLADE ANGLE; REVERSE = BOTH",
    type: "multiple_choice",
    choices: ["A = N1 ONLY; B = BLADE ANGLE; REVERSE = BOTH", "System armed; BOTH power leverS above 90% N1", "Both power levers retarded below 79% N1 rpm; FLAPS beyond apprch", "flared landings only; max sink rate = 600 fpm; max xwind = 20 kts"],
    explanation: "Correct answer: A = N1 ONLY; B = BLADE ANGLE; REVERSE = BOTH. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 30
  },
  {
    id: "sys-rev-031",
    deckId: "systems-review-questions",
    question: "Study chart on 3-12 o Max allowable: AKA _____",
    answer: "Chart on 3-12; Takeoff = max allowable",
    type: "multiple_choice",
    choices: ["Chart on 3-12; Takeoff = max allowable", "3-9", "42 on; 51 off or 59", "Pressure switch detect <3 psi; PUMP TOLD TO RUN"],
    explanation: "Correct answer: Chart on 3-12; Takeoff = max allowable. Sources: Systems Review Questions.docx.pdf p.3.",
    orderIndex: 31
  },
  {
    id: "sys-rev-032",
    deckId: "systems-review-questions",
    question: "ITT LIMITS (normal range, max continuous, max starting?)..",
    answer: "400-790, 790, 1090 Celsius",
    type: "multiple_choice",
    choices: ["400-790, 790, 1090 Celsius", "400 AGL dep; 1000 AGL cruise; 180 AGL aprch", "49", "70"],
    explanation: "Correct answer: 400-790, 790, 1090 Celsius. Sources: Systems Review Questions.docx.pdf p.4.",
    orderIndex: 32
  },
  {
    id: "sys-rev-033",
    deckId: "systems-review-questions",
    question: "Blade angles: o Feather o Low pitch o Zero thrust o Reverse o Approx. cruise..",
    answer: "87; 15; -5; -11; 25-35",
    type: "multiple_choice",
    choices: ["87; 15; -5; -11; 25-35", "25%", "35 FT 6.0 IN", "227 KIAS, 4 KIAS/1000’ ABOVE 15,500 ft MSL"],
    explanation: "Correct answer: 87; 15; -5; -11; 25-35. Sources: Systems Review Questions.docx.pdf p.4.",
    orderIndex: 33
  },
  {
    id: "sys-rev-034",
    deckId: "systems-review-questions",
    question: "Normal prop op range..",
    answer: "1800-2200",
    type: "multiple_choice",
    choices: ["1800-2200", "2200 rpm", "49", "70"],
    explanation: "Correct answer: 1800-2200. Sources: Systems Review Questions.docx.pdf p.4.",
    orderIndex: 34
  },
  {
    id: "sys-rev-035",
    deckId: "systems-review-questions",
    question: "Primary gov fail? If overspeed N2 ____",
    answer: "2288 +/- 40",
    type: "multiple_choice",
    choices: ["2288 +/- 40", "49", "70", "No"],
    explanation: "Correct answer: 2288 +/- 40. Sources: Systems Review Questions.docx.pdf p.4.",
    orderIndex: 35
  },
  {
    id: "sys-rev-036",
    deckId: "systems-review-questions",
    question: "Prop Gov test switch tests ______, resets to maintain b/w ____ to ____ rpm",
    answer: "OVERSPEED GOV; 1900-2100",
    type: "multiple_choice",
    choices: ["OVERSPEED GOV; 1900-2100", "1900 rpm", "49", "70"],
    explanation: "Correct answer: OVERSPEED GOV; 1900-2100. Sources: Systems Review Questions.docx.pdf p.4.",
    orderIndex: 36
  },
  {
    id: "sys-rev-037",
    deckId: "systems-review-questions",
    question: "Fuel topping gov prevents rpm exceeding ____",
    answer: "2332 rpm",
    type: "multiple_choice",
    choices: ["2332 rpm", "2200 rpm", "1900 rpm", "37,500 rpm"],
    explanation: "Correct answer: 2332 rpm. Sources: Systems Review Questions.docx.pdf p.4.",
    orderIndex: 37
  },
  {
    id: "sys-rev-038",
    deckId: "systems-review-questions",
    question: "Auto feather occurs if engine dies if (2)..",
    answer: "System armed; BOTH power leverS above 90% N1",
    type: "multiple_choice",
    choices: ["System armed; BOTH power leverS above 90% N1", "Both power levers retarded below 79% N1 rpm; FLAPS beyond apprch", "A = N1 ONLY; B = BLADE ANGLE; REVERSE = BOTH", "Power turbine"],
    explanation: "Correct answer: System armed; BOTH power leverS above 90% N1. Sources: Systems Review Questions.docx.pdf p.4.",
    orderIndex: 38
  },
  {
    id: "sys-rev-039",
    deckId: "systems-review-questions",
    question: "With auto feather in armed, retarding 1 or both power levers will disengage auto feather system. T or F..",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    explanation: "Correct answer: True. Sources: Systems Review Questions.docx.pdf p.4.",
    orderIndex: 39
  },
  {
    id: "sys-rev-040",
    deckId: "systems-review-questions",
    question: "Below 410 +/- 50 ft lbs=..",
    answer: "Turns off auto feather sys for opposite engine,",
    type: "multiple_choice",
    choices: ["Turns off auto feather sys for opposite engine,", "denergizes opposite auto feather light; Auto feather system ACTIVATE", "42 on; 51 off or 59", "BATTERY POWER; 42 amp hours for 10 minutes"],
    explanation: "Correct answer: Turns off auto feather sys for opposite engine,. Sources: Systems Review Questions.docx.pdf p.4.",
    orderIndex: 40
  },
  {
    id: "sys-rev-041",
    deckId: "systems-review-questions",
    question: "Below 200 +/- 40 ft-lbs=..",
    answer: "denergizes opposite auto feather light; Auto feather system ACTIVATE",
    type: "multiple_choice",
    choices: ["denergizes opposite auto feather light; Auto feather system ACTIVATE", "Turns off auto feather sys for opposite engine,", "FUEL P Light FLICKER", "L/R GEN OUT light and; Flashing FAULT WARN"],
    explanation: "Correct answer: denergizes opposite auto feather light; Auto feather system ACTIVATE. Sources: Systems Review Questions.docx.pdf p.4.",
    orderIndex: 41
  },
  {
    id: "sys-rev-042",
    deckId: "systems-review-questions",
    question: "LEFT prop _____, right prop = _____",
    answer: "MASTER – slave",
    type: "multiple_choice",
    choices: ["MASTER – slave", "7:1", "3-9", "NAV 1"],
    explanation: "Correct answer: MASTER – slave. Sources: Systems Review Questions.docx.pdf p.4.",
    orderIndex: 42
  },
  {
    id: "sys-rev-043",
    deckId: "systems-review-questions",
    question: "TRANSFER SWITCHES o Pump on at ____ gal o Pump off at ___ gal or ___ if other fails",
    answer: "42 on; 51 off or 59",
    type: "multiple_choice",
    choices: ["42 on; 51 off or 59", "Chart on 3-12; Takeoff = max allowable", "BATTERY POWER; 42 amp hours for 10 minutes", "Turns off auto feather sys for opposite engine,"],
    explanation: "Correct answer: 42 on; 51 off or 59. Sources: Systems Review Questions.docx.pdf p.5.",
    orderIndex: 43
  },
  {
    id: "sys-rev-044",
    deckId: "systems-review-questions",
    question: "If fuel transfer fails with fuel in wing tanks, up to ___ gal can be trapped",
    answer: "28 gallon; Bypass float switches",
    type: "multiple_choice",
    choices: ["28 gallon; Bypass float switches", "Jackscrew and dynamic braking (pg 7-3); Dynamic braking and limit switches", "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp", "49"],
    explanation: "Correct answer: 28 gallon; Bypass float switches. Sources: Systems Review Questions.docx.pdf p.5.",
    orderIndex: 44
  },
  {
    id: "sys-rev-045",
    deckId: "systems-review-questions",
    question: "OVERRIDE mode bypasses _____ switches and it runs Continuously/Set amount of time?",
    answer: "Runs CONTINUOUSLY",
    type: "multiple_choice",
    choices: ["Runs CONTINUOUSLY", "7:1", "3-9", "NAV 1"],
    explanation: "Correct answer: Runs CONTINUOUSLY. Sources: Systems Review Questions.docx.pdf p.5.",
    orderIndex: 45
  },
  {
    id: "sys-rev-046",
    deckId: "systems-review-questions",
    question: "R/L NO FUEL TRANSFER LIGHT can mean 3 things..",
    answer: "1) Total fuel = Nacelle? – no fuel in wing tanks; 2) Total fuel > Nacelle? –depends, you need; those 28 lbs?; Yes? Try switch to OVERIDE; ▪ NFT light off = pump good; ▪ NFT light still on = pump fail, plan; for 28 lbs unusable; No? don’t use override, turn pump off,; gravity flow starts once nacelle drop to; 3/8 full; 3) Fuel in wings but Nacelle = YELLOW ARC, with; no light?; Transfer switch off?; Transfer pump CB out?; 42 gal float switch inop- override it",
    type: "multiple_choice",
    choices: ["1) Total fuel = Nacelle? – no fuel in wing tanks; 2) Total fuel > Nacelle? –depends, you need; those 28 lbs?; Yes? Try switch to OVERIDE; ▪ NFT light off = pump good; ▪ NFT light still on = pump fail, plan; for 28 lbs unusable; No? don’t use override, turn pump off,; gravity flow starts once nacelle drop to; 3/8 full; 3) Fuel in wings but Nacelle = YELLOW ARC, with; no light?; Transfer switch off?; Transfer pump CB out?; 42 gal float switch inop- override it", "42 on; 51 off or 59", "Pressure switch detect <3 psi; PUMP TOLD TO RUN", "Yes as long as gens good; 24 V, battery no longer charging"],
    explanation: "Correct answer: 1) Total fuel = Nacelle? – no fuel in wing tanks; 2) Total fuel > Nacelle? –depends, you need; those 28 lbs?; Yes? Try switch to OVERIDE; ▪ NFT light off = pump good; ▪ NFT light still on = pump fail, plan; for 28 lbs unusable; No? don’t use override, turn pump off,; gravity flow starts once nacelle drop to; 3/8 full; 3) Fuel in wings but Nacelle = YELLOW ARC, with; no light?; Transfer switch off?; Transfer pump CB out?; 42 gal float switch inop- override it. Sources: Systems Review Questions.docx.pdf p.5.",
    orderIndex: 46
  },
  {
    id: "sys-rev-047",
    deckId: "systems-review-questions",
    question: "Transfer light warning IF (2)..",
    answer: "Pressure switch detect <3 psi; PUMP TOLD TO RUN",
    type: "multiple_choice",
    choices: ["Pressure switch detect <3 psi; PUMP TOLD TO RUN", "3-9", "1850 psi +/- 50", "Chart on 3-12; Takeoff = max allowable"],
    explanation: "Correct answer: Pressure switch detect <3 psi; PUMP TOLD TO RUN. Sources: Systems Review Questions.docx.pdf p.5.",
    orderIndex: 47
  },
  {
    id: "sys-rev-048",
    deckId: "systems-review-questions",
    question: "Boost pump fail, indications?",
    answer: "FUEL P Light FLICKER",
    type: "multiple_choice",
    choices: ["FUEL P Light FLICKER", "L/R GEN OUT light and; Flashing FAULT WARN", "Warning Horn, WHEELS UP light, 2 red handle", "denergizes opposite auto feather light; Auto feather system ACTIVATE"],
    explanation: "Correct answer: FUEL P Light FLICKER. Sources: Systems Review Questions.docx.pdf p.5.",
    orderIndex: 48
  },
  {
    id: "sys-rev-049",
    deckId: "systems-review-questions",
    question: "Steering range with NWS and brakes?",
    answer: "48 either side",
    type: "multiple_choice",
    choices: ["48 either side", "Self-contained battery; 48 hrs", "49", "70"],
    explanation: "Correct answer: 48 either side. Sources: Systems Review Questions.docx.pdf p.6.",
    orderIndex: 49
  },
  {
    id: "sys-rev-050",
    deckId: "systems-review-questions",
    question: "DO NOT tow with ____ control lock",
    answer: "RUDDER",
    type: "multiple_choice",
    choices: ["RUDDER", "7:1", "3-9", "NAV 1"],
    explanation: "Correct answer: RUDDER. Sources: Systems Review Questions.docx.pdf p.6.",
    orderIndex: 50
  },
  {
    id: "sys-rev-051",
    deckId: "systems-review-questions",
    question: "Elevator trim tab = ______ action",
    answer: "Anti servo",
    type: "multiple_choice",
    choices: ["Anti servo", "7:1", "3-9", "NAV 1"],
    explanation: "Correct answer: Anti servo. Sources: Systems Review Questions.docx.pdf p.6.",
    orderIndex: 51
  },
  {
    id: "sys-rev-052",
    deckId: "systems-review-questions",
    question: "Trim disconnect switch, 2 levels..",
    answer: "1st = disconnect auto pilot and YD; 2nd = disconnect ELECTRIC TRIM",
    type: "multiple_choice",
    choices: ["1st = disconnect auto pilot and YD; 2nd = disconnect ELECTRIC TRIM", "AC COMMANDER +; 2nd o pilot, IUT, PIU, SNA", "Turns off auto feather sys for opposite engine,", "denergizes opposite auto feather light; Auto feather system ACTIVATE"],
    explanation: "Correct answer: 1st = disconnect auto pilot and YD; 2nd = disconnect ELECTRIC TRIM. Sources: Systems Review Questions.docx.pdf p.6.",
    orderIndex: 52
  },
  {
    id: "sys-rev-053",
    deckId: "systems-review-questions",
    question: "Landing gear, what holds gear in the UP position?",
    answer: "Jackscrew and dynamic braking (pg 7-3); Dynamic braking and limit switches",
    type: "multiple_choice",
    choices: ["Jackscrew and dynamic braking (pg 7-3); Dynamic braking and limit switches", "28 gallon; Bypass float switches", "49", "70"],
    explanation: "Correct answer: Jackscrew and dynamic braking (pg 7-3); Dynamic braking and limit switches. Sources: Systems Review Questions.docx.pdf p.6.",
    orderIndex: 53
  },
  {
    id: "sys-rev-054",
    deckId: "systems-review-questions",
    question: "WHEELS UP WARNING = 3 signals..",
    answer: "Warning Horn, WHEELS UP light, 2 red handle",
    type: "multiple_choice",
    choices: ["Warning Horn, WHEELS UP light, 2 red handle", "14 FT 2.6 IN", "50 FT 2.9 IN", "FUEL P Light FLICKER"],
    explanation: "Correct answer: Warning Horn, WHEELS UP light, 2 red handle. Sources: Systems Review Questions.docx.pdf p.6.",
    orderIndex: 54
  },
  {
    id: "sys-rev-055",
    deckId: "systems-review-questions",
    question: "Get the warnings if gears not down and locked and: (2)..",
    answer: "Both power levers retarded below 79% N1 rpm; FLAPS beyond apprch",
    type: "multiple_choice",
    choices: ["Both power levers retarded below 79% N1 rpm; FLAPS beyond apprch", "System armed; BOTH power leverS above 90% N1", "A = N1 ONLY; B = BLADE ANGLE; REVERSE = BOTH", "2200 rpm"],
    explanation: "Correct answer: Both power levers retarded below 79% N1 rpm; FLAPS beyond apprch. Sources: Systems Review Questions.docx.pdf p.6.",
    orderIndex: 55
  },
  {
    id: "sys-rev-056",
    deckId: "systems-review-questions",
    question: "R SQUAT SWITCHES centers nose wheel and disengages OR can you move it in flight?",
    answer: "“FLRSTOTS” GROUPS; FLR = INOP F-light hour meter; L-anding gear circuit; STO =; R- ight eng inlet lip; DEACTIVATE/INHIBIT; boot heat; S- tall warn T = STDBY; T- ransponder; S = GOES TO 14 V O- peration of some; stuff in; (AHRS/DCU/GPS); T- AS/RADAR; S- tall warn heat",
    type: "multiple_choice",
    choices: ["“FLRSTOTS” GROUPS; FLR = INOP F-light hour meter; L-anding gear circuit; STO =; R- ight eng inlet lip; DEACTIVATE/INHIBIT; boot heat; S- tall warn T = STDBY; T- ransponder; S = GOES TO 14 V O- peration of some; stuff in; (AHRS/DCU/GPS); T- AS/RADAR; S- tall warn heat", "L/R GEN OUT light and; Flashing FAULT WARN", "Windshield Heat; Prop De-ice; Engine Lip boot heat", "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp"],
    explanation: "Correct answer: “FLRSTOTS” GROUPS; FLR = INOP F-light hour meter; L-anding gear circuit; STO =; R- ight eng inlet lip; DEACTIVATE/INHIBIT; boot heat; S- tall warn T = STDBY; T- ransponder; S = GOES TO 14 V O- peration of some; stuff in; (AHRS/DCU/GPS); T- AS/RADAR; S- tall warn heat. Sources: Systems Review Questions.docx.pdf p.6.",
    orderIndex: 56
  },
  {
    id: "sys-rev-057",
    deckId: "systems-review-questions",
    question: "OUTFLOW VALVE: diff p not exceed ___ PSID",
    answer: "4.7",
    type: "multiple_choice",
    choices: ["4.7", "7:1", "4.9", "227 KIAS, 4 KIAS/1000’ ABOVE 15,500 ft MSL"],
    explanation: "Correct answer: 4.7. Sources: Systems Review Questions.docx.pdf p.7.",
    orderIndex: 57
  },
  {
    id: "sys-rev-058",
    deckId: "systems-review-questions",
    question: "Does it have negative P relief?",
    answer: "Yes",
    type: "multiple_choice",
    choices: ["Yes", "Yes as long as gens good; 24 V, battery no longer charging", "7:1", "3-9"],
    explanation: "Correct answer: Yes. Sources: Systems Review Questions.docx.pdf p.7.",
    orderIndex: 58
  },
  {
    id: "sys-rev-059",
    deckId: "systems-review-questions",
    question: "SAFETY VALVE: diff p not exceed ___ PSID",
    answer: "4.9",
    type: "multiple_choice",
    choices: ["4.9", "3-9", "4.7", "50 FT 2.9 IN"],
    explanation: "Correct answer: 4.9. Sources: Systems Review Questions.docx.pdf p.7.",
    orderIndex: 59
  },
  {
    id: "sys-rev-060",
    deckId: "systems-review-questions",
    question: "“Our friend MANUAL” COOL controlled through INCR/DECR or knob thingy..",
    answer: "INCR/DECR, manual = no knob",
    type: "multiple_choice",
    choices: ["INCR/DECR, manual = no knob", "Yes as long as gens good; 24 V, battery no longer charging", "7:1", "3-9"],
    explanation: "Correct answer: INCR/DECR, manual = no knob. Sources: Systems Review Questions.docx.pdf p.7.",
    orderIndex: 60
  },
  {
    id: "sys-rev-061",
    deckId: "systems-review-questions",
    question: "ELECTRIC HEATER LOCKOUT, if these ON (3)..",
    answer: "Windshield Heat; Prop De-ice; Engine Lip boot heat",
    type: "multiple_choice",
    choices: ["Windshield Heat; Prop De-ice; Engine Lip boot heat", "Turns off auto feather sys for opposite engine,", "7:1", "3-9"],
    explanation: "Correct answer: Windshield Heat; Prop De-ice; Engine Lip boot heat. Sources: Systems Review Questions.docx.pdf p.7.",
    orderIndex: 61
  },
  {
    id: "sys-rev-062",
    deckId: "systems-review-questions",
    question: "Oxygen Supply gives _____ cubic ft",
    answer: "49",
    type: "multiple_choice",
    choices: ["49", "70", "No", "14"],
    explanation: "Correct answer: 49. Sources: Systems Review Questions.docx.pdf p.7.",
    orderIndex: 62
  },
  {
    id: "sys-rev-063",
    deckId: "systems-review-questions",
    question: "Pressure = ____ psi",
    answer: "1850 psi +/- 50",
    type: "multiple_choice",
    choices: ["1850 psi +/- 50", "50", "50 FT 2.9 IN", "Pressure switch detect <3 psi; PUMP TOLD TO RUN"],
    explanation: "Correct answer: 1850 psi +/- 50. Sources: Systems Review Questions.docx.pdf p.7.",
    orderIndex: 63
  },
  {
    id: "sys-rev-064",
    deckId: "systems-review-questions",
    question: "Temperature..",
    answer: "70",
    type: "multiple_choice",
    choices: ["70", "F; 70 DEGREES; 90 DEGREES F", "49", "No"],
    explanation: "Correct answer: 70. Sources: Systems Review Questions.docx.pdf p.7.",
    orderIndex: 64
  },
  {
    id: "sys-rev-065",
    deckId: "systems-review-questions",
    question: "Operate windshield on dry glass?",
    answer: "No",
    type: "multiple_choice",
    choices: ["No", "INCR/DECR, manual = no knob", "Yes as long as gens good; 24 V, battery no longer charging", "7:1"],
    explanation: "Correct answer: No. Sources: Systems Review Questions.docx.pdf p.7.",
    orderIndex: 65
  },
  {
    id: "sys-rev-066",
    deckId: "systems-review-questions",
    question: "ICE VANES EXTENDED, what results? (3)..",
    answer: "Engine torque DECREASE – around 40-60 ft lbs; ITT may INCREASE; Range REDUCED – around 10-12%",
    type: "multiple_choice",
    choices: ["Engine torque DECREASE – around 40-60 ft lbs; ITT may INCREASE; Range REDUCED – around 10-12%", "9710 LBS", "9168 LBS", "2288 +/- 40"],
    explanation: "Correct answer: Engine torque DECREASE – around 40-60 ft lbs; ITT may INCREASE; Range REDUCED – around 10-12%. Sources: Systems Review Questions.docx.pdf p.7.",
    orderIndex: 66
  },
  {
    id: "sys-rev-067",
    deckId: "systems-review-questions",
    question: "On deck electrical power to heating elements goes from 28 Vdc to ____ Vdc",
    answer: "14",
    type: "multiple_choice",
    choices: ["14", "14 FT 2.6 IN", "14, 10 primary, 4 secondary; 2 igniter plugs", "49"],
    explanation: "Correct answer: 14. Sources: Systems Review Questions.docx.pdf p.7.",
    orderIndex: 67
  },
  {
    id: "sys-rev-068",
    deckId: "systems-review-questions",
    question: "Except during TO roll, pitot heat SHOULD/SHOULD NOT be used while aircraft on ground..",
    answer: "SHOULD NOT; Overheat possible, lack of cooling airflow",
    type: "multiple_choice",
    choices: ["SHOULD NOT; Overheat possible, lack of cooling airflow", "DOES NOT", "Not initially; Discharging –see page 2-13", "7:1"],
    explanation: "Correct answer: SHOULD NOT; Overheat possible, lack of cooling airflow. Sources: Systems Review Questions.docx.pdf p.7.",
    orderIndex: 68
  },
  {
    id: "sys-rev-069",
    deckId: "systems-review-questions",
    question: "Gets info from AHRS 1 OR 2?",
    answer: "YES",
    type: "multiple_choice",
    choices: ["YES", "Yes as long as gens good; 24 V, battery no longer charging", "7:1", "3-9"],
    explanation: "Correct answer: YES. Sources: Systems Review Questions.docx.pdf p.8.",
    orderIndex: 69
  },
  {
    id: "sys-rev-070",
    deckId: "systems-review-questions",
    question: "Has its own ADC?",
    answer: "NAV 1",
    type: "multiple_choice",
    choices: ["NAV 1", "7:1", "C-OM 1; R-TU; A-UDIO (PILOT); N-AV 1; E-SIS", "49"],
    explanation: "Correct answer: NAV 1. Sources: Systems Review Questions.docx.pdf p.8.",
    orderIndex: 70
  },
  {
    id: "sys-rev-071",
    deckId: "systems-review-questions",
    question: "AV ESSENTIAL BUS POWERS: CRANE..",
    answer: "C-OM 1; R-TU; A-UDIO (PILOT); N-AV 1; E-SIS",
    type: "multiple_choice",
    choices: ["C-OM 1; R-TU; A-UDIO (PILOT); N-AV 1; E-SIS", "7:1", "NAV 1", "L/R fire exting; Threshold lights"],
    explanation: "Correct answer: C-OM 1; R-TU; A-UDIO (PILOT); N-AV 1; E-SIS. Sources: Systems Review Questions.docx.pdf p.8.",
    orderIndex: 71
  },
  {
    id: "sys-rev-072",
    deckId: "systems-review-questions",
    question: "FMS consisted of ____ and _____ computer.",
    answer: "CDU and FMS",
    type: "multiple_choice",
    choices: ["CDU and FMS", "7:1", "3-9", "NAV 1"],
    explanation: "Correct answer: CDU and FMS. Sources: Systems Review Questions.docx.pdf p.8.",
    orderIndex: 72
  },
  {
    id: "sys-rev-073",
    deckId: "systems-review-questions",
    question: "System blends input from ____, _____, and____ to compute present position",
    answer: "VOR, DME, GPS",
    type: "multiple_choice",
    choices: ["VOR, DME, GPS", "7:1", "3-9", "NAV 1"],
    explanation: "Correct answer: VOR, DME, GPS. Sources: Systems Review Questions.docx.pdf p.8.",
    orderIndex: 73
  },
  {
    id: "sys-rev-074",
    deckId: "systems-review-questions",
    question: "CDU- TUN button allows tune and select for:..",
    answer: "COM1; NAV1 AND NAV2 (receive VOR/LOC freqs only); DMEHOLD; ATC; ADF",
    type: "multiple_choice",
    choices: ["COM1; NAV1 AND NAV2 (receive VOR/LOC freqs only); DMEHOLD; ATC; ADF", "49", "70", "No"],
    explanation: "Correct answer: COM1; NAV1 AND NAV2 (receive VOR/LOC freqs only); DMEHOLD; ATC; ADF. Sources: Systems Review Questions.docx.pdf p.8.",
    orderIndex: 74
  },
  {
    id: "sys-rev-075",
    deckId: "systems-review-questions",
    question: "FLIGH DIRECTOR (FD) provides ___ and ____ guidance based on crew inputs on the ____",
    answer: "Pitch and roll; FGP (Flight Guidance System)",
    type: "multiple_choice",
    choices: ["Pitch and roll; FGP (Flight Guidance System)", "7:1", "3-9", "NAV 1"],
    explanation: "Correct answer: Pitch and roll; FGP (Flight Guidance System). Sources: Systems Review Questions.docx.pdf p.8.",
    orderIndex: 75
  },
  {
    id: "sys-rev-076",
    deckId: "systems-review-questions",
    question: "Autopilot may be engaged at ____ on dep, ____ at cruise, disengaged by ____ on aprch",
    answer: "400 AGL dep; 1000 AGL cruise; 180 AGL aprch",
    type: "multiple_choice",
    choices: ["400 AGL dep; 1000 AGL cruise; 180 AGL aprch", "400-790, 790, 1090 Celsius", "227 KIAS, 4 KIAS/1000’ ABOVE 15,500 ft MSL", "49"],
    explanation: "Correct answer: 400 AGL dep; 1000 AGL cruise; 180 AGL aprch. Sources: Systems Review Questions.docx.pdf p.8.",
    orderIndex: 76
  },
  {
    id: "sys-rev-077",
    deckId: "systems-review-questions",
    question: "TAS provides/does not provide resolution..",
    answer: "DOES NOT",
    type: "multiple_choice",
    choices: ["DOES NOT", "Not initially; Discharging –see page 2-13", "SHOULD NOT; Overheat possible, lack of cooling airflow", "7:1"],
    explanation: "Correct answer: DOES NOT. Sources: Systems Review Questions.docx.pdf p.8.",
    orderIndex: 77
  },
  {
    id: "sys-rev-078",
    deckId: "systems-review-questions",
    question: "Weather radar antenna located on _____",
    answer: "Nose of aircraft",
    type: "multiple_choice",
    choices: ["Nose of aircraft", "7:1", "3-9", "NAV 1"],
    explanation: "Correct answer: Nose of aircraft. Sources: Systems Review Questions.docx.pdf p.8.",
    orderIndex: 78
  },
  {
    id: "sys-rev-079",
    deckId: "systems-review-questions",
    question: "Detect Precip (WX mode) up to ____ NM",
    answer: "300",
    type: "multiple_choice",
    choices: ["300", "49", "70", "No"],
    explanation: "Correct answer: 300. Sources: Systems Review Questions.docx.pdf p.8.",
    orderIndex: 79
  },
  {
    id: "sys-rev-080",
    deckId: "systems-review-questions",
    question: "Detect Turb (WX + T) up to ____ NM",
    answer: "50",
    type: "multiple_choice",
    choices: ["50", "50 FT 2.9 IN", "1850 psi +/- 50", "49"],
    explanation: "Correct answer: 50. Sources: Systems Review Questions.docx.pdf p.8.",
    orderIndex: 80
  },
];

export const allSystemsCards: Card[] = [primarySystemsCards, systemsCaiCards, systemsPracticeTestCards, systemsReviewQuestionCards].flat();
