export interface Question {
  id: number
  question: string
  answer: string
  explanation:string
  aiExplanation: string
}

export interface QuestionSet {
  subject: string
  title: string
  querrys: Question[]
}

export const questionsData: Record<string, QuestionSet> = {
  "photosynthesis-practice": {
    subject: "biology",
    title: "Photosynthesis Practice Questions",
    querrys: [
      {
        id: 1,
        question: "Explain the role of chlorophyll in photosynthesis.",
        answer: "Chlorophyll absorbs light energy from the sun which drives the process of photosynthesis. It captures sunlight primarily in the red and blue wavelengths, reflecting green light which gives plants their color.",
        aiExplanation: "Chlorophyll is the green pigment found in plant leaves, specifically in the chloroplasts. It captures sunlight which provides the energy needed for photosynthesis to occur. Without chlorophyll, plants would not be able to convert light energy into chemical energy stored in glucose."
      },
      {
        id: 2,
        question: "Where does photosynthesis occur in plant cells?",
        answer: "Photosynthesis occurs in the chloroplasts, which are specialized organelles found mainly in the mesophyll cells of leaves.",
        aiExplanation: "Chloroplasts are special structures inside plant cells that contain chlorophyll and are responsible for carrying out photosynthesis. They have a double membrane and contain thylakoids where the light reactions occur, and stroma where the Calvin cycle takes place."
      },
      {
        id: 3,
        question: "Write the balanced chemical equation for photosynthesis.",
        answer: "6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂",
        aiExplanation: "This equation shows that six molecules of carbon dioxide combine with six molecules of water, using light energy, to produce one molecule of glucose (a sugar) and six molecules of oxygen. The glucose stores chemical energy that the plant can use for growth and cellular respiration."
      },
      {
        id: 4,
        question: "What are the two main stages of photosynthesis?",
        answer: "The two main stages are the light-dependent reactions (which occur in the thylakoid membranes) and the light-independent reactions, also known as the Calvin cycle (which occur in the stroma).",
        aiExplanation: "In the light-dependent reactions, water is split, oxygen is released, and ATP and NADPH are produced. In the Calvin cycle, these energy carriers are used to fix carbon dioxide into glucose. Both stages are essential and interconnected for complete photosynthesis."
      },
      {
        id: 5,
        question: "What is the role of water in photosynthesis?",
        answer: "Water serves as an electron donor in the light reactions. When water molecules are split, they provide electrons, hydrogen ions (protons), and release oxygen as a byproduct.",
        aiExplanation: "The splitting of water (photolysis) is crucial because it provides the electrons needed to replace those lost by chlorophyll during light absorption. The oxygen we breathe is actually a waste product of this water-splitting process."
      },
      {
        id: 6,
        question: "How does carbon dioxide enter the leaf?",
        answer: "Carbon dioxide enters the leaf through small pores called stomata, which are typically found on the underside of leaves. Guard cells control the opening and closing of stomata.",
        aiExplanation: "Stomata are microscopic openings surrounded by specialized guard cells. When guard cells are turgid (full of water), stomata open, allowing CO₂ to enter and O₂ to exit. This process is balanced with water conservation needs of the plant."
      },
      {
        id: 7,
        question: "What factors affect the rate of photosynthesis?",
        answer: "The main factors are light intensity, carbon dioxide concentration, temperature, and water availability. These are called limiting factors because if any one is in short supply, it limits the rate of photosynthesis.",
        aiExplanation: "At low light levels, increasing light speeds up photosynthesis. Similarly, more CO₂ increases the rate until another factor becomes limiting. Temperature affects enzyme activity - too hot or cold reduces the rate. Understanding these factors helps farmers optimize crop growth."
      },
      {
        id: 8,
        question: "What is the difference between photosynthesis and respiration?",
        answer: "Photosynthesis converts light energy, CO₂, and water into glucose and oxygen. Respiration breaks down glucose using oxygen to release energy, producing CO₂ and water. They are essentially opposite processes.",
        aiExplanation: "While photosynthesis stores energy in glucose molecules (anabolic process), respiration releases that energy for cellular work (catabolic process). Plants perform both processes - photosynthesis during daylight and respiration continuously. The two cycles are interconnected in the global carbon cycle."
      },
      {
        id: 9,
        question: "Why are plants green?",
        answer: "Plants appear green because chlorophyll absorbs red and blue light for photosynthesis but reflects green light, which is what our eyes perceive.",
        aiExplanation: "Chlorophyll molecules have a specific structure that absorbs light most efficiently in the red (around 680nm) and blue (around 450nm) portions of the visible spectrum. Green light (around 550nm) is not absorbed well, so it is reflected or transmitted, giving leaves their characteristic green color."
      },
      {
        id: 10,
        question: "What is the importance of photosynthesis for life on Earth?",
        answer: "Photosynthesis produces oxygen for aerobic organisms to breathe, creates food (glucose) that forms the base of most food chains, and removes carbon dioxide from the atmosphere, helping regulate climate.",
        aiExplanation: "Without photosynthesis, there would be no oxygen in our atmosphere for animals to breathe, and no food energy source for most ecosystems. Photosynthetic organisms (plants, algae, cyanobacteria) are called producers because they create organic compounds from inorganic substances, supporting all other life forms."
      }
    ]
  },
  "cell-structure-practice": {
    subject: "biology",
    title: "Cell Structure Practice Questions",
    querrys: [
      {
        id: 1,
        question: "What is the function of the cell membrane?",
        answer: "The cell membrane controls what enters and exits the cell, providing a selective barrier. It is semi-permeable, allowing some substances through while blocking others.",
        aiExplanation: "Also called the plasma membrane, it's made of a phospholipid bilayer with embedded proteins. These proteins help with transport, cell signaling, and cell recognition. The membrane maintains homeostasis by regulating the internal environment of the cell."
      },
      {
        id: 2,
        question: "Compare and contrast plant and animal cells.",
        answer: "Both have a nucleus, cytoplasm, mitochondria, and ribosomes. Plant cells additionally have a cell wall, chloroplasts, and a large central vacuole. Animal cells have centrioles and smaller vacuoles.",
        aiExplanation: "The cell wall gives plant cells rigidity and structure, while chloroplasts enable photosynthesis. The large central vacuole stores water and maintains turgor pressure. Animal cells are more flexible due to lacking a cell wall and rely on food from external sources since they lack chloroplasts."
      },
      {
        id: 3,
        question: "What is the role of the nucleus in a cell?",
        answer: "The nucleus contains the cell's genetic material (DNA) and controls cell activities including growth, metabolism, and reproduction. It is often called the 'control center' of the cell.",
        aiExplanation: "The nucleus is surrounded by a double membrane called the nuclear envelope, which has pores for transport. Inside, DNA is organized into chromosomes and contains instructions for making proteins. The nucleolus within produces ribosomes."
      },
      {
        id: 4,
        question: "What are mitochondria and why are they called the 'powerhouses' of the cell?",
        answer: "Mitochondria are organelles that produce ATP (energy currency) through cellular respiration. They convert glucose and oxygen into usable energy, hence the 'powerhouse' nickname.",
        aiExplanation: "Mitochondria have their own DNA and double membrane. The inner membrane is highly folded into cristae to increase surface area for ATP production. Active cells like muscle cells have more mitochondria to meet higher energy demands."
      },
      {
        id: 5,
        question: "Explain the function of ribosomes.",
        answer: "Ribosomes are the sites of protein synthesis. They read genetic instructions from mRNA and assemble amino acids into proteins.",
        aiExplanation: "Ribosomes can be found free in the cytoplasm or attached to the endoplasmic reticulum (rough ER). Free ribosomes make proteins used within the cell, while those on rough ER make proteins for export or membrane use. They're made of rRNA and proteins."
      },
      {
        id: 6,
        question: "What is the endoplasmic reticulum and what are its types?",
        answer: "The endoplasmic reticulum (ER) is a network of membranes involved in synthesis and transport. Rough ER has ribosomes and makes proteins; Smooth ER lacks ribosomes and makes lipids.",
        aiExplanation: "The ER is connected to the nuclear envelope and extends throughout the cytoplasm. Rough ER processes and folds proteins before sending them to the Golgi. Smooth ER also detoxifies drugs and stores calcium ions in muscle cells."
      },
      {
        id: 7,
        question: "What does the Golgi apparatus do?",
        answer: "The Golgi apparatus modifies, packages, and ships proteins and lipids. It receives products from the ER, processes them, and sends them to their destinations inside or outside the cell.",
        aiExplanation: "Think of the Golgi as the cell's 'post office.' It consists of stacked membrane sacs called cisternae. Proteins move through from the cis face (receiving side) to the trans face (shipping side), being modified along the way with sugar groups or other molecules."
      },
      {
        id: 8,
        question: "What are lysosomes and what is their function?",
        answer: "Lysosomes are membrane-bound organelles containing digestive enzymes. They break down waste materials, cellular debris, and foreign invaders like bacteria.",
        aiExplanation: "Lysosomes maintain an acidic internal environment (pH around 5) optimal for their enzymes. They're essential for autophagy (recycling old cell parts), phagocytosis (destroying pathogens), and apoptosis (programmed cell death). Lysosomal storage diseases occur when these enzymes malfunction."
      },
      {
        id: 9,
        question: "Why do plant cells have a cell wall?",
        answer: "The cell wall provides structural support, protection, and shape to plant cells. Made primarily of cellulose, it prevents the cell from bursting when water enters and helps plants stand upright.",
        aiExplanation: "The cell wall is outside the cell membrane and is fully permeable. It creates turgor pressure when the cell absorbs water, which gives non-woody plants their rigidity. Wood is essentially thick secondary cell walls reinforced with lignin."
      },
      {
        id: 10,
        question: "What is the cytoplasm and what does it contain?",
        answer: "Cytoplasm is the gel-like substance filling the cell between the nucleus and cell membrane. It contains organelles, cytoskeleton, and cytosol (the liquid portion) where many metabolic reactions occur.",
        aiExplanation: "The cytoplasm maintains cell shape through the cytoskeleton (made of protein filaments), facilitates transport of materials, and provides a medium for biochemical reactions. It's about 80% water and contains dissolved nutrients, ions, and waste products."
      }
    ]
  },
  "algebra-practice": {
    subject: "mathematics",
    title: "Algebra Practice Questions",
    querrys: [
      {
        id: 1,
        question: "Solve for x: 3x + 7 = 22",
        answer: "x = 5. Subtract 7 from both sides: 3x = 15. Then divide both sides by 3: x = 5.",
        aiExplanation: "To solve linear equations, we isolate the variable by performing inverse operations. We subtract 7 (inverse of adding 7) to get 3x = 15, then divide by 3 (inverse of multiplying by 3) to get x = 5. Always verify: 3(5) + 7 = 15 + 7 = 22 ✓"
      },
      {
        id: 2,
        question: "Simplify the expression: 4(2x - 3) + 5x",
        answer: "13x - 12. First distribute: 8x - 12 + 5x. Then combine like terms: 13x - 12.",
        aiExplanation: "The distributive property states a(b + c) = ab + ac. Apply this to get 4(2x) - 4(3) = 8x - 12. Then add the 5x term. Like terms (terms with the same variable and exponent) can be combined: 8x + 5x = 13x."
      },
      {
        id: 3,
        question: "Factor the expression: x² + 5x + 6",
        answer: "(x + 2)(x + 3). Find two numbers that multiply to 6 and add to 5, which are 2 and 3.",
        aiExplanation: "For quadratics in the form x² + bx + c, we need factors of c that sum to b. Here, 2 × 3 = 6 and 2 + 3 = 5. So x² + 5x + 6 = (x + 2)(x + 3). Verify by FOIL: x² + 3x + 2x + 6 = x² + 5x + 6 ✓"
      },
      {
        id: 4,
        question: "Solve the equation: 2(x - 4) = 3x + 1",
        answer: "x = -9. Distribute: 2x - 8 = 3x + 1. Subtract 2x: -8 = x + 1. Subtract 1: x = -9.",
        aiExplanation: "First expand the left side using distribution. Then collect variable terms on one side and constants on the other. Check: 2(-9 - 4) = 2(-13) = -26, and 3(-9) + 1 = -27 + 1 = -26 ✓"
      },
      {
        id: 5,
        question: "What is the slope of the line passing through points (2, 5) and (6, 13)?",
        answer: "The slope is 2. Using the formula m = (y₂ - y₁)/(x₂ - x₁) = (13 - 5)/(6 - 2) = 8/4 = 2.",
        aiExplanation: "Slope measures the steepness of a line and represents the rate of change. The formula calculates rise over run - how much y changes for each unit change in x. A positive slope means the line goes upward from left to right."
      },
      {
        id: 6,
        question: "Solve the system of equations: x + y = 10 and x - y = 4",
        answer: "x = 7, y = 3. Add the equations: 2x = 14, so x = 7. Substitute back: 7 + y = 10, so y = 3.",
        aiExplanation: "This uses the elimination method. When we add the equations, the y terms cancel out (-y + y = 0), leaving us with just x. This technique works well when coefficients of one variable are opposites. Always verify in both original equations."
      },
      {
        id: 7,
        question: "Simplify: (3x²)(4x³)",
        answer: "12x⁵. Multiply the coefficients (3 × 4 = 12) and add the exponents (2 + 3 = 5).",
        aiExplanation: "When multiplying terms with the same base, we add exponents. This is because x² × x³ = (x·x) × (x·x·x) = x·x·x·x·x = x⁵. The rule is: xᵃ × xᵇ = xᵃ⁺ᵇ."
      },
      {
        id: 8,
        question: "Solve for x: x² - 9 = 0",
        answer: "x = 3 or x = -3. Factor as (x + 3)(x - 3) = 0, so x = -3 or x = 3.",
        aiExplanation: "This is a difference of squares: a² - b² = (a + b)(a - b). Here, x² - 9 = x² - 3² = (x + 3)(x - 3). By the zero product property, if the product equals zero, at least one factor must be zero."
      },
      {
        id: 9,
        question: "Write the equation of a line with slope 3 passing through point (2, 7).",
        answer: "y = 3x + 1. Using point-slope form: y - 7 = 3(x - 2). Simplify: y - 7 = 3x - 6, so y = 3x + 1.",
        aiExplanation: "Point-slope form is y - y₁ = m(x - x₁) where m is slope and (x₁, y₁) is a point on the line. After substituting and simplifying, we get slope-intercept form y = mx + b, where b is the y-intercept (the point where the line crosses the y-axis)."
      },
      {
        id: 10,
        question: "Solve the quadratic equation: x² - 5x + 6 = 0",
        answer: "x = 2 or x = 3. Factor: (x - 2)(x - 3) = 0. Set each factor to zero: x - 2 = 0 or x - 3 = 0.",
        aiExplanation: "We need two numbers that multiply to +6 and add to -5. Those are -2 and -3. So x² - 5x + 6 = (x - 2)(x - 3). By the zero product property, either x = 2 or x = 3. These are the x-intercepts of the parabola y = x² - 5x + 6."
      }
    ]
  },
  "geometry-practice": {
    subject: "mathematics",
    title: "Geometry Practice Questions",
    querrys: [
      {
        id: 1,
        question: "Find the area of a triangle with base 10 cm and height 6 cm.",
        answer: "Area = 30 cm². Using the formula A = ½ × base × height = ½ × 10 × 6 = 30 cm².",
        aiExplanation: "The triangle area formula is derived from the fact that a triangle is half of a parallelogram (or rectangle). If you duplicate a triangle and flip it, you get a parallelogram with area = base × height. So triangle area = ½ × base × height."
      },
      {
        id: 2,
        question: "What is the sum of interior angles in a hexagon?",
        answer: "720°. Using the formula (n - 2) × 180° where n = 6: (6 - 2) × 180° = 4 × 180° = 720°.",
        aiExplanation: "Any polygon can be divided into triangles by drawing diagonals from one vertex. A hexagon divides into 4 triangles, each with 180°, totaling 720°. The formula (n - 2) × 180° works because n-sided polygon creates (n - 2) triangles."
      },
      {
        id: 3,
        question: "Calculate the circumference of a circle with radius 7 cm. (Use π = 22/7)",
        answer: "Circumference = 44 cm. Using C = 2πr = 2 × (22/7) × 7 = 44 cm.",
        aiExplanation: "Circumference is the perimeter of a circle. The formula C = 2πr or C = πd relates circumference to radius (r) or diameter (d). Pi (π) is the ratio of circumference to diameter for any circle, approximately 3.14159."
      },
      {
        id: 4,
        question: "Find the volume of a rectangular prism with length 8 m, width 5 m, and height 3 m.",
        answer: "Volume = 120 m³. V = length × width × height = 8 × 5 × 3 = 120 m³.",
        aiExplanation: "Volume measures three-dimensional space. For rectangular prisms (boxes), we multiply all three dimensions. Think of stacking unit cubes: 8 cubes long, 5 cubes wide, and 3 layers high gives 8 × 5 × 3 = 120 unit cubes."
      },
      {
        id: 5,
        question: "In a right triangle, if one leg is 3 cm and the hypotenuse is 5 cm, find the other leg.",
        answer: "The other leg is 4 cm. Using Pythagorean theorem: 3² + b² = 5², so 9 + b² = 25, b² = 16, b = 4 cm.",
        aiExplanation: "The Pythagorean theorem states a² + b² = c² for right triangles, where c is the hypotenuse (longest side, opposite the right angle). The 3-4-5 triangle is a special Pythagorean triple - a set of integers that satisfy this relationship."
      },
      {
        id: 6,
        question: "What is the area of a circle with diameter 14 cm? (Use π = 22/7)",
        answer: "Area = 154 cm². Radius = 7 cm. A = πr² = (22/7) × 7² = (22/7) × 49 = 154 cm².",
        aiExplanation: "Remember that radius is half the diameter. The area formula πr² can be understood as the limit of many thin triangles arranged around the center, with combined base (circumference 2πr) and height (radius r), giving ½ × 2πr × r = πr²."
      },
      {
        id: 7,
        question: "Find the perimeter of a regular pentagon with side length 9 cm.",
        answer: "Perimeter = 45 cm. A regular pentagon has 5 equal sides, so P = 5 × 9 = 45 cm.",
        aiExplanation: "Regular polygons have all sides equal and all angles equal. Perimeter is simply the total length around the shape. For any regular polygon: P = n × s, where n is the number of sides and s is the side length."
      },
      {
        id: 8,
        question: "Two angles are complementary. If one angle is 35°, what is the other?",
        answer: "The other angle is 55°. Complementary angles sum to 90°: 90° - 35° = 55°.",
        aiExplanation: "Complementary angles add up to 90° (a right angle). Supplementary angles add up to 180° (a straight line). A memory trick: 'C' for complementary and 'Corner' (90°), 'S' for supplementary and 'Straight' (180°)."
      },
      {
        id: 9,
        question: "Calculate the surface area of a cube with edge length 4 cm.",
        answer: "Surface Area = 96 cm². A cube has 6 identical square faces: SA = 6 × (4²) = 6 × 16 = 96 cm².",
        aiExplanation: "Surface area is the total area of all faces of a 3D shape. A cube has 6 faces, each a square with area s². So total surface area = 6s². This is useful for calculating how much material is needed to wrap or paint an object."
      },
      {
        id: 10,
        question: "Find the missing angle in a triangle if two angles are 45° and 75°.",
        answer: "The missing angle is 60°. Sum of angles in a triangle = 180°: 180° - 45° - 75° = 60°.",
        aiExplanation: "The triangle angle sum theorem states that interior angles of any triangle always sum to 180°. This is true regardless of the triangle's size or shape. This property is fundamental to understanding parallel lines cut by a transversal."
      }
    ]
  },
  "grammar-practice": {
    subject: "english",
    title: "Grammar Practice Questions",
    querrys: [
      {
        id: 1,
        question: "Identify the subject and predicate in: 'The quick brown fox jumps over the lazy dog.'",
        answer: "Subject: 'The quick brown fox' (who/what the sentence is about). Predicate: 'jumps over the lazy dog' (what the subject does).",
        aiExplanation: "Every complete sentence has a subject (noun phrase telling who or what) and a predicate (verb phrase telling what happens). The simple subject is 'fox' and the simple predicate (verb) is 'jumps.' The rest are modifiers that add detail."
      },
      {
        id: 2,
        question: "Correct the sentence: 'Me and him went to the store.'",
        answer: "'He and I went to the store.' Use subject pronouns (I, he, she, we, they) when the pronoun is the subject of the sentence.",
        aiExplanation: "A helpful trick: remove the other person and see what sounds right. You wouldn't say 'Me went to the store' - you'd say 'I went.' Also, it's polite to put yourself last. So 'He and I' not 'I and he' or 'Me and him.'"
      },
      {
        id: 3,
        question: "What type of sentence is this: 'Please close the door.'",
        answer: "This is an imperative sentence. It gives a command or makes a request. The subject 'you' is implied but not stated.",
        aiExplanation: "The four sentence types are: Declarative (makes a statement), Interrogative (asks a question), Imperative (gives a command), and Exclamatory (expresses strong emotion). Imperative sentences often start with a verb and have an understood subject of 'you.'"
      },
      {
        id: 4,
        question: "Choose the correct word: 'The team (has/have) won the championship.'",
        answer: "'The team has won the championship.' 'Team' is a collective noun treated as singular in this context, so it takes 'has.'",
        aiExplanation: "Collective nouns (team, family, group, committee) can be singular or plural depending on whether you're emphasizing unity or individual members. 'The team has won' (acting as one unit) vs. 'The team have their own lockers' (acting as individuals). American English tends to use singular."
      },
      {
        id: 5,
        question: "Identify the type of noun in 'honesty': common, proper, abstract, or collective?",
        answer: "Abstract noun. 'Honesty' names an idea or quality that cannot be perceived with the five senses.",
        aiExplanation: "Abstract nouns name concepts, ideas, qualities, or feelings - things you can't touch, see, hear, smell, or taste. Examples: love, freedom, courage, beauty. Contrast with concrete nouns (book, dog, rain) which can be perceived by senses."
      },
      {
        id: 6,
        question: "Convert to passive voice: 'The cat chased the mouse.'",
        answer: "'The mouse was chased by the cat.' The object becomes the subject, the verb becomes 'was/were + past participle,' and the original subject follows 'by.'",
        aiExplanation: "In active voice, the subject performs the action. In passive voice, the subject receives the action. Passive uses form of 'to be' + past participle. Passive is useful when the action is more important than the actor, or when the actor is unknown."
      },
      {
        id: 7,
        question: "What is the difference between 'affect' and 'effect'?",
        answer: "'Affect' is usually a verb meaning to influence. 'Effect' is usually a noun meaning a result. Example: 'The weather will affect the crops' vs. 'The effect was devastating.'",
        aiExplanation: "Memory trick: Affect = Action (both start with A). Effect = End result (both start with E). Exceptions exist: 'effect' can be a verb meaning to bring about ('effect change'), and 'affect' can be a noun in psychology (emotional expression)."
      },
      {
        id: 8,
        question: "Punctuate correctly: 'Its a beautiful day isnt it'",
        answer: "'It's a beautiful day, isn't it?' Add apostrophe in 'it's' (contraction of 'it is'), comma before the tag question, apostrophe in 'isn't,' and question mark.",
        aiExplanation: "'It's' with apostrophe means 'it is' or 'it has.' 'Its' without apostrophe shows possession. Tag questions ('isn't it?') are separated by commas and turn statements into questions. They use opposite auxiliary verbs (positive statement → negative tag)."
      },
      {
        id: 9,
        question: "Identify the conjunction and its type in: 'I wanted to go, but I was too tired.'",
        answer: "'But' is a coordinating conjunction. It joins two independent clauses of equal importance. The seven coordinating conjunctions are: for, and, nor, but, or, yet, so (FANBOYS).",
        aiExplanation: "Coordinating conjunctions (FANBOYS) join equal elements - words, phrases, or independent clauses. When joining independent clauses, use a comma before the conjunction. Subordinating conjunctions (because, although, when) join an independent clause with a dependent one."
      },
      {
        id: 10,
        question: "What is wrong with this sentence: 'Running down the street, the rain started falling.'",
        answer: "Dangling modifier. It implies the rain was running. Correct: 'Running down the street, I noticed the rain started falling.' or 'As I was running down the street, the rain started falling.'",
        aiExplanation: "A dangling modifier is a word or phrase that modifies a word not clearly stated in the sentence. The modifier should be placed next to what it modifies. The introductory phrase 'Running down the street' should logically modify the subject that immediately follows."
      }
    ]
  },
  "comprehension-practice": {
    subject: "english",
    title: "Reading Comprehension Practice",
    querrys: [
      {
        id: 1,
        question: "What is the main idea of a passage?",
        answer: "The main idea is the central point or message that the author wants to convey. It's what the entire passage is about, often supported by details and examples throughout the text.",
        aiExplanation: "To find the main idea, ask: 'What is this passage mostly about?' Look at the title, first and last paragraphs, and topic sentences. The main idea differs from the topic (subject matter) because it expresses a complete thought about that topic."
      },
      {
        id: 2,
        question: "How do you identify the author's purpose in writing?",
        answer: "The author's purpose is why they wrote the text. The main purposes are: to inform (give facts), to persuade (convince the reader), to entertain (amuse or engage), or to explain (teach how something works).",
        aiExplanation: "Look for clues: Informational texts have facts and neutral tone. Persuasive texts have opinions, emotional language, and call to action. Entertainment includes stories, humor, suspense. Consider the context and where the text would be published."
      },
      {
        id: 3,
        question: "What is an inference in reading?",
        answer: "An inference is a conclusion drawn from evidence and reasoning, not directly stated in the text. It's reading 'between the lines' using clues the author provides combined with your own knowledge.",
        aiExplanation: "Making inferences is like being a detective. You combine text evidence (what's stated) with background knowledge (what you already know) to understand what's implied. For example, if a character 'slammed the door and stormed off,' you can infer they're angry."
      },
      {
        id: 4,
        question: "What is the difference between fact and opinion?",
        answer: "A fact is a statement that can be proven true or false with evidence. An opinion is a personal belief, judgment, or feeling that cannot be proven - people can disagree about opinions.",
        aiExplanation: "Fact indicators: dates, statistics, events that happened. Opinion indicators: 'I think,' 'should,' 'best,' 'worst,' value words. 'The Eiffel Tower is 330 meters tall' = fact. 'The Eiffel Tower is the most beautiful landmark' = opinion."
      },
      {
        id: 5,
        question: "How do you determine the meaning of an unfamiliar word using context clues?",
        answer: "Look at surrounding words and sentences for: definitions, synonyms, antonyms, examples, or general sense of the passage. The author often provides hints to help readers understand new vocabulary.",
        aiExplanation: "Types of context clues: Definition (word is directly defined), Synonym (similar word nearby), Antonym (opposite word, often with 'but' or 'however'), Example (instances given), General context (overall meaning helps). Use word parts (prefixes, roots, suffixes) too."
      },
      {
        id: 6,
        question: "What are the elements of a story?",
        answer: "The main elements are: Characters (who), Setting (where and when), Plot (what happens - problem and solution), Conflict (the struggle), Theme (the message or lesson), and Point of View (who tells the story).",
        aiExplanation: "Plot usually follows: Exposition (introduction) → Rising Action (building tension) → Climax (turning point) → Falling Action (events after climax) → Resolution (conclusion). Understanding these elements helps analyze and compare stories."
      },
      {
        id: 7,
        question: "What is the difference between first person and third person point of view?",
        answer: "First person uses 'I/we' - the narrator is a character in the story. Third person uses 'he/she/they' - the narrator is outside the story, either knowing all characters' thoughts (omniscient) or following one character (limited).",
        aiExplanation: "First person creates intimacy but limits perspective. Third person omniscient allows access to all characters' minds. Third person limited follows one character's perspective. Second person ('you') is rare in fiction but common in instructions."
      },
      {
        id: 8,
        question: "What is a summary and how do you write one?",
        answer: "A summary is a brief restatement of main points in your own words. Include only the most important ideas: who, what, when, where, why, how. Leave out minor details, examples, and your opinions.",
        aiExplanation: "Good summaries are shorter than the original, in your own words (not copied), include main ideas only, are objective (no opinions), and follow the original's organization. Start with the main idea, then add key supporting points."
      },
      {
        id: 9,
        question: "What is the difference between comparing and contrasting?",
        answer: "Comparing shows similarities (how things are alike). Contrasting shows differences (how things are different). Signal words for comparing: like, similarly, both, also. For contrasting: but, however, unlike, whereas.",
        aiExplanation: "Compare/contrast is used to analyze two or more subjects. Organize using: point-by-point (discuss one aspect of both, then next aspect) or block method (discuss all of one subject, then all of another). Venn diagrams help visualize similarities and differences."
      },
      {
        id: 10,
        question: "What is theme and how is it different from topic?",
        answer: "Topic is the subject (what the story is about in one word - friendship, war, love). Theme is the message or lesson about that topic expressed as a complete sentence (True friendship means sacrificing for others).",
        aiExplanation: "Theme is the underlying meaning or life lesson. To identify theme: Consider what the main character learns, look at how conflicts are resolved, examine repeated ideas or symbols, and ask 'What does the author want readers to understand about life?'"
      }
    ]
  },
  "physical-geography-practice": {
    subject: "geography",
    title: "Physical Geography Practice Questions",
    querrys: [
      {
        id: 1,
        question: "What are the three main types of rocks?",
        answer: "Igneous rocks (formed from cooled magma/lava), Sedimentary rocks (formed from compressed sediments), and Metamorphic rocks (formed when existing rocks are changed by heat and pressure).",
        aiExplanation: "The rock cycle connects all three types. Igneous rocks like granite and basalt form from volcanic activity. Sedimentary rocks like limestone and sandstone form in layers over time. Metamorphic rocks like marble (from limestone) and slate (from shale) form under extreme conditions."
      },
      {
        id: 2,
        question: "Explain the process of weathering.",
        answer: "Weathering is the breakdown of rocks at or near Earth's surface. Physical weathering breaks rocks without changing composition (frost action, root growth). Chemical weathering changes the rock's chemical makeup (acid rain, oxidation).",
        aiExplanation: "Weathering differs from erosion - weathering breaks down rocks in place, while erosion transports the pieces. Biological weathering involves living things (roots, burrowing animals). Climate affects weathering rates: chemical weathering dominates in wet, warm climates; physical in cold, dry areas."
      },
      {
        id: 3,
        question: "What causes earthquakes?",
        answer: "Earthquakes are caused by sudden release of energy in Earth's crust, usually due to movement along fault lines where tectonic plates meet, collide, or slide past each other.",
        aiExplanation: "The point where an earthquake starts underground is the focus (hypocenter). The epicenter is the point on the surface directly above. Seismic waves spread outward from the focus. Major earthquake zones follow plate boundaries, forming the 'Ring of Fire' around the Pacific."
      },
      {
        id: 4,
        question: "Describe the water cycle.",
        answer: "Water continuously moves through evaporation (water to vapor), condensation (vapor to droplets forming clouds), precipitation (rain, snow falling), collection (in oceans, lakes, groundwater), and the cycle repeats.",
        aiExplanation: "Also called the hydrological cycle, it distributes water globally. Transpiration adds water vapor from plants. Infiltration is water soaking into soil. Runoff flows over land to water bodies. The sun drives the cycle through evaporation; gravity drives precipitation and runoff."
      },
      {
        id: 5,
        question: "What are the layers of the Earth?",
        answer: "Crust (thin outer layer), Mantle (thick layer of semi-solid rock), Outer Core (liquid iron and nickel), Inner Core (solid iron and nickel due to extreme pressure).",
        aiExplanation: "The crust is 5-70 km thick (thicker under continents). The mantle extends to 2,900 km depth and contains convection currents that drive plate tectonics. The outer core's liquid metal creates Earth's magnetic field. The inner core reaches temperatures of 5,000°C."
      },
      {
        id: 6,
        question: "How do volcanoes form?",
        answer: "Volcanoes form where magma from the mantle reaches the surface. This occurs at divergent boundaries (plates moving apart), convergent boundaries (one plate subducting under another), and hot spots (plumes of magma rising through the crust).",
        aiExplanation: "At divergent boundaries (like mid-ocean ridges), magma fills gaps as plates separate. At convergent boundaries, the subducting plate melts, creating magma that rises. Hot spots (like Hawaii) are stationary, so chains of volcanoes form as plates move over them."
      },
      {
        id: 7,
        question: "What is the difference between weather and climate?",
        answer: "Weather is the short-term atmospheric conditions at a specific place and time (today's temperature, rainfall). Climate is the average weather patterns over a long period (30+ years) for a region.",
        aiExplanation: "Weather can change in hours; climate changes over decades or longer. Weather is what you experience when you step outside; climate is what you expect based on the season and location. Climate determines what clothes you buy; weather determines what you wear today."
      },
      {
        id: 8,
        question: "Explain how rivers shape landscapes.",
        answer: "Rivers shape landscapes through erosion (wearing away rock and soil), transportation (carrying sediment downstream), and deposition (dropping sediment when flow slows). This creates features like valleys, waterfalls, meanders, deltas, and floodplains.",
        aiExplanation: "Young rivers in mountains erode downward, creating V-shaped valleys and waterfalls. Mature rivers erode sideways, forming meanders and wide floodplains. Old rivers deposit material, creating deltas and levees. The energy of flowing water does tremendous work over time."
      },
      {
        id: 9,
        question: "What causes ocean tides?",
        answer: "Tides are caused mainly by the gravitational pull of the Moon (and to a lesser extent, the Sun) on Earth's oceans. As Earth rotates, different areas experience high and low tides approximately twice daily.",
        aiExplanation: "The Moon pulls water toward it, creating a bulge (high tide) on the side facing the Moon. A second bulge occurs on the opposite side due to inertia. Spring tides (highest) occur when Sun and Moon align; neap tides (lowest range) occur when they're at right angles."
      },
      {
        id: 10,
        question: "What are the main climate zones of Earth?",
        answer: "Tropical (hot year-round, near equator), Temperate (moderate, distinct seasons, mid-latitudes), Polar (cold year-round, near poles), and Dry/Arid (little precipitation, can be hot or cold deserts).",
        aiExplanation: "Climate zones are determined by latitude, altitude, distance from oceans, and ocean currents. The equator receives direct sunlight, creating tropical warmth. Polar regions receive angled sunlight, staying cold. Mountains create alpine climates regardless of latitude. These zones affect vegetation and ecosystems."
      }
    ]
  },
  "map-skills-practice": {
    subject: "geography",
    title: "Map Reading Skills Practice",
    querrys: [
      {
        id: 1,
        question: "What is a map scale and why is it important?",
        answer: "A map scale shows the relationship between distance on the map and actual distance on the ground. It can be shown as a ratio (1:50,000), statement (1 cm = 500 m), or graphic bar scale.",
        aiExplanation: "Scale is crucial for measuring real distances. A large-scale map (1:10,000) shows small area in detail - good for city maps. A small-scale map (1:1,000,000) shows large area with less detail - good for country maps. To calculate distance, multiply map measurement by scale."
      },
      {
        id: 2,
        question: "What is latitude and longitude?",
        answer: "Latitude measures degrees north or south of the Equator (0° to 90°N/S). Longitude measures degrees east or west of the Prime Meridian (0° to 180°E/W). Together they give precise locations on Earth.",
        aiExplanation: "Latitude lines (parallels) run east-west but measure north-south position. Longitude lines (meridians) run north-south but measure east-west position. The Equator divides hemispheres north/south; Prime Meridian divides east/west. GPS uses these coordinates."
      },
      {
        id: 3,
        question: "How do you find direction on a map?",
        answer: "Use the north arrow or compass rose on the map. Generally, north is at the top. The four cardinal directions are North, South, East, West. Intermediate directions are NE, SE, SW, NW.",
        aiExplanation: "A compass rose shows 4, 8, or 16 directions. Bearings give more precise directions as degrees from north (0°/360° = N, 90° = E, 180° = S, 270° = W). Grid north (map's north) may differ slightly from true north (Earth's axis) and magnetic north (compass points)."
      },
      {
        id: 4,
        question: "What do contour lines on a topographic map represent?",
        answer: "Contour lines connect points of equal elevation above sea level. Closely spaced lines indicate steep slopes; widely spaced lines show gentle slopes. The contour interval is the elevation difference between adjacent lines.",
        aiExplanation: "Contour lines never cross (a point can't have two elevations). V-shapes pointing uphill indicate valleys/streams. V-shapes pointing downhill show ridges. Closed circles show hilltops or depressions. Index contours (thicker, numbered) appear every 5th line for easier reading."
      },
      {
        id: 5,
        question: "What is a grid reference and how do you use it?",
        answer: "Grid references locate points using numbered grid lines. Four-figure references (e.g., 2345) identify a grid square. Six-figure references (e.g., 234456) pinpoint a location within that square more precisely.",
        aiExplanation: "Always read eastings (horizontal) before northings (vertical) - 'along the corridor, then up the stairs.' For six-figure references, estimate tenths within each grid square. Example: 234456 means east 23.4, north 45.6. This system allows accurate location finding on any map."
      },
      {
        id: 6,
        question: "What are the common map symbols and their meanings?",
        answer: "Maps use symbols for features: blue for water (rivers, lakes), green for vegetation, brown contour lines for relief, roads shown as colored lines of varying thickness, buildings as black shapes, and special symbols for churches, schools, etc.",
        aiExplanation: "Every map has a legend/key explaining its symbols. Symbol systems vary by map type and country, so always check the key. Area symbols show spread features (forests), line symbols show linear features (roads), point symbols show exact locations (peaks, buildings)."
      },
      {
        id: 7,
        question: "How do you measure distance on a map?",
        answer: "For straight lines, use a ruler and apply the scale. For curved routes, use string laid along the path, then measure the string, or use dividers stepped along the route. Digital maps calculate automatically.",
        aiExplanation: "Remember to convert using the scale. If scale is 1:50,000 and map distance is 4 cm: real distance = 4 × 50,000 = 200,000 cm = 2 km. Paper strip method: mark distances on paper edge, then measure against scale bar. Always account for slopes which add to actual walking distance."
      },
      {
        id: 8,
        question: "What is the difference between physical and political maps?",
        answer: "Physical maps show natural features: mountains, rivers, deserts, forests using colors and symbols. Political maps show human-made boundaries: countries, states, cities, borders using lines and labels.",
        aiExplanation: "Physical maps often use elevation colors: green for lowlands, brown/white for highlands. Political maps use contrasting colors to distinguish regions. Thematic maps show specific data (population, climate, resources). Relief maps show elevation using shading or 3D effects."
      },
      {
        id: 9,
        question: "What is meant by 'aspect' in map reading?",
        answer: "Aspect refers to the direction a slope faces. It's determined by looking at which way water would flow down the slope. A slope facing south (in the Northern Hemisphere) receives more sunlight than one facing north.",
        aiExplanation: "Aspect is read from contour lines: imagine water flowing downhill perpendicular to contours. Aspect affects agriculture (sunny vs. shaded slopes), snow melt, vegetation types, and building placement. In Southern Hemisphere, north-facing slopes receive more sun."
      },
      {
        id: 10,
        question: "Calculate the gradient of a slope from a map showing two points 2 km apart with 200 m elevation difference.",
        answer: "Gradient = vertical distance / horizontal distance = 200 m / 2000 m = 1/10 or 1:10. This means for every 10 m horizontally, the elevation changes 1 m. As a percentage: 10%.",
        aiExplanation: "Gradient can be expressed as ratio (1:10), fraction (1/10), percentage (10%), or angle. To find gradient from a map: identify elevation of two points using contours, measure horizontal distance using scale, then divide. Steeper slopes have larger gradient values."
      }
    ]
  }
}

export function getQuestionSet(questionSetId: string): QuestionSet | undefined {
  return questionsData[questionSetId]
}

export function getQuestionSetsBySubject(subject: string): QuestionSet[] {
  return Object.values(questionsData).filter(set => set.subject === subject)
}
