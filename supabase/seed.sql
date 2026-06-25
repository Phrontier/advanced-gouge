insert into public.decks (id, slug, title, description, source_label, published)
values
  ('systems-review', 'systems-review', 'T-44C Systems - Primary', 'High-quality T-44C Systems questions generated only from the primary source PDF.', 'T-44C systems.pdf', true),
  ('systems-cai-questions', 'systems-cai-questions', 'Systems CAI Questions', 'Supplemental Systems CAI question bank kept separate from the primary deck.', 'Sys CAI Questions.pdf', true),
  ('systems-practice-test', 'systems-practice-test', 'Systems Practice Test', 'Supplemental scanned practice-test questions with selected answers detected from the source.', 'Systems Practice Test (150 Questions) - Answers.pdf', true),
  ('systems-review-questions', 'systems-review-questions', 'Systems Review Questions', 'Supplemental Systems review-sheet questions kept separate from the primary deck.', 'Systems Review Questions.docx.pdf', true)
on conflict (id) do update
set
  slug = excluded.slug,
  title = excluded.title,
  description = excluded.description,
  source_label = excluded.source_label,
  published = excluded.published,
  updated_at = now();

delete from public.decks where id in ('contact-fti', 'formation');

delete from public.cards where deck_id in ('systems-review', 'systems-cai-questions', 'systems-practice-test', 'systems-review-questions');

insert into public.cards (id, deck_id, question, answer, type, choices, explanation, order_index)
values
  (
    'sys-pri-001',
    'systems-review',
    'What is the maximum crosswind component for the T-44C?',
    '20 kts',
    'multiple_choice',
    '["20 kts", "15 kts", "25 kts", "30 kts"]'::jsonb,
    'Correct answer: 20 kts. Sources: T-44C systems.pdf p.1.',
    1
  ),
  (
    'sys-pri-002',
    'systems-review',
    'What completes this T-44C Systems statement: The pilot''s and copilot''s shoulder harnesses [blank]?',
    'will lock with a 2-3G deceleration',
    'multiple_choice',
    '["will lock with a 2-3G deceleration", "will lock if 2-3 G''s are pulled", "will lock with a 2-3G acceleration", "Can be manually locked by using the manual lock handle"]'::jsonb,
    'Correct answer: will lock with a 2-3G deceleration. Sources: T-44C systems.pdf p.1.',
    2
  ),
  (
    'sys-pri-003',
    'systems-review',
    'After an engine failure after takeoff, what Vyse speed should you maintain?',
    '110 KIAS',
    'multiple_choice',
    '["110 KIAS", "91 KIAS", "102 KIAS", "120 KIAS"]'::jsonb,
    'Correct answer: 110 KIAS. Sources: T-44C systems.pdf p.1.',
    3
  ),
  (
    'sys-pri-004',
    'systems-review',
    'What completes this T-44C Systems statement: To carry passengers, the minimum crew is a(n)[blank] and a(n)[blank]?',
    'Aircraft Commander, Student Naval Aviator',
    'multiple_choice',
    '["Aircraft Commander, Student Naval Aviator", "control reverse propeller pitch and engine power when the aircraft is on deck", "31V", "18V"]'::jsonb,
    'Correct answer: Aircraft Commander, Student Naval Aviator. Sources: T-44C systems.pdf p.1.',
    4
  ),
  (
    'sys-pri-005',
    'systems-review',
    'What completes this T-44C Systems statement: In the T-44C, [blank]?',
    'a relief tube and non-flushing lavatory (toilet) are located aft of the main entrance',
    'multiple_choice',
    '["a relief tube and non-flushing lavatory (toilet) are located aft of the main entrance", "an audio control panel allows the observer to handle all communications", "the alternate static air inlet is located within the pressurized cabin", "non-flared landings are allowed but not to exceed 600fpm rate of descent"]'::jsonb,
    'Correct answer: a relief tube and non-flushing lavatory (toilet) are located aft of the main entrance. Sources: T-44C systems.pdf p.1.',
    5
  ),
  (
    'sys-pri-006',
    'systems-review',
    'True or false: It is an acceptable practice to tow the aircraft with the control lock installed in the rudder?',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: T-44C systems.pdf p.1.',
    6
  ),
  (
    'sys-pri-007',
    'systems-review',
    'What completes this T-44C Systems statement: The engine operating condition labeled MAX CONTINUOUS is used for [blank]?',
    'emergency use at the discretion of the pilot',
    'multiple_choice',
    '["emergency use at the discretion of the pilot", "1315 ft-lbs at 2200RPM", "1520 ft-lbs at 1900RPM", "If the flaps are up or at the approach position"]'::jsonb,
    'Correct answer: emergency use at the discretion of the pilot. Sources: T-44C systems.pdf p.1.',
    7
  ),
  (
    'sys-pri-008',
    'systems-review',
    'In Albuquerque, NM (field elevation is 5355ft MSL) on an August afternoon (40C) your takeoff?',
    'be ITT limited at 790C for 5 minutes on takeoff and 765C in the climb',
    'multiple_choice',
    '["be ITT limited at 790C for 5 minutes on takeoff and 765C in the climb", "be torque limited at 1315ft-lb on takeoff and ITT limited at 790F in the climb", "allow you to keep ITT at 790C for the normal takeoff and climb to cruising altitude, due to", "790 C"]'::jsonb,
    'Correct answer: be ITT limited at 790C for 5 minutes on takeoff and 765C in the climb. Sources: T-44C systems.pdf p.1.',
    8
  ),
  (
    'sys-pri-009',
    'systems-review',
    'What completes this T-44C Systems statement: The power levers adjust the N1 speed governor in the fuel control unit and [blank]?',
    'control reverse propeller pitch and engine power when the aircraft is on deck',
    'multiple_choice',
    '["control reverse propeller pitch and engine power when the aircraft is on deck", "are used to start or stop the flow of fuel to the engine", "adjust the flight idle speed of the engine between approximately 51-73% N1", "are connected to the start control unit"]'::jsonb,
    'Correct answer: control reverse propeller pitch and engine power when the aircraft is on deck. Sources: T-44C systems.pdf p.2.',
    9
  ),
  (
    'sys-pri-010',
    'systems-review',
    'What completes this T-44C Systems statement: According to the NATOPS engine starting procedures, a start should be aborted if the ITT is likely to exceed [blank] or if there is no light off within [blank] seconds of placing the condition?',
    '925C, 10 seconds',
    'multiple_choice',
    '["925C, 10 seconds", "10 to 99 C", "Left; 6 seconds", "10 Hours before overhaul"]'::jsonb,
    'Correct answer: 925C, 10 seconds. Sources: T-44C systems.pdf p.2.',
    10
  ),
  (
    'sys-pri-011',
    'systems-review',
    'What completes this T-44C Systems statement: The oil cooler uses a thermal bypass valve to keep the oil at a normal temperature of [blank]?',
    '10 to 99 C',
    'multiple_choice',
    '["10 to 99 C", "790 C", "925 C", "1090 C"]'::jsonb,
    'Correct answer: 10 to 99 C. Sources: T-44C systems.pdf p.2.',
    11
  ),
  (
    'sys-pri-012',
    'systems-review',
    'Choose the INCORRECT statement.',
    'Fuel control heat warms the fuel just prior to the fuel control unit',
    'multiple_choice',
    '["Fuel control heat warms the fuel just prior to the fuel control unit", "Windshield wipers should only be operated on wet glass", "The pilot, copilot, and observer all have demand type oxygen masks", "The mechanically-activated ice vanes decrease aircraft range when used"]'::jsonb,
    'Correct answer: Fuel control heat warms the fuel just prior to the fuel control unit. Sources: T-44C systems.pdf p.2.',
    12
  ),
  (
    'sys-pri-013',
    'systems-review',
    'What completes this T-44C Systems statement: Engine oil [blank] and the oil TANK contains [blank] of oil?',
    'operates the prop pitch change mechanisms and torquemeter system, 9 quarts',
    'multiple_choice',
    '["operates the prop pitch change mechanisms and torquemeter system, 9 quarts", "cools and lubricates the engine, 9 gallons", "cools and lubricates the engine, 14 quarts", "Operates the prop pitch change mechanism and torquemeter system, 14 quarts"]'::jsonb,
    'Correct answer: operates the prop pitch change mechanisms and torquemeter system, 9 quarts. Sources: T-44C systems.pdf p.2.',
    13
  ),
  (
    'sys-pri-014',
    'systems-review',
    'What completes this T-44C Systems statement: In the Seagull operating area, you are initiating the recovery from a power-off clean stall. While setting the maximum power you notice that the left engine is only producing 300 ft-lbs of torque, but shows normally increasing N1, ITT, and fuel flow. This is probably due to [blank]?',
    'a left compressor progressive bleed valve stuck open',
    'multiple_choice',
    '["a left compressor progressive bleed valve stuck open", "a right compressor progressive bleed valve stuck closed", "a left compressor progressive bleed valve stuck closed", "a right compressor progressive bleed valve stuck open"]'::jsonb,
    'Correct answer: a left compressor progressive bleed valve stuck open. Sources: T-44C systems.pdf p.2.',
    14
  ),
  (
    'sys-pri-015',
    'systems-review',
    'What completes this T-44C Systems statement: Extending the engine ice protection vanes in flight will [blank]?',
    'Cause a slight decrease in torque and slight increase in ITT',
    'multiple_choice',
    '["Cause a slight decrease in torque and slight increase in ITT", "not affect fuel range A.", "be automatic if the engine lip boot heat is turned on", "bypass the dual oil interface"]'::jsonb,
    'Correct answer: Cause a slight decrease in torque and slight increase in ITT. Sources: T-44C systems.pdf p.3.',
    15
  ),
  (
    'sys-pri-016',
    'systems-review',
    'True or false: The power lever is directly connected to the Starter Control Unit?',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: T-44C systems.pdf p.3.',
    16
  ),
  (
    'sys-pri-017',
    'systems-review',
    'True or false: The power turbine is directly connected to the reduction gear box, which turns the propeller?',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: T-44C systems.pdf p.3.',
    17
  ),
  (
    'sys-pri-018',
    'systems-review',
    'What completes this T-44C Systems statement: The propeller blades are driven to higher pitch angles by the action of [blank], such as when you [blank]?',
    'Feather springs and blade shank counter weights, set 1900RPM after takeoff',
    'multiple_choice',
    '["Feather springs and blade shank counter weights, set 1900RPM after takeoff", "oil pressure, set 2200RPM just prior to landing", "Feather", "oil pressure, set 1900RPM after takeoff"]'::jsonb,
    'Correct answer: Feather springs and blade shank counter weights, set 1900RPM after takeoff. Sources: T-44C systems.pdf p.3.',
    18
  ),
  (
    'sys-pri-019',
    'systems-review',
    'Power lever movement from the beginning of the reverse range to full reverse will control the?',
    '5 to -11 degrees',
    'multiple_choice',
    '["5 to -11 degrees", "5 to -11 deg", "5", "5 Quarts"]'::jsonb,
    'Correct answer: 5 to -11 degrees. Sources: T-44C systems.pdf p.3.',
    19
  ),
  (
    'sys-pri-020',
    'systems-review',
    'What completes this T-44C Systems statement: The Yellow PROP REV NOT READY light will illuminate if [blank]?',
    'the gear handle is down and the prop levers are not full forward',
    'multiple_choice',
    '["the gear handle is down and the prop levers are not full forward", "the gear handle is down and condition levers are not high idle", "the gear handle is down and the power levers are aft of the idle position", "the gear handle is up and the prop levers are not full forward"]'::jsonb,
    'Correct answer: the gear handle is down and the prop levers are not full forward. Sources: T-44C systems.pdf p.3.',
    20
  ),
  (
    'sys-pri-021',
    'systems-review',
    'True or false: After securing the right engine due to a physically jammed power lever (jammed mid-range, 650ft-lbs) you notice that the right prop failed to feather. The alternate prop feathering?',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: T-44C systems.pdf p.3.',
    21
  ),
  (
    'sys-pri-022',
    'systems-review',
    'During flight, the prop RPM increases to 2288 and cannot be reduced. This indicates a failure?',
    'Primary governor',
    'multiple_choice',
    '["Primary governor", "Primary prop governor", "Overspeed Governor", "31V"]'::jsonb,
    'Correct answer: Primary governor. Sources: T-44C systems.pdf p.3.',
    22
  ),
  (
    'sys-pri-023',
    'systems-review',
    'What completes this T-44C Systems statement: While cruising at 5000ft, the right engine flames out due to a failure of the engine driven high pressure fuel pump. The autofeather system is not armed. The right propeller [blank]?',
    'will only feather if the prop lever is brought to the feather position',
    'multiple_choice',
    '["will only feather if the prop lever is brought to the feather position", "will feather as soon as N1 drops below 25%", "will", "will eventually feather with no action taken by the aircrew"]'::jsonb,
    'Correct answer: will only feather if the prop lever is brought to the feather position. Sources: T-44C systems.pdf p.4.',
    23
  ),
  (
    'sys-pri-024',
    'systems-review',
    'What completes this T-44C Systems statement: If the right boost pump circuit breaker pops in flight, you will notice [blank]?',
    'Perhaps an audible pop, but no annunciator light because it is dual powered',
    'multiple_choice',
    '["Perhaps an audible pop, but no annunciator light because it is dual powered", "RH FUEL PRESSURE light illuminating momentarily", "Perhaps", "a FUEL CROSSFEED light"]'::jsonb,
    'Correct answer: Perhaps an audible pop, but no annunciator light because it is dual powered. Sources: T-44C systems.pdf p.4.',
    24
  ),
  (
    'sys-pri-025',
    'systems-review',
    'What completes this T-44C Systems statement: In flight, the left transfer pump circuit breaker has popped and will not reset. This means [blank]?',
    'the left transfer pump is inoperative and up to 28 gallons of fuel on that side is unusable',
    'multiple_choice',
    '["the left transfer pump is inoperative and up to 28 gallons of fuel on that side is unusable", "the crossfeed system will have to be used to make use of all the fuel", "the left transfer", "the left transfer pump will have to be used in override mode"]'::jsonb,
    'Correct answer: the left transfer pump is inoperative and up to 28 gallons of fuel on that side is unusable. Sources: T-44C systems.pdf p.4.',
    25
  ),
  (
    'sys-pri-026',
    'systems-review',
    'A red "RH NO FUEL TRANSFER" light has been illuminated. The total fuel quantity on the right side is 300lbs and the right nacelle quantity is 300lbs. Select the correct statement?',
    'All of the right wing fuel has been transferred to the right nacelle tank',
    'multiple_choice',
    '["All of the right wing fuel has been transferred to the right nacelle tank", "All of", "The right 42 Gal float switch has failed", "the right transfer pump has failed"]'::jsonb,
    'Correct answer: All of the right wing fuel has been transferred to the right nacelle tank. Sources: T-44C systems.pdf p.5.',
    26
  ),
  (
    'sys-pri-027',
    'systems-review',
    'Engine operation with the RH FUEL PRESSURE light illuminated (suction lift) is time-limited?',
    '10 Hours before overhaul',
    'multiple_choice',
    '["10 Hours before overhaul", "10 to 99 C", "925C, 10 seconds", "CRANE for 5 amp hours"]'::jsonb,
    'Correct answer: 10 Hours before overhaul. Sources: T-44C systems.pdf p.5.',
    27
  ),
  (
    'sys-pri-028',
    'systems-review',
    'What completes this T-44C Systems statement: When operating in suction lift, a rapid climb out will result in [blank] on the affected engine beginning at approximately 13,000 ft?',
    'a gradual power loss, followed by a complete power loss if the climb is continued',
    'multiple_choice',
    '["a gradual power loss, followed by a complete power loss if the climb is continued", "Immediate flame out", "a gradual", "up to 28 gallons of fuel being trapped in the wing"]'::jsonb,
    'Correct answer: a gradual power loss, followed by a complete power loss if the climb is continued. Sources: T-44C systems.pdf p.5.',
    28
  ),
  (
    'sys-pri-029',
    'systems-review',
    'What completes this T-44C Systems statement: Loss of the Number 2 fuel bus (such as a popped right fuel panel/bus circuit breaker) would cause [blank]?',
    'B and C are correct',
    'multiple_choice',
    '["B and C are correct", "The RH NO FUEL TRANSFER light to illuminate", "the right fuel gauge to read zero and result in the loss of the right transfer pump", "up to 28 gallons of fuel being trapped in the wing"]'::jsonb,
    'Correct answer: B and C are correct. Sources: T-44C systems.pdf p.5.',
    29
  ),
  (
    'sys-pri-030',
    'systems-review',
    'What completes this T-44C Systems statement: In flight you shut down the left engine due to a chip light. You then decide to use single-engine crossfeed from the left engine to maximize your range. The [blank]?',
    'Right engine''s boost pump is off and the crossfeed is open',
    'multiple_choice',
    '["Right engine''s boost pump is off and the crossfeed is open", "Right engine''s boost pump is on and the crossfeed is open A.", "left engine''s boost pump is on and the crossfeed is closed", "left engine''s bost pump is off and the crossfeed is open"]'::jsonb,
    'Correct answer: Right engine''s boost pump is off and the crossfeed is open. Sources: T-44C systems.pdf p.5.',
    30
  ),
  (
    'sys-pri-031',
    'systems-review',
    'True or false: The elevator trim tab is an anti-servo tab that moves in the same direction as the elevator?',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: T-44C systems.pdf p.5.',
    31
  ),
  (
    'sys-pri-032',
    'systems-review',
    'Which system is not affected by a landing gear squat switch?',
    'Pitot Heat',
    'multiple_choice',
    '["Pitot Heat", "Pressurization", "Landing Gear Circuits", "Engine Inlet Lip Boot"]'::jsonb,
    'Correct answer: Pitot Heat. Sources: T-44C systems.pdf p.12, T-44C systems.pdf p.6.',
    32
  ),
  (
    'sys-pri-033',
    'systems-review',
    'What completes this T-44C Systems statement: When actuating the landing gear, coasting and over-travel are prevented by [blank] and?',
    'Limit switches',
    'multiple_choice',
    '["Limit switches", "Dynamic braking and limit switches", "the ITT limit of 790 C before the torque limit", "reach the ITT limit of 790 C before the torque limit"]'::jsonb,
    'Correct answer: Limit switches. Sources: T-44C systems.pdf p.6.',
    33
  ),
  (
    'sys-pri-034',
    'systems-review',
    'What completes this T-44C Systems statement: The flight hour meter is automatically activated when airborne via the [blank]?',
    'right squat switch',
    'multiple_choice',
    '["right squat switch", "PROP SYNC switch; right main uplock switch", "right wing", "90% N1 switch"]'::jsonb,
    'Correct answer: right squat switch. Sources: T-44C systems.pdf p.6.',
    34
  ),
  (
    'sys-pri-035',
    'systems-review',
    'When required to make a gear-up landing?',
    'normal braking is possible from the pilot and copilot''s side, and the tires will be in contact with the runway',
    'multiple_choice',
    '["normal braking is possible from the pilot and copilot''s side, and the tires will be in contact with the runway", "normal braking is not possible due to the squat switches being inoperative", "normal braking is possible, but the tires will not be in contact with the runway", "from the wing tank on one side to the engine on the other side"]'::jsonb,
    'Correct answer: normal braking is possible from the pilot and copilot''s side, and the tires will be in contact with the runway. Sources: T-44C systems.pdf p.6.',
    35
  ),
  (
    'sys-pri-036',
    'systems-review',
    'What completes this T-44C Systems statement: With the CABIN TEMP MODE switch in MAN COOL position, rorating the CABIN TEMP control knob to the full decrease position will [blank]?',
    'have no effect on the heat exchanger bypass valve position',
    'multiple_choice',
    '["have no effect on the heat exchanger bypass valve position", "ensure maximum cooling of the cabin", "reset the MANUAL TEMP control to full decrease", "disable the electric windshield heat"]'::jsonb,
    'Correct answer: have no effect on the heat exchanger bypass valve position. Sources: T-44C systems.pdf p.7.',
    36
  ),
  (
    'sys-pri-037',
    'systems-review',
    'The pressurization system outflow and safety valves share whic function in common?',
    'Negative pressure relief so that atmospheric pressure does not exceed cabin pressure',
    'multiple_choice',
    '["Negative pressure relief so that atmospheric pressure does not exceed cabin pressure", "Negative pressure relief so that cabin pressure does not exceed atmospheric pressure", "Cabin climb and descent rate control", "Cabin altitude control"]'::jsonb,
    'Correct answer: Negative pressure relief so that atmospheric pressure does not exceed cabin pressure. Sources: T-44C systems.pdf p.7.',
    37
  ),
  (
    'sys-pri-038',
    'systems-review',
    'What completes this T-44C Systems statement: The pneumatic system provides suction (vacuum) which can be used to [blank]?',
    'operate the rate gyro for the turn needle',
    'multiple_choice',
    '["operate the rate gyro for the turn needle", "provide air data computer information", "deflate the cabin door seal", "provide vacuum to close the safety valve"]'::jsonb,
    'Correct answer: operate the rate gyro for the turn needle. Sources: T-44C systems.pdf p.7.',
    38
  ),
  (
    'sys-pri-039',
    'systems-review',
    'After securing the gang bar, following execution of the Smoke/Fire of Unknown Origin?',
    'None',
    'multiple_choice',
    '["None", "31V", "18V", "7:1"]'::jsonb,
    'Correct answer: None. Sources: T-44C systems.pdf p.7.',
    39
  ),
  (
    'sys-pri-040',
    'systems-review',
    'What completes this T-44C Systems statement: The auxiliary battery is located in the avionics bay and provides [blank] power to the Avionics?',
    '24 VDC',
    'multiple_choice',
    '["24 VDC", "28VDC", "31V", "18V"]'::jsonb,
    'Correct answer: 24 VDC. Sources: T-44C systems.pdf p.7.',
    40
  ),
  (
    'sys-pri-041',
    'systems-review',
    'What completes this T-44C Systems statement: The engine fire extinguishers are activated by power from the [blank] Bus?',
    'Hot Battery Bus',
    'multiple_choice',
    '["Hot Battery Bus", "Right main Bus, generator control box", "Call for an APU to charge the battery", "No initial equipment loss, battery discharging"]'::jsonb,
    'Correct answer: Hot Battery Bus. Sources: T-44C systems.pdf p.8.',
    41
  ),
  (
    'sys-pri-042',
    'systems-review',
    'What completes this T-44C Systems statement: After shutting down the left engine you observe the battery ammeter indicating a 50 amp discharge (no other failures observed). This would indicate [blank]?',
    'A Failure of the right current limiter',
    'multiple_choice',
    '["A Failure of the right current limiter", "normal operation because the left generator control box failed when the engine shut", "right wing", "right main uplock"]'::jsonb,
    'Correct answer: A Failure of the right current limiter. Sources: T-44C systems.pdf p.8.',
    42
  ),
  (
    'sys-pri-043',
    'systems-review',
    'What completes this T-44C Systems statement: After levelling off at 20,000ft, you do the cruise checklist and notice the right fuel quantity gauge reading zero in the total and nacelle positions. There are no annunciator lights illuminated. A possible cause is [blank]?',
    'the No.2 fuel (panel) bus circuit breaker has popped',
    'multiple_choice',
    '["the No.2 fuel (panel) bus circuit breaker has popped", "a current limiter failure", "a generator failure", "a transfer pump failure"]'::jsonb,
    'Correct answer: the No.2 fuel (panel) bus circuit breaker has popped. Sources: T-44C systems.pdf p.8.',
    43
  ),
  (
    'sys-pri-044',
    'systems-review',
    'What completes this T-44C Systems statement: During the preflight inspection, you notice the main battery voltage is reading 21 volts. You should [blank]?',
    'Call for an APU to start the left engine',
    'multiple_choice',
    '["Call for an APU to start the left engine", "Call for an APU to start the right engine", "perform a battery start of the right and left engines", "performa a battery start of the left engine then an APU start of the right engine"]'::jsonb,
    'Correct answer: Call for an APU to start the left engine. Sources: T-44C systems.pdf p.8.',
    44
  ),
  (
    'sys-pri-045',
    'systems-review',
    'What completes this T-44C Systems statement: The right generator is failing internally and the output voltage is dropping. The unit that senses this under-voltage and disconnects the generator from the [blank] bus is called the [blank]?',
    'Right main Bus, generator control box',
    'multiple_choice',
    '["Right main Bus, generator control box", "Right Main, generator control box", "battery, generator control box", "Right main, DC-to-DC converter"]'::jsonb,
    'Correct answer: Right main Bus, generator control box. Sources: T-44C systems.pdf p.9.',
    45
  ),
  (
    'sys-pri-046',
    'systems-review',
    'You and the copilot have acted quickly to reduce electrical loads following a dual generator failure. The battery is assumed to be fully charged and the battery ammeter is showing a 40?',
    '60 minutes',
    'multiple_choice',
    '["60 minutes", "be ITT limited at 790C for 5 minutes on takeoff and 765C in the climb", "5", "4"]'::jsonb,
    'Correct answer: 60 minutes. Sources: T-44C systems.pdf p.9.',
    46
  ),
  (
    'sys-pri-047',
    'systems-review',
    'In the unlikely event of a dual generator failure and a depleted main battery, the auxiliary?',
    'Com-1',
    'multiple_choice',
    '["Com-1", "7:1", "15:1", "1 1/4 gpm, 500 pph"]'::jsonb,
    'Correct answer: Com-1. Sources: T-44C systems.pdf p.9.',
    47
  ),
  (
    'sys-pri-048',
    'systems-review',
    'In a dual-generator failure with a depleted main battery, what can the auxiliary battery power?',
    'RTU',
    'multiple_choice',
    '["RTU", "31V", "18V", "7:1"]'::jsonb,
    'Correct answer: RTU. Sources: T-44C systems.pdf p.9.',
    48
  ),
  (
    'sys-pri-049',
    'systems-review',
    'The RH GEN OUT light has illuminated. You notice that the copilots PFD has gone dark. The?',
    'ESIS',
    'multiple_choice',
    '["ESIS", "31V", "18V", "7:1"]'::jsonb,
    'Correct answer: ESIS. Sources: T-44C systems.pdf p.9.',
    49
  ),
  (
    'sys-pri-050',
    'systems-review',
    'What are the four sources of DC power on the T-44C?',
    '2. 28 V, 250 amp starter gen left',
    'multiple_choice',
    '["2. 28 V, 250 amp starter gen left", "The left No.2 subpanel (feeder) circuit breaker may be reset once in flight", "left seat", "14ft 2.6in"]'::jsonb,
    'Correct answer: 2. 28 V, 250 amp starter gen left. Sources: T-44C systems.pdf p.9.',
    50
  ),
  (
    'sys-pri-051',
    'systems-review',
    'What is the T-44C Systems value for Gen control box overvoltage protection at?',
    '31V',
    'multiple_choice',
    '["31V", "24 VDC", "28VDC", "18V"]'::jsonb,
    'Correct answer: 31V. Sources: T-44C systems.pdf p.9.',
    51
  ),
  (
    'sys-pri-052',
    'systems-review',
    'What are the main purposes of the T-44C main battery?',
    '2. power for start',
    'multiple_choice',
    '["2. power for start", "Call for an APU to start the left engine", "14ft 2.6in", "power lever"]'::jsonb,
    'Correct answer: 2. power for start. Sources: T-44C systems.pdf p.9.',
    52
  ),
  (
    'sys-pri-053',
    'systems-review',
    'Items dual powered by hot batt and fuel bus?',
    'Boost pumps, firewall valves, crossfeed valve',
    'multiple_choice',
    '["Boost pumps, firewall valves, crossfeed valve", "Crossfeed valve, boost pump, firewall valve", "pump and the crossfeed valve can be closed to identify the failed boost", "A boost pump failure; the crossfeed valve can be closed to identify the failed pump"]'::jsonb,
    'Correct answer: Boost pumps, firewall valves, crossfeed valve. Sources: T-44C systems.pdf p.9.',
    53
  ),
  (
    'sys-pri-054',
    'systems-review',
    'How many amps is the current limiter slow-blow fuse?',
    '325',
    'multiple_choice',
    '["325", "5", "4", "30"]'::jsonb,
    'Correct answer: 325. Sources: T-44C systems.pdf p.9.',
    54
  ),
  (
    'sys-pri-055',
    'systems-review',
    'Gen fail + opposite side current limiter?',
    'No initial equipment loss, battery discharging',
    'multiple_choice',
    '["No initial equipment loss, battery discharging", "Failed side equipment loss, no battery discharge", "No equipment is lost, but the generators cannot operate in parallel", "Hot Battery Bus"]'::jsonb,
    'Correct answer: No initial equipment loss, battery discharging. Sources: T-44C systems.pdf p.9.',
    55
  ),
  (
    'sys-pri-056',
    'systems-review',
    'Gen fail + same side current limiter?',
    'Failed side equipment loss, no battery discharge',
    'multiple_choice',
    '["Failed side equipment loss, no battery discharge", "No initial equipment loss, battery discharging", "No equipment is lost, but the generators cannot operate in parallel", "Hot Battery Bus"]'::jsonb,
    'Correct answer: Failed side equipment loss, no battery discharge. Sources: T-44C systems.pdf p.9.',
    56
  ),
  (
    'sys-pri-057',
    'systems-review',
    'What is the T-44C Systems value for Avionics master switch fail?',
    'pull master power CB',
    'multiple_choice',
    '["pull master power CB", "power lever", "Armed, both power levers above 90%", "Inability to achieve high power settings"]'::jsonb,
    'Correct answer: pull master power CB. Sources: T-44C systems.pdf p.9.',
    57
  ),
  (
    'sys-pri-058',
    'systems-review',
    'What type of engine is installed on the T-44C?',
    'PT6A- 37B',
    'multiple_choice',
    '["PT6A- 37B", "5", "4", "30"]'::jsonb,
    'Correct answer: PT6A- 37B. Sources: T-44C systems.pdf p.9.',
    58
  ),
  (
    'sys-pri-059',
    'systems-review',
    'What is the T-44C engine compression ratio?',
    '7:1',
    'multiple_choice',
    '["7:1", "15:1", "Com-1", "4.7 PSID relief"]'::jsonb,
    'Correct answer: 7:1. Sources: T-44C systems.pdf p.10.',
    59
  ),
  (
    'sys-pri-060',
    'systems-review',
    'What percent of engine air is used for combustion, and what is the remaining air used for?',
    '25, 75, cooling',
    'multiple_choice',
    '["25, 75, cooling", "62-75% N1", "5", "4"]'::jsonb,
    'Correct answer: 25, 75, cooling. Sources: T-44C systems.pdf p.10.',
    60
  ),
  (
    'sys-pri-061',
    'systems-review',
    'What is the reduction gearbox ratio?',
    '15:1',
    'multiple_choice',
    '["15:1", "15", "7:1", "Com-1"]'::jsonb,
    'Correct answer: 15:1. Sources: T-44C systems.pdf p.10.',
    61
  ),
  (
    'sys-pri-062',
    'systems-review',
    '33,000 and 28,500 rpm turbine reduces to?',
    '2200, 1900 rpm prop',
    'multiple_choice',
    '["2200, 1900 rpm prop", "1900-2100 rpm", "2420 RPM", "<800 rpm"]'::jsonb,
    'Correct answer: 2200, 1900 rpm prop. Sources: T-44C systems.pdf p.10.',
    62
  ),
  (
    'sys-pri-063',
    'systems-review',
    'What completes this T-44C Systems statement: Oil to fuel heater valves begin to close at [blank] and fully close at [blank]?',
    '70, 90 F',
    'multiple_choice',
    '["70, 90 F", "95 deg F", "90% N1 switch", "Armed, both power levers above 90%"]'::jsonb,
    'Correct answer: 70, 90 F. Sources: T-44C systems.pdf p.10.',
    63
  ),
  (
    'sys-pri-064',
    'systems-review',
    'What blade angle corresponds to flight idle?',
    '15 deg',
    'multiple_choice',
    '["15 deg", "blade angle 15 to -5 deg", "15", "15:1"]'::jsonb,
    'Correct answer: 15 deg. Sources: T-44C systems.pdf p.10.',
    64
  ),
  (
    'sys-pri-065',
    'systems-review',
    'What blade-angle range defines reverse?',
    '5 to -11 deg',
    'multiple_choice',
    '["5 to -11 deg", "5 to -11 degrees", "blade angle 15 to -5 deg", "dead prop windmilling, live engine takeoff power, 5 deg bank angle into"]'::jsonb,
    'Correct answer: 5 to -11 deg. Sources: T-44C systems.pdf p.10.',
    65
  ),
  (
    'sys-pri-066',
    'systems-review',
    'What does each fire extinguisher contain?',
    '2.5 lbs of Halon 1211',
    'multiple_choice',
    '["2.5 lbs of Halon 1211", "5", "5 Quarts", "14ft 2.6in"]'::jsonb,
    'Correct answer: 2.5 lbs of Halon 1211. Sources: T-44C systems.pdf p.10.',
    66
  ),
  (
    'sys-pri-067',
    'systems-review',
    'If you lose all electrical what will remain?',
    'Wet compass and turn indicator',
    'multiple_choice',
    '["Wet compass and turn indicator", "operate the rate gyro for the turn needle", "turn electric heat to GRND MAX and observe a generator load increase", "drops below 410 +/- 50 it will turn off autofeather for opposite engine"]'::jsonb,
    'Correct answer: Wet compass and turn indicator. Sources: T-44C systems.pdf p.10.',
    67
  ),
  (
    'sys-pri-068',
    'systems-review',
    'At what N1 range does the compressor bleed valve operate?',
    '62-75% N1',
    'multiple_choice',
    '["62-75% N1", "N1", "79% N1", "90% N1 switch"]'::jsonb,
    'Correct answer: 62-75% N1. Sources: T-44C systems.pdf p.10.',
    68
  ),
  (
    'sys-pri-069',
    'systems-review',
    'A compressive bleed valve stuck open will cause?',
    'Inability to achieve high power settings',
    'multiple_choice',
    '["Inability to achieve high power settings", "power lever", "pull master power CB", "Armed, both power levers above 90%"]'::jsonb,
    'Correct answer: Inability to achieve high power settings. Sources: T-44C systems.pdf p.10.',
    69
  ),
  (
    'sys-pri-070',
    'systems-review',
    'What is the T-44C Systems value for The power lever is connected to?',
    'Cam box- 11inch rod +beta linkage- FCU',
    'multiple_choice',
    '["Cam box- 11inch rod +beta linkage- FCU", "Propeller Linkage Failure", "Right main Bus, generator control box", "5"]'::jsonb,
    'Correct answer: Cam box- 11inch rod +beta linkage- FCU. Sources: T-44C systems.pdf p.10.',
    70
  ),
  (
    'sys-pri-071',
    'systems-review',
    'What is the prop lever connected to?',
    'Primary prop governor',
    'multiple_choice',
    '["Primary prop governor", "Primary governor", "Overspeed Governor", "2200, 1900 rpm prop"]'::jsonb,
    'Correct answer: Primary prop governor. Sources: T-44C systems.pdf p.10.',
    71
  ),
  (
    'sys-pri-072',
    'systems-review',
    'What is the condition lever connected to?',
    'starter control unit',
    'multiple_choice',
    '["starter control unit", "engine start control unit", "Fuel control heat warms the fuel just prior to the fuel control unit", "Right main Bus, generator control box"]'::jsonb,
    'Correct answer: starter control unit. Sources: T-44C systems.pdf p.10.',
    72
  ),
  (
    'sys-pri-073',
    'systems-review',
    'What does the condition lever do?',
    'Cutoff fuel supply and control idle speeds',
    'multiple_choice',
    '["Cutoff fuel supply and control idle speeds", "Fuel control heat warms the fuel just prior to the fuel control unit", "starter control unit", "engine start control unit"]'::jsonb,
    'Correct answer: Cutoff fuel supply and control idle speeds. Sources: T-44C systems.pdf p.10.',
    73
  ),
  (
    'sys-pri-074',
    'systems-review',
    'What is considered a feathered prop?',
    '<800 rpm',
    'multiple_choice',
    '["<800 rpm", "2420 RPM", "2332 rpm", "1900-2100 rpm"]'::jsonb,
    'Correct answer: <800 rpm. Sources: T-44C systems.pdf p.10.',
    74
  ),
  (
    'sys-pri-075',
    'systems-review',
    'What is the T-44C Systems value for Crossfeed set up Feeding boost?',
    'pump and transfer on + crossfeed on. Receiving tank boost pump off',
    'multiple_choice',
    '["pump and transfer on + crossfeed on. Receiving tank boost pump off", "feeding side boost pump on, receiving side boost pump off", "Right engine''s boost pump is off and the crossfeed is open", "Crossfeed valve, boost pump, firewall valve"]'::jsonb,
    'Correct answer: pump and transfer on + crossfeed on. Receiving tank boost pump off. Sources: T-44C systems.pdf p.10.',
    75
  ),
  (
    'sys-pri-076',
    'systems-review',
    'What is the T-44C Systems value for Gear up, flaps up,?',
    'dead prop windmilling, live engine takeoff power, 5 deg bank angle into',
    'multiple_choice',
    '["dead prop windmilling, live engine takeoff power, 5 deg bank angle into", "blade angle 15 to -5 deg", "5 to -11 deg", "You may not be able to obtain takeoff power"]'::jsonb,
    'Correct answer: dead prop windmilling, live engine takeoff power, 5 deg bank angle into. Sources: T-44C systems.pdf p.10.',
    76
  ),
  (
    'sys-pri-077',
    'systems-review',
    'Vmca conditions live engine NWS deg of turn?',
    '12 L, 14 R, with brakes 48 deg',
    'multiple_choice',
    '["12 L, 14 R, with brakes 48 deg", "15 deg", "14 qtz", "43 deg"]'::jsonb,
    'Correct answer: 12 L, 14 R, with brakes 48 deg. Sources: T-44C systems.pdf p.10.',
    77
  ),
  (
    'sys-pri-078',
    'systems-review',
    'What switch position does the landing gear warning system use?',
    '79% N1',
    'multiple_choice',
    '["79% N1", "if both power levers are retarded below 79% N1", "will activate if both power levers are retarded below the 79% N1 position", "N1"]'::jsonb,
    'Correct answer: 79% N1. Sources: T-44C systems.pdf p.10.',
    78
  ),
  (
    'sys-pri-079',
    'systems-review',
    'What prevents the landing gear from trying to extend when pulling 3 Gs in flight?',
    'the jackscrews in each actuator',
    'multiple_choice',
    '["the jackscrews in each actuator", "31V", "18V", "7:1"]'::jsonb,
    'Correct answer: the jackscrews in each actuator. Sources: T-44C systems.pdf p.10.',
    79
  ),
  (
    'sys-pri-080',
    'systems-review',
    'What has priority over the cockpit electric heater to prevent high generator loading?',
    'propeller de-ice',
    'multiple_choice',
    '["propeller de-ice", "Propeller Linkage Failure", "control reverse propeller pitch and engine power when the aircraft is on deck", "31V"]'::jsonb,
    'Correct answer: propeller de-ice. Sources: T-44C systems.pdf p.10.',
    80
  ),
  (
    'sys-pri-081',
    'systems-review',
    'What is the T-44C Systems value for Autoignition solenoid when the failed engine?',
    'drops below 410 +/- 50 it will turn off autofeather for opposite engine',
    'multiple_choice',
    '["drops below 410 +/- 50 it will turn off autofeather for opposite engine", "drops below 200 +/- 40 it will cause autofeather system to activate", "Call for an APU to start the left engine", "operate the rate gyro for the turn needle"]'::jsonb,
    'Correct answer: drops below 410 +/- 50 it will turn off autofeather for opposite engine. Sources: T-44C systems.pdf p.10.',
    81
  ),
  (
    'sys-pri-082',
    'systems-review',
    'What is the T-44C Systems value for Autofeather solenoid When failed engine?',
    'drops below 200 +/- 40 it will cause autofeather system to activate',
    'multiple_choice',
    '["drops below 200 +/- 40 it will cause autofeather system to activate", "drops below 410 +/- 50 it will turn off autofeather for opposite engine", "will activate if both power levers are retarded below the 79% N1 position", "Deactivation of the autofeather system"]'::jsonb,
    'Correct answer: drops below 200 +/- 40 it will cause autofeather system to activate. Sources: T-44C systems.pdf p.10.',
    82
  ),
  (
    'sys-pri-083',
    'systems-review',
    'Can you operate weather radar on deck?',
    'yes',
    'multiple_choice',
    '["yes", "31V", "18V", "7:1"]'::jsonb,
    'Correct answer: yes. Sources: T-44C systems.pdf p.10.',
    83
  ),
  (
    'sys-pri-084',
    'systems-review',
    'A loadmeter reading of 0.4 would indicate an output current of?',
    '100 amps',
    'multiple_choice',
    '["100 amps", "250 amps", "325 amps", "42 amps"]'::jsonb,
    'Correct answer: 100 amps. Sources: T-44C systems.pdf p.10.',
    84
  ),
  (
    'sys-pri-085',
    'systems-review',
    'What is the compressor speed at 100%?',
    '37,500',
    'multiple_choice',
    '["37,500", "1 1/4 gpm, 500 pph", "5", "4"]'::jsonb,
    'Correct answer: 37,500. Sources: T-44C systems.pdf p.10.',
    85
  ),
  (
    'sys-pri-086',
    'systems-review',
    'When does the fuel collector pump return fuel to the nacelle tank when?',
    'fuel drain collector is full and when electrical power is on',
    'multiple_choice',
    '["fuel drain collector is full and when electrical power is on", "having to worry about power problems but you will get a fuel imbalance", "control reverse propeller pitch and engine power when the aircraft is on deck", "power lever"]'::jsonb,
    'Correct answer: fuel drain collector is full and when electrical power is on. Sources: T-44C systems.pdf p.10.',
    86
  ),
  (
    'sys-pri-087',
    'systems-review',
    'What completes this T-44C Systems statement: On takeoff out of Navy corpus you are normally [blank] limited. As you climb you become [blank]?',
    'torque, ITT',
    'multiple_choice',
    '["torque, ITT", "the ITT limit of 790 C before the torque limit", "decrease in torque, increase in ITT. Range 10-12%", "reach the ITT limit of 790 C before the torque limit"]'::jsonb,
    'Correct answer: torque, ITT. Sources: T-44C systems.pdf p.10.',
    87
  ),
  (
    'sys-pri-088',
    'systems-review',
    'What propeller components drive the prop toward feather?',
    'feathering spring and bladeshank counterweights',
    'multiple_choice',
    '["feathering spring and bladeshank counterweights", "of both AUTOFEATHER ARMED lights but no prop feathering", "31V", "18V"]'::jsonb,
    'Correct answer: feathering spring and bladeshank counterweights. Sources: T-44C systems.pdf p.11.',
    88
  ),
  (
    'sys-pri-089',
    'systems-review',
    'What RPM range does the prop governor test reset to?',
    '1900-2100 rpm',
    'multiple_choice',
    '["1900-2100 rpm", "2200, 1900 rpm prop", "2420 RPM", "<800 rpm"]'::jsonb,
    'Correct answer: 1900-2100 rpm. Sources: T-44C systems.pdf p.11.',
    89
  ),
  (
    'sys-pri-090',
    'systems-review',
    'At what RPM does the fuel topping governor activate?',
    '2332 rpm',
    'multiple_choice',
    '["2332 rpm", "2420 RPM", "<800 rpm", "1900-2100 rpm"]'::jsonb,
    'Correct answer: 2332 rpm. Sources: T-44C systems.pdf p.11.',
    90
  ),
  (
    'sys-pri-091',
    'systems-review',
    'What RPM limit does the overspeed governor maintain?',
    '2288 +/- 40',
    'multiple_choice',
    '["2288 +/- 40", "drops below 200 +/- 40 it will cause autofeather system to activate", "5", "4"]'::jsonb,
    'Correct answer: 2288 +/- 40. Sources: T-44C systems.pdf p.11.',
    91
  ),
  (
    'sys-pri-092',
    'systems-review',
    'Autofeather test allows what switch to be bypassed?',
    '90% N1 switch',
    'multiple_choice',
    '["90% N1 switch", "N1", "79% N1", "70, 90 F"]'::jsonb,
    'Correct answer: 90% N1 switch. Sources: T-44C systems.pdf p.11.',
    92
  ),
  (
    'sys-pri-093',
    'systems-review',
    'The prop synchrophaser will recenter when?',
    'When prop sync switch is moved to off',
    'multiple_choice',
    '["When prop sync switch is moved to off", "PROP SYNC switch; right main uplock switch", "Prop Sync, Right Main Uplock", "90% N1 switch"]'::jsonb,
    'Correct answer: When prop sync switch is moved to off. Sources: T-44C systems.pdf p.11.',
    93
  ),
  (
    'sys-pri-094',
    'systems-review',
    'What is the T-44C Systems value for 3 unique items on overspeed governor?',
    'test solenoid, auto feather solenoid, synchrophaser',
    'multiple_choice',
    '["test solenoid, auto feather solenoid, synchrophaser", "will only feather if the prop lever is brought to the feather position", "Feather springs and blade shank counter weights, set 1900RPM after takeoff", "31V"]'::jsonb,
    'Correct answer: test solenoid, auto feather solenoid, synchrophaser. Sources: T-44C systems.pdf p.11.',
    94
  ),
  (
    'sys-pri-095',
    'systems-review',
    'What is the T-44C oil system capacity?',
    '14 qtz',
    'multiple_choice',
    '["14 qtz", "14 Quarts", "9 qtz, 5 measurable", "14 Quarts, 5 Quarts measurable"]'::jsonb,
    'Correct answer: 14 qtz. Sources: T-44C systems.pdf p.11.',
    95
  ),
  (
    'sys-pri-096',
    'systems-review',
    'What is the T-44C oil tank capacity?',
    '9 qtz, 5 measurable',
    'multiple_choice',
    '["9 qtz, 5 measurable", "14 Quarts, 5 Quarts measurable", "5", "14 qtz"]'::jsonb,
    'Correct answer: 9 qtz, 5 measurable. Sources: T-44C systems.pdf p.11.',
    96
  ),
  (
    'sys-pri-097',
    'systems-review',
    'Which float switches will de-energize the transfer pump?',
    '51 and 59 gallon',
    'multiple_choice',
    '["51 and 59 gallon", "5", "4", "30"]'::jsonb,
    'Correct answer: 51 and 59 gallon. Sources: T-44C systems.pdf p.11.',
    97
  ),
  (
    'sys-pri-098',
    'systems-review',
    'What does the transfer pump do?',
    'Transfer fuel from the center tank to the nacelle tank',
    'multiple_choice',
    '["Transfer fuel from the center tank to the nacelle tank", "All of the right wing fuel has been transferred to the right nacelle tank", "NO FUEL TRANSFER annunciator light", "from the wing tank on one side to the engine on the other side"]'::jsonb,
    'Correct answer: Transfer fuel from the center tank to the nacelle tank. Sources: T-44C systems.pdf p.11.',
    98
  ),
  (
    'sys-pri-099',
    'systems-review',
    'What does Crossfeed function do? Feed fuel?',
    'from the wing tank on one side to the engine on the other side',
    'multiple_choice',
    '["from the wing tank on one side to the engine on the other side", "Transfer fuel from the center tank to the nacelle tank", "feeding side boost pump on, receiving side boost pump off", "pump and transfer on + crossfeed on. Receiving tank boost pump off"]'::jsonb,
    'Correct answer: from the wing tank on one side to the engine on the other side. Sources: T-44C systems.pdf p.11.',
    99
  ),
  (
    'sys-pri-100',
    'systems-review',
    'What is the transfer pump rate?',
    '1 1/4 gpm, 500 pph',
    'multiple_choice',
    '["1 1/4 gpm, 500 pph", "4", "7:1", "15:1"]'::jsonb,
    'Correct answer: 1 1/4 gpm, 500 pph. Sources: T-44C systems.pdf p.11.',
    100
  ),
  (
    'sys-pri-101',
    'systems-review',
    'How many fuel drains each wing?',
    '5',
    'multiple_choice',
    '["5", "5 Quarts", "5 to -11 deg", "5 to -11 degrees"]'::jsonb,
    'Correct answer: 5. Sources: T-44C systems.pdf p.11.',
    101
  ),
  (
    'sys-pri-102',
    'systems-review',
    'What pressure does the boost pump provide?',
    '30',
    'multiple_choice',
    '["30", "5", "4", "15"]'::jsonb,
    'Correct answer: 30. Sources: T-44C systems.pdf p.11.',
    102
  ),
  (
    'sys-pri-103',
    'systems-review',
    'If transfer pump circuit breaker pops what light will illuminate?',
    'none',
    'multiple_choice',
    '["none", "31V", "18V", "7:1"]'::jsonb,
    'Correct answer: none. Sources: T-44C systems.pdf p.11.',
    103
  ),
  (
    'sys-pri-104',
    'systems-review',
    'What items on left fuel bus are available if fuel panel CB pops?',
    'Crossfeed valve, boost pump, firewall valve',
    'multiple_choice',
    '["Crossfeed valve, boost pump, firewall valve", "Boost pumps, firewall valves, crossfeed valve", "pump and the crossfeed valve can be closed to identify the failed boost", "A boost pump failure; the crossfeed valve can be closed to identify the failed pump"]'::jsonb,
    'Correct answer: Crossfeed valve, boost pump, firewall valve. Sources: T-44C systems.pdf p.11.',
    104
  ),
  (
    'sys-pri-105',
    'systems-review',
    'What switch is only on copilot yoke?',
    'Go around switch',
    'multiple_choice',
    '["Go around switch", "90% N1 switch", "right squat switch", "When prop sync switch is moved to off"]'::jsonb,
    'Correct answer: Go around switch. Sources: T-44C systems.pdf p.11.',
    105
  ),
  (
    'sys-pri-106',
    'systems-review',
    'Where is pilots go-around around switch?',
    'power lever',
    'multiple_choice',
    '["power lever", "Advance the power lever farther forward than normal", "pull master power CB", "Armed, both power levers above 90%"]'::jsonb,
    'Correct answer: power lever. Sources: T-44C systems.pdf p.11.',
    106
  ),
  (
    'sys-pri-107',
    'systems-review',
    'How many degrees of aileron trim-tab travel are available?',
    '15',
    'multiple_choice',
    '["15", "15:1", "15 deg", "15,500ft"]'::jsonb,
    'Correct answer: 15. Sources: T-44C systems.pdf p.11.',
    107
  ),
  (
    'sys-pri-108',
    'systems-review',
    'In the event both electric trim switches are activated which takes priority?',
    'left seat',
    'multiple_choice',
    '["left seat", "left seat brake pedals", "can only be set with the left seat brake pedals", "Left; 6 seconds"]'::jsonb,
    'Correct answer: left seat. Sources: T-44C systems.pdf p.11.',
    108
  ),
  (
    'sys-pri-109',
    'systems-review',
    'What flap setting is used for approach flaps?',
    '35%',
    'multiple_choice',
    '["35%", "5", "4", "30"]'::jsonb,
    'Correct answer: 35%. Sources: T-44C systems.pdf p.11.',
    109
  ),
  (
    'sys-pri-110',
    'systems-review',
    'What prevents overtravel of the flaps?',
    'Dynamic braking and limit switches',
    'multiple_choice',
    '["Dynamic braking and limit switches", "Limit switches", "the ITT limit of 790 C before the torque limit", "reach the ITT limit of 790 C before the torque limit"]'::jsonb,
    'Correct answer: Dynamic braking and limit switches. Sources: T-44C systems.pdf p.11.',
    110
  ),
  (
    'sys-pri-111',
    'systems-review',
    'What is the T-44C Systems value for Right squat switch (FORTLESS)?',
    'T- Transponder mode c standby',
    'multiple_choice',
    '["T- Transponder mode c standby", "925 C", "1090 C", "10 to 99 C"]'::jsonb,
    'Correct answer: T- Transponder mode c standby. Sources: T-44C systems.pdf p.11.',
    111
  ),
  (
    'sys-pri-112',
    'systems-review',
    'What is the T-44C Systems value for Left squat switch (LEAP)?',
    'E- electric heater in grnd max',
    'multiple_choice',
    '["E- electric heater in grnd max", "turn electric heat to GRND MAX and observe a generator load increase", "turn on the electric heat to \"GRND MAX\" and observe a generator load increase", "GRD MAX- gen voltage"]'::jsonb,
    'Correct answer: E- electric heater in grnd max. Sources: T-44C systems.pdf p.11.',
    112
  ),
  (
    'sys-pri-113',
    'systems-review',
    'What is the recommended manual landing gear extension speed?',
    '120 kias',
    'multiple_choice',
    '["120 kias", "91 KIAS", "102 KIAS", "145 KIAS"]'::jsonb,
    'Correct answer: 120 kias. Sources: T-44C systems.pdf p.11.',
    113
  ),
  (
    'sys-pri-114',
    'systems-review',
    'Which switch prevents landing gear retraction on the ground?',
    'Right squat switch',
    'multiple_choice',
    '["Right squat switch", "PROP SYNC switch; right main uplock switch", "right wing", "90% N1 switch"]'::jsonb,
    'Correct answer: Right squat switch. Sources: T-44C systems.pdf p.11.',
    114
  ),
  (
    'sys-pri-115',
    'systems-review',
    'If the PROP SYNC light illuminates when prop sync switch is placed to ON which landing gear?',
    'right main uplock',
    'multiple_choice',
    '["right main uplock", "Prop Sync, Right Main Uplock", "PROP SYNC switch; right main uplock switch", "Right main Bus, generator control box"]'::jsonb,
    'Correct answer: right main uplock. Sources: T-44C systems.pdf p.12.',
    115
  ),
  (
    'sys-pri-116',
    'systems-review',
    'How many heating elements operate with electric heat in NORM?',
    '4',
    'multiple_choice',
    '["4", "4.7 PSID relief", "1 1/4 gpm, 500 pph", "5"]'::jsonb,
    'Correct answer: 4. Sources: T-44C systems.pdf p.12.',
    116
  ),
  (
    'sys-pri-117',
    'systems-review',
    'What automatically turns off the electric heater?',
    'windshield heat',
    'multiple_choice',
    '["windshield heat", "deice, windshield wipers, air conditioner, electric heat, vent blower", "windshield deice, windshield wipers, air conditioner, electric heat, vent blower", "Pitot Heat"]'::jsonb,
    'Correct answer: windshield heat. Sources: T-44C systems.pdf p.12.',
    117
  ),
  (
    'sys-pri-118',
    'systems-review',
    'Which valve keeps cabin pressure from exceeding 4.9 PSID?',
    'safety valve',
    'multiple_choice',
    '["safety valve", "fume elimination; opens the safety valve and ram air door", "fume elimination, open the safety valve and the ram air door to allow airflow", "outflow valve"]'::jsonb,
    'Correct answer: safety valve. Sources: T-44C systems.pdf p.12.',
    118
  ),
  (
    'sys-pri-119',
    'systems-review',
    'What cabin climb/descent rate range is controlled by the rate knob?',
    '50 to 2000fpm',
    'multiple_choice',
    '["50 to 2000fpm", "500 fpm", "700 fpm", "800 fpm"]'::jsonb,
    'Correct answer: 50 to 2000fpm. Sources: T-44C systems.pdf p.12.',
    119
  ),
  (
    'sys-pri-120',
    'systems-review',
    'True or false: With the cabin temp mode in auto moving the manual cabin temp Inr/dec switch will have?',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: T-44C systems.pdf p.12.',
    120
  ),
  (
    'sys-pri-121',
    'systems-review',
    'Where is the air used to pressurize the main cabin taken from?',
    'the compressor section and ambient air from the engine compartment',
    'multiple_choice',
    '["the compressor section and ambient air from the engine compartment", "from the wing tank on one side to the engine on the other side", "engine start control unit", "compressor progressive bleed valve"]'::jsonb,
    'Correct answer: the compressor section and ambient air from the engine compartment. Sources: T-44C systems.pdf p.12.',
    121
  ),
  (
    'sys-pri-122',
    'systems-review',
    'What type of valve are the safety and outflow?',
    'negative relief',
    'multiple_choice',
    '["negative relief", "Negative pressure relief so that atmospheric pressure does not exceed cabin pressure", "4.7 PSID relief", "a relief tube and non-flushing lavatory (toilet) are located aft of the main entrance"]'::jsonb,
    'Correct answer: negative relief. Sources: T-44C systems.pdf p.12.',
    122
  ),
  (
    'sys-pri-123',
    'systems-review',
    'What completes this T-44C Systems statement: To avoid excessive pressure burp after takeoff, the [blank] landing gear squat switch opens to remove electrical power from the preset and safety valve solenoid and actuates a time delay?',
    'Left; 6 seconds',
    'multiple_choice',
    '["Left; 6 seconds", "left seat", "925C, 10 seconds", "387.6 US Gallons"]'::jsonb,
    'Correct answer: Left; 6 seconds. Sources: T-44C systems.pdf p.12.',
    123
  ),
  (
    'sys-pri-124',
    'systems-review',
    'What engine indications will you notice when the ice vanes are extended in flight?',
    'decrease in torque, increase in ITT. Range 10-12%',
    'multiple_choice',
    '["decrease in torque, increase in ITT. Range 10-12%", "Cause a slight decrease in torque and slight increase in ITT", "torque, ITT", "the ITT limit of 790 C before the torque limit"]'::jsonb,
    'Correct answer: decrease in torque, increase in ITT. Range 10-12%. Sources: T-44C systems.pdf p.12.',
    124
  ),
  (
    'sys-pri-125',
    'systems-review',
    'With a boost pump failed, what is the effect of flying with the crossfeed valve open?',
    'having to worry about power problems but you will get a fuel imbalance',
    'multiple_choice',
    '["having to worry about power problems but you will get a fuel imbalance", "You may not be able to obtain takeoff power", "fuel drain collector is full and when electrical power is on", "will activate if both power levers are retarded below the 79% N1 position"]'::jsonb,
    'Correct answer: having to worry about power problems but you will get a fuel imbalance. Sources: T-44C systems.pdf p.12.',
    125
  ),
  (
    'sys-pri-126',
    'systems-review',
    'What is the T-44C length?',
    '35ft 6in',
    'multiple_choice',
    '["35ft 6in", "14ft 2.6in", "50ft 2.9 in", "20 kts"]'::jsonb,
    'Correct answer: 35ft 6in. Sources: T-44C systems.pdf p.1.',
    126
  ),
  (
    'sys-pri-127',
    'systems-review',
    'What is the T-44C height?',
    '14ft 2.6in',
    'multiple_choice',
    '["14ft 2.6in", "35ft 6in", "50ft 2.9 in", "20 kts"]'::jsonb,
    'Correct answer: 14ft 2.6in. Sources: T-44C systems.pdf p.1.',
    127
  ),
  (
    'sys-pri-128',
    'systems-review',
    'What is the T-44C wingspan?',
    '50ft 2.9 in',
    'multiple_choice',
    '["50ft 2.9 in", "35ft 6in", "14ft 2.6in", "20 kts"]'::jsonb,
    'Correct answer: 50ft 2.9 in. Sources: T-44C systems.pdf p.1.',
    128
  ),
  (
    'sys-pri-129',
    'systems-review',
    'What type of landings are required in the T-44C?',
    'flared',
    'multiple_choice',
    '["flared", "non-flared", "power-off", "touch-and-go only"]'::jsonb,
    'Correct answer: flared. Sources: T-44C systems.pdf p.1.',
    129
  ),
  (
    'sys-pri-130',
    'systems-review',
    'What is the maximum T-44C sink rate at touchdown?',
    '600fpm',
    'multiple_choice',
    '["600fpm", "500fpm", "700fpm", "800fpm"]'::jsonb,
    'Correct answer: 600fpm. Sources: T-44C systems.pdf p.1.',
    130
  ),
  (
    'sys-pri-131',
    'systems-review',
    'What is the maximum ramp weight of the T-44C?',
    '9710lbs',
    'multiple_choice',
    '["9710lbs", "9650lbs", "9168lbs", "9900lbs"]'::jsonb,
    'Correct answer: 9710lbs. Sources: T-44C systems.pdf p.1.',
    131
  ),
  (
    'sys-pri-132',
    'systems-review',
    'What is the maximum takeoff weight of the T-44C?',
    '9650lbs',
    'multiple_choice',
    '["9650lbs", "9710lbs", "9168lbs", "9900lbs"]'::jsonb,
    'Correct answer: 9650lbs. Sources: T-44C systems.pdf p.1.',
    132
  ),
  (
    'sys-pri-133',
    'systems-review',
    'What is the maximum landing weight of the T-44C?',
    '9168lbs',
    'multiple_choice',
    '["9168lbs", "9710lbs", "9650lbs", "9900lbs"]'::jsonb,
    'Correct answer: 9168lbs. Sources: T-44C systems.pdf p.1.',
    133
  ),
  (
    'sys-pri-134',
    'systems-review',
    'What is T-44C Vmo below 15,500 ft MSL?',
    '227KIAS',
    'multiple_choice',
    '["227KIAS", "220KIAS", "145KIAS", "110KIAS"]'::jsonb,
    'Correct answer: 227KIAS. Sources: T-44C systems.pdf p.1.',
    134
  ),
  (
    'sys-pri-135',
    'systems-review',
    'Above what altitude does T-44C Vmo begin decreasing?',
    '15,500ft',
    'multiple_choice',
    '["15,500ft", "13,000ft", "18,500ft", "31,000ft"]'::jsonb,
    'Correct answer: 15,500ft. Sources: T-44C systems.pdf p.1.',
    135
  ),
  (
    'sys-pri-136',
    'systems-review',
    'How much does T-44C Vmo decrease per 1,000 ft above 15,500 ft MSL?',
    '4KIAS',
    'multiple_choice',
    '["4KIAS", "5KIAS", "10KIAS", "20KIAS"]'::jsonb,
    'Correct answer: 4KIAS. Sources: T-44C systems.pdf p.1.',
    136
  ),
  (
    'sys-pri-137',
    'systems-review',
    'If the compressor progressive bleed valve fails to close completely, what may happen during takeoff?',
    'You may not be able to obtain takeoff power',
    'multiple_choice',
    '["You may not be able to obtain takeoff power", "The engine will immediately flame out", "The propeller will feather automatically", "The boost pump will fail"]'::jsonb,
    'Correct answer: You may not be able to obtain takeoff power. Sources: T-44C systems.pdf p.1.',
    137
  ),
  (
    'sys-pri-138',
    'systems-review',
    'If the compressor progressive bleed valve fails to close completely, what may be required for cruise power?',
    'Advance the power lever farther forward than normal',
    'multiple_choice',
    '["Advance the power lever farther forward than normal", "Retard the condition lever to low idle", "Open the crossfeed valve", "Turn the prop sync switch off"]'::jsonb,
    'Correct answer: Advance the power lever farther forward than normal. Sources: T-44C systems.pdf p.1.',
    138
  ),
  (
    'sys-pri-139',
    'systems-review',
    'What is the maximum ITT allowed on start?',
    '1090 C',
    'multiple_choice',
    '["1090 C", "925 C", "790 C", "765 C"]'::jsonb,
    'Correct answer: 1090 C. Sources: T-44C systems.pdf p.1.',
    139
  ),
  (
    'sys-pri-140',
    'systems-review',
    'During start, when should the condition lever be moved to FUEL CUTOFF for rising ITT?',
    '925 C',
    'multiple_choice',
    '["925 C", "1090 C", "790 C", "765 C"]'::jsonb,
    'Correct answer: 925 C. Sources: T-44C systems.pdf p.1.',
    140
  ),
  (
    'sys-pri-141',
    'systems-review',
    'What prevents compressor stalls at low N1 speeds?',
    'Compressor progressive bleed valve',
    'multiple_choice',
    '["Compressor progressive bleed valve", "Electrically controlled bleed air valve", "Flow control valve", "Fuel control heat"]'::jsonb,
    'Correct answer: Compressor progressive bleed valve. Sources: T-44C systems.pdf p.1.',
    141
  ),
  (
    'sys-pri-142',
    'systems-review',
    'What is the maximum takeoff torque at 2200 RPM on a standard day at sea level?',
    '1315 ft-lbs',
    'multiple_choice',
    '["1315 ft-lbs", "1520 ft-lbs", "2500 ft-lbs", "790 ft-lbs"]'::jsonb,
    'Correct answer: 1315 ft-lbs. Sources: T-44C systems.pdf p.1.',
    142
  ),
  (
    'sys-pri-143',
    'systems-review',
    'What is the maximum takeoff torque at 1900 RPM on a standard day at sea level?',
    '1520 ft-lbs',
    'multiple_choice',
    '["1520 ft-lbs", "1315 ft-lbs", "2500 ft-lbs", "790 ft-lbs"]'::jsonb,
    'Correct answer: 1520 ft-lbs. Sources: T-44C systems.pdf p.1.',
    143
  ),
  (
    'sys-pri-144',
    'systems-review',
    'What is each engine oil system''s total capacity?',
    '14 Quarts',
    'multiple_choice',
    '["14 Quarts", "9 quarts", "5 Quarts", "20 quarts"]'::jsonb,
    'Correct answer: 14 Quarts. Sources: T-44C systems.pdf p.1.',
    144
  ),
  (
    'sys-pri-145',
    'systems-review',
    'How much oil in the tank is measurable by the dipstick?',
    '5 Quarts',
    'multiple_choice',
    '["5 Quarts", "14 Quarts", "9 quarts", "20 quarts"]'::jsonb,
    'Correct answer: 5 Quarts. Sources: T-44C systems.pdf p.1.',
    145
  ),
  (
    'sys-pri-146',
    'systems-review',
    'What does power lever movement in the flight (alpha) range control?',
    'N1',
    'multiple_choice',
    '["N1", "propeller blade angle", "fuel cutoff only", "starter-generator output"]'::jsonb,
    'Correct answer: N1. Sources: T-44C systems.pdf p.2.',
    146
  ),
  (
    'sys-pri-147',
    'systems-review',
    'What does power lever movement in the beta range control?',
    'prop pitch (blade angle)',
    'multiple_choice',
    '["prop pitch (blade angle)", "N1", "fuel cutoff only", "starter-generator output"]'::jsonb,
    'Correct answer: prop pitch (blade angle). Sources: T-44C systems.pdf p.2.',
    147
  ),
  (
    'sys-pri-148',
    'systems-review',
    'On a very hot day at El Paso, what limit will you probably reach first on takeoff?',
    'the ITT limit of 790 C before the torque limit',
    'multiple_choice',
    '["the ITT limit of 790 C before the torque limit", "the torque limit of 1315 ft-lb before the ITT limit", "the ITT limit of 790 deg F before the torque limit", "the torque limiter due to high density altitude"]'::jsonb,
    'Correct answer: the ITT limit of 790 C before the torque limit. Sources: T-44C systems.pdf p.2.',
    148
  ),
  (
    'sys-pri-149',
    'systems-review',
    'From the beginning of reverse range to full reverse, what blade-angle range is controlled?',
    '5 to -11 degrees',
    'multiple_choice',
    '["5 to -11 degrees", "15 to -5 degrees", "25 to 35 degrees", "87 degrees"]'::jsonb,
    'Correct answer: 5 to -11 degrees. Sources: T-44C systems.pdf p.3.',
    149
  ),
  (
    'sys-pri-150',
    'systems-review',
    'What happens to N1 as the power lever moves from the beginning of reverse range to full reverse?',
    'Increase N1 RPM',
    'multiple_choice',
    '["Increase N1 RPM", "Decrease N1 RPM", "Feather the propeller", "Disarm autofeather"]'::jsonb,
    'Correct answer: Increase N1 RPM. Sources: T-44C systems.pdf p.3.',
    150
  ),
  (
    'sys-pri-151',
    'systems-review',
    'If propeller RPM increases to 2200 RPM and the prop lever cannot reduce it, what has failed?',
    'Propeller Linkage Failure',
    'multiple_choice',
    '["Propeller Linkage Failure", "Primary governor", "Overspeed governor", "Fuel topping governor"]'::jsonb,
    'Correct answer: Propeller Linkage Failure. Sources: T-44C systems.pdf p.3.',
    151
  ),
  (
    'sys-pri-152',
    'systems-review',
    'With autofeather armed, what happens if a power lever is retarded to idle to simulate an engine failure?',
    'Deactivation of the autofeather system',
    'multiple_choice',
    '["Deactivation of the autofeather system", "The right prop feathers", "The left AUTOFEATHER ARMED light flashes", "Only the right AUTOFEATHER ARMED light extinguishes"]'::jsonb,
    'Correct answer: Deactivation of the autofeather system. Sources: T-44C systems.pdf p.3.',
    152
  ),
  (
    'sys-pri-153',
    'systems-review',
    'Above what propeller speed can reduction gearbox and/or engine power turbine damage occur?',
    '2420 RPM',
    'multiple_choice',
    '["2420 RPM", "2332 RPM", "2288 RPM", "2200 RPM"]'::jsonb,
    'Correct answer: 2420 RPM. Sources: T-44C systems.pdf p.3.',
    153
  ),
  (
    'sys-pri-154',
    'systems-review',
    'What drives propeller blades toward lower blade angles?',
    'Oil Pressure',
    'multiple_choice',
    '["Oil Pressure", "Feathering spring", "Blade shank counterweights", "Return springs"]'::jsonb,
    'Correct answer: Oil Pressure. Sources: T-44C systems.pdf p.3.',
    154
  ),
  (
    'sys-pri-155',
    'systems-review',
    'What does the PROP GOVERNOR TEST switch test?',
    'Overspeed Governor',
    'multiple_choice',
    '["Overspeed Governor", "Primary governor", "Fuel topping governor", "Propeller synchrophaser"]'::jsonb,
    'Correct answer: Overspeed Governor. Sources: T-44C systems.pdf p.3.',
    155
  ),
  (
    'sys-pri-156',
    'systems-review',
    'What does a yellow FUEL CROSSFEED light with a flashing fault warning indicate?',
    'A boost pump failure; the crossfeed valve can be closed to identify the failed pump',
    'multiple_choice',
    '["A boost pump failure; the crossfeed valve can be closed to identify the failed pump", "A crossfeed valve failure", "A transfer pump failure", "A normal suction-lift indication"]'::jsonb,
    'Correct answer: A boost pump failure; the crossfeed valve can be closed to identify the failed pump. Sources: T-44C systems.pdf p.4.',
    156
  ),
  (
    'sys-pri-157',
    'systems-review',
    'If one nacelle tank reads lower with no annunciators and switches normal, what may have failed?',
    'the nacelle low-level float switch; transfer override should not be used',
    'multiple_choice',
    '["the nacelle low-level float switch; transfer override should not be used", "the transfer pump; use transfer override", "the boost pump; open crossfeed", "nothing; this is always normal"]'::jsonb,
    'Correct answer: the nacelle low-level float switch; transfer override should not be used. Sources: T-44C systems.pdf p.4.',
    157
  ),
  (
    'sys-pri-158',
    'systems-review',
    'What is the good news and bad news of using suction lift instead of crossfeed after a boost pump failure?',
    'all fuel remains usable, but the engine can lose power or flame out in a rapid climb above 13,000 ft',
    'multiple_choice',
    '["all fuel remains usable, but the engine can lose power or flame out in a rapid climb above 13,000 ft", "range is normal with no bad news", "crossfeed must stay open and fuel imbalance is impossible", "gravity feed begins when the nacelle tank falls below 3/8 full"]'::jsonb,
    'Correct answer: all fuel remains usable, but the engine can lose power or flame out in a rapid climb above 13,000 ft. Sources: T-44C systems.pdf p.4.',
    158
  ),
  (
    'sys-pri-159',
    'systems-review',
    'To extend range single-engine using crossfeed, how should the boost pumps be configured?',
    'feeding side boost pump on, receiving side boost pump off',
    'multiple_choice',
    '["feeding side boost pump on, receiving side boost pump off", "feeding side boost pump off, receiving side boost pump on", "both boost pumps on", "both boost pumps off"]'::jsonb,
    'Correct answer: feeding side boost pump on, receiving side boost pump off. Sources: T-44C systems.pdf p.5.',
    159
  ),
  (
    'sys-pri-160',
    'systems-review',
    'If the right transfer pump circuit breaker pops and cannot be reset, what is the correct result?',
    'the RH transfer pump is inoperative; up to 28 gallons are unusable; no RH NO FUEL TRANSFER light',
    'multiple_choice',
    '["the RH transfer pump is inoperative; up to 28 gallons are unusable; no RH NO FUEL TRANSFER light", "the RH transfer pump operates in override", "the RH NO FUEL TRANSFER light illuminates after 30 seconds", "the right boost pump suctions fuel from the wing tanks"]'::jsonb,
    'Correct answer: the RH transfer pump is inoperative; up to 28 gallons are unusable; no RH NO FUEL TRANSFER light. Sources: T-44C systems.pdf p.5.',
    160
  ),
  (
    'sys-pri-161',
    'systems-review',
    'Which brake pedals can set the parking brake?',
    'left seat brake pedals',
    'multiple_choice',
    '["left seat brake pedals", "right seat brake pedals", "either left or right seat brake pedals", "neither seat; it is electrically set"]'::jsonb,
    'Correct answer: left seat brake pedals. Sources: T-44C systems.pdf p.6.',
    161
  ),
  (
    'sys-pri-162',
    'systems-review',
    'When augmented by main wheel braking, how far can the nosewheel deflect left or right of center?',
    '48 degrees',
    'multiple_choice',
    '["48 degrees", "43 degrees", "15 degrees", "87 degrees"]'::jsonb,
    'Correct answer: 48 degrees. Sources: T-44C systems.pdf p.6.',
    162
  ),
  (
    'sys-pri-163',
    'systems-review',
    'With a nose gear unsafe indication, when will the wheels-up warning system activate?',
    'if both power levers are retarded below 79% N1',
    'multiple_choice',
    '["if both power levers are retarded below 79% N1", "any time the gear handle is down", "only with full flaps", "only when one power lever is below 85% N1"]'::jsonb,
    'Correct answer: if both power levers are retarded below 79% N1. Sources: T-44C systems.pdf p.6.',
    163
  ),
  (
    'sys-pri-164',
    'systems-review',
    'Which switch can help troubleshoot an unsafe right main landing gear with the handle down?',
    'PROP SYNC switch; right main uplock switch',
    'multiple_choice',
    '["PROP SYNC switch; right main uplock switch", "GRND MAX heat; generator load", "PROP GOVERNOR TEST switch; left main uplock", "Cabin dump switch; safety valve"]'::jsonb,
    'Correct answer: PROP SYNC switch; right main uplock switch. Sources: T-44C systems.pdf p.10, T-44C systems.pdf p.6.',
    164
  ),
  (
    'sys-pri-165',
    'systems-review',
    'How can an unsafe left main landing gear be checked with the gear handle down?',
    'turn electric heat to GRND MAX and observe a generator load increase',
    'multiple_choice',
    '["turn electric heat to GRND MAX and observe a generator load increase", "turn PROP SYNC on and observe the PROP SYNC light", "press WARNING HORN SILENCE", "place CABIN PRESS CONTROL to DUMP"]'::jsonb,
    'Correct answer: turn electric heat to GRND MAX and observe a generator load increase. Sources: T-44C systems.pdf p.6.',
    165
  ),
  (
    'sys-pri-166',
    'systems-review',
    'When will the landing gear WARNING HORN SILENCE button work?',
    'If the flaps are up or at the approach position',
    'multiple_choice',
    '["If the flaps are up or at the approach position", "Only with full flaps", "Only below 79% N1", "Only with the gear handle up"]'::jsonb,
    'Correct answer: If the flaps are up or at the approach position. Sources: T-44C systems.pdf p.6.',
    166
  ),
  (
    'sys-pri-167',
    'systems-review',
    'When may CABIN PRESS CONTROL be placed to DUMP, and what does it do?',
    'fume elimination; opens the safety valve and ram air door',
    'multiple_choice',
    '["fume elimination; opens the safety valve and ram air door", "normal climb; closes the safety valve", "gear troubleshooting; opens the outflow valve only", "emergency descent; closes the ram air door"]'::jsonb,
    'Correct answer: fume elimination; opens the safety valve and ram air door. Sources: T-44C systems.pdf p.7.',
    167
  ),
  (
    'sys-pri-168',
    'systems-review',
    'What output is each T-44C starter-generator rated to provide?',
    '28VDC with a rated output of 250 amps',
    'multiple_choice',
    '["28VDC with a rated output of 250 amps", "24 VDC with a rated output of 42 amps", "28 VAC with a rated output of 250 amps", "24 VDC for 5 amp-hours"]'::jsonb,
    'Correct answer: 28VDC with a rated output of 250 amps. Sources: T-44C systems.pdf p.7.',
    168
  ),
  (
    'sys-pri-169',
    'systems-review',
    'Which DC bus is always powered when the main battery is connected?',
    'the hot battery bus',
    'multiple_choice',
    '["the hot battery bus", "the avionics essential bus", "the No. 1 fuel bus", "the main avionics bus"]'::jsonb,
    'Correct answer: the hot battery bus. Sources: T-44C systems.pdf p.8, T-44C systems.pdf p.9.',
    169
  ),
  (
    'sys-pri-170',
    'systems-review',
    'If the right current limiter fails while both generators are online, what equipment is lost?',
    'No equipment is lost, but the generators cannot operate in parallel',
    'multiple_choice',
    '["No equipment is lost, but the generators cannot operate in parallel", "The copilot PFD is lost", "The right fuel quantity gauge goes to zero", "All right-side buses are deenergized"]'::jsonb,
    'Correct answer: No equipment is lost, but the generators cannot operate in parallel. Sources: T-44C systems.pdf p.8.',
    170
  ),
  (
    'sys-pri-171',
    'systems-review',
    'At what voltage does generator control box undervoltage protection activate?',
    '18V',
    'multiple_choice',
    '["18V", "20V", "24V", "31V"]'::jsonb,
    'Correct answer: 18V. Sources: T-44C systems.pdf p.9.',
    171
  ),
  (
    'sys-pri-172',
    'systems-review',
    'What shaft horsepower is the T-44C engine rated at?',
    '550',
    'multiple_choice',
    '["550", "750", "850", "1,315"]'::jsonb,
    'Correct answer: 550. Sources: T-44C systems.pdf p.9.',
    172
  ),
  (
    'sys-pri-173',
    'systems-review',
    'Where is the T-44C manufactured?',
    'Wichita, Kansas',
    'multiple_choice',
    '["Wichita, Kansas", "Beechcraft, Texas", "Corpus Christi, Texas", "Pensacola, Florida"]'::jsonb,
    'Correct answer: Wichita, Kansas. Sources: T-44C systems.pdf p.9.',
    173
  ),
  (
    'sys-pri-174',
    'systems-review',
    'Where is the external power receptacle located?',
    'right wing',
    'multiple_choice',
    '["right wing", "left wing", "nose baggage compartment", "aft fuselage"]'::jsonb,
    'Correct answer: right wing. Sources: T-44C systems.pdf p.10.',
    174
  ),
  (
    'sys-pri-175',
    'systems-review',
    'What is the total T-44C fuel system capacity?',
    '387.6 US Gallons',
    'multiple_choice',
    '["387.6 US Gallons", "384 US Gallons", "300 lbs", "28 gallons"]'::jsonb,
    'Correct answer: 387.6 US Gallons. Sources: T-44C systems.pdf p.11.',
    175
  ),
  (
    'sys-pri-176',
    'systems-review',
    'How much of the T-44C fuel system capacity is usable?',
    '384 US Gallons',
    'multiple_choice',
    '["384 US Gallons", "387.6 US Gallons", "300 lbs", "28 gallons"]'::jsonb,
    'Correct answer: 384 US Gallons. Sources: T-44C systems.pdf p.11.',
    176
  ),
  (
    'sys-pri-177',
    'systems-review',
    'How many degrees is full flaps?',
    '43 deg',
    'multiple_choice',
    '["43 deg", "35%", "15 deg", "48 degrees"]'::jsonb,
    'Correct answer: 43 deg. Sources: T-44C systems.pdf p.11.',
    177
  ),
  (
    'sys-pri-178',
    'systems-review',
    'How can the left gear uplock be checked?',
    'GRD MAX; observe generator voltage/load',
    'multiple_choice',
    '["GRD MAX; observe generator voltage/load", "PROP SYNC; observe right main uplock", "Pull the master power circuit breaker", "Use the landing gear warning horn silence button"]'::jsonb,
    'Correct answer: GRD MAX; observe generator voltage/load. Sources: T-44C systems.pdf p.12.',
    178
  ),
  (
    'sys-pri-179',
    'systems-review',
    'Which valve ensures cabin pressure does not exceed 4.7 PSID?',
    'outflow valve',
    'multiple_choice',
    '["outflow valve", "safety valve", "ambient air solenoid", "flow control valve"]'::jsonb,
    'Correct answer: outflow valve. Sources: T-44C systems.pdf p.12.',
    179
  ),
  (
    'sys-pri-180',
    'systems-review',
    'When windshield heat is active, what surface temperature does the controller maintain?',
    '95 deg F',
    'multiple_choice',
    '["95 deg F", "70 deg F", "90 deg F", "10 to 99 C"]'::jsonb,
    'Correct answer: 95 deg F. Sources: T-44C systems.pdf p.12.',
    180
  ),
  (
    'sys-pri-181',
    'systems-review',
    'What are the wet-compass big five items?',
    'windshield deice, windshield wipers, air conditioner, electric heat, vent blower',
    'multiple_choice',
    '["windshield deice, windshield wipers, air conditioner, electric heat, vent blower", "windshield heat, prop deice, cabin heat, vent blower, pitot heat", "wet compass, turn indicator, ESIS, RTU, audio panel", "air conditioner, cabin dump, safety valve, outflow valve, ram air door"]'::jsonb,
    'Correct answer: windshield deice, windshield wipers, air conditioner, electric heat, vent blower. Sources: T-44C systems.pdf p.12.',
    181
  ),
  (
    'sys-cai-001',
    'systems-cai-questions',
    'What company manufactures the T-44C?',
    'Beech',
    'multiple_choice',
    '["Beech", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Beech. Sources: Sys CAI Questions.pdf.',
    1
  ),
  (
    'sys-cai-002',
    'systems-cai-questions',
    'What is the primary mission of the T-44C?',
    'Multi-engine training',
    'multiple_choice',
    '["Multi-engine training", "The battery; An external power source (GPU); The opposite engine’s generator", "Close the crossfeed valve and allow the engine on the high fuel side to suction lift", "3; 1"]'::jsonb,
    'Correct answer: Multi-engine training. Sources: Sys CAI Questions.pdf.',
    2
  ),
  (
    'sys-cai-003',
    'systems-cai-questions',
    '(T/F) the student/observer audio control panel has the capability to transmit on the UHF radio...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    3
  ),
  (
    'sys-cai-004',
    'systems-cai-questions',
    'The wing span of the T-44C is?',
    '50’ 2.9”',
    'multiple_choice',
    '["50’ 2.9”", "2", "50; 2000", "Select the left Line Select Key No. 2"]'::jsonb,
    'Correct answer: 50’ 2.9”. Sources: Sys CAI Questions.pdf.',
    4
  ),
  (
    'sys-cai-005',
    'systems-cai-questions',
    'What is the max ramp weight?',
    '9710',
    'multiple_choice',
    '["9710", "7", "1", "2"]'::jsonb,
    'Correct answer: 9710. Sources: Sys CAI Questions.pdf.',
    5
  ),
  (
    'sys-cai-006',
    'systems-cai-questions',
    'What is the max TO weight?',
    '9650',
    'multiple_choice',
    '["9650", "7", "1", "2"]'::jsonb,
    'Correct answer: 9650. Sources: Sys CAI Questions.pdf.',
    6
  ),
  (
    'sys-cai-007',
    'systems-cai-questions',
    'The max airspeed during landing gear retraction (V ) is _____. LO',
    '145 KIAS',
    'multiple_choice',
    '["145 KIAS", "91 KIAS", "102 KIAS", "120 KIAS"]'::jsonb,
    'Correct answer: 145 KIAS. Sources: Sys CAI Questions.pdf.',
    7
  ),
  (
    'sys-cai-008',
    'systems-cai-questions',
    'The min safe one engine inoperative (V ) airspeed is _____? SSE',
    '91 KIAS',
    'multiple_choice',
    '["91 KIAS", "102 KIAS", "120 KIAS", "145 KIAS"]'::jsonb,
    'Correct answer: 91 KIAS. Sources: Sys CAI Questions.pdf.',
    8
  ),
  (
    'sys-cai-009',
    'systems-cai-questions',
    'While recovering from an unusual attitude during a routine basic instrument syllabus flight, you inadvertently push the yoke forward too fast resulting in both you and your IP hitting your heads on the overhead. More than likely…..',
    'You exceeded the -1g limitation so you should abort the flight and have the aircraft inspected',
    'multiple_choice',
    '["You exceeded the -1g limitation so you should abort the flight and have the aircraft inspected", "A flight plan adjustment may be in order since you just lost 28 gallons of usable fuel", "From the ALT knob on the Flight Guidance Panel", "What airspeed the aircraft will be at in ~10 seconds"]'::jsonb,
    'Correct answer: You exceeded the -1g limitation so you should abort the flight and have the aircraft inspected. Sources: Sys CAI Questions.pdf.',
    9
  ),
  (
    'sys-cai-010',
    'systems-cai-questions',
    'Maximum altitude is _____ feet.',
    '31000',
    'multiple_choice',
    '["31000", "7", "1", "2"]'::jsonb,
    'Correct answer: 31000. Sources: Sys CAI Questions.pdf.',
    10
  ),
  (
    'sys-cai-011',
    'systems-cai-questions',
    'If the surface area of the cabin door was 1000 square inches and the aircraft was pressurized to the maximum differential, what would the force on the door be?',
    '4700 lbs',
    'multiple_choice',
    '["4700 lbs", "7", "1", "2"]'::jsonb,
    'Correct answer: 4700 lbs. Sources: Sys CAI Questions.pdf.',
    11
  ),
  (
    'sys-cai-012',
    'systems-cai-questions',
    'Max sink rate at ground contact is _____ FPM.',
    '600',
    'multiple_choice',
    '["600", "7", "1", "2"]'::jsonb,
    'Correct answer: 600. Sources: Sys CAI Questions.pdf.',
    12
  ),
  (
    'sys-cai-013',
    'systems-cai-questions',
    'Max XW component is _____ knots.',
    '20',
    'multiple_choice',
    '["20", "The oil system capacity is 20 qts", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°", "7"]'::jsonb,
    'Correct answer: 20. Sources: Sys CAI Questions.pdf.',
    13
  ),
  (
    'sys-cai-014',
    'systems-cai-questions',
    '(T/F) Passengers may be carried onboard when the crew consists of a PIC and a SNA...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    14
  ),
  (
    'sys-cai-015',
    'systems-cai-questions',
    'What is the minimum crew without passengers?',
    'PIC and a copilot',
    'multiple_choice',
    '["PIC and a copilot", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: PIC and a copilot. Sources: Sys CAI Questions.pdf.',
    15
  ),
  (
    'sys-cai-016',
    'systems-cai-questions',
    '(T/F) the pilot and copilot shoulder harnesses have an inertial reel which may be locked using the lock/unlock manual control...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    16
  ),
  (
    'sys-cai-017',
    'systems-cai-questions',
    '(T/F) Passenger seats are NOT equipped with shoulder harnesses...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    17
  ),
  (
    'sys-cai-018',
    'systems-cai-questions',
    'The pilot and copilot AV-8 life preservers are stored _____.',
    'In the pockets of the seat backs',
    'multiple_choice',
    '["In the pockets of the seat backs", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: In the pockets of the seat backs. Sources: Sys CAI Questions.pdf.',
    18
  ),
  (
    'sys-cai-019',
    'systems-cai-questions',
    'The T-44C is equipped with a Type II liferaft that has a max capacity of _____ people.',
    '7',
    'multiple_choice',
    '["7", "5 o 7", "The autopilot disconnects; The FD goes to wings level and 7° nose up", "1"]'::jsonb,
    'Correct answer: 7. Sources: Sys CAI Questions.pdf.',
    19
  ),
  (
    'sys-cai-020',
    'systems-cai-questions',
    '(T/F) Two 2.5 pound bromotrifluoromethane hand-type fire extinguishers are installed in the AC. One is stored beneath the pilot seat; another is stored just forward of the airstair door...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    20
  ),
  (
    'sys-cai-021',
    'systems-cai-questions',
    '(T/F) a first aid kit is provided in the aircraft and may be removed in the event of an emergency...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    21
  ),
  (
    'sys-cai-022',
    'systems-cai-questions',
    'The ELT will activate automatically whenever the AC is exposed to a force between _____ g’s.',
    '5 o 7',
    'multiple_choice',
    '["5 o 7", "7", "5", "5; -11"]'::jsonb,
    'Correct answer: 5 o 7. Sources: Sys CAI Questions.pdf.',
    22
  ),
  (
    'sys-cai-023',
    'systems-cai-questions',
    'An activated ELT will automatically transmit a tone on frequency(s) _____.',
    '121.5 (VHF); 243.0 (UHF); 406.028 (MHz)',
    'multiple_choice',
    '["121.5 (VHF); 243.0 (UHF); 406.028 (MHz)", "5", "5 o 7", "5; -11"]'::jsonb,
    'Correct answer: 121.5 (VHF); 243.0 (UHF); 406.028 (MHz). Sources: Sys CAI Questions.pdf.',
    23
  ),
  (
    'sys-cai-024',
    'systems-cai-questions',
    'In the aircraft, DC power is produced by two engine-driven 28 volt, _____ ampere starter-generators.',
    '250',
    'multiple_choice',
    '["250", "7", "1", "2"]'::jsonb,
    'Correct answer: 250. Sources: Sys CAI Questions.pdf.',
    24
  ),
  (
    'sys-cai-025',
    'systems-cai-questions',
    '(T/F) To obtain bus voltage readings you need to depress the spring-loaded switch on the load Voltmeter...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    25
  ),
  (
    'sys-cai-026',
    'systems-cai-questions',
    'The main battery is rated at _____ volts and _____ amp hours.',
    '24; 42',
    'multiple_choice',
    '["24; 42", "7", "1", "2"]'::jsonb,
    'Correct answer: 24; 42. Sources: Sys CAI Questions.pdf.',
    26
  ),
  (
    'sys-cai-027',
    'systems-cai-questions',
    'Which of the following is NOT provided by the generator control boxes (panels)?',
    'Current limiting',
    'multiple_choice',
    '["Current limiting", "Both current limiters are intact", "Advance to 2200 RPM; Remain at the current RPM", "The generator is putting out 28V electrical current"]'::jsonb,
    'Correct answer: Current limiting. Sources: Sys CAI Questions.pdf.',
    27
  ),
  (
    'sys-cai-028',
    'systems-cai-questions',
    'A loadmeter reading of 0.4 would indicate an output current (amperes) of _____.',
    '100',
    'multiple_choice',
    '["100", "7", "1", "2"]'::jsonb,
    'Correct answer: 100. Sources: Sys CAI Questions.pdf.',
    28
  ),
  (
    'sys-cai-029',
    'systems-cai-questions',
    'During an interior preflight you notice that the battery voltage reads 20V. What is your best course of action?',
    'Notify MX to bring a GPU to assist with starting the engines',
    'multiple_choice',
    '["Notify MX to bring a GPU to assist with starting the engines", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Notify MX to bring a GPU to assist with starting the engines. Sources: Sys CAI Questions.pdf.',
    29
  ),
  (
    'sys-cai-030',
    'systems-cai-questions',
    'The external DC power can be applied through a receptacle in the _____ wing just outboard of the nacelle.',
    'Right',
    'multiple_choice',
    '["Right", "Right squat switch", "Right main uplock switch", "3; 1"]'::jsonb,
    'Correct answer: Right. Sources: Sys CAI Questions.pdf.',
    30
  ),
  (
    'sys-cai-031',
    'systems-cai-questions',
    'What DC bus is always powered if the battery is connected?',
    'Hot Battery Bus',
    'multiple_choice',
    '["Hot Battery Bus", "The battery has a charge that is less than 50%", "The fuel drain collector tank is full; The battery is on", "The battery; An external power source (GPU); The opposite engine’s generator"]'::jsonb,
    'Correct answer: Hot Battery Bus. Sources: Sys CAI Questions.pdf.',
    31
  ),
  (
    'sys-cai-032',
    'systems-cai-questions',
    'What item on the Hot Battery Bus is NOT dual powered?',
    'Fire extinguishers',
    'multiple_choice',
    '["Fire extinguishers", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Fire extinguishers. Sources: Sys CAI Questions.pdf.',
    32
  ),
  (
    'sys-cai-033',
    'systems-cai-questions',
    'The FAULT WARNING light will flash _____.',
    'Only when a red annunciator light illuminates',
    'multiple_choice',
    '["Only when a red annunciator light illuminates", "Press the fault warning light", "False; Only if a prop linkage fails", "3; 1"]'::jsonb,
    'Correct answer: Only when a red annunciator light illuminates. Sources: Sys CAI Questions.pdf.',
    33
  ),
  (
    'sys-cai-034',
    'systems-cai-questions',
    'While flying on a night mission a LH GEN OUT light illuminates full bright and the FAULT WARNING light starts flashing. In order to dim the LH GEN OUT light, you should first _____.',
    'Press the fault warning light',
    'multiple_choice',
    '["Press the fault warning light", "Only when a red annunciator light illuminates", "3; 1", "15;1"]'::jsonb,
    'Correct answer: Press the fault warning light. Sources: Sys CAI Questions.pdf.',
    34
  ),
  (
    'sys-cai-035',
    'systems-cai-questions',
    'What interior lights would extinguish if the MASTER COCKPIT LIGHTS switch was set to the OFF position?',
    'Radio panel lights',
    'multiple_choice',
    '["Radio panel lights", "Running lights", "From the ALT knob on the Flight Guidance Panel", "The pilot tunes the preset number into the radio with preset tune mode enabled"]'::jsonb,
    'Correct answer: Radio panel lights. Sources: Sys CAI Questions.pdf.',
    35
  ),
  (
    'sys-cai-036',
    'systems-cai-questions',
    'What exterior lights are NOT installed on the T-44C?',
    'Running lights',
    'multiple_choice',
    '["Running lights", "Radio panel lights", "3; 1", "15;1"]'::jsonb,
    'Correct answer: Running lights. Sources: Sys CAI Questions.pdf.',
    36
  ),
  (
    'sys-cai-037',
    'systems-cai-questions',
    '(T/F) The landing and taxi lights will be automatically switched off if the landing gear is retracted with the lights on...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    37
  ),
  (
    'sys-cai-038',
    'systems-cai-questions',
    'A blown current limiter would _____.',
    'Prevent two generators from operating in parallel',
    'multiple_choice',
    '["Prevent two generators from operating in parallel", "When an ILS/DME is from a co-located VOR", "From the ALT knob on the Flight Guidance Panel", "Two outboard segments on the LH prop are inoperative"]'::jsonb,
    'Correct answer: Prevent two generators from operating in parallel. Sources: Sys CAI Questions.pdf.',
    38
  ),
  (
    'sys-cai-039',
    'systems-cai-questions',
    'Given a LH GEN OUT light illuminated, a normal generator voltage, and the generator switch in the RESET position, a _____ failure is indicated.',
    'Generator control',
    'multiple_choice',
    '["Generator control", "Starter control unit", "The generator is putting out 28V electrical current", "The battery; An external power source (GPU); The opposite engine’s generator"]'::jsonb,
    'Correct answer: Generator control. Sources: Sys CAI Questions.pdf.',
    39
  ),
  (
    'sys-cai-040',
    'systems-cai-questions',
    'Following a generator failure, you notice a slight charge (5 amps) on the battery volt/ammeter and no other equipment failures are noted. This indicates _____.',
    'Both current limiters are intact',
    'multiple_choice',
    '["Both current limiters are intact", "Abnormal generator paralleling exists; One of the current limiters has failed", "Current limiting", "Advance to 2200 RPM; Remain at the current RPM"]'::jsonb,
    'Correct answer: Both current limiters are intact. Sources: Sys CAI Questions.pdf.',
    40
  ),
  (
    'sys-cai-041',
    'systems-cai-questions',
    'With a failed right generator and failed left current limiter which of the following buses would be deenergized?',
    'No buses will be deenergized',
    'multiple_choice',
    '["No buses will be deenergized", "What airspeed the aircraft will be at in ~10 seconds", "Oil pressure will be increased in the prop dome and blade angle will decrease", "A configuration error page on the RTu will display or the RTU displays will be blank"]'::jsonb,
    'Correct answer: No buses will be deenergized. Sources: Sys CAI Questions.pdf.',
    41
  ),
  (
    'sys-cai-042',
    'systems-cai-questions',
    'Given a left generator load of 0.7, a right generator load of 0.5, and the air conditioning in AUTO, which statement is most correct?',
    'Abnormal generator paralleling exists; One of the current limiters has failed',
    'multiple_choice',
    '["Abnormal generator paralleling exists; One of the current limiters has failed", "One of the boost pumps has failed", "Both current limiters are intact", "The electric elevator trim has failed"]'::jsonb,
    'Correct answer: Abnormal generator paralleling exists; One of the current limiters has failed. Sources: Sys CAI Questions.pdf.',
    42
  ),
  (
    'sys-cai-043',
    'systems-cai-questions',
    '(T/F) Subpanel feeder circuit breakers should never be reset in flight...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    43
  ),
  (
    'sys-cai-044',
    'systems-cai-questions',
    'Essential circuit breakers may be reset a maximum of _____ time(s) in flight.',
    '1',
    'multiple_choice',
    '["1", "3; 1", "15;1", "Left Line Select Key No.1"]'::jsonb,
    'Correct answer: 1. Sources: Sys CAI Questions.pdf.',
    44
  ),
  (
    'sys-cai-045',
    'systems-cai-questions',
    'The PT6A-34B engine is rated at _____ shp.',
    '550',
    'multiple_choice',
    '["550", "7", "1", "2"]'::jsonb,
    'Correct answer: 550. Sources: Sys CAI Questions.pdf.',
    45
  ),
  (
    'sys-cai-046',
    'systems-cai-questions',
    '(T/F) The compressor is connected to the power turbine by a common shaft...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    46
  ),
  (
    'sys-cai-047',
    'systems-cai-questions',
    'The compressor section is comprised of a _____ stage axial compressor and a _____ stage centrifugal compressor.',
    '3; 1',
    'multiple_choice',
    '["3; 1", "1", "15;1", "Left Line Select Key No.1"]'::jsonb,
    'Correct answer: 3; 1. Sources: Sys CAI Questions.pdf.',
    47
  ),
  (
    'sys-cai-048',
    'systems-cai-questions',
    'The speed of the compressor is _____ at 100%.',
    '37,500 RPM',
    'multiple_choice',
    '["37,500 RPM", "18,500 MSL", "Attempt to adjust prop RPM", "Advance to 2200 RPM; Remain at the current RPM"]'::jsonb,
    'Correct answer: 37,500 RPM. Sources: Sys CAI Questions.pdf.',
    48
  ),
  (
    'sys-cai-049',
    'systems-cai-questions',
    'Approximately _____% of the intake air is mixed with fuel to form a combustible gas.',
    '25',
    'multiple_choice',
    '["25", "7", "1", "2"]'::jsonb,
    'Correct answer: 25. Sources: Sys CAI Questions.pdf.',
    49
  ),
  (
    'sys-cai-050',
    'systems-cai-questions',
    'The combustion chamber contains _____ fuel spray nozzles.',
    '14',
    'multiple_choice',
    '["14", "12; 14", "7", "1"]'::jsonb,
    'Correct answer: 14. Sources: Sys CAI Questions.pdf.',
    50
  ),
  (
    'sys-cai-051',
    'systems-cai-questions',
    '(T/F) The power turbine is directly connected to the reduction gear box, which turns the propeller...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    51
  ),
  (
    'sys-cai-052',
    'systems-cai-questions',
    'With the prop rotating at 2200 RPM the speed of the power turbine is _____ RPM.',
    '33000',
    'multiple_choice',
    '["33000", "7", "1", "2"]'::jsonb,
    'Correct answer: 33000. Sources: Sys CAI Questions.pdf.',
    52
  ),
  (
    'sys-cai-053',
    'systems-cai-questions',
    'The reduction gear box provides a reduction ratio of _____:_____.',
    '15;1',
    'multiple_choice',
    '["15;1", "1", "15", "3; 1"]'::jsonb,
    'Correct answer: 15;1. Sources: Sys CAI Questions.pdf.',
    53
  ),
  (
    'sys-cai-054',
    'systems-cai-questions',
    'The reduction gear box uses a _____ stage planetary type reduction system.',
    '2',
    'multiple_choice',
    '["2", "50’ 2.9”", "Select the left Line Select Key No. 2", "7"]'::jsonb,
    'Correct answer: 2. Sources: Sys CAI Questions.pdf.',
    54
  ),
  (
    'sys-cai-055',
    'systems-cai-questions',
    '(T/F) The oil to fuel heater senses the fuel temp and starts to bypass the oil at 70 deg F, at 90 deg F the oil totally bypasses the heater core...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    55
  ),
  (
    'sys-cai-056',
    'systems-cai-questions',
    'The Fuel Drain Collector pump returns fuel back to the nacelle fuel tank any time _____.',
    'The fuel drain collector tank is full; The battery is on',
    'multiple_choice',
    '["The fuel drain collector tank is full; The battery is on", "Close the crossfeed valve and allow the engine on the high fuel side to suction lift", "Hot Battery Bus", "The prop levers full forward"]'::jsonb,
    'Correct answer: The fuel drain collector tank is full; The battery is on. Sources: Sys CAI Questions.pdf.',
    56
  ),
  (
    'sys-cai-057',
    'systems-cai-questions',
    '(T/F) The fuel drain collector system collects residual fuel from the fuel manifold flow divider after engine shutdown...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    57
  ),
  (
    'sys-cai-058',
    'systems-cai-questions',
    'A starter can receive power from _____.',
    'The battery; An external power source (GPU); The opposite engine’s generator',
    'multiple_choice',
    '["The battery; An external power source (GPU); The opposite engine’s generator", "Pilot’s", "Hot Battery Bus", "Generator control"]'::jsonb,
    'Correct answer: The battery; An external power source (GPU); The opposite engine’s generator. Sources: Sys CAI Questions.pdf.',
    58
  ),
  (
    'sys-cai-059',
    'systems-cai-questions',
    'Starters are limited to 40 sec on, 60 sec off for two cycles, then 40 sec on, and _____ minutes off.',
    '30',
    'multiple_choice',
    '["30", "30 minutes", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°", "7"]'::jsonb,
    'Correct answer: 30. Sources: Sys CAI Questions.pdf.',
    59
  ),
  (
    'sys-cai-060',
    'systems-cai-questions',
    'With the starter switch in the IGN and ENG START position, which of the following statements are NOT true...',
    'The generator is putting out 28V electrical current',
    'multiple_choice',
    '["The generator is putting out 28V electrical current", "Abnormal generator paralleling exists; One of the current limiters has failed", "Current limiting", "Generator control"]'::jsonb,
    'Correct answer: The generator is putting out 28V electrical current. Sources: Sys CAI Questions.pdf.',
    60
  ),
  (
    'sys-cai-061',
    'systems-cai-questions',
    'The autoignition system will activate the ignitors any time the system is armed and torque drops below _____ (+/- 50) ft-lbs.',
    '410',
    'multiple_choice',
    '["410", "7", "1", "2"]'::jsonb,
    'Correct answer: 410. Sources: Sys CAI Questions.pdf.',
    61
  ),
  (
    'sys-cai-062',
    'systems-cai-questions',
    'Which of the following actions will NOT occur with the autoignition system armed and a power loss below 410 (+/-50) ft-lbs...',
    'The starter will energize',
    'multiple_choice',
    '["The starter will energize", "Starter control unit", "No buses will be deenergized", "What airspeed the aircraft will be at in ~10 seconds"]'::jsonb,
    'Correct answer: The starter will energize. Sources: Sys CAI Questions.pdf.',
    62
  ),
  (
    'sys-cai-063',
    'systems-cai-questions',
    '(T/F) With a loss of DC power the engine torquemeters will still be operative...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    63
  ),
  (
    'sys-cai-064',
    'systems-cai-questions',
    'Max N allowed during engine reversing is _____. 1',
    '86%',
    'multiple_choice',
    '["86%", "7", "1", "2"]'::jsonb,
    'Correct answer: 86%. Sources: Sys CAI Questions.pdf.',
    64
  ),
  (
    'sys-cai-065',
    'systems-cai-questions',
    'Max power available from the engines for takeoff is the definition for _____.',
    'Max allowable power',
    'multiple_choice',
    '["Max allowable power", "GRD MAX", "The tests are automatic upon power up", "Power levers above the 79% switches, gear up, approach flaps"]'::jsonb,
    'Correct answer: Max allowable power. Sources: Sys CAI Questions.pdf.',
    65
  ),
  (
    'sys-cai-066',
    'systems-cai-questions',
    'Power lever movement is the beta range controls which of the following?',
    'Propeller pitch',
    'multiple_choice',
    '["Propeller pitch", "Propeller deice", "Excessive pitch chevrons will appear on the attitude indicator", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°"]'::jsonb,
    'Correct answer: Propeller pitch. Sources: Sys CAI Questions.pdf.',
    66
  ),
  (
    'sys-cai-067',
    'systems-cai-questions',
    'In the reverse range propeller movement is from _____ to _____ degrees of blade angle.',
    '5; -11',
    'multiple_choice',
    '["5; -11", "5", "5 o 7", "121.5 (VHF); 243.0 (UHF); 406.028 (MHz)"]'::jsonb,
    'Correct answer: 5; -11. Sources: Sys CAI Questions.pdf.',
    67
  ),
  (
    'sys-cai-068',
    'systems-cai-questions',
    'The condition levers are connected directly to the _____ and are used to start and stop the flow of fuel and adjust idle N RPM. 1',
    'Starter control unit',
    'multiple_choice',
    '["Starter control unit", "Generator control", "The starter will energize", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN"]'::jsonb,
    'Correct answer: Starter control unit. Sources: Sys CAI Questions.pdf.',
    68
  ),
  (
    'sys-cai-069',
    'systems-cai-questions',
    'The condition levers in the LOW IDLE position maintain engine idle N speed of _____ to _____% at sea 1 level.',
    '51; 54',
    'multiple_choice',
    '["51; 54", "51 gallon; 59 gallon", "7", "1"]'::jsonb,
    'Correct answer: 51; 54. Sources: Sys CAI Questions.pdf.',
    69
  ),
  (
    'sys-cai-070',
    'systems-cai-questions',
    'Which of the following statements about the oil system is NOT correct?',
    'The oil system capacity is 20 qts',
    'multiple_choice',
    '["The oil system capacity is 20 qts", "20", "Activate the emergency braking system", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°"]'::jsonb,
    'Correct answer: The oil system capacity is 20 qts. Sources: Sys CAI Questions.pdf.',
    70
  ),
  (
    'sys-cai-071',
    'systems-cai-questions',
    'Air is passed through the oil cooler and cools the engine oil to maintain a proper temp of _____ to _____ degrees C.',
    '10; 99',
    'multiple_choice',
    '["10; 99", "10", "What airspeed the aircraft will be at in ~10 seconds", "7"]'::jsonb,
    'Correct answer: 10; 99. Sources: Sys CAI Questions.pdf.',
    71
  ),
  (
    'sys-cai-072',
    'systems-cai-questions',
    'Warning of an external left engine compartment fire is indicated by which of the following?',
    'LH FIRE annunciator lights; LH FIRE EXT PUSH TO EXT lights on the instrument panel; Flashing fault warning light',
    'multiple_choice',
    '["LH FIRE annunciator lights; LH FIRE EXT PUSH TO EXT lights on the instrument panel; Flashing fault warning light", "Press the fault warning light", "Radio panel lights", "Only when a red annunciator light illuminates"]'::jsonb,
    'Correct answer: LH FIRE annunciator lights; LH FIRE EXT PUSH TO EXT lights on the instrument panel; Flashing fault warning light. Sources: Sys CAI Questions.pdf.',
    72
  ),
  (
    'sys-cai-073',
    'systems-cai-questions',
    '(T/F) A flame surveillance system that detects external engine fire is installed on each engine. The system uses three photocells that detect infrared radiation...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    73
  ),
  (
    'sys-cai-074',
    'systems-cai-questions',
    '(T/F) The left hand extinguishing agent may be transferred to the right engine if required...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    74
  ),
  (
    'sys-cai-075',
    'systems-cai-questions',
    'During an engine fire on the ground you inadvertently secure the battery and generators before you press the FIRE EXT PUSH TO EXT button. What will happen?',
    'The fire extinguishing system will still operate, but the light in the FIRE EXT PUSH TO EXT button will be; extinguished.',
    'multiple_choice',
    '["The fire extinguishing system will still operate, but the light in the FIRE EXT PUSH TO EXT button will be; extinguished.", "No buses will be deenergized", "What airspeed the aircraft will be at in ~10 seconds", "Oil pressure will be increased in the prop dome and blade angle will decrease"]'::jsonb,
    'Correct answer: The fire extinguishing system will still operate, but the light in the FIRE EXT PUSH TO EXT button will be; extinguished.. Sources: Sys CAI Questions.pdf.',
    75
  ),
  (
    'sys-cai-076',
    'systems-cai-questions',
    'Which prop system components drive the propeller toward feather pitch?',
    'Bladeshank counterweights; Feathering spring',
    'multiple_choice',
    '["Bladeshank counterweights; Feathering spring", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Bladeshank counterweights; Feathering spring. Sources: Sys CAI Questions.pdf.',
    76
  ),
  (
    'sys-cai-077',
    'systems-cai-questions',
    'The props are hydraulically controlled, _____ speed, full feathering, and reversible.',
    'Constant',
    'multiple_choice',
    '["Constant", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Constant. Sources: Sys CAI Questions.pdf.',
    77
  ),
  (
    'sys-cai-078',
    'systems-cai-questions',
    'While on short final for landing, the pilot advances the prop levers to the full forward position. Which of the following statements is correct?',
    'Oil pressure will be increased in the prop dome and blade angle will decrease',
    'multiple_choice',
    '["Oil pressure will be increased in the prop dome and blade angle will decrease", "No buses will be deenergized", "What airspeed the aircraft will be at in ~10 seconds", "A configuration error page on the RTu will display or the RTU displays will be blank"]'::jsonb,
    'Correct answer: Oil pressure will be increased in the prop dome and blade angle will decrease. Sources: Sys CAI Questions.pdf.',
    78
  ),
  (
    'sys-cai-079',
    'systems-cai-questions',
    'The full aft position on the prop levers is placarded FEATHER and positions the prop to _____ degrees of blade angle.',
    '87',
    'multiple_choice',
    '["87", "7", "1", "2"]'::jsonb,
    'Correct answer: 87. Sources: Sys CAI Questions.pdf.',
    79
  ),
  (
    'sys-cai-080',
    'systems-cai-questions',
    '(T/F) the PROP GOV TEST switch resets the overspeed governor to maintain RPM from 1900 to 2100 for test purposes...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    80
  ),
  (
    'sys-cai-081',
    'systems-cai-questions',
    'During flight the right prop RPM increases to 2332 RPM. This indicates a failure of which of the following?',
    'Primary governor; Overspeed governor',
    'multiple_choice',
    '["Primary governor; Overspeed governor", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Primary governor; Overspeed governor. Sources: Sys CAI Questions.pdf.',
    81
  ),
  (
    'sys-cai-082',
    'systems-cai-questions',
    'The normal operating range for the prop is from _____ to _____ RPM.',
    '1800; 2200',
    'multiple_choice',
    '["1800; 2200", "2200", "Advance to 2200 RPM; Remain at the current RPM", "7"]'::jsonb,
    'Correct answer: 1800; 2200. Sources: Sys CAI Questions.pdf.',
    82
  ),
  (
    'sys-cai-083',
    'systems-cai-questions',
    'The pneumatic section of the primary governor begins to act as a fuel topping governor when the propeller RPM exceeds _____.',
    '2332',
    'multiple_choice',
    '["2332", "7", "1", "2"]'::jsonb,
    'Correct answer: 2332. Sources: Sys CAI Questions.pdf.',
    83
  ),
  (
    'sys-cai-084',
    'systems-cai-questions',
    'Which condition is not a requirement for the autofeather system to feather an inoperative engine’s propeller?',
    'The prop levers full forward',
    'multiple_choice',
    '["The prop levers full forward", "Attempt to adjust prop RPM", "False; Only if a prop linkage fails", "The prop syn switch is moved to the OFF position"]'::jsonb,
    'Correct answer: The prop levers full forward. Sources: Sys CAI Questions.pdf.',
    84
  ),
  (
    'sys-cai-085',
    'systems-cai-questions',
    'The TEST position of the autofeather switch allows which of the following switches to be bypassed?',
    '90% N1',
    'multiple_choice',
    '["90% N1", "7", "1", "2"]'::jsonb,
    'Correct answer: 90% N1. Sources: Sys CAI Questions.pdf.',
    85
  ),
  (
    'sys-cai-086',
    'systems-cai-questions',
    'The _____ prop may not fully feather with the prop sync switch on.',
    'Right',
    'multiple_choice',
    '["Right", "Right squat switch", "Right main uplock switch", "3; 1"]'::jsonb,
    'Correct answer: Right. Sources: Sys CAI Questions.pdf.',
    86
  ),
  (
    'sys-cai-087',
    'systems-cai-questions',
    'The prop synchrophaser actuator will recenter when?',
    'The prop syn switch is moved to the OFF position',
    'multiple_choice',
    '["The prop syn switch is moved to the OFF position", "Left squat switch", "Right squat switch", "Bleed Air Valve switch"]'::jsonb,
    'Correct answer: The prop syn switch is moved to the OFF position. Sources: Sys CAI Questions.pdf.',
    87
  ),
  (
    'sys-cai-088',
    'systems-cai-questions',
    'While conducting a routine training flight the right prop suddenly advances to 2288 RPM. Your first action should be?',
    'Attempt to adjust prop RPM',
    'multiple_choice',
    '["Attempt to adjust prop RPM", "37,500 RPM", "The prop levers full forward", "False; Only if a prop linkage fails"]'::jsonb,
    'Correct answer: Attempt to adjust prop RPM. Sources: Sys CAI Questions.pdf.',
    88
  ),
  (
    'sys-cai-089',
    'systems-cai-questions',
    '(T/F) If the primary governor fails the prop will either feather or remain at the current RPM setting...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    89
  ),
  (
    'sys-cai-090',
    'systems-cai-questions',
    'If the prop linkage fails the prop will _____.',
    'Advance to 2200 RPM; Remain at the current RPM',
    'multiple_choice',
    '["Advance to 2200 RPM; Remain at the current RPM", "2200", "37,500 RPM", "1800; 2200"]'::jsonb,
    'Correct answer: Advance to 2200 RPM; Remain at the current RPM. Sources: Sys CAI Questions.pdf.',
    90
  ),
  (
    'sys-cai-091',
    'systems-cai-questions',
    'A prop linkage failure will result in the prop either remaining at the last RPM setting or advancing to _____ RPM',
    '2200',
    'multiple_choice',
    '["2200", "1800; 2200", "Advance to 2200 RPM; Remain at the current RPM", "7"]'::jsonb,
    'Correct answer: 2200. Sources: Sys CAI Questions.pdf.',
    91
  ),
  (
    'sys-cai-092',
    'systems-cai-questions',
    'The total fuel system capacity is _____ gallons, of which _____ gallons are usable.',
    '387.6; 384',
    'multiple_choice',
    '["387.6; 384", "4; 6", "7", "1"]'::jsonb,
    'Correct answer: 387.6; 384. Sources: Sys CAI Questions.pdf.',
    92
  ),
  (
    'sys-cai-093',
    'systems-cai-questions',
    'Which of the following fuel system components are not dual powered?',
    'Transfer pumps',
    'multiple_choice',
    '["Transfer pumps", "One of the boost pumps has failed", "3; 1", "15;1"]'::jsonb,
    'Correct answer: Transfer pumps. Sources: Sys CAI Questions.pdf.',
    93
  ),
  (
    'sys-cai-094',
    'systems-cai-questions',
    'Which of the following float switches will deenergize the transfer pump?',
    '51 gallon; 59 gallon',
    'multiple_choice',
    '["51 gallon; 59 gallon", "51; 54", "7", "1"]'::jsonb,
    'Correct answer: 51 gallon; 59 gallon. Sources: Sys CAI Questions.pdf.',
    94
  ),
  (
    'sys-cai-095',
    'systems-cai-questions',
    '(T/F) The transfer pump is located in the nacelle tank and transfers fuel from the center section tank to the nacelle tank?',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    95
  ),
  (
    'sys-cai-096',
    'systems-cai-questions',
    'Which of the following actions does not occur when the transfer pump switch is placed in the OVERRIDE position?',
    'The output rate of the pump is increased',
    'multiple_choice',
    '["The output rate of the pump is increased", "Oil pressure will be increased in the prop dome and blade angle will decrease", "3; 1", "15;1"]'::jsonb,
    'Correct answer: The output rate of the pump is increased. Sources: Sys CAI Questions.pdf.',
    96
  ),
  (
    'sys-cai-097',
    'systems-cai-questions',
    'The boost pumps provide a pressure of approximately _____ psi to the engine driven high pressure pump.',
    '30',
    'multiple_choice',
    '["30", "30 minutes", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°", "7"]'::jsonb,
    'Correct answer: 30. Sources: Sys CAI Questions.pdf.',
    97
  ),
  (
    'sys-cai-098',
    'systems-cai-questions',
    'How many fuel drains are on each wing?',
    '5',
    'multiple_choice',
    '["5", "5 o 7", "5; -11", "121.5 (VHF); 243.0 (UHF); 406.028 (MHz)"]'::jsonb,
    'Correct answer: 5. Sources: Sys CAI Questions.pdf.',
    98
  ),
  (
    'sys-cai-099',
    'systems-cai-questions',
    '(T/F) The purge valve opens to vent air and excess fuel any time the starter switch is placed in the IGNITION and START position...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    99
  ),
  (
    'sys-cai-100',
    'systems-cai-questions',
    'AVGAS is an emergency fuel and continuous use AVGAS is limited to _____ hours between overhaul.',
    '150',
    'multiple_choice',
    '["150", "7", "1", "2"]'::jsonb,
    'Correct answer: 150. Sources: Sys CAI Questions.pdf.',
    100
  ),
  (
    'sys-cai-101',
    'systems-cai-questions',
    'The crossfeed valve is located on the outboard valve of the _____ wheel well.',
    'Left',
    'multiple_choice',
    '["Left", "Left squat switch", "Left Line Select Key No.1", "Select the left Line Select Key No. 2"]'::jsonb,
    'Correct answer: Left. Sources: Sys CAI Questions.pdf.',
    101
  ),
  (
    'sys-cai-102',
    'systems-cai-questions',
    'While on a normal cross-country flight you suddenly get a flashing MASTER CAUTION light and a FUEL CROSSFEED annunciator light. Which of the following statements are true?',
    'One of the boost pumps has failed',
    'multiple_choice',
    '["One of the boost pumps has failed", "Abnormal generator paralleling exists; One of the current limiters has failed", "The electric elevator trim has failed", "Transfer pumps"]'::jsonb,
    'Correct answer: One of the boost pumps has failed. Sources: Sys CAI Questions.pdf.',
    102
  ),
  (
    'sys-cai-103',
    'systems-cai-questions',
    'A failed transfer pump will leave up to _____ gallons of fuel trapped in the center section tank.',
    '28',
    'multiple_choice',
    '["28", "A flight plan adjustment may be in order since you just lost 28 gallons of usable fuel", "7", "1"]'::jsonb,
    'Correct answer: 28. Sources: Sys CAI Questions.pdf.',
    103
  ),
  (
    'sys-cai-104',
    'systems-cai-questions',
    'In the middle of a 4 hour cross-country, a RH TRANSFER annunciator illuminates. Following the proper procedures you find 600 lbs of fuel in the right wing (total) and 300 lbs of fuel in the right nacelle tank. When you position the transfer pump switch to OVERRIDE, the light remains on. Which of the following is most correct?',
    'A flight plan adjustment may be in order since you just lost 28 gallons of usable fuel',
    'multiple_choice',
    '["A flight plan adjustment may be in order since you just lost 28 gallons of usable fuel", "28", "No buses will be deenergized", "From the ALT knob on the Flight Guidance Panel"]'::jsonb,
    'Correct answer: A flight plan adjustment may be in order since you just lost 28 gallons of usable fuel. Sources: Sys CAI Questions.pdf.',
    104
  ),
  (
    'sys-cai-105',
    'systems-cai-questions',
    '(T/F) To identify which boost pump has failed, after the crossfeed valve has opened, you should place the crossfeed switch in the OPEN position...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    105
  ),
  (
    'sys-cai-106',
    'systems-cai-questions',
    'After a boost pump failure, a rapid climbout using suction lift will cause a gradual power loss on the affected engine beginning at approximately _____ feet.',
    '13000',
    'multiple_choice',
    '["13000", "7", "1", "2"]'::jsonb,
    'Correct answer: 13000. Sources: Sys CAI Questions.pdf.',
    106
  ),
  (
    'sys-cai-107',
    'systems-cai-questions',
    'While on a cross country with no divert fields, the left boost pump fails and the crossfeed opens. After an hour of flying in this condition, a significant fuel imbalance begins to develop. Which of the following is the best course of action?',
    'Close the crossfeed valve and allow the engine on the high fuel side to suction lift',
    'multiple_choice',
    '["Close the crossfeed valve and allow the engine on the high fuel side to suction lift", "The fuel drain collector tank is full; The battery is on", "Safety valve", "Multi-engine training"]'::jsonb,
    'Correct answer: Close the crossfeed valve and allow the engine on the high fuel side to suction lift. Sources: Sys CAI Questions.pdf.',
    107
  ),
  (
    'sys-cai-108',
    'systems-cai-questions',
    'You may use suction lift for up to _____ hours before the engine-driven boost pump must be overhauled.',
    '10',
    'multiple_choice',
    '["10", "10; 99", "What airspeed the aircraft will be at in ~10 seconds", "7"]'::jsonb,
    'Correct answer: 10. Sources: Sys CAI Questions.pdf.',
    108
  ),
  (
    'sys-cai-109',
    'systems-cai-questions',
    'Which of the following flight controls is NOT a primary flight control?',
    'Wing flaps',
    'multiple_choice',
    '["Wing flaps", "FLAP; WING FLAP MOTOR", "Power levers above the 79% switches, gear up, approach flaps", "3; 1"]'::jsonb,
    'Correct answer: Wing flaps. Sources: Sys CAI Questions.pdf.',
    109
  ),
  (
    'sys-cai-110',
    'systems-cai-questions',
    'The primary flight controls are normally (in the training mission) _____ operated but can also be operated by electric servo motors in the AP/YD mode.',
    'Mechanically',
    'multiple_choice',
    '["Mechanically", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Mechanically. Sources: Sys CAI Questions.pdf.',
    110
  ),
  (
    'sys-cai-111',
    'systems-cai-questions',
    '(T/F) A Go Around button is located on both the pilot’s and the copilot’s yokes...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    111
  ),
  (
    'sys-cai-112',
    'systems-cai-questions',
    '(T/F) The rudder pedals are adjustable to an infinite number of positions to accommodate any size pilot...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    112
  ),
  (
    'sys-cai-113',
    'systems-cai-questions',
    'You steer the nosewheel with the _____.',
    'Rudder pedals',
    'multiple_choice',
    '["Rudder pedals", "Rudder", "3; 1", "15;1"]'::jsonb,
    'Correct answer: Rudder pedals. Sources: Sys CAI Questions.pdf.',
    113
  ),
  (
    'sys-cai-114',
    'systems-cai-questions',
    'Which of the following secondary controls are NOT installed on the T-44C?',
    'Spoilers',
    'multiple_choice',
    '["Spoilers", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Spoilers. Sources: Sys CAI Questions.pdf.',
    114
  ),
  (
    'sys-cai-115',
    'systems-cai-questions',
    '(T/F) On the T-44C, wing flaps are considered a secondary flight control...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    115
  ),
  (
    'sys-cai-116',
    'systems-cai-questions',
    'The elevator trim tab incorporates _____ action to increase the effective surface area thereby increasing the manual force required to deflect the elevator.',
    'Anti-servo',
    'multiple_choice',
    '["Anti-servo", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Anti-servo. Sources: Sys CAI Questions.pdf.',
    116
  ),
  (
    'sys-cai-117',
    'systems-cai-questions',
    'In the event that both electric trim switches are activated simultaneously which switch would take priority?',
    'Pilot’s',
    'multiple_choice',
    '["Pilot’s", "A drift angle pointer that shows the pilot the aircraft’s course across the ground.", "Pilot alternate static air", "Tests are automatic when the pilot turns the V/UHF Transceiver on"]'::jsonb,
    'Correct answer: Pilot’s. Sources: Sys CAI Questions.pdf.',
    117
  ),
  (
    'sys-cai-118',
    'systems-cai-questions',
    '(T/F) Aileron trim tabs are located on both ailerons to reduce the control pressure in the roll axis...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    118
  ),
  (
    'sys-cai-119',
    'systems-cai-questions',
    'The aileron trim tab is adjusted by the trim wheel on the control pedestal with the amount of deflection indicated in relative units. Full travel of the control wheel is equivalent to _____ degrees of up and down tab movement.',
    '15',
    'multiple_choice',
    '["15", "15;1", "7", "1"]'::jsonb,
    'Correct answer: 15. Sources: Sys CAI Questions.pdf.',
    119
  ),
  (
    'sys-cai-120',
    'systems-cai-questions',
    'With the left engine inoperative, which direction should the rudder trim control wheel be turned?',
    'Right',
    'multiple_choice',
    '["Right", "Right squat switch", "Right main uplock switch", "3; 1"]'::jsonb,
    'Correct answer: Right. Sources: Sys CAI Questions.pdf.',
    120
  ),
  (
    'sys-cai-121',
    'systems-cai-questions',
    'When the rudder trim control wheel is turned to the left which side of the rudder will the trim tab move to?',
    'Right',
    'multiple_choice',
    '["Right", "Right squat switch", "Right main uplock switch", "3; 1"]'::jsonb,
    'Correct answer: Right. Sources: Sys CAI Questions.pdf.',
    121
  ),
  (
    'sys-cai-122',
    'systems-cai-questions',
    'The APPROACH position on the flap handle is equivalent to _____ percent of flap travel.',
    '35',
    'multiple_choice',
    '["35", "7", "1", "2"]'::jsonb,
    'Correct answer: 35. Sources: Sys CAI Questions.pdf.',
    122
  ),
  (
    'sys-cai-123',
    'systems-cai-questions',
    'The DOWN position on the flap handle is equivalent to _____ degrees.',
    '43',
    'multiple_choice',
    '["43", "7", "1", "2"]'::jsonb,
    'Correct answer: 43. Sources: Sys CAI Questions.pdf.',
    123
  ),
  (
    'sys-cai-124',
    'systems-cai-questions',
    'Which of the following CBs, when tripped, will prevent flap actuation?',
    'FLAP; WING FLAP MOTOR',
    'multiple_choice',
    '["FLAP; WING FLAP MOTOR", "Wing flaps", "Deactivates the landing gear motor and prevents overtravel of the gear.", "3; 1"]'::jsonb,
    'Correct answer: FLAP; WING FLAP MOTOR. Sources: Sys CAI Questions.pdf.',
    124
  ),
  (
    'sys-cai-125',
    'systems-cai-questions',
    'The aircraft should never be towed with the _____ installed as serious steering linkage damage can result.',
    'Rudder',
    'multiple_choice',
    '["Rudder", "Rudder pedals", "3; 1", "15;1"]'::jsonb,
    'Correct answer: Rudder. Sources: Sys CAI Questions.pdf.',
    125
  ),
  (
    'sys-cai-126',
    'systems-cai-questions',
    'Which of the following items is NOT positively locked by the flight control lock?',
    'Wing flaps',
    'multiple_choice',
    '["Wing flaps", "FLAP; WING FLAP MOTOR", "Power levers above the 79% switches, gear up, approach flaps", "3; 1"]'::jsonb,
    'Correct answer: Wing flaps. Sources: Sys CAI Questions.pdf.',
    126
  ),
  (
    'sys-cai-127',
    'systems-cai-questions',
    'The landing gear system is retractable, tricycle type and _____ operated.',
    'Electrically',
    'multiple_choice',
    '["Electrically", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Electrically. Sources: Sys CAI Questions.pdf.',
    127
  ),
  (
    'sys-cai-128',
    'systems-cai-questions',
    'To prevent coasting and overtravel of the landing gear, the T-44C uses which of the following?',
    'Dynamic braking; Limit switches',
    'multiple_choice',
    '["Dynamic braking; Limit switches", "Activate the emergency braking system", "Power levers above the 79% switches, gear up, approach flaps", "3; 1"]'::jsonb,
    'Correct answer: Dynamic braking; Limit switches. Sources: Sys CAI Questions.pdf.',
    128
  ),
  (
    'sys-cai-129',
    'systems-cai-questions',
    'Which of the following situations will NOT illuminate the two red bulbs in the landing gear control switch?',
    'Power levers above the 79% switches, gear up, approach flaps',
    'multiple_choice',
    '["Power levers above the 79% switches, gear up, approach flaps", "The tests are automatic upon power up", "An error message or code appears on the identification screen after power up.", "Wing flaps"]'::jsonb,
    'Correct answer: Power levers above the 79% switches, gear up, approach flaps. Sources: Sys CAI Questions.pdf.',
    129
  ),
  (
    'sys-cai-130',
    'systems-cai-questions',
    'Normal landing gear extension time is _____ to _____ seconds.',
    '4; 6',
    'multiple_choice',
    '["4; 6", "4", "387.6; 384", "Select the ENT key, then the 4 key, followed by the ENT key"]'::jsonb,
    'Correct answer: 4; 6. Sources: Sys CAI Questions.pdf.',
    130
  ),
  (
    'sys-cai-131',
    'systems-cai-questions',
    'Under which of the following conditions will the red WHEELS UP light and the light in the gear handle illuminate simultaneously?',
    'Both power levers below the 79% N1 switch with the gear up; Flaps extended beyond the approach position with the gear up',
    'multiple_choice',
    '["Both power levers below the 79% N1 switch with the gear up; Flaps extended beyond the approach position with the gear up", "Power levers above the 79% switches, gear up, approach flaps", "The tests are automatic upon power up", "The prop syn switch is moved to the OFF position"]'::jsonb,
    'Correct answer: Both power levers below the 79% N1 switch with the gear up; Flaps extended beyond the approach position with the gear up. Sources: Sys CAI Questions.pdf.',
    131
  ),
  (
    'sys-cai-132',
    'systems-cai-questions',
    '(T/F) With the flaps up in flight, the WHEELS UP light on the glareshield can be extinguished by pressing the WARN HORN SILENCE button on the copilot subpanel...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    132
  ),
  (
    'sys-cai-133',
    'systems-cai-questions',
    'Which of the following switches prevents the landing gear from being retracted on the ground?',
    'Right squat switch',
    'multiple_choice',
    '["Right squat switch", "Left squat switch", "Right main uplock switch", "Right"]'::jsonb,
    'Correct answer: Right squat switch. Sources: Sys CAI Questions.pdf.',
    133
  ),
  (
    'sys-cai-134',
    'systems-cai-questions',
    'Which switch opens the ambient air solenoids in flight and allows the cabin to pressurize?',
    'Left squat switch',
    'multiple_choice',
    '["Left squat switch", "Right squat switch", "Left", "Bleed Air Valve switch"]'::jsonb,
    'Correct answer: Left squat switch. Sources: Sys CAI Questions.pdf.',
    134
  ),
  (
    'sys-cai-135',
    'systems-cai-questions',
    'If the PROP SYNC annunciator light illuminates when the prop sync switch is placed to the ON position, which landing gear switch is OPEN?',
    'Right main uplock switch',
    'multiple_choice',
    '["Right main uplock switch", "Right squat switch", "Right", "Left squat switch"]'::jsonb,
    'Correct answer: Right main uplock switch. Sources: Sys CAI Questions.pdf.',
    135
  ),
  (
    'sys-cai-136',
    'systems-cai-questions',
    '(T/F) While holding the electric heater switch in the GRD MAX position, the generator load remains the same as the generator load with the switch in the NORM position. This is an indication of the left main gear in the up position...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    136
  ),
  (
    'sys-cai-137',
    'systems-cai-questions',
    'The landing gear up limit switch does which of the following functions?',
    'Deactivates the g-meter when the landing gear is extended',
    'multiple_choice',
    '["Deactivates the g-meter when the landing gear is extended", "Deactivates the landing gear motor and prevents overtravel of the gear.", "Power levers above the 79% switches, gear up, approach flaps", "3; 1"]'::jsonb,
    'Correct answer: Deactivates the g-meter when the landing gear is extended. Sources: Sys CAI Questions.pdf.',
    137
  ),
  (
    'sys-cai-138',
    'systems-cai-questions',
    'The landing gear down limit switch does which of the following functions?',
    'Deactivates the landing gear motor and prevents overtravel of the gear.',
    'multiple_choice',
    '["Deactivates the landing gear motor and prevents overtravel of the gear.", "Deactivates the g-meter when the landing gear is extended", "FLAP; WING FLAP MOTOR", "Power levers above the 79% switches, gear up, approach flaps"]'::jsonb,
    'Correct answer: Deactivates the landing gear motor and prevents overtravel of the gear.. Sources: Sys CAI Questions.pdf.',
    138
  ),
  (
    'sys-cai-139',
    'systems-cai-questions',
    'The recommended airspeed for manually extending the landing gear is _____ KIAS.',
    '120',
    'multiple_choice',
    '["120", "7", "1", "2"]'::jsonb,
    'Correct answer: 120. Sources: Sys CAI Questions.pdf.',
    139
  ),
  (
    'sys-cai-140',
    'systems-cai-questions',
    '(T/F) After takeoff on a long cross-country, a failure of the electric motor leaves the landing gear down and locked. Under these circumstances manual retraction of the landing gear is possible...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    140
  ),
  (
    'sys-cai-141',
    'systems-cai-questions',
    '(T/F) With a loss of brakes while attempting to taxi the pilot should activate the emergency air brake system to bring the aircraft to a stop...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    141
  ),
  (
    'sys-cai-142',
    'systems-cai-questions',
    'Which of the following steps is NOT a proper procedure to be performed in the event of a wheel brake failure?',
    'Activate the emergency braking system',
    'multiple_choice',
    '["Activate the emergency braking system", "Dynamic braking; Limit switches", "The oil system capacity is 20 qts", "3; 1"]'::jsonb,
    'Correct answer: Activate the emergency braking system. Sources: Sys CAI Questions.pdf.',
    142
  ),
  (
    'sys-cai-143',
    'systems-cai-questions',
    'The amount of nose wheel steering available by using the rudder pedals only (no brakes) is _____ deg left and _____ deg right.',
    '12; 14',
    'multiple_choice',
    '["12; 14", "14", "7", "1"]'::jsonb,
    'Correct answer: 12; 14. Sources: Sys CAI Questions.pdf.',
    143
  ),
  (
    'sys-cai-144',
    'systems-cai-questions',
    '(T/F) While in flight, pressing the rudder pedals will move the nose wheel slightly within the wheel well...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    144
  ),
  (
    'sys-cai-145',
    'systems-cai-questions',
    'The pressurization control system controls only the _____ of air from the pressure vessel to achieve a pressure differential.',
    'Outflow',
    'multiple_choice',
    '["Outflow", "Outflow valve; Safety valve", "3; 1", "15;1"]'::jsonb,
    'Correct answer: Outflow. Sources: Sys CAI Questions.pdf.',
    145
  ),
  (
    'sys-cai-146',
    'systems-cai-questions',
    'Air used to pressure the main cabin is taken from which of the following areas?',
    'Bleed air from the compressor section and ambient air',
    'multiple_choice',
    '["Bleed air from the compressor section and ambient air", "Bleed Air Valve switch", "Pilot alternate static air", "When an ILS/DME is from a co-located VOR"]'::jsonb,
    'Correct answer: Bleed air from the compressor section and ambient air. Sources: Sys CAI Questions.pdf.',
    146
  ),
  (
    'sys-cai-147',
    'systems-cai-questions',
    'Which of the following components contain a preadjusted valve to ensure that the cabin pressure differential does not exceed 4.9 psi?',
    'Safety valve',
    'multiple_choice',
    '["Safety valve", "Outflow valve; Safety valve", "Bleed Air Valve switch", "Close the crossfeed valve and allow the engine on the high fuel side to suction lift"]'::jsonb,
    'Correct answer: Safety valve. Sources: Sys CAI Questions.pdf.',
    147
  ),
  (
    'sys-cai-148',
    'systems-cai-questions',
    'The rate knob on the cabin pressure controller allows the operator to control the cabin rate of climb from _____ fpm to _____ fpm.',
    '50; 2000',
    'multiple_choice',
    '["50; 2000", "50’ 2.9”", "The battery has a charge that is less than 50%", "7"]'::jsonb,
    'Correct answer: 50; 2000. Sources: Sys CAI Questions.pdf.',
    148
  ),
  (
    'sys-cai-149',
    'systems-cai-questions',
    'Which of the following components incorporate a negative relief valve to ensure that the cabin pressure differential remains positive?',
    'Outflow valve; Safety valve',
    'multiple_choice',
    '["Outflow valve; Safety valve", "Safety valve", "Outflow", "Bleed Air Valve switch"]'::jsonb,
    'Correct answer: Outflow valve; Safety valve. Sources: Sys CAI Questions.pdf.',
    149
  ),
  (
    'sys-cai-150',
    'systems-cai-questions',
    '(T/F) Moving the cabin pressure controller switch to the DUMP position will open the safety valve and completely relieve all cabin pressure...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    150
  ),
  (
    'sys-cai-151',
    'systems-cai-questions',
    'Prior to takeoff, with both engines running, the safety valve is in the _____ position, and the outflow valve is in the _____ position.',
    'Open; closed',
    'multiple_choice',
    '["Open; closed", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Open; closed. Sources: Sys CAI Questions.pdf.',
    151
  ),
  (
    'sys-cai-152',
    'systems-cai-questions',
    'To avoid excessive pressure bump after takeoff, the _____ Landing Gear Squat Switch opens to remove electrical power from the Preset and Safety Valve Solenoid actuates a time delay relay.',
    'Left',
    'multiple_choice',
    '["Left", "Left squat switch", "Left Line Select Key No.1", "Select the left Line Select Key No. 2"]'::jsonb,
    'Correct answer: Left. Sources: Sys CAI Questions.pdf.',
    152
  ),
  (
    'sys-cai-153',
    'systems-cai-questions',
    'How many heating elements are activated in flight with the Electric Heat Switch in the NORM position?',
    '4',
    'multiple_choice',
    '["4", "4; 6", "Select the ENT key, then the 4 key, followed by the ENT key", "7"]'::jsonb,
    'Correct answer: 4. Sources: Sys CAI Questions.pdf.',
    153
  ),
  (
    'sys-cai-154',
    'systems-cai-questions',
    'The switch that actuates a solenoid in the flow control unit of the engine to bring warm compressed air to the cabin is?',
    'Bleed Air Valve switch',
    'multiple_choice',
    '["Bleed Air Valve switch", "Bleed air from the compressor section and ambient air", "Safety valve", "Left squat switch"]'::jsonb,
    'Correct answer: Bleed Air Valve switch. Sources: Sys CAI Questions.pdf.',
    154
  ),
  (
    'sys-cai-155',
    'systems-cai-questions',
    '(T/F) With the Mode Selector switch in the AUTO position, moving the MANUAL TEMP INCR/DECR switch will have no effect on the cabin temp...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    155
  ),
  (
    'sys-cai-156',
    'systems-cai-questions',
    'On a very cold day, maximum heating while on the ground may be obtained by positioning the electric heat switch in which of the following positions?',
    'GRD MAX',
    'multiple_choice',
    '["GRD MAX", "Max allowable power", "3; 1", "15;1"]'::jsonb,
    'Correct answer: GRD MAX. Sources: Sys CAI Questions.pdf.',
    156
  ),
  (
    'sys-cai-157',
    'systems-cai-questions',
    'While operating on a cold winter morning with the electric heat on, your aircraft encounters icing conditions. Which of the following items, when turned on, will secure the electric heater?',
    'Windshield heat',
    'multiple_choice',
    '["Windshield heat", "Windshield heat; Windshield wipers", "3; 1", "15;1"]'::jsonb,
    'Correct answer: Windshield heat. Sources: Sys CAI Questions.pdf.',
    157
  ),
  (
    'sys-cai-158',
    'systems-cai-questions',
    '(T/F) To prevent electrical system overload from occurring, the Electric Heater will be locked out if either the windshield heat, prop deice, and engine lip boot heat are operated simultaneously with the electric heater...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    158
  ),
  (
    'sys-cai-159',
    'systems-cai-questions',
    'The oxygen supply cylinder is located behind the aft pressure bulkhead and has a maximum capacity of _____ cubic feet.',
    '49',
    'multiple_choice',
    '["49", "7", "1", "2"]'::jsonb,
    'Correct answer: 49. Sources: Sys CAI Questions.pdf.',
    159
  ),
  (
    'sys-cai-160',
    'systems-cai-questions',
    'When not in use the diluter demand regulator masks should be stowed with the regulator lever in which of the following positions?',
    '100%',
    'multiple_choice',
    '["100%", "7", "1", "2"]'::jsonb,
    'Correct answer: 100%. Sources: Sys CAI Questions.pdf.',
    160
  ),
  (
    'sys-cai-161',
    'systems-cai-questions',
    'When the windshield heat is activated a controller will maintain a windshield surface temperature of _____°F.',
    '95',
    'multiple_choice',
    '["95", "7", "1", "2"]'::jsonb,
    'Correct answer: 95. Sources: Sys CAI Questions.pdf.',
    161
  ),
  (
    'sys-cai-162',
    'systems-cai-questions',
    'Which of the following indications will you notice on the engine instruments when the ice vanes are extended in flight?',
    'Decrease in torque, increase in ITT',
    'multiple_choice',
    '["Decrease in torque, increase in ITT", "Oil pressure will be increased in the prop dome and blade angle will decrease", "3; 1", "15;1"]'::jsonb,
    'Correct answer: Decrease in torque, increase in ITT. Sources: Sys CAI Questions.pdf.',
    162
  ),
  (
    'sys-cai-163',
    'systems-cai-questions',
    'During the propeller deice ground test, you notice during the third cycle that the amperage is 6 amps. Assuming that the first cycle powered the RH prop outboard segments, which of the following statements is correct?',
    'Two outboard segments on the LH prop are inoperative',
    'multiple_choice',
    '["Two outboard segments on the LH prop are inoperative", "Attempt to adjust prop RPM", "The prop levers full forward", "An ID is enunciated on the RTU"]'::jsonb,
    'Correct answer: Two outboard segments on the LH prop are inoperative. Sources: Sys CAI Questions.pdf.',
    163
  ),
  (
    'sys-cai-164',
    'systems-cai-questions',
    'Which of the following items when activated will NOT cause the standby compass to display invalid magnetic headings?',
    'Propeller deice',
    'multiple_choice',
    '["Propeller deice", "Propeller pitch", "3; 1", "15;1"]'::jsonb,
    'Correct answer: Propeller deice. Sources: Sys CAI Questions.pdf.',
    164
  ),
  (
    'sys-cai-165',
    'systems-cai-questions',
    '(T/F) The windshield anti-ice heat must be secured in order for the standby wet compass to provide accurate heading information...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    165
  ),
  (
    'sys-cai-166',
    'systems-cai-questions',
    'With the left engine failed in icing conditions, the pneumatic system will _____.',
    'Work normally',
    'multiple_choice',
    '["Work normally", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Work normally. Sources: Sys CAI Questions.pdf.',
    166
  ),
  (
    'sys-cai-167',
    'systems-cai-questions',
    'The ESIS has an _____ that connects to the aircraft Pitot-Static System and provides baro corrected altitude, airspeed, mach number, and vertical speed information.',
    'Internal data computer',
    'multiple_choice',
    '["Internal data computer", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Internal data computer. Sources: Sys CAI Questions.pdf.',
    167
  ),
  (
    'sys-cai-168',
    'systems-cai-questions',
    'What provides static air to the air data computer if the primary static ports become blocked?',
    'Pilot alternate static air',
    'multiple_choice',
    '["Pilot alternate static air", "Pilot’s", "Bleed Air Valve switch", "Bleed air from the compressor section and ambient air"]'::jsonb,
    'Correct answer: Pilot alternate static air. Sources: Sys CAI Questions.pdf.',
    168
  ),
  (
    'sys-cai-169',
    'systems-cai-questions',
    'What does the trend vector show on the ASI?',
    'What airspeed the aircraft will be at in ~10 seconds',
    'multiple_choice',
    '["What airspeed the aircraft will be at in ~10 seconds", "No buses will be deenergized", "Oil pressure will be increased in the prop dome and blade angle will decrease", "A configuration error page on the RTu will display or the RTU displays will be blank"]'::jsonb,
    'Correct answer: What airspeed the aircraft will be at in ~10 seconds. Sources: Sys CAI Questions.pdf.',
    169
  ),
  (
    'sys-cai-170',
    'systems-cai-questions',
    '(T/F) the airspeed tape auto adjusts and shows the V /M airspeed for the current altitude the MO MO aircraft is at...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    170
  ),
  (
    'sys-cai-171',
    'systems-cai-questions',
    'The airspeed tape has 4 fixed airspeed references that do not change. From the list below, select two fo those airspeeds...',
    'Vfe Dn; Vfe App',
    'multiple_choice',
    '["Vfe Dn; Vfe App", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Vfe Dn; Vfe App. Sources: Sys CAI Questions.pdf.',
    171
  ),
  (
    'sys-cai-172',
    'systems-cai-questions',
    'What is the significance of the bar under the triangle on top of the attitude indicator as marked by the yellow arrow?',
    'It is a slip/skid indicator that has replaced the conventional “ball” in an inclinometer',
    'multiple_choice',
    '["It is a slip/skid indicator that has replaced the conventional “ball” in an inclinometer", "The battery has a charge that is less than 50%", "Yaw Damper has been turned on.", "One of the boost pumps has failed"]'::jsonb,
    'Correct answer: It is a slip/skid indicator that has replaced the conventional “ball” in an inclinometer. Sources: Sys CAI Questions.pdf.',
    172
  ),
  (
    'sys-cai-173',
    'systems-cai-questions',
    'What occurs when the attitude indicator exceeds +30° nose up or -20° nose down?',
    'Excessive pitch chevrons will appear on the attitude indicator',
    'multiple_choice',
    '["Excessive pitch chevrons will appear on the attitude indicator", "A configuration error page on the RTu will display or the RTU displays will be blank", "Propeller pitch", "The starter will energize"]'::jsonb,
    'Correct answer: Excessive pitch chevrons will appear on the attitude indicator. Sources: Sys CAI Questions.pdf.',
    173
  ),
  (
    'sys-cai-174',
    'systems-cai-questions',
    'When does the declutter function occur on the ADI?',
    'When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°',
    'multiple_choice',
    '["When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°", "20", "30", "30 minutes"]'::jsonb,
    'Correct answer: When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°. Sources: Sys CAI Questions.pdf.',
    174
  ),
  (
    'sys-cai-175',
    'systems-cai-questions',
    'How does the pilot change the altitude assignment in the pre-select altitude window?',
    'From the ALT knob on the Flight Guidance Panel',
    'multiple_choice',
    '["From the ALT knob on the Flight Guidance Panel", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN", "Radio panel lights", "An ID is enunciated on the RTU"]'::jsonb,
    'Correct answer: From the ALT knob on the Flight Guidance Panel. Sources: Sys CAI Questions.pdf.',
    175
  ),
  (
    'sys-cai-176',
    'systems-cai-questions',
    'The pilot notices a yellow line under the altimeter setting on the pilot’s PFD. What does this yellow line indicate?',
    'The pilot and co-pilot’s altimeter settings are different by more than .02 inHg on each respective PFD',
    'multiple_choice',
    '["The pilot and co-pilot’s altimeter settings are different by more than .02 inHg on each respective PFD", "Pilot’s", "By selecting TEST on the Radar menu", "Tests are automatic when the pilot turns the V/UHF Transceiver on"]'::jsonb,
    'Correct answer: The pilot and co-pilot’s altimeter settings are different by more than .02 inHg on each respective PFD. Sources: Sys CAI Questions.pdf.',
    176
  ),
  (
    'sys-cai-177',
    'systems-cai-questions',
    'When does radio altitude start to come into view on the ADI?',
    '2500 ft AGL',
    'multiple_choice',
    '["2500 ft AGL", "7", "1", "2"]'::jsonb,
    'Correct answer: 2500 ft AGL. Sources: Sys CAI Questions.pdf.',
    177
  ),
  (
    'sys-cai-178',
    'systems-cai-questions',
    'At what altitude does the brown scale, indicating the ground, come into view on the altimeter tape?',
    '270’',
    'multiple_choice',
    '["270’", "7", "1", "2"]'::jsonb,
    'Correct answer: 270’. Sources: Sys CAI Questions.pdf.',
    178
  ),
  (
    'sys-cai-179',
    'systems-cai-questions',
    'What does the blue bar indicate on the altimeter tape?',
    'Decision height; Minimum descent altitude',
    'multiple_choice',
    '["Decision height; Minimum descent altitude", "Sets the FD command bars to the current aircraft altitude", "3; 1", "15;1"]'::jsonb,
    'Correct answer: Decision height; Minimum descent altitude. Sources: Sys CAI Questions.pdf.',
    179
  ),
  (
    'sys-cai-180',
    'systems-cai-questions',
    'What does the green circle represent on the HSI?',
    'A drift angle pointer that shows the pilot the aircraft’s course across the ground.',
    'multiple_choice',
    '["A drift angle pointer that shows the pilot the aircraft’s course across the ground.", "Pilot’s", "Pilot alternate static air", "The battery has a charge that is less than 50%"]'::jsonb,
    'Correct answer: A drift angle pointer that shows the pilot the aircraft’s course across the ground.. Sources: Sys CAI Questions.pdf.',
    180
  ),
  (
    'sys-cai-181',
    'systems-cai-questions',
    'How does the pilot test the Weather Radar?',
    'By selecting TEST on the Radar menu',
    'multiple_choice',
    '["By selecting TEST on the Radar menu", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN", "By selecting the adjacent Line Select Key twice", "An ID is enunciated on the RTU"]'::jsonb,
    'Correct answer: By selecting TEST on the Radar menu. Sources: Sys CAI Questions.pdf.',
    181
  ),
  (
    'sys-cai-182',
    'systems-cai-questions',
    'How does the pilot bring up the Radar menu?',
    'By selecting the RADAR key on the DCP; By selecting the right LSK 2 key labeled RADAR on the PFD',
    'multiple_choice',
    '["By selecting the RADAR key on the DCP; By selecting the right LSK 2 key labeled RADAR on the PFD", "By selecting TEST on the Radar menu", "By selecting the adjacent Line Select Key twice", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN"]'::jsonb,
    'Correct answer: By selecting the RADAR key on the DCP; By selecting the right LSK 2 key labeled RADAR on the PFD. Sources: Sys CAI Questions.pdf.',
    182
  ),
  (
    'sys-cai-183',
    'systems-cai-questions',
    'What happens to the Weather Radar 60 seconds after the aircraft has landed if it was on and transmitting in flight?',
    'Automatically goes to STBY',
    'multiple_choice',
    '["Automatically goes to STBY", "The autopilot disconnects; The FD goes to wings level and 7° nose up", "3; 1", "15;1"]'::jsonb,
    'Correct answer: Automatically goes to STBY. Sources: Sys CAI Questions.pdf.',
    183
  ),
  (
    'sys-cai-184',
    'systems-cai-questions',
    'What color on the Weather Radar display represents the most precipitation?',
    'Magenta',
    'multiple_choice',
    '["Magenta", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Magenta. Sources: Sys CAI Questions.pdf.',
    184
  ),
  (
    'sys-cai-185',
    'systems-cai-questions',
    'What color on the Weather Radar display represents the least amount of precipitation?',
    'Green',
    'multiple_choice',
    '["Green", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Green. Sources: Sys CAI Questions.pdf.',
    185
  ),
  (
    'sys-cai-186',
    'systems-cai-questions',
    'What is the minimum time the ESIS will operate with 50% charge?',
    '30 minutes',
    'multiple_choice',
    '["30 minutes", "30", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°", "7"]'::jsonb,
    'Correct answer: 30 minutes. Sources: Sys CAI Questions.pdf.',
    186
  ),
  (
    'sys-cai-187',
    'systems-cai-questions',
    'What NAV source is the ESIS configured to receive NAV information from when selected from the submenu?',
    'NAV1',
    'multiple_choice',
    '["NAV1", "The NAV1 Main Display Page on the RTU", "The Preset Page which is accessed from the NAV1 Main Display Page", "It is automatic when an ILS frequency is tuned into the NAV1 receiver"]'::jsonb,
    'Correct answer: NAV1. Sources: Sys CAI Questions.pdf.',
    187
  ),
  (
    'sys-cai-188',
    'systems-cai-questions',
    'How does the pilot bring up the CDI and glide slope indicator on the ESIS?',
    'It is automatic when an ILS frequency is tuned into the NAV1 receiver',
    'multiple_choice',
    '["It is automatic when an ILS frequency is tuned into the NAV1 receiver", "NAV1", "The tests are automatic upon power up", "The NAV1 Main Display Page on the RTU"]'::jsonb,
    'Correct answer: It is automatic when an ILS frequency is tuned into the NAV1 receiver. Sources: Sys CAI Questions.pdf.',
    188
  ),
  (
    'sys-cai-189',
    'systems-cai-questions',
    'Select the functions of the adjustment knob on the ESIS when the Menu page is not displayed.',
    'When turned it adjusts the barometric pressure setting; When pushed it sets standard barometric setting',
    'multiple_choice',
    '["When turned it adjusts the barometric pressure setting; When pushed it sets standard barometric setting", "Yaw Damper has been turned on.", "Sets the FD command bars to the current aircraft altitude", "It is automatic when an ILS frequency is tuned into the NAV1 receiver"]'::jsonb,
    'Correct answer: When turned it adjusts the barometric pressure setting; When pushed it sets standard barometric setting. Sources: Sys CAI Questions.pdf.',
    189
  ),
  (
    'sys-cai-190',
    'systems-cai-questions',
    'Select all the functions of the adjustment knob on the ESIS after the menu button has been selected.',
    'The knob is pushed to select a menu item; The knob is turned to scroll through the menu items',
    'multiple_choice',
    '["The knob is pushed to select a menu item; The knob is turned to scroll through the menu items", "Select the MAN key", "Left Line Select Key No.1", "Yaw Damper has been turned on."]'::jsonb,
    'Correct answer: The knob is pushed to select a menu item; The knob is turned to scroll through the menu items. Sources: Sys CAI Questions.pdf.',
    190
  ),
  (
    'sys-cai-191',
    'systems-cai-questions',
    '(T/F) For flight, the proper position for the ESIS ON/ARMED/OFF switch is OFF until an electrical problem is experienced, at which time the pilot can select the ON/ARM position...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    191
  ),
  (
    'sys-cai-192',
    'systems-cai-questions',
    'How is the battery source tested on the ESIS?',
    'By selecting the ON/ARMED/OFF switch to TEST and ensuring the AUX TEST light illuminates for 5; seconds or more.',
    'multiple_choice',
    '["By selecting the ON/ARMED/OFF switch to TEST and ensuring the AUX TEST light illuminates for 5; seconds or more.", "By selecting TEST on the Radar menu", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN", "Only when a red annunciator light illuminates"]'::jsonb,
    'Correct answer: By selecting the ON/ARMED/OFF switch to TEST and ensuring the AUX TEST light illuminates for 5; seconds or more.. Sources: Sys CAI Questions.pdf.',
    192
  ),
  (
    'sys-cai-193',
    'systems-cai-questions',
    'The AUX BATT switch is moved to the TEST position and AUX TEST light illuminates for 2 seconds. What does this indicate?',
    'The battery has a charge that is less than 50%',
    'multiple_choice',
    '["The battery has a charge that is less than 50%", "It is a slip/skid indicator that has replaced the conventional “ball” in an inclinometer", "50’ 2.9”", "50; 2000"]'::jsonb,
    'Correct answer: The battery has a charge that is less than 50%. Sources: Sys CAI Questions.pdf.',
    193
  ),
  (
    'sys-cai-194',
    'systems-cai-questions',
    'How is the actual ESIS system tested?',
    'The tests are automatic upon power up',
    'multiple_choice',
    '["The tests are automatic upon power up", "Power levers above the 79% switches, gear up, approach flaps", "Tests are automatic when the pilot turns the V/UHF Transceiver on", "An error message or code appears on the identification screen after power up."]'::jsonb,
    'Correct answer: The tests are automatic upon power up. Sources: Sys CAI Questions.pdf.',
    194
  ),
  (
    'sys-cai-195',
    'systems-cai-questions',
    'How does the pilot know when the ESIS failed a test?',
    'An error message or code appears on the identification screen after power up.',
    'multiple_choice',
    '["An error message or code appears on the identification screen after power up.", "The tests are automatic upon power up", "Power levers above the 79% switches, gear up, approach flaps", "A configuration error page on the RTu will display or the RTU displays will be blank"]'::jsonb,
    'Correct answer: An error message or code appears on the identification screen after power up.. Sources: Sys CAI Questions.pdf.',
    195
  ),
  (
    'sys-cai-196',
    'systems-cai-questions',
    '(T/F) It is important that the aircraft is not moved while the ALIGNING countdown timer is displayed and counting down...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    196
  ),
  (
    'sys-cai-197',
    'systems-cai-questions',
    'What would a pilot see if the airspeed portion of the ESIS failed?',
    'Depending on what has failed on the airspeed tape:; A red X over a blanked out airspeed tape and window; ii. A red boxed IAS over the airspeed display',
    'multiple_choice',
    '["Depending on what has failed on the airspeed tape:; A red X over a blanked out airspeed tape and window; ii. A red boxed IAS over the airspeed display", "Yaw Damper has been turned on.", "One of the boost pumps has failed", "The NAV1 Main Display Page on the RTU"]'::jsonb,
    'Correct answer: Depending on what has failed on the airspeed tape:; A red X over a blanked out airspeed tape and window; ii. A red boxed IAS over the airspeed display. Sources: Sys CAI Questions.pdf.',
    197
  ),
  (
    'sys-cai-198',
    'systems-cai-questions',
    'How must the pilot react to this warning on the ESIS?',
    'The pilot needs to recycle the power to the ESIS in the air, but only if in straight and level, un-accelerated; flight',
    'multiple_choice',
    '["The pilot needs to recycle the power to the ESIS in the air, but only if in straight and level, un-accelerated; flight", "Pilot alternate static air", "False; Only if a prop linkage fails", "Pilot’s"]'::jsonb,
    'Correct answer: The pilot needs to recycle the power to the ESIS in the air, but only if in straight and level, un-accelerated; flight. Sources: Sys CAI Questions.pdf.',
    198
  ),
  (
    'sys-cai-199',
    'systems-cai-questions',
    '(T/F) The needle on the turn and slip indicator is called an inclinometer...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    199
  ),
  (
    'sys-cai-200',
    'systems-cai-questions',
    '(T/F) The standby compass is used for emergencies only...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    200
  ),
  (
    'sys-cai-201',
    'systems-cai-questions',
    'What items need to be turned off to ensure accurate reading from the magnetic compass?',
    'Windshield heat; Windshield wipers',
    'multiple_choice',
    '["Windshield heat; Windshield wipers", "Windshield heat", "3; 1", "15;1"]'::jsonb,
    'Correct answer: Windshield heat; Windshield wipers. Sources: Sys CAI Questions.pdf.',
    201
  ),
  (
    'sys-cai-202',
    'systems-cai-questions',
    'Select the correct statement(s).',
    'The Autopilot System allows automatic control of the aircraft through two axes of the aircraft; The Autopilot also includes automatic electric trim',
    'multiple_choice',
    '["The Autopilot System allows automatic control of the aircraft through two axes of the aircraft; The Autopilot also includes automatic electric trim", "The electric elevator trim has failed", "Generator control", "Starter control unit"]'::jsonb,
    'Correct answer: The Autopilot System allows automatic control of the aircraft through two axes of the aircraft; The Autopilot also includes automatic electric trim. Sources: Sys CAI Questions.pdf.',
    202
  ),
  (
    'sys-cai-203',
    'systems-cai-questions',
    'How does the pilot know that an IDENT transmission is being sent from the aircraft’s transponder?',
    'An ID is enunciated on the RTU',
    'multiple_choice',
    '["An ID is enunciated on the RTU", "The NAV1 Main Display Page on the RTU", "A configuration error page on the RTu will display or the RTU displays will be blank", "Yaw Damper has been turned on."]'::jsonb,
    'Correct answer: An ID is enunciated on the RTU. Sources: Sys CAI Questions.pdf.',
    203
  ),
  (
    'sys-cai-204',
    'systems-cai-questions',
    'When would a pilot utilize the DME Hold function on the RTU?',
    'When an ILS/DME is from a co-located VOR',
    'multiple_choice',
    '["When an ILS/DME is from a co-located VOR", "From the ALT knob on the Flight Guidance Panel", "Prevent two generators from operating in parallel", "Bleed air from the compressor section and ambient air"]'::jsonb,
    'Correct answer: When an ILS/DME is from a co-located VOR. Sources: Sys CAI Questions.pdf.',
    204
  ),
  (
    'sys-cai-205',
    'systems-cai-questions',
    '(T/F) The NAV ½ Function Key on the RTU selects both COMM2 and NAV2 for tuning...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    205
  ),
  (
    'sys-cai-206',
    'systems-cai-questions',
    '(T/F) in order to change a frequency in the RTU the frequency must be in a tune window...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    206
  ),
  (
    'sys-cai-207',
    'systems-cai-questions',
    'From the Top Level Page of the RTU, how is each subcomponent Main Display Page displayed?',
    'By selecting the adjacent Line Select Key twice',
    'multiple_choice',
    '["By selecting the adjacent Line Select Key twice", "Left Line Select Key No.1", "Select the left Line Select Key No. 2", "Select the ENT key, then the 4 key, followed by the ENT key"]'::jsonb,
    'Correct answer: By selecting the adjacent Line Select Key twice. Sources: Sys CAI Questions.pdf.',
    207
  ),
  (
    'sys-cai-208',
    'systems-cai-questions',
    'To select the active communication frequency in use on the RTU, what key must be selected?',
    'Left Line Select Key No.1',
    'multiple_choice',
    '["Left Line Select Key No.1", "Select the left Line Select Key No. 2", "By selecting the adjacent Line Select Key twice", "Select the MAN key"]'::jsonb,
    'Correct answer: Left Line Select Key No.1. Sources: Sys CAI Questions.pdf.',
    208
  ),
  (
    'sys-cai-209',
    'systems-cai-questions',
    'How many preset communication frequencies can the COMM1 radio hold?',
    '20',
    'multiple_choice',
    '["20", "The oil system capacity is 20 qts", "When pitch exceeds -20°; When pitch exceeds +30°; When roll exceeds 65°", "7"]'::jsonb,
    'Correct answer: 20. Sources: Sys CAI Questions.pdf.',
    209
  ),
  (
    'sys-cai-210',
    'systems-cai-questions',
    'How can the pilot use preset frequencies stored in the RTU’s COm memory?',
    'The pilot tunes the preset number into the radio with preset tune mode enabled',
    'multiple_choice',
    '["The pilot tunes the preset number into the radio with preset tune mode enabled", "Select the PRE key to put the V/UHF Transceiver into preset mode.", "Pilot’s", "Radio panel lights"]'::jsonb,
    'Correct answer: The pilot tunes the preset number into the radio with preset tune mode enabled. Sources: Sys CAI Questions.pdf.',
    210
  ),
  (
    'sys-cai-211',
    'systems-cai-questions',
    'Where must a pilot go to change the sensitivity level of the marker beacons?',
    'The NAV1 Main Display Page on the RTU',
    'multiple_choice',
    '["The NAV1 Main Display Page on the RTU", "The Preset Page which is accessed from the NAV1 Main Display Page", "A configuration error page on the RTu will display or the RTU displays will be blank", "An ID is enunciated on the RTU"]'::jsonb,
    'Correct answer: The NAV1 Main Display Page on the RTU. Sources: Sys CAI Questions.pdf.',
    211
  ),
  (
    'sys-cai-212',
    'systems-cai-questions',
    'From where can the pilot change the navigation frequencies for NAV1 that is stored in the RTU’s memory?',
    'The Preset Page which is accessed from the NAV1 Main Display Page',
    'multiple_choice',
    '["The Preset Page which is accessed from the NAV1 Main Display Page", "The NAV1 Main Display Page on the RTU", "A configuration error page on the RTu will display or the RTU displays will be blank", "NAV1"]'::jsonb,
    'Correct answer: The Preset Page which is accessed from the NAV1 Main Display Page. Sources: Sys CAI Questions.pdf.',
    212
  ),
  (
    'sys-cai-213',
    'systems-cai-questions',
    'What is the first step if the pilot wanted to directly tune the active NAV1 frequency?',
    'Select the left Line Select Key No. 2',
    'multiple_choice',
    '["Select the left Line Select Key No. 2", "Left Line Select Key No.1", "By selecting the adjacent Line Select Key twice", "Select the MAN key"]'::jsonb,
    'Correct answer: Select the left Line Select Key No. 2. Sources: Sys CAI Questions.pdf.',
    213
  ),
  (
    'sys-cai-214',
    'systems-cai-questions',
    'How is the RTU system tested?',
    'System is automatic when power is applied to the RTU system; By selecting the TEST button on each individual component’s control layer that comprises the RTU; system',
    'multiple_choice',
    '["System is automatic when power is applied to the RTU system; By selecting the TEST button on each individual component’s control layer that comprises the RTU; system", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN", "By selecting TEST on the Radar menu", "An ID is enunciated on the RTU"]'::jsonb,
    'Correct answer: System is automatic when power is applied to the RTU system; By selecting the TEST button on each individual component’s control layer that comprises the RTU; system. Sources: Sys CAI Questions.pdf.',
    214
  ),
  (
    'sys-cai-215',
    'systems-cai-questions',
    'What indications are shown if the RTU system does not successfully complete the pre-flight test?',
    'A configuration error page on the RTu will display or the RTU displays will be blank',
    'multiple_choice',
    '["A configuration error page on the RTu will display or the RTU displays will be blank", "The NAV1 Main Display Page on the RTU", "No buses will be deenergized", "An ID is enunciated on the RTU"]'::jsonb,
    'Correct answer: A configuration error page on the RTu will display or the RTU displays will be blank. Sources: Sys CAI Questions.pdf.',
    215
  ),
  (
    'sys-cai-216',
    'systems-cai-questions',
    '(T/F) A successful self test of the RTU is indicated to the pilot when the normal RTU display comes into view...',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Sys CAI Questions.pdf.',
    216
  ),
  (
    'sys-cai-217',
    'systems-cai-questions',
    'When would the pilot “acknowledge” when using the Squelch/Acknowledge switch?',
    'To acknowledge errors shown on the display',
    'multiple_choice',
    '["To acknowledge errors shown on the display", "The NAV1 Main Display Page on the RTU", "A configuration error page on the RTu will display or the RTU displays will be blank", "By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN"]'::jsonb,
    'Correct answer: To acknowledge errors shown on the display. Sources: Sys CAI Questions.pdf.',
    217
  ),
  (
    'sys-cai-218',
    'systems-cai-questions',
    'The V/UHF Transceiver is currently monitoring VHF Guard of 121.5. What are the three steps required to change this so the V/UHF Transceiver is monitoring UHF Guard 243.0 instead?',
    'Select the ENT key, then the 4 key, followed by the ENT key',
    'multiple_choice',
    '["Select the ENT key, then the 4 key, followed by the ENT key", "By selecting the adjacent Line Select Key twice", "Select the MAN key", "Left Line Select Key No.1"]'::jsonb,
    'Correct answer: Select the ENT key, then the 4 key, followed by the ENT key. Sources: Sys CAI Questions.pdf.',
    218
  ),
  (
    'sys-cai-219',
    'systems-cai-questions',
    'The pilot wants to enter preset channel 4 into the V/UHF Transceiver. What is the first step?',
    'Select the PRE key to put the V/UHF Transceiver into preset mode.',
    'multiple_choice',
    '["Select the PRE key to put the V/UHF Transceiver into preset mode.", "Tests are automatic when the pilot turns the V/UHF Transceiver on", "The pilot tunes the preset number into the radio with preset tune mode enabled", "Select the MAN key"]'::jsonb,
    'Correct answer: Select the PRE key to put the V/UHF Transceiver into preset mode.. Sources: Sys CAI Questions.pdf.',
    219
  ),
  (
    'sys-cai-220',
    'systems-cai-questions',
    'What is the first step to manually enter a frequency into the V/UHF Transceiver?',
    'Select the MAN key',
    'multiple_choice',
    '["Select the MAN key", "Left Line Select Key No.1", "Select the left Line Select Key No. 2", "By selecting the adjacent Line Select Key twice"]'::jsonb,
    'Correct answer: Select the MAN key. Sources: Sys CAI Questions.pdf.',
    220
  ),
  (
    'sys-cai-221',
    'systems-cai-questions',
    'How are preset frequencies loaded into the V/UHF Transceiver’s database?',
    'By maintenance via the loader interface',
    'multiple_choice',
    '["By maintenance via the loader interface", "By selecting TEST on the Radar menu", "By selecting the adjacent Line Select Key twice", "Select the ENT key, then the 4 key, followed by the ENT key"]'::jsonb,
    'Correct answer: By maintenance via the loader interface. Sources: Sys CAI Questions.pdf.',
    221
  ),
  (
    'sys-cai-222',
    'systems-cai-questions',
    'How is the V/UHF Transceiver tested?',
    'Tests are automatic when the pilot turns the V/UHF Transceiver on',
    'multiple_choice',
    '["Tests are automatic when the pilot turns the V/UHF Transceiver on", "Select the PRE key to put the V/UHF Transceiver into preset mode.", "The tests are automatic upon power up", "The autopilot is connected to either FGC depending on what the pilot selects."]'::jsonb,
    'Correct answer: Tests are automatic when the pilot turns the V/UHF Transceiver on. Sources: Sys CAI Questions.pdf.',
    222
  ),
  (
    'sys-cai-223',
    'systems-cai-questions',
    'How does the pilot know when the V/UHF Transceiver has failed a test or is no longer working properly?',
    'A warning message is displayed; An error message is displayed and the GO LED light extinguishes',
    'multiple_choice',
    '["A warning message is displayed; An error message is displayed and the GO LED light extinguishes", "Press the fault warning light", "An error message or code appears on the identification screen after power up.", "Only when a red annunciator light illuminates"]'::jsonb,
    'Correct answer: A warning message is displayed; An error message is displayed and the GO LED light extinguishes. Sources: Sys CAI Questions.pdf.',
    223
  ),
  (
    'sys-cai-224',
    'systems-cai-questions',
    '(T/F) When using the Audio Control Panel from the Observer’s seat, the student must be careful not to inadvertently transmit over the radios when talking to crewmembers in the cockpit...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    224
  ),
  (
    'sys-cai-225',
    'systems-cai-questions',
    'What does the green TX light on the Audio Control Panel indicate?',
    'A transmission is being made',
    'multiple_choice',
    '["A transmission is being made", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: A transmission is being made. Sources: Sys CAI Questions.pdf.',
    225
  ),
  (
    'sys-cai-226',
    'systems-cai-questions',
    '(T/F) TACAN frequencies can be controlled through the RTU Control Panel...',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Sys CAI Questions.pdf.',
    226
  ),
  (
    'sys-cai-227',
    'systems-cai-questions',
    'How would the pilot bring up the TACAN as the navigation source on the PFD?',
    'By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN',
    'multiple_choice',
    '["By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN", "By selecting TEST on the Radar menu", "The NAV1 Main Display Page on the RTU", "To acknowledge errors shown on the display"]'::jsonb,
    'Correct answer: By selecting the NAV/BRG Menu button on the Display Control Panel and selecting TACAN. Sources: Sys CAI Questions.pdf.',
    227
  ),
  (
    'sys-cai-228',
    'systems-cai-questions',
    'Select the correct statements.',
    'The autopilot system allows automatic control of the aircraft through two axes of the aircraft.; The autopilot system also includes automatic electric trim.',
    'multiple_choice',
    '["The autopilot system allows automatic control of the aircraft through two axes of the aircraft.; The autopilot system also includes automatic electric trim.", "The electric elevator trim has failed", "Generator control", "Starter control unit"]'::jsonb,
    'Correct answer: The autopilot system allows automatic control of the aircraft through two axes of the aircraft.; The autopilot system also includes automatic electric trim.. Sources: Sys CAI Questions.pdf.',
    228
  ),
  (
    'sys-cai-229',
    'systems-cai-questions',
    'What does the annunciator YD mean?',
    'Yaw Damper has been turned on.',
    'multiple_choice',
    '["Yaw Damper has been turned on.", "250 amps", "325 amps", "100 amps"]'::jsonb,
    'Correct answer: Yaw Damper has been turned on.. Sources: Sys CAI Questions.pdf.',
    229
  ),
  (
    'sys-cai-230',
    'systems-cai-questions',
    'Can the Flight Director be used without the autopilot engaged?',
    'Yes',
    'multiple_choice',
    '["Yes", "3; 1", "15;1", "4; 6"]'::jsonb,
    'Correct answer: Yes. Sources: Sys CAI Questions.pdf.',
    230
  ),
  (
    'sys-cai-231',
    'systems-cai-questions',
    'When using the autopilot, at what altitude does half-bank mode automatically engage?',
    '18,500 MSL',
    'multiple_choice',
    '["18,500 MSL", "37,500 RPM", "7", "1"]'::jsonb,
    'Correct answer: 18,500 MSL. Sources: Sys CAI Questions.pdf.',
    231
  ),
  (
    'sys-cai-232',
    'systems-cai-questions',
    'When is the altitude alert heard?',
    'Anytime within 1000 feet of the set altitude; Anytime there is a 300 feet or more deviation from a set altitude',
    'multiple_choice',
    '["Anytime within 1000 feet of the set altitude; Anytime there is a 300 feet or more deviation from a set altitude", "When an ILS/DME is from a co-located VOR", "Decision height; Minimum descent altitude", "From the ALT knob on the Flight Guidance Panel"]'::jsonb,
    'Correct answer: Anytime within 1000 feet of the set altitude; Anytime there is a 300 feet or more deviation from a set altitude. Sources: Sys CAI Questions.pdf.',
    232
  ),
  (
    'sys-cai-233',
    'systems-cai-questions',
    'What does the first detent on the YD/AP Disconnect button disconnect?',
    'Autopilot and yaw damper',
    'multiple_choice',
    '["Autopilot and yaw damper", "250 amps", "325 amps", "100 amps"]'::jsonb,
    'Correct answer: Autopilot and yaw damper. Sources: Sys CAI Questions.pdf.',
    233
  ),
  (
    'sys-cai-234',
    'systems-cai-questions',
    'Pressing and holding down the FD Sync button when the autopilot is not engaged _____.',
    'Sets the FD command bars to the current aircraft altitude',
    'multiple_choice',
    '["Sets the FD command bars to the current aircraft altitude", "Current limiting", "Both current limiters are intact", "Decision height; Minimum descent altitude"]'::jsonb,
    'Correct answer: Sets the FD command bars to the current aircraft altitude. Sources: Sys CAI Questions.pdf.',
    234
  ),
  (
    'sys-cai-235',
    'systems-cai-questions',
    'How many go Around buttons are there in the cockpit?',
    '2',
    'multiple_choice',
    '["2", "50’ 2.9”", "Select the left Line Select Key No. 2", "7"]'::jsonb,
    'Correct answer: 2. Sources: Sys CAI Questions.pdf.',
    235
  ),
  (
    'sys-cai-236',
    'systems-cai-questions',
    'What happens when either GA button is pressed?',
    'The autopilot disconnects; The FD goes to wings level and 7° nose up',
    'multiple_choice',
    '["The autopilot disconnects; The FD goes to wings level and 7° nose up", "7", "5 o 7", "Autopilot and yaw damper"]'::jsonb,
    'Correct answer: The autopilot disconnects; The FD goes to wings level and 7° nose up. Sources: Sys CAI Questions.pdf.',
    236
  ),
  (
    'sys-cai-237',
    'systems-cai-questions',
    'What does the red TRIM warning on the PFD indicate?',
    'The electric elevator trim has failed',
    'multiple_choice',
    '["The electric elevator trim has failed", "One of the boost pumps has failed", "Abnormal generator paralleling exists; One of the current limiters has failed", "Yaw Damper has been turned on."]'::jsonb,
    'Correct answer: The electric elevator trim has failed. Sources: Sys CAI Questions.pdf.',
    237
  ),
  (
    'sys-cai-238',
    'systems-cai-questions',
    'What could the FD caution on the Copilot’s PFD signify?',
    'The current display is sourced from the No. 1 (cross-side) FGC; The No. 2 FGC has failed; 240.',
    'multiple_choice',
    '["The current display is sourced from the No. 1 (cross-side) FGC; The No. 2 FGC has failed; 240.", "Abnormal generator paralleling exists; One of the current limiters has failed", "Left Line Select Key No.1", "One of the boost pumps has failed"]'::jsonb,
    'Correct answer: The current display is sourced from the No. 1 (cross-side) FGC; The No. 2 FGC has failed; 240.. Sources: Sys CAI Questions.pdf.',
    238
  ),
  (
    'sys-prac-001',
    'systems-practice-test',
    'After experencing an engine failure after takeoff you adjust the nose attitude of the T-44C to maintain the Vyse..',
    '1O KIAS',
    'multiple_choice',
    '["1O KIAS", "(one engine inoperative best rate of cimb) speed of", "86 KIAS", "91 KIAS"]'::jsonb,
    'Correct answer: 1O KIAS. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.1.',
    1
  ),
  (
    'sys-prac-002',
    'systems-practice-test',
    'The emergency exit hatch (located at the third cabin window on the right side of the fuselage) can be opened when the aircraft is pressurized..',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.1.',
    2
  ),
  (
    'sys-prac-003',
    'systems-practice-test',
    'The T-44C has a starter generator located on each engine...',
    'that provides 28 vdc with a rated output of 250 amps',
    'multiple_choice',
    '["that provides 28 vdc with a rated output of 250 amps", "between the axial and centrifugal compressor", "that provides 24 vdc with a rated output of 42 amps", "ff the N2 reduction gear box"]'::jsonb,
    'Correct answer: that provides 28 vdc with a rated output of 250 amps. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.1.',
    3
  ),
  (
    'sys-prac-004',
    'systems-practice-test',
    'The Auxiliary Battery is located in the avionics bay and provides power to the Avionics Essential Bus for approximately 30 minutes when DC (main battery and both generators) power is lost..',
    '24 VDC',
    'multiple_choice',
    '["24 VDC", "25 VDC", "26 VAC", "28 VDC"]'::jsonb,
    'Correct answer: 24 VDC. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.1.',
    4
  ),
  (
    'sys-prac-005',
    'systems-practice-test',
    'Which is NOT a function of the generator control box?',
    'Voltage regulation at 24.25=0.8 vdc',
    'multiple_choice',
    '["Voltage regulation at 24.25=0.8 vdc", "Automatic paralleling", "Reverse current protection", "Under voltage protection"]'::jsonb,
    'Correct answer: Voltage regulation at 24.25=0.8 vdc. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.2.',
    5
  ),
  (
    'sys-prac-006',
    'systems-practice-test',
    'The engine fire extinguishers are activated by power from the..',
    'hot battery bus',
    'multiple_choice',
    '["hot battery bus", "subpanel busses", "battery bus", "fuel busses and the hot battery bus"]'::jsonb,
    'Correct answer: hot battery bus. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.2.',
    6
  ),
  (
    'sys-prac-007',
    'systems-practice-test',
    'In cruise flight (650 ft Ib torque) the boost pump switches are selected on and the crossfeed switch is selected to auto. When the left boost pump circuit breaker trips, you will see on the annunciator panel..',
    'no flashing foult warning light, only the left and right green auto ignition armed lights that were there since',
    'multiple_choice',
    '["no flashing foult warning light, only the left and right green auto ignition armed lights that were there since", "a flashing fault warning and a left fuel pressure warning light (red]", "a flashing fault warning and a crossfeed light (yellow)", "a flashing fault warning and a left no fuel transfer light (red)"]'::jsonb,
    'Correct answer: no flashing foult warning light, only the left and right green auto ignition armed lights that were there since. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.2.',
    7
  ),
  (
    'sys-prac-008',
    'systems-practice-test',
    'When the right cumrent limiter fails (both generators operating) what electrical equipment is lost?',
    'No equipment will be lost, but the generators cannot operate in parallel (possible load meter split)',
    'multiple_choice',
    '["No equipment will be lost, but the generators cannot operate in parallel (possible load meter split)", "Right main bus, No. 2 & 3 avionies busses, No. 2 fuel bus and No. 2 inverter", "The No. 1 & 2 subpanel busses", "Baggage door light and the right fuel pressure light"]'::jsonb,
    'Correct answer: No equipment will be lost, but the generators cannot operate in parallel (possible load meter split). Sources: Systems Practice Test (150 Questions) - Answers.pdf p.2.',
    8
  ),
  (
    'sys-prac-009',
    'systems-practice-test',
    'After shutting down the left engine you observe the battery amp meter indicates a 50 amp discharge (no other failures are observed). This would indicate..',
    'a failure of the right current limiter.',
    'multiple_choice',
    '["a failure of the right current limiter.", "both current limiters are working.", "normal operation because the left generator control box failed when the engine shut down.", "a failure of the left current limiter."]'::jsonb,
    'Correct answer: a failure of the right current limiter.. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.3.',
    9
  ),
  (
    'sys-prac-010',
    'systems-practice-test',
    'Each inverter can convert aircraft DC power to AC power providing power to the aircraft''s torque meters..',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.3.',
    10
  ),
  (
    'sys-prac-011',
    'systems-practice-test',
    'After leveling off at 20.000 feet, you do the cruise checklist and notice the right fuel quantity gauge reading zero in total and nacelle positions. There are no annunciator panel lights illuminated. A possible cause is..',
    'the no. 2 fuel (panel] bus circuit breaker has tripped',
    'multiple_choice',
    '["the no. 2 fuel (panel] bus circuit breaker has tripped", "a generator failure", "a current limiter failure", "an inverter failure"]'::jsonb,
    'Correct answer: the no. 2 fuel (panel] bus circuit breaker has tripped. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.3.',
    11
  ),
  (
    'sys-prac-012',
    'systems-practice-test',
    'Select the incorrect statement.',
    'The left no. 2 subpanel (feeder) circuit breaker may be reset once in flight.',
    'multiple_choice',
    '["The left no. 2 subpanel (feeder) circuit breaker may be reset once in flight.", "The surface deice circuit breaker may be pulled then reset in flight.", "Nonessential circuit breakers may not be reset in flight.", "Essential circuit breakers may be reset once."]'::jsonb,
    'Correct answer: The left no. 2 subpanel (feeder) circuit breaker may be reset once in flight.. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.3.',
    12
  ),
  (
    'sys-prac-013',
    'systems-practice-test',
    'Which of the following DC busses are always powered if the main battery is connected?',
    'The hot battery bus',
    'multiple_choice',
    '["The hot battery bus", "The left main bus", "The right main bus", "The battery bus"]'::jsonb,
    'Correct answer: The hot battery bus. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.4.',
    13
  ),
  (
    'sys-prac-014',
    'systems-practice-test',
    'Compressor stalls at low N1 are prevented by the..',
    'compressor progressive bleed valve',
    'multiple_choice',
    '["compressor progressive bleed valve", "electrically controlled bleed air valve", "flux capacitor", "flow control valve"]'::jsonb,
    'Correct answer: compressor progressive bleed valve. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.4.',
    14
  ),
  (
    'sys-prac-015',
    'systems-practice-test',
    'The maximum torque allowed for takeoff on a standard day at sea level is _..',
    '1315 f Ib at 2200 грm',
    'multiple_choice',
    '["1315 f Ib at 2200 грm", "limited by the torque limiter", "limited by the bleed air valve", "1315 ft lb at 1900 гpm"]'::jsonb,
    'Correct answer: 1315 f Ib at 2200 грm. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.4.',
    15
  ),
  (
    'sys-prac-016',
    'systems-practice-test',
    'During preflight inspection you notice the main battery voltage is 21 volts. You should..',
    'call for an APU to start the left engine',
    'multiple_choice',
    '["call for an APU to start the left engine", "call for an APU to start the right engine", "perform o battery start of the right and left engine", "perform a battery start of the left engine then on APU start of the right engine"]'::jsonb,
    'Correct answer: call for an APU to start the left engine. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.4.',
    16
  ),
  (
    'sys-prac-017',
    'systems-practice-test',
    'The oil system has a total capacity of of which in the oil tank can be measured by the oil dipstick..',
    '14 quarts; 5 quarts',
    'multiple_choice',
    '["14 quarts; 5 quarts", "9 quarts; 5 quarts", "14 gallons; 5 gallons", "14 liters; 5 liters"]'::jsonb,
    'Correct answer: 14 quarts; 5 quarts. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.5.',
    17
  ),
  (
    'sys-prac-018',
    'systems-practice-test',
    'At Albuquerque, NM (elevation 5355 ft msl) on an August aftemoon (38°C) your takeoff will..',
    ') be ITT limited at 790°C for 5 minutes on takeoff and then 765°C in the climb',
    'multiple_choice',
    '[") be ITT limited at 790°C for 5 minutes on takeoff and then 765°C in the climb", "be torque limited at 1315 ft Ib on tokeoff and ITT limited at 790°F in the climb", "be allowed to keep the ITT at 790°C for the normal takeoff and climb to altitude because of the high density", "altitude"]'::jsonb,
    'Correct answer: ) be ITT limited at 790°C for 5 minutes on takeoff and then 765°C in the climb. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.5.',
    18
  ),
  (
    'sys-prac-019',
    'systems-practice-test',
    'According to the NATOPS engine starting procedures, a start should be aborted if the ITT is likely to exceed or if there is no light off within seconds of placing the conditions lever into low idle...',
    '925°C; 10',
    'multiple_choice',
    '["925°C; 10", "925°F; 10", "1090°C; 10", "1090°F; 10"]'::jsonb,
    'Correct answer: 925°C; 10. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.5.',
    19
  ),
  (
    'sys-prac-020',
    'systems-practice-test',
    'The ITT gauges are calibrated in degrees centigrade and sense the hot gasses..',
    'between the N1 and N2 turbines',
    'multiple_choice',
    '["between the N1 and N2 turbines", "in the exhaust stacks", "in the combustion chamber prior to the N1 compressor furbine", "between the axial and centrifugal compressors"]'::jsonb,
    'Correct answer: between the N1 and N2 turbines. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.5.',
    20
  ),
  (
    'sys-prac-021',
    'systems-practice-test',
    'The power turbine is directly connected to the reduction gear box which tums the propeller..',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.6.',
    21
  ),
  (
    'sys-prac-022',
    'systems-practice-test',
    'The power levers adjust the N1 speed governor in the fuel control unit and..',
    'control reverse propeller pitch and engine power',
    'multiple_choice',
    '["control reverse propeller pitch and engine power", "adjust the idle speed of the engine between approximately 50-67% N1", "are used to start or stop the flow of fuel to the engine", "control reverse propeller pitch and engine power when the left squat switch is open"]'::jsonb,
    'Correct answer: control reverse propeller pitch and engine power. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.6.',
    22
  ),
  (
    'sys-prac-023',
    'systems-practice-test',
    'Select the TRUE statement',
    'The T-44C engine fire detector system delects infrared radiation.',
    'multiple_choice',
    '["The T-44C engine fire detector system delects infrared radiation.", "The fire detector system will operate with the battery and generators in the OFF position.", "The fire extinguisher agent consists of two pounds of carbon dioxide.", "The fire extinguisher squib connot be fired unless the battery is in the ON position."]'::jsonb,
    'Correct answer: The T-44C engine fire detector system delects infrared radiation.. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.6.',
    23
  ),
  (
    'sys-prac-024',
    'systems-practice-test',
    'The oil cooler, by use of a thermal bypass valve, keeps the oil at a normal temperature of !..',
    '10 to 99 degrees C',
    'multiple_choice',
    '["10 to 99 degrees C", "10 to 99 degrees F", "21 to 32 degrees C", "70 to 90 degrees F"]'::jsonb,
    'Correct answer: 10 to 99 degrees C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.6.',
    24
  ),
  (
    'sys-prac-025',
    'systems-practice-test',
    'While flying you observe the left propeller RPM increase to 2200 RPM and the left prop lever will not reduce the left propeller RPM. The problem must be a..',
    'prop linkage failure',
    'multiple_choice',
    '["prop linkage failure", "fuel control unit malfunction", "primary governor failure", "flameout of the left engine"]'::jsonb,
    'Correct answer: prop linkage failure. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.7.',
    25
  ),
  (
    'sys-prac-026',
    'systems-practice-test',
    'You have the auto feather system switch in the armed position, and both green AUTO FEATHERARMED lights are illuminated, your instructor retards the right power lever to the idle position to simulate an engine failure, this..',
    'deactivation of the autofeather system',
    'multiple_choice',
    '["deactivation of the autofeather system", "the left AUTOFEATHER ARMED light to flash", "the right AUTOFEATHER ARMED light to extinguish and the right prop to feather", "nly the right AUTOFEATHER ARMED light to extinguish"]'::jsonb,
    'Correct answer: deactivation of the autofeather system. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.7.',
    26
  ),
  (
    'sys-prac-027',
    'systems-practice-test',
    'With the PROP GOV TEST switch held in the TEST position, the prop proper operation. goveror(s) may be tested for..',
    'ver speed',
    'multiple_choice',
    '["ver speed", "primary", "primary and over speed", "fuel topping"]'::jsonb,
    'Correct answer: ver speed. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.7.',
    27
  ),
  (
    'sys-prac-028',
    'systems-practice-test',
    'Reduction gearbox and/or engine power turbine damage will occur with propeller speeds in excess of RPM...',
    '2420',
    'multiple_choice',
    '["2420", "1900", "2288", "2332"]'::jsonb,
    'Correct answer: 2420. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.8.',
    28
  ),
  (
    'sys-prac-029',
    'systems-practice-test',
    'The prop blades are driven to lower blade angles by the action of..',
    'il pressure',
    'multiple_choice',
    '["il pressure", "il pressure and counterweights", "il pressure and return springs", "counterweights and feather return springs"]'::jsonb,
    'Correct answer: il pressure. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.8.',
    29
  ),
  (
    'sys-prac-030',
    'systems-practice-test',
    'ARHNO FUEL TRANSFER light (red) has illuminated. Total fuel quantity on the right is 300 lb and right nacelle quantity is 300 lb..',
    'All of the fuel hos been transferred to the right nocelle tank.',
    'multiple_choice',
    '["All of the fuel hos been transferred to the right nocelle tank.", "Select the correct statement", "The right 42 gal float switch has failed.", "The left transfer pump has failed"]'::jsonb,
    'Correct answer: All of the fuel hos been transferred to the right nocelle tank.. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.9.',
    30
  ),
  (
    'sys-prac-031',
    'systems-practice-test',
    'To extend your range when single engine, crossfeeding requires the crossfeed valve open..',
    'and the feeding side boost pump on and the receiving engine boost pump off',
    'multiple_choice',
    '["and the feeding side boost pump on and the receiving engine boost pump off", "and the feeding side boost pump off and the receiving engine boost pump on", "and the feeding side boost pump on and the receiving engine boost pump on", "and the feeding side boost pump off and the receiving nacelle tank boost pump on"]'::jsonb,
    'Correct answer: and the feeding side boost pump on and the receiving engine boost pump off. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.9.',
    31
  ),
  (
    'sys-prac-032',
    'systems-practice-test',
    'During flight, the right transfer pump circuit breaker pops and cannot be reset..',
    'inoperative.',
    'multiple_choice',
    '["inoperative.", "Select the correct statement.", "Up to 28 gallons of fuel cannot be transferred from the right wing fuel system and the RH transfer pump is", "The RH transfer pump is operational in the override position."]'::jsonb,
    'Correct answer: inoperative.. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.10.',
    32
  ),
  (
    'sys-prac-033',
    'systems-practice-test',
    'When operating on suction lift, a rapid climb out will result in _ on the affected engine beginning at approximately 13,000 feet...',
    'a gradual power (forque] loss followed by complete power loss (if the climb is continued)',
    'multiple_choice',
    '["a gradual power (forque] loss followed by complete power loss (if the climb is continued)", "up to 28 gallons to be trapped in the wing", "a flame out", "a fuel transfer failure"]'::jsonb,
    'Correct answer: a gradual power (forque] loss followed by complete power loss (if the climb is continued). Sources: Systems Practice Test (150 Questions) - Answers.pdf p.10.',
    33
  ),
  (
    'sys-prac-034',
    'systems-practice-test',
    'Loss of the Number 2 fuel bus (such as a popped right fuel panel bus circur breaker) would cause..',
    'B and C are correct',
    'multiple_choice',
    '["B and C are correct", "the RH NO FUEL TRANSFER light to illuminate", "the right fuel gauge to read zero and a loss of the right transfer pump", "the right fuel gauge to read zero and up to 28 gallons of fuel to be trapped in the wing"]'::jsonb,
    'Correct answer: B and C are correct. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.10.',
    34
  ),
  (
    'sys-prac-035',
    'systems-practice-test',
    'When nose wheel steering is augmented by main wheel braking, the nose wheel can be deflected up to left or nght of center..',
    '48°',
    'multiple_choice',
    '["48°", "12°", "14°", "24°"]'::jsonb,
    'Correct answer: 48°. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.11.',
    35
  ),
  (
    'sys-prac-036',
    'systems-practice-test',
    'The gear handle is in the down position with the power levers at the 85% N1 position and the flaps are up. The nose gear indicates unsafe down. The Wheels Up warning system..',
    'will activate if both power levers ore retarded below the 79% N1 position',
    'multiple_choice',
    '["will activate if both power levers ore retarded below the 79% N1 position", "will activate when N1 drops below 79% if a engine flames out and the power lever of the failed engine is", "retarded below 79% N1", "will activate immediately"]'::jsonb,
    'Correct answer: will activate if both power levers ore retarded below the 79% N1 position. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.11.',
    36
  ),
  (
    'sys-prac-037',
    'systems-practice-test',
    'Which system is not affected by a landing gear squat switch?',
    'Pitot heat',
    'multiple_choice',
    '["Pitot heat", "Engine inlet lip boot heat", "Landing gear circuits", "Pressurization"]'::jsonb,
    'Correct answer: Pitot heat. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.11.',
    37
  ),
  (
    'sys-prac-038',
    'systems-practice-test',
    'When actuating the landing gear, coasting and over travel are prevented by and dynamic braking..',
    'limit switches',
    'multiple_choice',
    '["limit switches", "acton.", "a jackscrew actuator", "an up lock switch"]'::jsonb,
    'Correct answer: limit switches. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.12.',
    38
  ),
  (
    'sys-prac-039',
    'systems-practice-test',
    'Choose the INCORRECT statement.',
    'Fuel control heat warms the fuel just prior to the fuel control unit.',
    'multiple_choice',
    '["Fuel control heat warms the fuel just prior to the fuel control unit.", "A mechanically activated ice vane decreases aircraft range when used.", "The pilat, copilot and observer all have demand type oxygen masks.", "Windshield wipers should only be operated on wet glass."]'::jsonb,
    'Correct answer: Fuel control heat warms the fuel just prior to the fuel control unit.. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.12.',
    39
  ),
  (
    'sys-prac-040',
    'systems-practice-test',
    'Select the CORRECT statement',
    'PITOT heat should not be used continuously while the aircraft is on the ground (except for takeoff roll).',
    'multiple_choice',
    '["PITOT heat should not be used continuously while the aircraft is on the ground (except for takeoff roll).", "Windshield heat is limited to 95°F on the ground because of a squat switch.", "Proper operation of the electrothermal boot attached to the engine air intake lip may be checked prier to", "takeoff."]'::jsonb,
    'Correct answer: PITOT heat should not be used continuously while the aircraft is on the ground (except for takeoff roll).. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.12, Systems Practice Test (150 Questions) - Answers.pdf p.24, Systems Practice Test (150 Questions) - Answers.pdf p.44.',
    40
  ),
  (
    'sys-prac-041',
    'systems-practice-test',
    'Suction (vacuum) in the pneumatic air system is used for operation of the..',
    'turn and slip indicator',
    'multiple_choice',
    '["turn and slip indicator", "cabin door inflation", "fuel flow instruments", "pilots air data computer"]'::jsonb,
    'Correct answer: turn and slip indicator. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.13.',
    41
  ),
  (
    'sys-prac-042',
    'systems-practice-test',
    'The autopilot must not be used..',
    'below 180 feet on on approach with approach flaps',
    'multiple_choice',
    '["below 180 feet on on approach with approach flaps", "below 500 feet on an approach with approach flaps", "below 1500 feet in cruise", "for category l approach operations"]'::jsonb,
    'Correct answer: below 180 feet on on approach with approach flaps. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.13.',
    42
  ),
  (
    'sys-prac-043',
    'systems-practice-test',
    'The Electronic Standby Instrument System (ESIS) provides a visual display of attitude and slip/skid computed from an intemal 3 axis inertial cluster. Baro corrected altitude, air speed, Mach number and vertical speed..',
    'its own internal ADC attached to the pilots pitot static system',
    'multiple_choice',
    '["its own internal ADC attached to the pilots pitot static system", "information come from", "a remotely select Pilot or Copilot ADC", "the Pilots Air Data Computer (ADC)"]'::jsonb,
    'Correct answer: its own internal ADC attached to the pilots pitot static system. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.13.',
    43
  ),
  (
    'sys-prac-044',
    'systems-practice-test',
    'The Traffic Advisory System (TAS) will detect, track and provide resolution commands when a Traffic Advisory (TA)..',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.14.',
    44
  ),
  (
    'sys-prac-045',
    'systems-practice-test',
    'If the pilot''s ISO/EMER/Normal switch on the audio control panel is switched to ISO/EMER..',
    'both A and C',
    'multiple_choice',
    '["both A and C", "the pilot will not be able to hear the copilot or observer on ICS", "neither the pilot, copilot, or observer will be able to communicate over ICS", "defaults transmission to the COMM 1 radio"]'::jsonb,
    'Correct answer: both A and C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.14.',
    45
  ),
  (
    'sys-prac-046',
    'systems-practice-test',
    'The FMS must not be used for navigation unless it is receiving suitable navigation information from at least..',
    'any one of the above',
    'multiple_choice',
    '["any one of the above", "ne VOR/DME", "two DME stations", "the GPS"]'::jsonb,
    'Correct answer: any one of the above. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.14.',
    46
  ),
  (
    'sys-prac-047',
    'systems-practice-test',
    'On your cross-country overight stay in Las Vegas the forecast is for hail so you ask the base operator to hangar..',
    '50 ft, 2.9 inches',
    'multiple_choice',
    '["50 ft, 2.9 inches", "your T-44CC. He asks what the wingspan is. You say _", "25 f, 6 inches", "35 ft, 6 inches"]'::jsonb,
    'Correct answer: 50 ft, 2.9 inches. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.15.',
    47
  ),
  (
    'sys-prac-048',
    'systems-practice-test',
    'Just before leaving the hangarto go flying on your RI event, the CDO asks your instructor if you could take the CNATRA secretary (civilian passenger) to NAS Kingsville in conjunction with your flight. This would be ok as long..',
    'aircraft commander; student naval aviator',
    'multiple_choice',
    '["aircraft commander; student naval aviator", "as your instructor is a(n)_ _and you are a(n)", "pilot in command; student naval aviator", "aircraft commander; full Lieutenant"]'::jsonb,
    'Correct answer: aircraft commander; student naval aviator. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.15.',
    48
  ),
  (
    'sys-prac-049',
    'systems-practice-test',
    'The starter generator is rated at and is located_..',
    '28 volts/250 amps; on the accessory section',
    'multiple_choice',
    '["28 volts/250 amps; on the accessory section", "28 volts/250 amps; on the reduction gearbox", "42 amp-hr; on the reduction gearbox", "250 volts/28 amps; on the accessory section"]'::jsonb,
    'Correct answer: 28 volts/250 amps; on the accessory section. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.16.',
    49
  ),
  (
    'sys-prac-050',
    'systems-practice-test',
    'Illumination of the INST INV OUT light on the annunciator panel means..',
    'the torquemeters are frozen at the last position',
    'multiple_choice',
    '["the torquemeters are frozen at the last position", "the torquemeters are dead (dropped to zero)", "the left PFD altitude readout is erroneous", "certain portions of the MFD are inoperative"]'::jsonb,
    'Correct answer: the torquemeters are frozen at the last position. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.16.',
    50
  ),
  (
    'sys-prac-051',
    'systems-practice-test',
    '1 or 0.2 between volt-loadmeters. What has probably occurred?',
    'B or C',
    'multiple_choice',
    '["B or C", "The right fuel bus circuit breaker has popped", "A current limiter has failed.", "The autoparalleling function of the generator control box is not working."]'::jsonb,
    'Correct answer: B or C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.16.',
    51
  ),
  (
    'sys-prac-052',
    'systems-practice-test',
    'The cabin door observer light receives ts power from the..',
    'hot battery bus',
    'multiple_choice',
    '["hot battery bus", "subpanel bus No. 2", "battery bus", "right main bus"]'::jsonb,
    'Correct answer: hot battery bus. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.17.',
    52
  ),
  (
    'sys-prac-053',
    'systems-practice-test',
    'You are doing a current limiter check as part of the generator failure procedure airbome. You notice the battery volt/ammeter showing a discharge but no other equipment failures or problems are noticed except for the RH..',
    'the left current limiter has failed',
    'multiple_choice',
    '["the left current limiter has failed", "GEN OUT light. This could mean", "the right current limiter has failed", "the right starter somehow got engaged"]'::jsonb,
    'Correct answer: the left current limiter has failed. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.17.',
    53
  ),
  (
    'sys-prac-054',
    'systems-practice-test',
    'Normal oil pressure is..',
    '85 to 100 psig provided the N1 is above 72 percent',
    'multiple_choice',
    '["85 to 100 psig provided the N1 is above 72 percent", "10 to 99 psig on the ground", "40 to 100 psig provided the N1 is above 72 percent", "85 to 100 psig on the ground"]'::jsonb,
    'Correct answer: 85 to 100 psig provided the N1 is above 72 percent. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.17.',
    54
  ),
  (
    'sys-prac-055',
    'systems-practice-test',
    'Ib torque will result in..',
    'both AUTOFEATHER ARMED lights to extinguish',
    'multiple_choice',
    '["both AUTOFEATHER ARMED lights to extinguish", "nly the RH AUTOFEATHER ARMED light to extinguish", "the LH AUTOIGNITION ARMED light to illuminate", "no change in the annunciator lights"]'::jsonb,
    'Correct answer: both AUTOFEATHER ARMED lights to extinguish. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.18.',
    55
  ),
  (
    'sys-prac-056',
    'systems-practice-test',
    'The fuel quantity indicator fuel probes are..',
    'DC powered',
    'multiple_choice',
    '["DC powered", "float types and require no power", "AC powered", "vernatherm elements"]'::jsonb,
    'Correct answer: DC powered. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.18.',
    56
  ),
  (
    'sys-prac-057',
    'systems-practice-test',
    'Compressor stalls at N1 RPM are prevented by the..',
    'low; compressor progressive bleed valve',
    'multiple_choice',
    '["low; compressor progressive bleed valve", "high; compressor progressive bleed valve", "compressor progressive bleed valve", "have no effect on the heat exchanger bypass valve position"]'::jsonb,
    'Correct answer: low; compressor progressive bleed valve. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.18.',
    57
  ),
  (
    'sys-prac-058',
    'systems-practice-test',
    'In flight with no annunciator lights illumnated, all fuel panel switches in the correct position, and left and right fuel totals each reading 600 lb. you do a periodic check of the fuel and notice the nacelle tanks reading 320 lb left,..',
    'B or D',
    'multiple_choice',
    '["B or D", "200 Ib right. This could indicate a", "right transfer pump failure", "right transfer pump circuit breaker tripped"]'::jsonb,
    'Correct answer: B or D. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.19.',
    58
  ),
  (
    'sys-prac-059',
    'systems-practice-test',
    'With a boost pump failed, flying with the crossfeed valve open would allow you to..',
    'climb without having to worry about power problems but you will get o fuel imbulance',
    'multiple_choice',
    '["climb without having to worry about power problems but you will get o fuel imbulance", "climb without having to worry about power problems but with a ten-hour limit", "btain the maximum range as long as the valve is left open", "btain the maximum ronge os long as the left engine is on suction lift"]'::jsonb,
    'Correct answer: climb without having to worry about power problems but you will get o fuel imbulance. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.19.',
    59
  ),
  (
    'sys-prac-060',
    'systems-practice-test',
    'You shut the left engine down for a fuel leak. You decide to use fuel from the left nacelle tank to maximize your range. The..',
    'right engine''s boost pump is off and the crossfeed is open',
    'multiple_choice',
    '["right engine''s boost pump is off and the crossfeed is open", "right engine''s boost pump is on and the crossfeed is open", "left engine''s boost pump is on and the crossfeed is closed", "left engine''s boost pump is off and the crossfeed is open"]'::jsonb,
    'Correct answer: right engine''s boost pump is off and the crossfeed is open. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.19.',
    60
  ),
  (
    'sys-prac-061',
    'systems-practice-test',
    'illuminated. This means..',
    'Ithe gear handle is down and the prop levers are not full forward',
    'multiple_choice',
    '["Ithe gear handle is down and the prop levers are not full forward", "the gear hondle is down and the power levers are below 79 percent position", "the gear handle is down and the conditions levers are not at high idle", "the geor handle is down but not all the gear came down properly"]'::jsonb,
    'Correct answer: Ithe gear handle is down and the prop levers are not full forward. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.20.',
    61
  ),
  (
    'sys-prac-062',
    'systems-practice-test',
    'After a long leg to your cross-country refueling stop, you taxi in with a total of 300 pounds each side. After shutting down, the base operator says he has no jet fuel for you but does have avgas. It would..',
    'not be ok to take the avgas as it is an "emergency fuel"',
    'multiple_choice',
    '["not be ok to take the avgas as it is an \"emergency fuel\"", "be ok to take the avges provided the last engine overhaul was less than 150 hours ago", "be ok to take the avgas and log the time to be prorated against the overhaul time", "not be ok to take the avgas as it is more expensive than jet fuel"]'::jsonb,
    'Correct answer: not be ok to take the avgas as it is an "emergency fuel". Sources: Systems Practice Test (150 Questions) - Answers.pdf p.21.',
    62
  ),
  (
    'sys-prac-063',
    'systems-practice-test',
    'The crossfeed valve..',
    'A and B are correct',
    'multiple_choice',
    '["A and B are correct", "A will open automatically (if in auto) when a boost pump fails", "should not be open in flight with all systems operating normally", "can be opened to transfer fuel from one nacelle tank to the other nacelle tank"]'::jsonb,
    'Correct answer: A and B are correct. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.21.',
    63
  ),
  (
    'sys-prac-064',
    'systems-practice-test',
    'While cruising at 5000 ft, the right engine flames out due to failure of the engine driven high-pressure fuel pump..',
    'will only feather if appropriate action is taken by the aircrem',
    'multiple_choice',
    '["will only feather if appropriate action is taken by the aircrem", "The autofeather system is not armed. The right propeller _", "will feather as soon as the N1 slows down and engine oil pressure drops", "will eventually feather with no action taken by the aircrew"]'::jsonb,
    'Correct answer: will only feather if appropriate action is taken by the aircrem. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.21.',
    64
  ),
  (
    'sys-prac-065',
    'systems-practice-test',
    'In flight, the aircraft suddenly swerves, noise level changes, one engine''s torque goes up, prop rpm goes down..',
    'A prop is feathering',
    'multiple_choice',
    '["A prop is feathering", "but N1 is unchanged. What is happening?", "A propeller is overspeeding", "An overspeed governor is failing."]'::jsonb,
    'Correct answer: A prop is feathering. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.22.',
    65
  ),
  (
    'sys-prac-066',
    'systems-practice-test',
    'The prop blades are driven to higher pitch (blade angle) by the action of _..',
    'counter weights and feather return springs',
    'multiple_choice',
    '["counter weights and feather return springs", "increasing oil pressure", "feather return springs and increasing oil pressure", "counter weights and increasing oil pressure"]'::jsonb,
    'Correct answer: counter weights and feather return springs. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.22.',
    66
  ),
  (
    'sys-prac-067',
    'systems-practice-test',
    'The elevator trim tab is called anti-servo because..',
    'when the elevator is moved, the tab moves in the same direction',
    'multiple_choice',
    '["when the elevator is moved, the tab moves in the same direction", "when trimmed, it moves opposite the way a servo tab would", "when the elevator is moved, the tab moves in the opposite direction", "it makes the elevator less effective when moved (than a servo tab would)"]'::jsonb,
    'Correct answer: when the elevator is moved, the tab moves in the same direction. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.23.',
    67
  ),
  (
    'sys-prac-068',
    'systems-practice-test',
    'You have lowered the gear handle with the power levers at 94 percent N1 and flaps up. The gear handle lights did not extinguish and only the nose and left main gear are indicating green (down)...',
    'will activate if both power levers are retarded below the 79 percent switches',
    'multiple_choice',
    '["will activate if both power levers are retarded below the 79 percent switches", "The gear waming system", "will activate if an engine flames out and the N1 spools down below 79 percent", "will octivate immediately"]'::jsonb,
    'Correct answer: will activate if both power levers are retarded below the 79 percent switches. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.23.',
    68
  ),
  (
    'sys-prac-069',
    'systems-practice-test',
    'You just took off with a 17 knot right crosswind component, are banked into the wind and are using top (left)) rudder to maintain runway alignment. When you raise the gear..',
    'the nose gear will automatically center',
    'multiple_choice',
    '["the nose gear will automatically center", "the nose gear may be cocked 14 degrees to the right", "the nose gear may be cocked 12 degrees to the left", "the nose gear will not fully retract"]'::jsonb,
    'Correct answer: the nose gear will automatically center. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.23.',
    69
  ),
  (
    'sys-prac-070',
    'systems-practice-test',
    'Operation of the is not affected by a landing gear squat switch..',
    'pitot heat',
    'multiple_choice',
    '["pitot heat", "landing geor circuits", "pressurization system", "engine inlet lip boot heaters"]'::jsonb,
    'Correct answer: pitot heat. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.24.',
    70
  ),
  (
    'sys-prac-071',
    'systems-practice-test',
    'The high generator loading..',
    'propeller de-ice',
    'multiple_choice',
    '["propeller de-ice", "fuel control heat", "pitot heat", "stall transducer heat"]'::jsonb,
    'Correct answer: propeller de-ice. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.24.',
    71
  ),
  (
    'sys-prac-072',
    'systems-practice-test',
    'The environmental system safety valve in the rear pressure bulkhead provides..',
    'A and B',
    'multiple_choice',
    '["A and B", "positive pressure relief at 4.9 psid", "negative pressure relief (to prevent atmospheric pressure exceeding cabin pressure)", "positive pressure relief at 4.7 psid"]'::jsonb,
    'Correct answer: A and B. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.25.',
    72
  ),
  (
    'sys-prac-073',
    'systems-practice-test',
    'Suction (vacuum) in the pneumatic system is used for operation of the..',
    'cabin pressure controller and the outflow and safety valves',
    'multiple_choice',
    '["cabin pressure controller and the outflow and safety valves", "fuel flow instruments", "cabin door inflation", "ADC-1, ADC-2, and the ESIS ADC"]'::jsonb,
    'Correct answer: cabin pressure controller and the outflow and safety valves. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.25.',
    73
  ),
  (
    'sys-prac-074',
    'systems-practice-test',
    'Extending the engine ice protection vanes in flight will_..',
    'cause a slight decrease in torque and a slight increase in ITT',
    'multiple_choice',
    '["cause a slight decrease in torque and a slight increase in ITT", "bypass the dual oil interface", "not prevent supercooled water droplets from collecting on the FOD screen", "be automatic if the engine lip boot heat is turned on"]'::jsonb,
    'Correct answer: cause a slight decrease in torque and a slight increase in ITT. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.25.',
    74
  ),
  (
    'sys-prac-075',
    'systems-practice-test',
    'The ESIS has an internal 3-axis inertial sensor cluster for attitude and slip/skid..',
    'and uses AHRS-1 for heading information',
    'multiple_choice',
    '["and uses AHRS-1 for heading information", "and uses ADC-1 for altitude, airspeed, and vertical speed", "and has an internal gyrocompass system for heading information", "but cannot obtain alternate static air source input"]'::jsonb,
    'Correct answer: and uses AHRS-1 for heading information. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.26.',
    75
  ),
  (
    'sys-prac-076',
    'systems-practice-test',
    'The airspeed tape will show a red indication at the maximum airspeed (VMO) of..',
    '227 KIAS and will self-adjust above 15,500 ft for mach 0.48 limit',
    'multiple_choice',
    '["227 KIAS and will self-adjust above 15,500 ft for mach 0.48 limit", "227 KIAS at sea level and will self-adjust from there up", "227 KIAS and will self-adjust above 15,500 for lower g-limit available", "will activate immediately"]'::jsonb,
    'Correct answer: 227 KIAS and will self-adjust above 15,500 ft for mach 0.48 limit. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.26.',
    76
  ),
  (
    'sys-prac-077',
    'systems-practice-test',
    'When at zero angle of bank, exceeding 30 deg nose up or 20 deg nose down..',
    'A and B',
    'multiple_choice',
    '["A and B", "the excessive pitch chevrons will appear", "declutter will occur", "the gyro could possibly tumble"]'::jsonb,
    'Correct answer: A and B. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.26.',
    77
  ),
  (
    'sys-prac-078',
    'systems-practice-test',
    'The RH GEN OUT light has illuminated. You notice that the copilot''s PFD has gone dark and the #2 INV OUT light has illuminated..',
    'The right current limiter has failed and you need to reduce the load on the left generator',
    'multiple_choice',
    '["The right current limiter has failed and you need to reduce the load on the left generator", "The left current limiter has failed and you have lost the fire extinguishers", "The right current limiter has failed and you have lost the fire extinguishers", "The left current limiter has failed and you need to reduce the load on the left generator"]'::jsonb,
    'Correct answer: The right current limiter has failed and you need to reduce the load on the left generator. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.27.',
    78
  ),
  (
    'sys-prac-079',
    'systems-practice-test',
    'If the NAV-1 circuit breaker trips, you will also lose..',
    'ADF-1 copability on pilot''s and copilot''s PFD''s',
    'multiple_choice',
    '["ADF-1 copability on pilot''s and copilot''s PFD''s", "FMS required navigation performance", "NAV-2 capability on pilot''s and copilot''s PFD''s", "TACAN capability on pilot''s and copilot''s PFD''s"]'::jsonb,
    'Correct answer: ADF-1 copability on pilot''s and copilot''s PFD''s. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.27.',
    79
  ),
  (
    'sys-prac-080',
    'systems-practice-test',
    'The autopilot can be used..',
    'n an approach flap approach down to 180 ft AGL',
    'multiple_choice',
    '["n an approach flap approach down to 180 ft AGL", "n a full flap approach down to 180 AGL", "after takeoff as soon as climbing above 180 AGL", "n takeoff and landing as long as just the yow damper is used"]'::jsonb,
    'Correct answer: n an approach flap approach down to 180 ft AGL. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.27.',
    80
  ),
  (
    'sys-prac-081',
    'systems-practice-test',
    'The MFD has a key but that function is not available on that unit in the T-44CC..',
    'WX',
    'multiple_choice',
    '["WX", "AUX", "TERR", "MAP"]'::jsonb,
    'Correct answer: WX. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.28.',
    81
  ),
  (
    'sys-prac-082',
    'systems-practice-test',
    'deselect that feature on your retum to NAS Corpus. You_..',
    'will have no terrain warmings available at all enroute or af NAS Corpus',
    'multiple_choice',
    '["will have no terrain warmings available at all enroute or af NAS Corpus", "will still obtain terrain warnings on short final into NAS Corpus", "will still have visual, but not aural, warnings available while enroute", "will have aural, but not visual, warnings available enroute and on short final into NAS Corpus"]'::jsonb,
    'Correct answer: will have no terrain warmings available at all enroute or af NAS Corpus. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.28.',
    82
  ),
  (
    'sys-prac-083',
    'systems-practice-test',
    'To use a preset frequency in the V/UHF transceiver you must first..',
    'press the PRE key',
    'multiple_choice',
    '["press the PRE key", "press the ENT key", "press the MAN key", "press the 4 key"]'::jsonb,
    'Correct answer: press the PRE key. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.28.',
    83
  ),
  (
    'sys-prac-084',
    'systems-practice-test',
    'In order to use the CDU to tune a COMM radio, NAVAID, ortranspond eryou push..',
    'the TUN button',
    'multiple_choice',
    '["the TUN button", "the IDX button", "the LEGS button", "you cannot use the CDU to tune those items"]'::jsonb,
    'Correct answer: the TUN button. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.29.',
    84
  ),
  (
    'sys-prac-085',
    'systems-practice-test',
    'The weather radar will detect weather out to 300 nm but when WX+T is selected, the range is active out to nm and the highest precipitation and turbulence show as a color..',
    '50; magenta',
    'multiple_choice',
    '["50; magenta", "50; green", "300; green", "300; magento"]'::jsonb,
    'Correct answer: 50; magenta. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.29.',
    85
  ),
  (
    'sys-prac-086',
    'systems-practice-test',
    'The maximum allowable ramp weight is and the maximum landing weight is..',
    '9710 lb; 9168 lb',
    'multiple_choice',
    '["9710 lb; 9168 lb", "9168 lb; 8400 lb", "9650 lb; 9168 lb", "9710 lb; 9650 lb"]'::jsonb,
    'Correct answer: 9710 lb; 9168 lb. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.29.',
    86
  ),
  (
    'sys-prac-087',
    'systems-practice-test',
    'The yaw damper..',
    'A and C',
    'multiple_choice',
    '["A and C", "is always engaged if the autopilot is engoged", "is automatically engaged above 18,000 f", "con be used by itself"]'::jsonb,
    'Correct answer: A and C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.30.',
    87
  ),
  (
    'sys-prac-088',
    'systems-practice-test',
    'The maximum torque allowed for takeoff is..',
    '1315 ft-lb and can be used unless limited by density altitude or temperature',
    'multiple_choice',
    '["1315 ft-lb and can be used unless limited by density altitude or temperature", "limited by the torque limiter", "1520 ft-lb and can be used on a low altitude, cold day takeoff", "is limited by the dual oil interface"]'::jsonb,
    'Correct answer: 1315 ft-lb and can be used unless limited by density altitude or temperature. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.30.',
    88
  ),
  (
    'sys-prac-089',
    'systems-practice-test',
    'You have landed at your cross-country overight stop and hail is forecast You ask the base operator to hangar your aircraft. He asks how high, wide and long the plane is You say..',
    'about 14.3 ft high, 50.3 ft wide, and 35.5 ft long',
    'multiple_choice',
    '["about 14.3 ft high, 50.3 ft wide, and 35.5 ft long", "about 13.4 ft high, 50.3 ft wide, and 35.5 ft long", "about 14.3 ft high, 35.5 ft wide, and 55 ft long", "about 15.5 ft high, 53.5 ft wide, and 37 ft long"]'::jsonb,
    'Correct answer: about 14.3 ft high, 50.3 ft wide, and 35.5 ft long. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.30.',
    89
  ),
  (
    'sys-prac-090',
    'systems-practice-test',
    'The maxımum cross-wind component for landing is kts, unless the flaps are full down, in which case it KtS..',
    '20;20',
    'multiple_choice',
    '["20;20", "15; 20", "20; 10", "20; 15"]'::jsonb,
    'Correct answer: 20;20. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.31.',
    90
  ),
  (
    'sys-prac-091',
    'systems-practice-test',
    'The V/UHF radio can be used for transmitting by the..',
    'pilot and copilot',
    'multiple_choice',
    '["pilot and copilot", "pilot, copilot, and observer", "pilot and observer", "copilot and observer"]'::jsonb,
    'Correct answer: pilot and copilot. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.31.',
    91
  ),
  (
    'sys-prac-092',
    'systems-practice-test',
    'The T-44CC aircraft ELT must be tumed ON as part of preflight..',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.31.',
    92
  ),
  (
    'sys-prac-093',
    'systems-practice-test',
    'The pilot''s and co-pilot''s shoulder hamesses..',
    'will lock with a 2 to 3 G deceleration',
    'multiple_choice',
    '["will lock with a 2 to 3 G deceleration", "will lock if 2 to 3 radial G''s are pulled", "will lock with a 2 to 3 lateral G''s are pulled", "can be manually locked by using the manual lock handle"]'::jsonb,
    'Correct answer: will lock with a 2 to 3 G deceleration. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.31.',
    93
  ),
  (
    'sys-prac-094',
    'systems-practice-test',
    'You and the co-pilot have acted quickly to reduce electrical loads following a dual generator failure The battery ammeter is showing a 40 amp discharge. The main battery should last about _ and the auxiliary..',
    'I one hour; 30 minutes',
    'multiple_choice',
    '["I one hour; 30 minutes", "battery should last for if needed", "½ hour ; 30 minutes", "½ hour; 2.5 hours"]'::jsonb,
    'Correct answer: I one hour; 30 minutes. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.32.',
    94
  ),
  (
    'sys-prac-095',
    'systems-practice-test',
    'During pre-flight inspection, you notice the main battery voltage is 19 volts. Your best course of action is to..',
    'call for an APU to charge the battery',
    'multiple_choice',
    '["call for an APU to charge the battery", "stort the right engine first using the battery", "call for an APU to start the left engine", "call for an APU to start the right engine"]'::jsonb,
    'Correct answer: call for an APU to charge the battery. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.32.',
    95
  ),
  (
    'sys-prac-096',
    'systems-practice-test',
    'The right generator is failing intemally and the output voltage is dropping. The unit that senses this and disconnects the generator from the bus at a certain under-voltage is called the _..',
    'right main; generator contral box (panel)',
    'multiple_choice',
    '["right main; generator contral box (panel)", "battery; generator control box (panel)", "right main; DC-to-DC converter", "left main; paralleling circuit"]'::jsonb,
    'Correct answer: right main; generator contral box (panel). Sources: Systems Practice Test (150 Questions) - Answers.pdf p.32.',
    96
  ),
  (
    'sys-prac-097',
    'systems-practice-test',
    'If the right current limiter fails in flight, the aircrew would notice..',
    'possibly nothing, possibly a load-meter split greater than 0.1 to 0.2 load',
    'multiple_choice',
    '["possibly nothing, possibly a load-meter split greater than 0.1 to 0.2 load", "the battery to show a discharge", "a failure of the co-pilot''s PFD", "the right fuel quantity gauge go to zero"]'::jsonb,
    'Correct answer: possibly nothing, possibly a load-meter split greater than 0.1 to 0.2 load. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.33.',
    97
  ),
  (
    'sys-prac-098',
    'systems-practice-test',
    'The DC-to-DC converters ensurea constant28DCto the during periods of high DC demand..',
    'PFD and AHRS',
    'multiple_choice',
    '["PFD and AHRS", "such as an airbome engine start", "PFD and RTU", "AHRS and ADC"]'::jsonb,
    'Correct answer: PFD and AHRS. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.33.',
    98
  ),
  (
    'sys-prac-099',
    'systems-practice-test',
    'Ifthe engine compressor progressive bleed valve fails to close completely..',
    'both C and D are possible',
    'multiple_choice',
    '["both C and D are possible", "a compressor stall could occur at high rpm", "a compressor stall could occur at low гpm", "you may not be able to obtain takeoff power"]'::jsonb,
    'Correct answer: both C and D are possible. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.34.',
    99
  ),
  (
    'sys-prac-100',
    'systems-practice-test',
    'The engine operating condition labeled MAX. CONTINUOUS is used for..',
    'emergency use at the discretion of the pilot',
    'multiple_choice',
    '["emergency use at the discretion of the pilot", "long range cruising", "normal cruising after the climb is completed", "exlending TBO [time between overhauls)"]'::jsonb,
    'Correct answer: emergency use at the discretion of the pilot. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.34.',
    100
  ),
  (
    'sys-prac-101',
    'systems-practice-test',
    'Engine oil _ and the oil tank contains of oil..',
    'perates the prop pitch change mechanism and torquemeter system; 9 quarts',
    'multiple_choice',
    '["perates the prop pitch change mechanism and torquemeter system; 9 quarts", "cools and lubricates the engine; 9 gallons", "cools and lubricates the engine; 14 quarts", "perates the prop pitch change mechanism and torquemeter system; 14 quarts"]'::jsonb,
    'Correct answer: perates the prop pitch change mechanism and torquemeter system; 9 quarts. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.34.',
    101
  ),
  (
    'sys-prac-102',
    'systems-practice-test',
    'NATOPS start procedures state the maximum ITT on start to be but you will put the condition lever to..',
    '1090 deg C; 925 deg C',
    'multiple_choice',
    '["1090 deg C; 925 deg C", "FUEL CUTOFF if the ITT appears likely to exceed", "790 deg C; 1090 deg C", "925 deg C for 2 seconds; 790 deg C"]'::jsonb,
    'Correct answer: 1090 deg C; 925 deg C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.35.',
    102
  ),
  (
    'sys-prac-103',
    'systems-practice-test',
    'The propeller blades are driven to higher pitch angles by the action of ,such as when you..',
    'return springs and counter weights; select 1900 rpm after takeoff',
    'multiple_choice',
    '["return springs and counter weights; select 1900 rpm after takeoff", "il pressure; select high rpm with the prop levers just before landing", "il pressure; select 1900 rpm at about 300 feet after tokeoff", "return springs and counter weights; select high rpm just before landing"]'::jsonb,
    'Correct answer: return springs and counter weights; select 1900 rpm after takeoff. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.35.',
    103
  ),
  (
    'sys-prac-104',
    'systems-practice-test',
    'The PROP GOVERNOR TEST switch enables testing of the..',
    'verspeed governor',
    'multiple_choice',
    '["verspeed governor", "torque and ITT", "fuel topping governor", "primary governor"]'::jsonb,
    'Correct answer: verspeed governor. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.36.',
    104
  ),
  (
    'sys-prac-105',
    'systems-practice-test',
    'raise the gear you accidentally knocked the left power lever to idle and the left torque went to 100 ft-lbs. This will..',
    'extinguishing of both AUTOFEATHER ARMED lights but no prop feathering',
    'multiple_choice',
    '["extinguishing of both AUTOFEATHER ARMED lights but no prop feathering", "result in", "extinguishing of the LH AUTOFEATHER ARMED light and feathering of the right prop", "extinguishing of both AUTOFEATHER ARMED lights and feathering of the right prop"]'::jsonb,
    'Correct answer: extinguishing of both AUTOFEATHER ARMED lights but no prop feathering. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.36.',
    105
  ),
  (
    'sys-prac-106',
    'systems-practice-test',
    'The yellow PROP REV NOT READY light will illuminate if _..',
    'the gear handle is down and the prop levers are not full forward',
    'multiple_choice',
    '["the gear handle is down and the prop levers are not full forward", "the gear handle is up and condition levers are not at high idle", "the gear handle is down and the power levers are aft of the idle position", "the gear hendle is up and the prop levers are not full forward"]'::jsonb,
    'Correct answer: the gear handle is down and the prop levers are not full forward. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.36.',
    106
  ),
  (
    'sys-prac-107',
    'systems-practice-test',
    'While performing a tum pattem in the Seagull area the yellow FUEL CROSSFEED light illuminates and the fault..',
    'ailure of a boost pump; close the crossfeed valve to identify the foiled pump',
    'multiple_choice',
    '["ailure of a boost pump; close the crossfeed valve to identify the foiled pump", "waring light is flashing. This indicates", "failure of the crossfeed valve", "failure of a boost pump and an engine is in suction lift mode"]'::jsonb,
    'Correct answer: ailure of a boost pump; close the crossfeed valve to identify the foiled pump. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.37.',
    107
  ),
  (
    'sys-prac-108',
    'systems-practice-test',
    'If the right boost pump circuit breaker pops (trips) in flight, you will notice..',
    'perhaps an audible pop but no annunciator lights',
    'multiple_choice',
    '["perhaps an audible pop but no annunciator lights", "a flashing fault warning light", "a FUEL CROSSFEED light", "RH FUEL PRESSURE light illuminating momentarily"]'::jsonb,
    'Correct answer: perhaps an audible pop but no annunciator lights. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.37.',
    108
  ),
  (
    'sys-prac-109',
    'systems-practice-test',
    'nacelle left side, 600 total200 nacelle right side. No annunciator lights are illuminated and all fuel switches and..',
    'the right nacelle low level (42 gallon) float switch has failed but transfer override should regain transfer',
    'multiple_choice',
    '["the right nacelle low level (42 gallon) float switch has failed but transfer override should regain transfer", "circuit breakers are in their normal positions. This could mean ]", "nothing, this could be normal", "the right transfer pump has failed"]'::jsonb,
    'Correct answer: the right nacelle low level (42 gallon) float switch has failed but transfer override should regain transfer. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.37.',
    109
  ),
  (
    'sys-prac-110',
    'systems-practice-test',
    'On a cross country, the left boost pump failed. After referring to the appropriate checklist, you decide to use..',
    'above 13K',
    'multiple_choice',
    '["above 13K", "suction lift for the left engine. You have", "access to all the fuel; you have to log the time and could lose power and eventually flame out in a rapid climb", "to rely on gravity feed which will kick in when the nacelle tank falls below 3/8 full"]'::jsonb,
    'Correct answer: above 13K. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.38.',
    110
  ),
  (
    'sys-prac-111',
    'systems-practice-test',
    'When trimming the elevator electrically, operator must pull down on the dual-element thumb switch to trim up and push up the switch to trim down. This is because the elevator trim tab is an anti-servo tab and operates..',
    'False',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: False. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.38.',
    111
  ),
  (
    'sys-prac-112',
    'systems-practice-test',
    'The flight guidance system can be coupled to either the pilot''s or copilot''s Flight Guidance Computer (FGC)..',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.38.',
    112
  ),
  (
    'sys-prac-113',
    'systems-practice-test',
    'In order for the landing gear to operate electrically..',
    'the right squat switch/safety switch must be opened (weight off the wheels)',
    'multiple_choice',
    '["the right squat switch/safety switch must be opened (weight off the wheels)", "the left squat switch/safety switch must be opened (weight off the wheels)", "the left squat switch/safety switch must be closed (weight on the wheels)", "the right squat switch/safety switch must be closed (weight on the wheels)"]'::jsonb,
    'Correct answer: the right squat switch/safety switch must be opened (weight off the wheels). Sources: Systems Practice Test (150 Questions) - Answers.pdf p.38.',
    113
  ),
  (
    'sys-prac-114',
    'systems-practice-test',
    'The flight hour meter is automatically activated when airbome via the..',
    'right squat switch',
    'multiple_choice',
    '["right squat switch", "right current limiter", "left squat switch", "left uplock switch"]'::jsonb,
    'Correct answer: right squat switch. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.39.',
    114
  ),
  (
    'sys-prac-115',
    'systems-practice-test',
    'The parking brake..',
    'can only be set with the left seat brake pedals',
    'multiple_choice',
    '["can only be set with the left seat brake pedals", "con only be set with the right seat broke pedals", "con be set with either right or left seat brake pedals", "incorperales o compulerizd anti-lock system for wat runwoys"]'::jsonb,
    'Correct answer: can only be set with the left seat brake pedals. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.39.',
    115
  ),
  (
    'sys-prac-116',
    'systems-practice-test',
    'You were using considerable left nosewheel steering/rudder to counter a crosswind on takeoff roll. As you rotate..',
    'the nosewheel will be automatically centered and nosewheel steering disengaged',
    'multiple_choice',
    '["the nosewheel will be automatically centered and nosewheel steering disengaged", "and become airbome and raise the gear,", "you must release the electric NWS switch so the nosewheel will center", "you must step on the brakes to stop wheel rotation in the wheel wells"]'::jsonb,
    'Correct answer: the nosewheel will be automatically centered and nosewheel steering disengaged. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.39.',
    116
  ),
  (
    'sys-prac-117',
    'systems-practice-test',
    'The landing gear WARN HORN SILENCE button will work _..',
    'if the flops are up',
    'multiple_choice',
    '["if the flops are up", "if the flaps are up or at the approach position", "if the power levers are below the 79% position in any flap position", "if the flaps are down and the power levers are above the 79% position"]'::jsonb,
    'Correct answer: if the flops are up. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.40.',
    117
  ),
  (
    'sys-prac-118',
    'systems-practice-test',
    'With the CABIN TEMP MODE switch in MAN COOL position rotating the CABIN TEMP switch to the full decrease..',
    'have no effect on the heat exchanger bypass valve position',
    'multiple_choice',
    '["have no effect on the heat exchanger bypass valve position", "position will", "ensure maximum cooling of the cabin", "reset the MANUAL TEMP control to full decrease"]'::jsonb,
    'Correct answer: have no effect on the heat exchanger bypass valve position. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.40.',
    118
  ),
  (
    'sys-prac-119',
    'systems-practice-test',
    'Putting the CABIN PRESS DUMP TEST switch to the DUMP position could be done and would..',
    'for smoke and fume elimination; open the safety valve and ram air door to allow air to flow through the cabin',
    'multiple_choice',
    '["for smoke and fume elimination; open the safety valve and ram air door to allow air to flow through the cabin", "to reset the outflow valve and restore normal pressurization", "to test the pressurization system before takeoff, close the safety valve", "to troubleshoot an unsafe right main gear on down selection; help determine if the right main geor has"]'::jsonb,
    'Correct answer: for smoke and fume elimination; open the safety valve and ram air door to allow air to flow through the cabin. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.40.',
    119
  ),
  (
    'sys-prac-120',
    'systems-practice-test',
    'Rain is forecast for your first cross-country refueling stop. Before takeoff you could..',
    'test the windshield wipers if you asked the line crew to throw some water on the windshield first (perhaps',
    'multiple_choice',
    '["test the windshield wipers if you asked the line crew to throw some water on the windshield first (perhaps", "test the wipers in the SLOW mode as long as the line crew has a fan on the windshield", "before engine stort,", "go ahead and test the windshield wipers even though it is not raining here"]'::jsonb,
    'Correct answer: test the windshield wipers if you asked the line crew to throw some water on the windshield first (perhaps. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.41.',
    120
  ),
  (
    'sys-prac-121',
    'systems-practice-test',
    'The pneumatic system provides suction (vacuum) which can be used to..',
    'A and C',
    'multiple_choice',
    '["A and C", "deflate the wing leading edge boots", "deflate the cabin door seal", "operate the rate gyro for the tum needle"]'::jsonb,
    'Correct answer: A and C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.41.',
    121
  ),
  (
    'sys-prac-122',
    'systems-practice-test',
    'A small green circle on the HSl shows..',
    'the aircraft''s drift angle',
    'multiple_choice',
    '["the aircraft''s drift angle", "½ BANK has been selected on the FGP", "compass errors (comparator) if it turns red", "the deviation from course (set on the CDI)"]'::jsonb,
    'Correct answer: the aircraft''s drift angle. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.41.',
    122
  ),
  (
    'sys-prac-123',
    'systems-practice-test',
    'Setting the AHRS NORM switch to the number 2 position on the reversionary panel would be done if..',
    'the left side heading and attitude information becomes unusable',
    'multiple_choice',
    '["the left side heading and attitude information becomes unusable", "the left side altitude and airspeed information becomes unusable", "the right side altitude and airspeed information becomes unusable", "the right side heading and attitude information becomes unusable"]'::jsonb,
    'Correct answer: the left side heading and attitude information becomes unusable. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.42.',
    123
  ),
  (
    'sys-prac-124',
    'systems-practice-test',
    'The ALTERNATE position of the pilot emergency static air source switch provides..',
    'static air pressure information to ADC1 and the ESIS ADC',
    'multiple_choice',
    '["static air pressure information to ADC1 and the ESIS ADC", "static air pressure information to ADC1 and ADC2", "static air pressure information to the ADCs selected on the reversionary ponel", "pitot and static air pressure information to ADC1 only"]'::jsonb,
    'Correct answer: static air pressure information to ADC1 and the ESIS ADC. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.42.',
    124
  ),
  (
    'sys-prac-125',
    'systems-practice-test',
    'To set or check the "V speeds" (V1, V2, Vref, VT, VR) for display on the airspeed scale, you would first press the..',
    'REFS button on the DCP',
    'multiple_choice',
    '["REFS button on the DCP", "FORMAT LSK (line select key on the PFD)", "NAV/BRG button on the DCP", "SPEED knob on the FGP (can be done by either pilot)"]'::jsonb,
    'Correct answer: REFS button on the DCP. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.42.',
    125
  ),
  (
    'sys-prac-126',
    'systems-practice-test',
    'Airbomne with the weather radar in WX mode the range is . - Switching to the WX+T mode will provide a range of This can be displayed on the HSI if it is in the mode..',
    'Weather',
    'multiple_choice',
    '["Weather", "50 nm; 300 nm; 120 arc", "50 nm; 300 nm; 360", "300 nm; 50 nm; 120 arc"]'::jsonb,
    'Correct answer: Weather. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.43.',
    126
  ),
  (
    'sys-prac-127',
    'systems-practice-test',
    'The ADF system is contained within the and to navigate using the ADF you would use the..',
    'NAV-1 receiver; single needle',
    'multiple_choice',
    '["NAV-1 receiver; single needle", "NAV-2 receiver; single needle", "NAV.1 receiver; single needle and CDI", "NAV-2 receiver; double needle"]'::jsonb,
    'Correct answer: NAV-1 receiver; single needle. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.43.',
    127
  ),
  (
    'sys-prac-128',
    'systems-practice-test',
    'The yaw damper (YD)_ and uses the to keep the..',
    'can be engoged separately from the AP; rudder servo; yaw rate zero',
    'multiple_choice',
    '["can be engoged separately from the AP; rudder servo; yaw rate zero", "cannot be engaged separately from the AP, rudder servo; yaw rate zero", "can be engoged separately from the AP; aileron servo; CDI centered in NAV mode", "cannot be engaged separately from the AP; cileron servo; aircraft on the heading bug"]'::jsonb,
    'Correct answer: can be engoged separately from the AP; rudder servo; yaw rate zero. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.43.',
    128
  ),
  (
    'sys-prac-129',
    'systems-practice-test',
    'In flight the electric elevator trim activates in the nose up direction and it is not your instructor doing it. A good..',
    'reaker betore releasing the butfor',
    'multiple_choice',
    '["reaker betore releasing the butfor", "push the red AP/YD discornect button to the first detent, controi the otfitude while asking your instructer to course of action would be to", "push and hold the red AP/YD disconnect button to the bottom (second) detent and pull the PITCH TRIM circui pull the MASTER POWER circuit breaker", "grab the manual elevator trim wheel and stop it from turning any more then retrim"]'::jsonb,
    'Correct answer: reaker betore releasing the butfor. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.44.',
    129
  ),
  (
    'sys-prac-130',
    'systems-practice-test',
    'Before flight, manual position updates to the FMS can be made on the page on the CDU..',
    'POS INIT',
    'multiple_choice',
    '["POS INIT", "PERF", "FPLN", "DEP ARR"]'::jsonb,
    'Correct answer: POS INIT. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.44.',
    130
  ),
  (
    'sys-prac-131',
    'systems-practice-test',
    'When either go-around switch is pressed..',
    'A and C',
    'multiple_choice',
    '["A and C", "the autopilot disconnects", "the flight director command bars pitch to the current aircraft attitude", "the flight director command bars pitch to 7 degrees nose up"]'::jsonb,
    'Correct answer: A and C. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.45.',
    131
  ),
  (
    'sys-prac-132',
    'systems-practice-test',
    'The T-44CC flight management system (FMS) uses to compute present position...',
    'blended inputs from both VORs, DME, and GPS',
    'multiple_choice',
    '["blended inputs from both VORs, DME, and GPS", "GPS only", "FPLN and RAIM information", "inertial navigation sensors and multiple DME interrogation"]'::jsonb,
    'Correct answer: blended inputs from both VORs, DME, and GPS. Sources: Systems Practice Test (150 Questions) - Answers.pdf p.45.',
    132
  ),
  (
    'sys-rev-001',
    'systems-review-questions',
    'WING SPAN..',
    '50 FT 2.9 IN',
    'multiple_choice',
    '["50 FT 2.9 IN", "14 FT 2.6 IN", "50", "3-9"]'::jsonb,
    'Correct answer: 50 FT 2.9 IN. Sources: Systems Review Questions.docx.pdf p.1.',
    1
  ),
  (
    'sys-rev-002',
    'systems-review-questions',
    'MAX RAMP WEIGHT..',
    '9710 LBS',
    'multiple_choice',
    '["9710 LBS", "9168 LBS", "49", "70"]'::jsonb,
    'Correct answer: 9710 LBS. Sources: Systems Review Questions.docx.pdf p.1.',
    2
  ),
  (
    'sys-rev-003',
    'systems-review-questions',
    'MAX LAND WEIGHT..',
    '9168 LBS',
    'multiple_choice',
    '["9168 LBS", "9710 LBS", "49", "70"]'::jsonb,
    'Correct answer: 9168 LBS. Sources: Systems Review Questions.docx.pdf p.1.',
    3
  ),
  (
    'sys-rev-004',
    'systems-review-questions',
    'VMO and (changes ___KIAS per ___ ft above ___MSL',
    '227 KIAS, 4 KIAS/1000’ ABOVE 15,500 ft MSL',
    'multiple_choice',
    '["227 KIAS, 4 KIAS/1000’ ABOVE 15,500 ft MSL", "4.7", "4.9", "110 KIAS"]'::jsonb,
    'Correct answer: 227 KIAS, 4 KIAS/1000’ ABOVE 15,500 ft MSL. Sources: Systems Review Questions.docx.pdf p.1.',
    4
  ),
  (
    'sys-rev-005',
    'systems-review-questions',
    'Landing Limitations? (3)..',
    'flared landings only; max sink rate = 600 fpm; max xwind = 20 kts',
    'multiple_choice',
    '["flared landings only; max sink rate = 600 fpm; max xwind = 20 kts", "15 kts", "25 kts", "30 kts"]'::jsonb,
    'Correct answer: flared landings only; max sink rate = 600 fpm; max xwind = 20 kts. Sources: Systems Review Questions.docx.pdf p.1.',
    5
  ),
  (
    'sys-rev-006',
    'systems-review-questions',
    'Min crew with passengers?',
    'AC COMMANDER +; 2nd o pilot, IUT, PIU, SNA',
    'multiple_choice',
    '["AC COMMANDER +; 2nd o pilot, IUT, PIU, SNA", "1st = disconnect auto pilot and YD; 2nd = disconnect ELECTRIC TRIM", "49", "70"]'::jsonb,
    'Correct answer: AC COMMANDER +; 2nd o pilot, IUT, PIU, SNA. Sources: Systems Review Questions.docx.pdf p.1.',
    6
  ),
  (
    'sys-rev-007',
    'systems-review-questions',
    'ELT has _____ battery. Transmit for ___ hours',
    'Self-contained battery; 48 hrs',
    'multiple_choice',
    '["Self-contained battery; 48 hrs", "48 either side", "BATTERY POWER; 42 amp hours for 10 minutes", "Yes as long as gens good; 24 V, battery no longer charging"]'::jsonb,
    'Correct answer: Self-contained battery; 48 hrs. Sources: Systems Review Questions.docx.pdf p.1.',
    7
  ),
  (
    'sys-rev-008',
    'systems-review-questions',
    'Rubber door seal pressure provided by____',
    'Pneumatic air (bleed air? Pg 1-10 workbook)',
    'multiple_choice',
    '["Pneumatic air (bleed air? Pg 1-10 workbook)", "49", "70", "No"]'::jsonb,
    'Correct answer: Pneumatic air (bleed air? Pg 1-10 workbook). Sources: Systems Review Questions.docx.pdf p.1.',
    8
  ),
  (
    'sys-rev-009',
    'systems-review-questions',
    'DO NOT OPEN _____ WHILE AIRCRAFT PRESSURIZED',
    'Emergency Exit Hatch',
    'multiple_choice',
    '["Emergency Exit Hatch", "7:1", "3-9", "NAV 1"]'::jsonb,
    'Correct answer: Emergency Exit Hatch. Sources: Systems Review Questions.docx.pdf p.1.',
    9
  ),
  (
    'sys-rev-010',
    'systems-review-questions',
    '4 sources of DC POWER..',
    'Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp',
    'multiple_choice',
    '["Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp", "250 amps", "325 amps", "100 amps"]'::jsonb,
    'Correct answer: Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp. Sources: Systems Review Questions.docx.pdf p.1.',
    10
  ),
  (
    'sys-rev-011',
    'systems-review-questions',
    'HOT BAT BUS single powered?',
    'L/R fire exting; Threshold lights',
    'multiple_choice',
    '["L/R fire exting; Threshold lights", "L/R GEN OUT light and; Flashing FAULT WARN", "XFEED VALVE; L/R BOOST PUMP; L/R FIREWALL SHUTOFF", "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp"]'::jsonb,
    'Correct answer: L/R fire exting; Threshold lights. Sources: Systems Review Questions.docx.pdf p.2.',
    11
  ),
  (
    'sys-rev-012',
    'systems-review-questions',
    'HOT BAT BUS Dual powered?',
    'XFEED VALVE; L/R BOOST PUMP; L/R FIREWALL SHUTOFF',
    'multiple_choice',
    '["XFEED VALVE; L/R BOOST PUMP; L/R FIREWALL SHUTOFF", "L/R fire exting; Threshold lights", "L/R GEN OUT light and; Flashing FAULT WARN", "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp"]'::jsonb,
    'Correct answer: XFEED VALVE; L/R BOOST PUMP; L/R FIREWALL SHUTOFF. Sources: Systems Review Questions.docx.pdf p.2.',
    12
  ),
  (
    'sys-rev-013',
    'systems-review-questions',
    'GEN malfunction: first indications?',
    'L/R GEN OUT light and; Flashing FAULT WARN',
    'multiple_choice',
    '["L/R GEN OUT light and; Flashing FAULT WARN", "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp", "L/R fire exting; Threshold lights", "XFEED VALVE; L/R BOOST PUMP; L/R FIREWALL SHUTOFF"]'::jsonb,
    'Correct answer: L/R GEN OUT light and; Flashing FAULT WARN. Sources: Systems Review Questions.docx.pdf p.2.',
    13
  ),
  (
    'sys-rev-014',
    'systems-review-questions',
    'Single Gen failure: steps?',
    'Turn gen off, attempt reset; Unsuccessful? Turn gen off and perform current; limiter check –see page 2-12',
    'multiple_choice',
    '["Turn gen off, attempt reset; Unsuccessful? Turn gen off and perform current; limiter check –see page 2-12", "Not initially; Discharging –see page 2-13", "14 FT 2.6 IN", "50 FT 2.9 IN"]'::jsonb,
    'Correct answer: Turn gen off, attempt reset; Unsuccessful? Turn gen off and perform current; limiter check –see page 2-12. Sources: Systems Review Questions.docx.pdf p.2.',
    14
  ),
  (
    'sys-rev-015',
    'systems-review-questions',
    'Dual Gen failure: If both lights on and gen do not reset you are running on ____ power exclusively. o Last for ____ amp hours, as few as ____ minutes',
    'BATTERY POWER; 42 amp hours for 10 minutes',
    'multiple_choice',
    '["BATTERY POWER; 42 amp hours for 10 minutes", "250 amps", "325 amps", "100 amps"]'::jsonb,
    'Correct answer: BATTERY POWER; 42 amp hours for 10 minutes. Sources: Systems Review Questions.docx.pdf p.2.',
    15
  ),
  (
    'sys-rev-016',
    'systems-review-questions',
    'Dual Current Limiter Fail: All equipment still powered?',
    'Yes as long as gens good; 24 V, battery no longer charging',
    'multiple_choice',
    '["Yes as long as gens good; 24 V, battery no longer charging", "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp", "No", "Yes"]'::jsonb,
    'Correct answer: Yes as long as gens good; 24 V, battery no longer charging. Sources: Systems Review Questions.docx.pdf p.2.',
    16
  ),
  (
    'sys-rev-017',
    'systems-review-questions',
    'Gen fail with OPPOSITE side current limiter: equipment lost?',
    'Not initially; Discharging –see page 2-13',
    'multiple_choice',
    '["Not initially; Discharging –see page 2-13", "DOES NOT", "14 FT 2.6 IN", "50 FT 2.9 IN"]'::jsonb,
    'Correct answer: Not initially; Discharging –see page 2-13. Sources: Systems Review Questions.docx.pdf p.2.',
    17
  ),
  (
    'sys-rev-018',
    'systems-review-questions',
    'Compression ratio =..',
    '7:1',
    'multiple_choice',
    '["7:1", "4.7", "NAV 1", "C-OM 1; R-TU; A-UDIO (PILOT); N-AV 1; E-SIS"]'::jsonb,
    'Correct answer: 7:1. Sources: Systems Review Questions.docx.pdf p.3.',
    18
  ),
  (
    'sys-rev-019',
    'systems-review-questions',
    'When N1 reads 100%, Gas gen/comp speed=..',
    '37,500 rpm',
    'multiple_choice',
    '["37,500 rpm", "2200 rpm", "1900 rpm", "2332 rpm"]'::jsonb,
    'Correct answer: 37,500 rpm. Sources: Systems Review Questions.docx.pdf p.3.',
    19
  ),
  (
    'sys-rev-020',
    'systems-review-questions',
    'When N1 reads 101.5%, Gas gen/comp speed=..',
    '38,000 rpm',
    'multiple_choice',
    '["38,000 rpm", "2200 rpm", "1900 rpm", "2332 rpm"]'::jsonb,
    'Correct answer: 38,000 rpm. Sources: Systems Review Questions.docx.pdf p.3.',
    20
  ),
  (
    'sys-rev-021',
    'systems-review-questions',
    'Approx. ____% intake air mixed with fuel',
    '25%',
    'multiple_choice',
    '["25%", "87; 15; -5; -11; 25-35", "49", "70"]'::jsonb,
    'Correct answer: 25%. Sources: Systems Review Questions.docx.pdf p.3.',
    21
  ),
  (
    'sys-rev-022',
    'systems-review-questions',
    '_____ fuel nozzles (___primary and ____ secondary)',
    '14, 10 primary, 4 secondary; 2 igniter plugs',
    'multiple_choice',
    '["14, 10 primary, 4 secondary; 2 igniter plugs", "14 FT 2.6 IN", "14", "4.7"]'::jsonb,
    'Correct answer: 14, 10 primary, 4 secondary; 2 igniter plugs. Sources: Systems Review Questions.docx.pdf p.3.',
    22
  ),
  (
    'sys-rev-023',
    'systems-review-questions',
    'RGB directly connected to _____',
    'Power turbine',
    'multiple_choice',
    '["Power turbine", "BATTERY POWER; 42 amp hours for 10 minutes", "System armed; BOTH power leverS above 90% N1", "Both power levers retarded below 79% N1 rpm; FLAPS beyond apprch"]'::jsonb,
    'Correct answer: Power turbine. Sources: Systems Review Questions.docx.pdf p.3.',
    23
  ),
  (
    'sys-rev-024',
    'systems-review-questions',
    'Power turbine at 33,000 rpm, prop spd:..',
    '2200 rpm',
    'multiple_choice',
    '["2200 rpm", "1900 rpm", "2332 rpm", "1800-2200"]'::jsonb,
    'Correct answer: 2200 rpm. Sources: Systems Review Questions.docx.pdf p.3.',
    24
  ),
  (
    'sys-rev-025',
    'systems-review-questions',
    'Power turbine at 28,500 rpm, prop spd:..',
    '1900 rpm',
    'multiple_choice',
    '["1900 rpm", "2200 rpm", "2332 rpm", "37,500 rpm"]'::jsonb,
    'Correct answer: 1900 rpm. Sources: Systems Review Questions.docx.pdf p.3.',
    25
  ),
  (
    'sys-rev-026',
    'systems-review-questions',
    'OIL fuel heater: begins to bypass at _____, full bypass at ____.',
    'F; 70 DEGREES; 90 DEGREES F',
    'multiple_choice',
    '["F; 70 DEGREES; 90 DEGREES F", "70", "System armed; BOTH power leverS above 90% N1", "49"]'::jsonb,
    'Correct answer: F; 70 DEGREES; 90 DEGREES F. Sources: Systems Review Questions.docx.pdf p.3.',
    26
  ),
  (
    'sys-rev-027',
    'systems-review-questions',
    'STUDY diagram power quadrant fig 3-3 controls pg..',
    '3-9',
    'multiple_choice',
    '["3-9", "4.9", "50 FT 2.9 IN", "Chart on 3-12; Takeoff = max allowable"]'::jsonb,
    'Correct answer: 3-9. Sources: Systems Review Questions.docx.pdf p.3.',
    27
  ),
  (
    'sys-rev-028',
    'systems-review-questions',
    'Power Lever connected to..',
    'Cam box -> FCU and beta linkages',
    'multiple_choice',
    '["Cam box -> FCU and beta linkages", "7:1", "3-9", "NAV 1"]'::jsonb,
    'Correct answer: Cam box -> FCU and beta linkages. Sources: Systems Review Questions.docx.pdf p.3.',
    28
  ),
  (
    'sys-rev-029',
    'systems-review-questions',
    'Condition Lever connected to..',
    'SCU (starter control unit)',
    'multiple_choice',
    '["SCU (starter control unit)", "7:1", "3-9", "NAV 1"]'::jsonb,
    'Correct answer: SCU (starter control unit). Sources: Systems Review Questions.docx.pdf p.3.',
    29
  ),
  (
    'sys-rev-030',
    'systems-review-questions',
    'Power Lever ranges: What power lever cntrls o A = o B = o REVERSE =..',
    'A = N1 ONLY; B = BLADE ANGLE; REVERSE = BOTH',
    'multiple_choice',
    '["A = N1 ONLY; B = BLADE ANGLE; REVERSE = BOTH", "System armed; BOTH power leverS above 90% N1", "Both power levers retarded below 79% N1 rpm; FLAPS beyond apprch", "flared landings only; max sink rate = 600 fpm; max xwind = 20 kts"]'::jsonb,
    'Correct answer: A = N1 ONLY; B = BLADE ANGLE; REVERSE = BOTH. Sources: Systems Review Questions.docx.pdf p.3.',
    30
  ),
  (
    'sys-rev-031',
    'systems-review-questions',
    'Study chart on 3-12 o Max allowable: AKA _____',
    'Chart on 3-12; Takeoff = max allowable',
    'multiple_choice',
    '["Chart on 3-12; Takeoff = max allowable", "3-9", "42 on; 51 off or 59", "Pressure switch detect <3 psi; PUMP TOLD TO RUN"]'::jsonb,
    'Correct answer: Chart on 3-12; Takeoff = max allowable. Sources: Systems Review Questions.docx.pdf p.3.',
    31
  ),
  (
    'sys-rev-032',
    'systems-review-questions',
    'ITT LIMITS (normal range, max continuous, max starting?)..',
    '400-790, 790, 1090 Celsius',
    'multiple_choice',
    '["400-790, 790, 1090 Celsius", "400 AGL dep; 1000 AGL cruise; 180 AGL aprch", "49", "70"]'::jsonb,
    'Correct answer: 400-790, 790, 1090 Celsius. Sources: Systems Review Questions.docx.pdf p.4.',
    32
  ),
  (
    'sys-rev-033',
    'systems-review-questions',
    'Blade angles: o Feather o Low pitch o Zero thrust o Reverse o Approx. cruise..',
    '87; 15; -5; -11; 25-35',
    'multiple_choice',
    '["87; 15; -5; -11; 25-35", "25%", "35 FT 6.0 IN", "227 KIAS, 4 KIAS/1000’ ABOVE 15,500 ft MSL"]'::jsonb,
    'Correct answer: 87; 15; -5; -11; 25-35. Sources: Systems Review Questions.docx.pdf p.4.',
    33
  ),
  (
    'sys-rev-034',
    'systems-review-questions',
    'Normal prop op range..',
    '1800-2200',
    'multiple_choice',
    '["1800-2200", "2200 rpm", "49", "70"]'::jsonb,
    'Correct answer: 1800-2200. Sources: Systems Review Questions.docx.pdf p.4.',
    34
  ),
  (
    'sys-rev-035',
    'systems-review-questions',
    'Primary gov fail? If overspeed N2 ____',
    '2288 +/- 40',
    'multiple_choice',
    '["2288 +/- 40", "49", "70", "No"]'::jsonb,
    'Correct answer: 2288 +/- 40. Sources: Systems Review Questions.docx.pdf p.4.',
    35
  ),
  (
    'sys-rev-036',
    'systems-review-questions',
    'Prop Gov test switch tests ______, resets to maintain b/w ____ to ____ rpm',
    'OVERSPEED GOV; 1900-2100',
    'multiple_choice',
    '["OVERSPEED GOV; 1900-2100", "1900 rpm", "49", "70"]'::jsonb,
    'Correct answer: OVERSPEED GOV; 1900-2100. Sources: Systems Review Questions.docx.pdf p.4.',
    36
  ),
  (
    'sys-rev-037',
    'systems-review-questions',
    'Fuel topping gov prevents rpm exceeding ____',
    '2332 rpm',
    'multiple_choice',
    '["2332 rpm", "2200 rpm", "1900 rpm", "37,500 rpm"]'::jsonb,
    'Correct answer: 2332 rpm. Sources: Systems Review Questions.docx.pdf p.4.',
    37
  ),
  (
    'sys-rev-038',
    'systems-review-questions',
    'Auto feather occurs if engine dies if (2)..',
    'System armed; BOTH power leverS above 90% N1',
    'multiple_choice',
    '["System armed; BOTH power leverS above 90% N1", "Both power levers retarded below 79% N1 rpm; FLAPS beyond apprch", "A = N1 ONLY; B = BLADE ANGLE; REVERSE = BOTH", "Power turbine"]'::jsonb,
    'Correct answer: System armed; BOTH power leverS above 90% N1. Sources: Systems Review Questions.docx.pdf p.4.',
    38
  ),
  (
    'sys-rev-039',
    'systems-review-questions',
    'With auto feather in armed, retarding 1 or both power levers will disengage auto feather system. T or F..',
    'True',
    'true_false',
    '["True", "False"]'::jsonb,
    'Correct answer: True. Sources: Systems Review Questions.docx.pdf p.4.',
    39
  ),
  (
    'sys-rev-040',
    'systems-review-questions',
    'Below 410 +/- 50 ft lbs=..',
    'Turns off auto feather sys for opposite engine,',
    'multiple_choice',
    '["Turns off auto feather sys for opposite engine,", "denergizes opposite auto feather light; Auto feather system ACTIVATE", "42 on; 51 off or 59", "BATTERY POWER; 42 amp hours for 10 minutes"]'::jsonb,
    'Correct answer: Turns off auto feather sys for opposite engine,. Sources: Systems Review Questions.docx.pdf p.4.',
    40
  ),
  (
    'sys-rev-041',
    'systems-review-questions',
    'Below 200 +/- 40 ft-lbs=..',
    'denergizes opposite auto feather light; Auto feather system ACTIVATE',
    'multiple_choice',
    '["denergizes opposite auto feather light; Auto feather system ACTIVATE", "Turns off auto feather sys for opposite engine,", "FUEL P Light FLICKER", "L/R GEN OUT light and; Flashing FAULT WARN"]'::jsonb,
    'Correct answer: denergizes opposite auto feather light; Auto feather system ACTIVATE. Sources: Systems Review Questions.docx.pdf p.4.',
    41
  ),
  (
    'sys-rev-042',
    'systems-review-questions',
    'LEFT prop _____, right prop = _____',
    'MASTER – slave',
    'multiple_choice',
    '["MASTER – slave", "7:1", "3-9", "NAV 1"]'::jsonb,
    'Correct answer: MASTER – slave. Sources: Systems Review Questions.docx.pdf p.4.',
    42
  ),
  (
    'sys-rev-043',
    'systems-review-questions',
    'TRANSFER SWITCHES o Pump on at ____ gal o Pump off at ___ gal or ___ if other fails',
    '42 on; 51 off or 59',
    'multiple_choice',
    '["42 on; 51 off or 59", "Chart on 3-12; Takeoff = max allowable", "BATTERY POWER; 42 amp hours for 10 minutes", "Turns off auto feather sys for opposite engine,"]'::jsonb,
    'Correct answer: 42 on; 51 off or 59. Sources: Systems Review Questions.docx.pdf p.5.',
    43
  ),
  (
    'sys-rev-044',
    'systems-review-questions',
    'If fuel transfer fails with fuel in wing tanks, up to ___ gal can be trapped',
    '28 gallon; Bypass float switches',
    'multiple_choice',
    '["28 gallon; Bypass float switches", "Jackscrew and dynamic braking (pg 7-3); Dynamic braking and limit switches", "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp", "49"]'::jsonb,
    'Correct answer: 28 gallon; Bypass float switches. Sources: Systems Review Questions.docx.pdf p.5.',
    44
  ),
  (
    'sys-rev-045',
    'systems-review-questions',
    'OVERRIDE mode bypasses _____ switches and it runs Continuously/Set amount of time?',
    'Runs CONTINUOUSLY',
    'multiple_choice',
    '["Runs CONTINUOUSLY", "7:1", "3-9", "NAV 1"]'::jsonb,
    'Correct answer: Runs CONTINUOUSLY. Sources: Systems Review Questions.docx.pdf p.5.',
    45
  ),
  (
    'sys-rev-046',
    'systems-review-questions',
    'R/L NO FUEL TRANSFER LIGHT can mean 3 things..',
    '1) Total fuel = Nacelle? – no fuel in wing tanks; 2) Total fuel > Nacelle? –depends, you need; those 28 lbs?; Yes? Try switch to OVERIDE; ▪ NFT light off = pump good; ▪ NFT light still on = pump fail, plan; for 28 lbs unusable; No? don’t use override, turn pump off,; gravity flow starts once nacelle drop to; 3/8 full; 3) Fuel in wings but Nacelle = YELLOW ARC, with; no light?; Transfer switch off?; Transfer pump CB out?; 42 gal float switch inop- override it',
    'multiple_choice',
    '["1) Total fuel = Nacelle? – no fuel in wing tanks; 2) Total fuel > Nacelle? –depends, you need; those 28 lbs?; Yes? Try switch to OVERIDE; ▪ NFT light off = pump good; ▪ NFT light still on = pump fail, plan; for 28 lbs unusable; No? don’t use override, turn pump off,; gravity flow starts once nacelle drop to; 3/8 full; 3) Fuel in wings but Nacelle = YELLOW ARC, with; no light?; Transfer switch off?; Transfer pump CB out?; 42 gal float switch inop- override it", "42 on; 51 off or 59", "Pressure switch detect <3 psi; PUMP TOLD TO RUN", "Yes as long as gens good; 24 V, battery no longer charging"]'::jsonb,
    'Correct answer: 1) Total fuel = Nacelle? – no fuel in wing tanks; 2) Total fuel > Nacelle? –depends, you need; those 28 lbs?; Yes? Try switch to OVERIDE; ▪ NFT light off = pump good; ▪ NFT light still on = pump fail, plan; for 28 lbs unusable; No? don’t use override, turn pump off,; gravity flow starts once nacelle drop to; 3/8 full; 3) Fuel in wings but Nacelle = YELLOW ARC, with; no light?; Transfer switch off?; Transfer pump CB out?; 42 gal float switch inop- override it. Sources: Systems Review Questions.docx.pdf p.5.',
    46
  ),
  (
    'sys-rev-047',
    'systems-review-questions',
    'Transfer light warning IF (2)..',
    'Pressure switch detect <3 psi; PUMP TOLD TO RUN',
    'multiple_choice',
    '["Pressure switch detect <3 psi; PUMP TOLD TO RUN", "3-9", "1850 psi +/- 50", "Chart on 3-12; Takeoff = max allowable"]'::jsonb,
    'Correct answer: Pressure switch detect <3 psi; PUMP TOLD TO RUN. Sources: Systems Review Questions.docx.pdf p.5.',
    47
  ),
  (
    'sys-rev-048',
    'systems-review-questions',
    'Boost pump fail, indications?',
    'FUEL P Light FLICKER',
    'multiple_choice',
    '["FUEL P Light FLICKER", "L/R GEN OUT light and; Flashing FAULT WARN", "Warning Horn, WHEELS UP light, 2 red handle", "denergizes opposite auto feather light; Auto feather system ACTIVATE"]'::jsonb,
    'Correct answer: FUEL P Light FLICKER. Sources: Systems Review Questions.docx.pdf p.5.',
    48
  ),
  (
    'sys-rev-049',
    'systems-review-questions',
    'Steering range with NWS and brakes?',
    '48 either side',
    'multiple_choice',
    '["48 either side", "Self-contained battery; 48 hrs", "49", "70"]'::jsonb,
    'Correct answer: 48 either side. Sources: Systems Review Questions.docx.pdf p.6.',
    49
  ),
  (
    'sys-rev-050',
    'systems-review-questions',
    'DO NOT tow with ____ control lock',
    'RUDDER',
    'multiple_choice',
    '["RUDDER", "7:1", "3-9", "NAV 1"]'::jsonb,
    'Correct answer: RUDDER. Sources: Systems Review Questions.docx.pdf p.6.',
    50
  ),
  (
    'sys-rev-051',
    'systems-review-questions',
    'Elevator trim tab = ______ action',
    'Anti servo',
    'multiple_choice',
    '["Anti servo", "7:1", "3-9", "NAV 1"]'::jsonb,
    'Correct answer: Anti servo. Sources: Systems Review Questions.docx.pdf p.6.',
    51
  ),
  (
    'sys-rev-052',
    'systems-review-questions',
    'Trim disconnect switch, 2 levels..',
    '1st = disconnect auto pilot and YD; 2nd = disconnect ELECTRIC TRIM',
    'multiple_choice',
    '["1st = disconnect auto pilot and YD; 2nd = disconnect ELECTRIC TRIM", "AC COMMANDER +; 2nd o pilot, IUT, PIU, SNA", "Turns off auto feather sys for opposite engine,", "denergizes opposite auto feather light; Auto feather system ACTIVATE"]'::jsonb,
    'Correct answer: 1st = disconnect auto pilot and YD; 2nd = disconnect ELECTRIC TRIM. Sources: Systems Review Questions.docx.pdf p.6.',
    52
  ),
  (
    'sys-rev-053',
    'systems-review-questions',
    'Landing gear, what holds gear in the UP position?',
    'Jackscrew and dynamic braking (pg 7-3); Dynamic braking and limit switches',
    'multiple_choice',
    '["Jackscrew and dynamic braking (pg 7-3); Dynamic braking and limit switches", "28 gallon; Bypass float switches", "49", "70"]'::jsonb,
    'Correct answer: Jackscrew and dynamic braking (pg 7-3); Dynamic braking and limit switches. Sources: Systems Review Questions.docx.pdf p.6.',
    53
  ),
  (
    'sys-rev-054',
    'systems-review-questions',
    'WHEELS UP WARNING = 3 signals..',
    'Warning Horn, WHEELS UP light, 2 red handle',
    'multiple_choice',
    '["Warning Horn, WHEELS UP light, 2 red handle", "14 FT 2.6 IN", "50 FT 2.9 IN", "FUEL P Light FLICKER"]'::jsonb,
    'Correct answer: Warning Horn, WHEELS UP light, 2 red handle. Sources: Systems Review Questions.docx.pdf p.6.',
    54
  ),
  (
    'sys-rev-055',
    'systems-review-questions',
    'Get the warnings if gears not down and locked and: (2)..',
    'Both power levers retarded below 79% N1 rpm; FLAPS beyond apprch',
    'multiple_choice',
    '["Both power levers retarded below 79% N1 rpm; FLAPS beyond apprch", "System armed; BOTH power leverS above 90% N1", "A = N1 ONLY; B = BLADE ANGLE; REVERSE = BOTH", "2200 rpm"]'::jsonb,
    'Correct answer: Both power levers retarded below 79% N1 rpm; FLAPS beyond apprch. Sources: Systems Review Questions.docx.pdf p.6.',
    55
  ),
  (
    'sys-rev-056',
    'systems-review-questions',
    'R SQUAT SWITCHES centers nose wheel and disengages OR can you move it in flight?',
    '“FLRSTOTS” GROUPS; FLR = INOP F-light hour meter; L-anding gear circuit; STO =; R- ight eng inlet lip; DEACTIVATE/INHIBIT; boot heat; S- tall warn T = STDBY; T- ransponder; S = GOES TO 14 V O- peration of some; stuff in; (AHRS/DCU/GPS); T- AS/RADAR; S- tall warn heat',
    'multiple_choice',
    '["“FLRSTOTS” GROUPS; FLR = INOP F-light hour meter; L-anding gear circuit; STO =; R- ight eng inlet lip; DEACTIVATE/INHIBIT; boot heat; S- tall warn T = STDBY; T- ransponder; S = GOES TO 14 V O- peration of some; stuff in; (AHRS/DCU/GPS); T- AS/RADAR; S- tall warn heat", "L/R GEN OUT light and; Flashing FAULT WARN", "Windshield Heat; Prop De-ice; Engine Lip boot heat", "Battery – 24 V / 42 amp-hr; Aux Bat – 24 V / 5 amp-hr; L/R Starter Gen – 28 V/ 250 amp"]'::jsonb,
    'Correct answer: “FLRSTOTS” GROUPS; FLR = INOP F-light hour meter; L-anding gear circuit; STO =; R- ight eng inlet lip; DEACTIVATE/INHIBIT; boot heat; S- tall warn T = STDBY; T- ransponder; S = GOES TO 14 V O- peration of some; stuff in; (AHRS/DCU/GPS); T- AS/RADAR; S- tall warn heat. Sources: Systems Review Questions.docx.pdf p.6.',
    56
  ),
  (
    'sys-rev-057',
    'systems-review-questions',
    'OUTFLOW VALVE: diff p not exceed ___ PSID',
    '4.7',
    'multiple_choice',
    '["4.7", "7:1", "4.9", "227 KIAS, 4 KIAS/1000’ ABOVE 15,500 ft MSL"]'::jsonb,
    'Correct answer: 4.7. Sources: Systems Review Questions.docx.pdf p.7.',
    57
  ),
  (
    'sys-rev-058',
    'systems-review-questions',
    'Does it have negative P relief?',
    'Yes',
    'multiple_choice',
    '["Yes", "Yes as long as gens good; 24 V, battery no longer charging", "7:1", "3-9"]'::jsonb,
    'Correct answer: Yes. Sources: Systems Review Questions.docx.pdf p.7.',
    58
  ),
  (
    'sys-rev-059',
    'systems-review-questions',
    'SAFETY VALVE: diff p not exceed ___ PSID',
    '4.9',
    'multiple_choice',
    '["4.9", "3-9", "4.7", "50 FT 2.9 IN"]'::jsonb,
    'Correct answer: 4.9. Sources: Systems Review Questions.docx.pdf p.7.',
    59
  ),
  (
    'sys-rev-060',
    'systems-review-questions',
    '“Our friend MANUAL” COOL controlled through INCR/DECR or knob thingy..',
    'INCR/DECR, manual = no knob',
    'multiple_choice',
    '["INCR/DECR, manual = no knob", "Yes as long as gens good; 24 V, battery no longer charging", "7:1", "3-9"]'::jsonb,
    'Correct answer: INCR/DECR, manual = no knob. Sources: Systems Review Questions.docx.pdf p.7.',
    60
  ),
  (
    'sys-rev-061',
    'systems-review-questions',
    'ELECTRIC HEATER LOCKOUT, if these ON (3)..',
    'Windshield Heat; Prop De-ice; Engine Lip boot heat',
    'multiple_choice',
    '["Windshield Heat; Prop De-ice; Engine Lip boot heat", "Turns off auto feather sys for opposite engine,", "7:1", "3-9"]'::jsonb,
    'Correct answer: Windshield Heat; Prop De-ice; Engine Lip boot heat. Sources: Systems Review Questions.docx.pdf p.7.',
    61
  ),
  (
    'sys-rev-062',
    'systems-review-questions',
    'Oxygen Supply gives _____ cubic ft',
    '49',
    'multiple_choice',
    '["49", "70", "No", "14"]'::jsonb,
    'Correct answer: 49. Sources: Systems Review Questions.docx.pdf p.7.',
    62
  ),
  (
    'sys-rev-063',
    'systems-review-questions',
    'Pressure = ____ psi',
    '1850 psi +/- 50',
    'multiple_choice',
    '["1850 psi +/- 50", "50", "50 FT 2.9 IN", "Pressure switch detect <3 psi; PUMP TOLD TO RUN"]'::jsonb,
    'Correct answer: 1850 psi +/- 50. Sources: Systems Review Questions.docx.pdf p.7.',
    63
  ),
  (
    'sys-rev-064',
    'systems-review-questions',
    'Temperature..',
    '70',
    'multiple_choice',
    '["70", "F; 70 DEGREES; 90 DEGREES F", "49", "No"]'::jsonb,
    'Correct answer: 70. Sources: Systems Review Questions.docx.pdf p.7.',
    64
  ),
  (
    'sys-rev-065',
    'systems-review-questions',
    'Operate windshield on dry glass?',
    'No',
    'multiple_choice',
    '["No", "INCR/DECR, manual = no knob", "Yes as long as gens good; 24 V, battery no longer charging", "7:1"]'::jsonb,
    'Correct answer: No. Sources: Systems Review Questions.docx.pdf p.7.',
    65
  ),
  (
    'sys-rev-066',
    'systems-review-questions',
    'ICE VANES EXTENDED, what results? (3)..',
    'Engine torque DECREASE – around 40-60 ft lbs; ITT may INCREASE; Range REDUCED – around 10-12%',
    'multiple_choice',
    '["Engine torque DECREASE – around 40-60 ft lbs; ITT may INCREASE; Range REDUCED – around 10-12%", "9710 LBS", "9168 LBS", "2288 +/- 40"]'::jsonb,
    'Correct answer: Engine torque DECREASE – around 40-60 ft lbs; ITT may INCREASE; Range REDUCED – around 10-12%. Sources: Systems Review Questions.docx.pdf p.7.',
    66
  ),
  (
    'sys-rev-067',
    'systems-review-questions',
    'On deck electrical power to heating elements goes from 28 Vdc to ____ Vdc',
    '14',
    'multiple_choice',
    '["14", "14 FT 2.6 IN", "14, 10 primary, 4 secondary; 2 igniter plugs", "49"]'::jsonb,
    'Correct answer: 14. Sources: Systems Review Questions.docx.pdf p.7.',
    67
  ),
  (
    'sys-rev-068',
    'systems-review-questions',
    'Except during TO roll, pitot heat SHOULD/SHOULD NOT be used while aircraft on ground..',
    'SHOULD NOT; Overheat possible, lack of cooling airflow',
    'multiple_choice',
    '["SHOULD NOT; Overheat possible, lack of cooling airflow", "DOES NOT", "Not initially; Discharging –see page 2-13", "7:1"]'::jsonb,
    'Correct answer: SHOULD NOT; Overheat possible, lack of cooling airflow. Sources: Systems Review Questions.docx.pdf p.7.',
    68
  ),
  (
    'sys-rev-069',
    'systems-review-questions',
    'Gets info from AHRS 1 OR 2?',
    'YES',
    'multiple_choice',
    '["YES", "Yes as long as gens good; 24 V, battery no longer charging", "7:1", "3-9"]'::jsonb,
    'Correct answer: YES. Sources: Systems Review Questions.docx.pdf p.8.',
    69
  ),
  (
    'sys-rev-070',
    'systems-review-questions',
    'Has its own ADC?',
    'NAV 1',
    'multiple_choice',
    '["NAV 1", "7:1", "C-OM 1; R-TU; A-UDIO (PILOT); N-AV 1; E-SIS", "49"]'::jsonb,
    'Correct answer: NAV 1. Sources: Systems Review Questions.docx.pdf p.8.',
    70
  ),
  (
    'sys-rev-071',
    'systems-review-questions',
    'AV ESSENTIAL BUS POWERS: CRANE..',
    'C-OM 1; R-TU; A-UDIO (PILOT); N-AV 1; E-SIS',
    'multiple_choice',
    '["C-OM 1; R-TU; A-UDIO (PILOT); N-AV 1; E-SIS", "7:1", "NAV 1", "L/R fire exting; Threshold lights"]'::jsonb,
    'Correct answer: C-OM 1; R-TU; A-UDIO (PILOT); N-AV 1; E-SIS. Sources: Systems Review Questions.docx.pdf p.8.',
    71
  ),
  (
    'sys-rev-072',
    'systems-review-questions',
    'FMS consisted of ____ and _____ computer.',
    'CDU and FMS',
    'multiple_choice',
    '["CDU and FMS", "7:1", "3-9", "NAV 1"]'::jsonb,
    'Correct answer: CDU and FMS. Sources: Systems Review Questions.docx.pdf p.8.',
    72
  ),
  (
    'sys-rev-073',
    'systems-review-questions',
    'System blends input from ____, _____, and____ to compute present position',
    'VOR, DME, GPS',
    'multiple_choice',
    '["VOR, DME, GPS", "7:1", "3-9", "NAV 1"]'::jsonb,
    'Correct answer: VOR, DME, GPS. Sources: Systems Review Questions.docx.pdf p.8.',
    73
  ),
  (
    'sys-rev-074',
    'systems-review-questions',
    'CDU- TUN button allows tune and select for:..',
    'COM1; NAV1 AND NAV2 (receive VOR/LOC freqs only); DMEHOLD; ATC; ADF',
    'multiple_choice',
    '["COM1; NAV1 AND NAV2 (receive VOR/LOC freqs only); DMEHOLD; ATC; ADF", "49", "70", "No"]'::jsonb,
    'Correct answer: COM1; NAV1 AND NAV2 (receive VOR/LOC freqs only); DMEHOLD; ATC; ADF. Sources: Systems Review Questions.docx.pdf p.8.',
    74
  ),
  (
    'sys-rev-075',
    'systems-review-questions',
    'FLIGH DIRECTOR (FD) provides ___ and ____ guidance based on crew inputs on the ____',
    'Pitch and roll; FGP (Flight Guidance System)',
    'multiple_choice',
    '["Pitch and roll; FGP (Flight Guidance System)", "7:1", "3-9", "NAV 1"]'::jsonb,
    'Correct answer: Pitch and roll; FGP (Flight Guidance System). Sources: Systems Review Questions.docx.pdf p.8.',
    75
  ),
  (
    'sys-rev-076',
    'systems-review-questions',
    'Autopilot may be engaged at ____ on dep, ____ at cruise, disengaged by ____ on aprch',
    '400 AGL dep; 1000 AGL cruise; 180 AGL aprch',
    'multiple_choice',
    '["400 AGL dep; 1000 AGL cruise; 180 AGL aprch", "400-790, 790, 1090 Celsius", "227 KIAS, 4 KIAS/1000’ ABOVE 15,500 ft MSL", "49"]'::jsonb,
    'Correct answer: 400 AGL dep; 1000 AGL cruise; 180 AGL aprch. Sources: Systems Review Questions.docx.pdf p.8.',
    76
  ),
  (
    'sys-rev-077',
    'systems-review-questions',
    'TAS provides/does not provide resolution..',
    'DOES NOT',
    'multiple_choice',
    '["DOES NOT", "Not initially; Discharging –see page 2-13", "SHOULD NOT; Overheat possible, lack of cooling airflow", "7:1"]'::jsonb,
    'Correct answer: DOES NOT. Sources: Systems Review Questions.docx.pdf p.8.',
    77
  ),
  (
    'sys-rev-078',
    'systems-review-questions',
    'Weather radar antenna located on _____',
    'Nose of aircraft',
    'multiple_choice',
    '["Nose of aircraft", "7:1", "3-9", "NAV 1"]'::jsonb,
    'Correct answer: Nose of aircraft. Sources: Systems Review Questions.docx.pdf p.8.',
    78
  ),
  (
    'sys-rev-079',
    'systems-review-questions',
    'Detect Precip (WX mode) up to ____ NM',
    '300',
    'multiple_choice',
    '["300", "49", "70", "No"]'::jsonb,
    'Correct answer: 300. Sources: Systems Review Questions.docx.pdf p.8.',
    79
  ),
  (
    'sys-rev-080',
    'systems-review-questions',
    'Detect Turb (WX + T) up to ____ NM',
    '50',
    'multiple_choice',
    '["50", "50 FT 2.9 IN", "1850 psi +/- 50", "49"]'::jsonb,
    'Correct answer: 50. Sources: Systems Review Questions.docx.pdf p.8.',
    80
  )
on conflict (id) do update
set
  deck_id = excluded.deck_id,
  question = excluded.question,
  answer = excluded.answer,
  type = excluded.type,
  choices = excluded.choices,
  explanation = excluded.explanation,
  order_index = excluded.order_index,
  updated_at = now();
