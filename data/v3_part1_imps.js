// Folio 10 — V3 Part 1: Symmetrical IMP Bank (+72 IMPs -> Exactly 10 IMPs per Subject on Both Boards)
window.FOLIO10_V3_PART1_IMPS = {
  "extraImps": {
    "cbse": {
      "maths": [
        [
          "Real Numbers",
          2025,
          3,
          "Prove that $3 + 2\\sqrt{5}$ is an irrational number, given that $\\sqrt{5}$ is irrational.",
          "Assume $3 + 2\\sqrt{5} = p/q$ (rational, $q \\neq 0$). Rearranging gives $\\sqrt{5} = (p - 3q)/(2q)$, which is rational—contradicting that $\\sqrt{5}$ is irrational. Hence $3 + 2\\sqrt{5}$ is irrational.",
          [
            "Assume $3 + 2\\sqrt{5} = a/b$ where $a, b$ are integers and $b \\neq 0$.",
            "Isolate $\\sqrt{5} = (a - 3b)/(2b)$.",
            "Since $a, b$ are integers, RHS is rational, contradicting irrationality of $\\sqrt{5}$."
          ],
          "Guaranteed 3-mark question—state the contradiction explicitly.",
          [
            2019,
            2022,
            2024,
            2025
          ]
        ],
        [
          "Quadratic Equations",
          2025,
          3,
          "Find the value of $k$ for which the quadratic equation $kx(x - 2) + 6 = 0$ has two equal real roots.",
          "Expanding gives $kx^2 - 2kx + 6 = 0$. For equal roots, $D = b^2 - 4ac = 0 \\Rightarrow (-2k)^2 - 4(k)(6) = 0 \\Rightarrow 4k(k - 6) = 0$. Since $k \\neq 0$ for a quadratic equation, $k = 6$.",
          [
            "Expand into standard form: $kx^2 - 2kx + 6 = 0$.",
            "Set $D = 4k^2 - 24k = 0 \\Rightarrow 4k(k - 6) = 0$.",
            "Reject $k = 0$ (makes equation non-quadratic) and conclude $k = 6$."
          ],
          "Always reject $k = 0$ explicitly to save 0.5 mark!",
          [
            2020,
            2023,
            2025
          ]
        ],
        [
          "Triangles (BPT)",
          2024,
          5,
          "State and prove Basic Proportionality Theorem (Thales' Theorem).",
          "If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio ($AD/DB = AE/EC$).",
          [
            "Draw $\\triangle ABC$ with $DE \\parallel BC$; join $BE, CD$ and draw $DM \\perp AC$, $EN \\perp AB$.",
            "Compute $\\text{ar}(\\triangle ADE)/\\text{ar}(\\triangle BDE) = AD/DB$ and $\\text{ar}(\\triangle ADE)/\\text{ar}(\\triangle CDE) = AE/EC$.",
            "Since $\\triangle BDE$ and $\\triangle CDE$ share base $DE$ between parallels $DE \\parallel BC$, their areas are equal $\\Rightarrow AD/DB = AE/EC$."
          ],
          "Include Given, To Prove, Construction, and neat labelled figure for 5/5.",
          [
            2019,
            2021,
            2023,
            2024
          ]
        ],
        [
          "Trigonometry",
          2025,
          3,
          "Prove that $(\\sin A + \\csc A)^2 + (\\cos A + \\sec A)^2 = 7 + \\tan^2 A + \\cot^2 A$.",
          "Expand LHS: $\\sin^2 A + \\csc^2 A + 2 + \\cos^2 A + \\sec^2 A + 2 = (\\sin^2 A + \\cos^2 A) + 4 + (1 + \\cot^2 A) + (1 + \\tan^2 A) = 7 + \\tan^2 A + \\cot^2 A$.",
          [
            "Use $(a+b)^2$ and $\\sin A \\csc A = 1$, $\\cos A \\sec A = 1$.",
            "Substitute $\\sin^2 A + \\cos^2 A = 1$, $\\csc^2 A = 1 + \\cot^2 A$, $\\sec^2 A = 1 + \\tan^2 A$.",
            "Sum constants: $1 + 4 + 1 + 1 = 7$."
          ],
          "NCERT Ex 8.3 classic—write every identity used in brackets.",
          [
            2018,
            2022,
            2025
          ]
        ],
        [
          "Statistics",
          2024,
          5,
          "The median of the distribution is 28.5 and total frequency $N = 60$. Find missing frequencies $x$ and $y$ given cumulative frequencies $5, 5+x, 25+x, 40+x, 40+x+y, 45+x+y$.",
          "From $45 + x + y = 60 \\Rightarrow x + y = 15$. Median 28.5 lies in class 20–30 ($l = 20, h = 10, f = 20, cf = 5 + x$). Using $28.5 = 20 + [(30 - 5 - x)/20]\\times 10 \\Rightarrow 8.5 = (25 - x)/2 \\Rightarrow x = 8$, so $y = 7$.",
          [
            "Equate total frequency: $45 + x + y = 60 \\Rightarrow x + y = 15$.",
            "Locate median class 20–30 because $28.5 \\in [20, 30]$.",
            "Apply $M = l + \\frac{N/2 - cf}{f} \\times h$ to solve $x = 8$ and $y = 7$."
          ],
          "Never find median class from $N/2$ when $x$ is unknown—use the GIVEN median value!",
          [
            2020,
            2023,
            2024
          ]
        ]
      ],
      "science": [
        [
          "Chemical Reactions & Equations",
          2025,
          3,
          "Explain rancidity and corrosion. State two ways to prevent each.",
          "Corrosion is slow oxidation of metals by moisture/air (e.g., rusting of iron); prevented by galvanisation and painting. Rancidity is oxidation of fats/oils in food causing foul smell/taste; prevented by flushing packs with Nitrogen gas and adding antioxidants.",
          [
            "Define corrosion + 2 methods (galvanisation, alloying/oiling).",
            "Define rancidity + 2 methods (Nitrogen flushing, refrigeration/airtight jars)."
          ],
          "Mention Nitrogen gas flushing in chips packets.",
          [
            2019,
            2022,
            2025
          ]
        ],
        [
          "Metals & Non-Metals",
          2024,
          3,
          "Why do ionic compounds have high melting points and conduct electricity only in molten or aqueous state, not in solid state?",
          "Ionic compounds contain strong electrostatic forces of attraction between oppositely charged ions requiring huge thermal energy to break (high melting point). In solid state, ions are locked in a rigid lattice and cannot move; in molten/aqueous state, ions become free to carry electric current.",
          [
            "Explain strong inter-ionic electrostatic attraction → high melting point.",
            "Explain immobile ions in solid vs mobile free ions in molten/aqueous state."
          ],
          "Always use the exact phrase 'free mobile ions'.",
          [
            2020,
            2023,
            2024
          ]
        ],
        [
          "Life Processes",
          2025,
          5,
          "Explain double circulation in human beings. Why is it essential in mammals and birds?",
          "Blood passes twice through the heart in one complete cycle: (1) Pulmonary circulation (Right ventricle → Lungs → Left atrium for oxygenation) and (2) Systemic circulation (Left ventricle → Body → Right atrium). Separating oxygenated and deoxygenated blood ensures high oxygen delivery needed by warm-blooded mammals and birds to maintain constant body temperature.",
          [
            "Trace Pulmonary and Systemic circuits clearly.",
            "State role of muscular septum preventing mixing of blood.",
            "Link high energy demand to warm-blooded (endothermic) thermoregulation."
          ],
          "Draw a neat 4-chamber schematic heart box diagram.",
          [
            2019,
            2022,
            2024,
            2025
          ]
        ],
        [
          "Light — Reflection & Refraction",
          2024,
          3,
          "An object 4 cm high is placed 15 cm in front of a concave mirror of focal length 10 cm. Find the image position, nature, and height.",
          "Using mirror formula $1/v + 1/u = 1/f$ with $u = -15\\text{ cm}, f = -10\\text{ cm}$: $1/v = -1/10 + 1/15 = -1/30 \\Rightarrow v = -30\\text{ cm}$. Magnification $m = -v/u = -(-30)/(-15) = -2$, so $h' = -8\\text{ cm}$ (real, inverted, enlarged).",
          [
            "Apply New Cartesian Sign Convention: $u = -15, f = -10$.",
            "Solve $1/v = -1/30 \\Rightarrow v = -30\\text{ cm}$ (in front of mirror).",
            "Compute $m = -2 \\Rightarrow h' = -8\\text{ cm}$ (real, inverted, magnified)."
          ],
          "Write signs explicitly before substituting into $1/v + 1/u = 1/f$.",
          [
            2019,
            2023,
            2024
          ]
        ],
        [
          "Electricity",
          2025,
          5,
          "State Joule's Law of Heating. Why is tungsten used in bulb filaments and nichrome in electric heaters?",
          "Joule's Law: Heat produced in a resistor is $H = I^2 R t$ (directly proportional to $I^2$, $R$, and $t$). Tungsten has an extremely high melting point ($3380^\\circ\\text{C}$) so it glows white-hot without melting; Nichrome (alloy) has high resistivity and does not oxidise (burn) easily at high temperatures.",
          [
            "State $H = I^2 R t$ and all three proportionalities.",
            "Tungsten: very high melting point ($3380^\\circ\\text{C}$).",
            "Nichrome: high resistivity + resistance to oxidation at red-hot temperatures."
          ],
          "Contrast pure metal tungsten vs alloy nichrome clearly.",
          [
            2020,
            2023,
            2025
          ]
        ]
      ],
      "sst": [
        [
          "History · Nationalism in Europe",
          2025,
          5,
          "Explain the role of Otto von Bismarck in the unification of Germany (1866–1871).",
          "Prussian Chief Minister Otto von Bismarck led German unification through his 'Blood and Iron' policy, using the Prussian army and bureaucracy to win three wars in seven years against Denmark, Austria, and France, culminating in Kaiser William I being proclaimed German Emperor at Versailles in January 1871.",
          [
            "Mention failure of 1848 Frankfurt Parliament liberals.",
            "Detail the 3 wars over 7 years (Austria, Denmark, France).",
            "Cite proclamation of Kaiser William I at Hall of Mirrors, Versailles (Jan 1871)."
          ],
          "Mention 'three wars over seven years' and 'January 1871, Versailles'.",
          [
            2019,
            2022,
            2025
          ]
        ],
        [
          "History · Nationalism in India",
          2024,
          5,
          "How did cultural processes (allegory, folklore, icons, reinterpretation of history) foster a sense of collective belonging in India?",
          "Collective belonging grew through Bankim Chandra's 'Vande Mataram' and Abanindranath Tagore's Bharat Mata painting, revival of Indian folklore (Rabindranath Tagore & Natesa Sastri), tricolour flags (Swadeshi & Gandhi's Swaraj flag with spinning wheel), and pride in ancient Indian achievements.",
          [
            "Bharat Mata image & Vande Mataram.",
            "Folklore collection (Natesa Sastri's *Folklore of Southern India*).",
            "Tricolour Swaraj Flag (1921) & glorious reinterpretation of ancient history."
          ],
          "Write 5 distinct underlined subheadings for 5/5.",
          [
            2020,
            2023,
            2024
          ]
        ],
        [
          "Geography · Resources & Development",
          2025,
          3,
          "Distinguish between Khadar and Bangar alluvial soils and state two causes of land degradation in India.",
          "Khadar is new, fine, highly fertile alluvial soil replenished annually by floods; Bangar is old, coarser alluvial soil with higher concentration of *kanker* nodules. Land degradation is caused by mining/quarrying (Jharkhand, Odisha) and over-irrigation causing waterlogging/salinity (Punjab, Haryana).",
          [
            "Compare Khadar (new, fine, fertile) vs Bangar (old, *kanker* nodules).",
            "Link two causes with exact Indian states."
          ],
          "Always pair land-degradation causes with exact states.",
          [
            2019,
            2022,
            2025
          ]
        ],
        [
          "Geography · Manufacturing Industries",
          2024,
          3,
          "Why is the Chotanagpur Plateau region concentrated with iron and steel industries? State three reasons.",
          "(1) Abundant low-cost high-grade iron ore and coking coal nearby; (2) Cheap labour from densely populated Bihar, Jharkhand, Odisha, and West Bengal; (3) Vast home market and well-connected rail/port transport (Kolkata/Haldia).",
          [
            "Raw material proximity (iron ore + coal + limestone).",
            "Cheap labour availability.",
            "Transport network & domestic market."
          ],
          "Keep 3 crisp bulleted headings.",
          [
            2020,
            2024
          ]
        ],
        [
          "Political Science · Federalism",
          2025,
          5,
          "Explain five key features that make India a federal country (including the 1992 Decentralisation Amendment).",
          "(1) Three tiers of government (Union, State, Local Panchayats/Municipalities); (2) Three-fold legislative distribution (Union, State, Concurrent Lists); (3) Rigid Constitution requiring special majority + half of states for federal amendments; (4) Independent Supreme Court resolving centre-state disputes; (5) 1992 Amendment mandating regular local elections, 1/3rd women's reservation, and State Election Commissions.",
          [
            "List 3 tiers + 3 legislative lists with examples.",
            "Include independent judiciary and 1992 local self-government reforms."
          ],
          "Mention 1/3rd seats reserved for women in Panchayats/Municipalities.",
          [
            2019,
            2023,
            2025
          ]
        ],
        [
          "Economics · Money and Credit",
          2024,
          5,
          "Why should formal sector credit (banks and cooperatives) be expanded in rural India? Explain the role of Self-Help Groups (SHGs).",
          "Informal moneylenders charge exorbitant interest rates trapping poor farmers in debt; expanding affordable formal credit increases rural incomes. SHGs (15–20 rural women pooling regular savings) overcome the lack of collateral, offer low-interest loans, and empower women socially.",
          [
            "Contrast formal (RBI-supervised, low interest) vs informal (no supervision, debt trap).",
            "Explain SHG structure (15–20 members) and collateral-free bank loans."
          ],
          "Highlight 'overcoming lack of collateral' for SHGs.",
          [
            2020,
            2022,
            2024
          ]
        ]
      ],
      "english": [
        [
          "First Flight · Long Walk to Freedom",
          2025,
          3,
          "How did Nelson Mandela's understanding of freedom evolve from childhood to adulthood?",
          "As a boy, freedom meant running in fields and swimming freely; as a student, transitory freedom to stay out at night; as a young man, basic freedoms of earning and marrying; finally, he realised freedom is indivisible—the chains on any one of his people were chains on all of them.",
          [
            "Trace all 4 stages: childhood → student → young man → indivisible national freedom."
          ],
          "Quote 'freedom is indivisible'.",
          [
            2020,
            2023,
            2025
          ]
        ],
        [
          "First Flight · Glimpses of India",
          2024,
          3,
          "Explain the two legends associated with the discovery of tea in 'Tea from Assam'.",
          "(1) Chinese legend: A few twigs burning under an emperor's boiling water pot fell in and gave a delicious flavour. (2) Indian legend: Buddhist ascetic Bodhidharma cut off his eyelids to avoid sleep during meditation, and ten tea plants grew out of them whose leaves banished sleep.",
          [
            "State both the Chinese Emperor legend and the Bodhidharma Indian legend clearly."
          ],
          "Mention that 'chai' and 'chini' originate from Chinese.",
          [
            2019,
            2022,
            2024
          ]
        ],
        [
          "First Flight Poetry · The Ball Poem",
          2025,
          3,
          "Why does the poet say 'Money is external' in 'The Ball Poem'?",
          "Money can only buy material replacements, never the emotional memories and childhood innocence attached to the boy's lost ball; hence the boy must learn to cope with loss internally.",
          [
            "Explain what 'external' means (cannot touch inner grief or restore memories).",
            "Connect to the 'epistemology of loss'."
          ],
          "Quote 'epistemology of loss'.",
          [
            2020,
            2023,
            2025
          ]
        ],
        [
          "Footprints · The Making of a Scientist",
          2024,
          3,
          "How did Richard Ebright's mother play a decisive role in shaping him into a scientist?",
          "She encouraged his curiosity from kindergarten, took him on trips, bought him telescopes, microscopes, and mounting equipment, found him learning work every evening, and gifted him *The Travels of Monarch X*, which opened the world of science to him.",
          [
            "List concrete maternal support: scientific instruments, nightly projects, and *The Travels of Monarch X*."
          ],
          "Name the book *The Travels of Monarch X* verbatim.",
          [
            2019,
            2022,
            2024
          ]
        ],
        [
          "CBSE Writing · Formal Letter to Editor",
          2025,
          5,
          "Outline the exact CBSE block-format layout and opening line for a Letter to the Editor on rising traffic congestion.",
          "Left-aligned: Sender's Address → Expanded Date → The Editor, The Times of India, New Delhi → Subject (underlined) → Sir/Madam, → 'Through the columns of your esteemed newspaper, I wish to draw the attention of concerned authorities...' → 3 crisp paragraphs → 'Yours truly,' + Name.",
          [
            "Follow strict 8-element left-aligned block layout.",
            "Keep body to 3 paragraphs (Problem → Causes/Impact → Solutions) within 100–120 words."
          ],
          "Always use 'Yours truly,' or 'Yours sincerely,'—never 'Yours lovingly'.",
          [
            2021,
            2024,
            2025
          ]
        ]
      ],
      "hindi": [
        [
          "क्षितिज काव्य · उत्साह",
          2025,
          2,
          "कवि निराला ने बादल के किन दो रूपों का चित्रण 'उत्साह' कविता में किया है?",
          "(1) कोमल व जीवनदायी रूप (तपती धरती को शीतल जल देकर नवजीवन देना) और (2) क्रांतिकारी व गर्जनशील रूप (वज्र छिपाकर समाज में नई चेतना व विद्रोह जगाना)।",
          [
            "दोनों रूप—जीवनदायी और क्रांतिकारी—स्पष्ट लिखें।"
          ],
          "'वज्र छिपा, नूतन कविता फिर भर दो' का संदर्भ दें।",
          [
            2020,
            2023,
            2025
          ]
        ],
        [
          "क्षितिज काव्य · संगतकार",
          2024,
          2,
          "संगतकार की आवाज़ में सुनाई देने वाली हिचक को कवि ने 'उसकी विफलता नहीं, मनुष्यता' क्यों कहा है?",
          "संगतकार जानबूझकर अपनी आवाज़ को मुख्य गायक से ऊँचा नहीं उठाता ताकि मुख्य गायक का प्रभाव और सम्मान बना रहे—यह उसकी कमज़ोरी नहीं बल्कि विनम्रता, त्याग और सच्ची मनुष्यता है।",
          [
            "स्वयं पीछे रहकर मुख्य गायक को सफल बनाने का भाव स्पष्ट करें।"
          ],
          "कवि मंगलेश डबराल का नाम लिखें।",
          [
            2019,
            2022,
            2024
          ]
        ],
        [
          "क्षितिज गद्य · नेताजी का चश्मा",
          2025,
          2,
          "पानवाले का रेखाचित्र खींचते हुए बताइए कि कैप्टन के प्रति उसका दृष्टिकोण कैसे बदला?",
          "पानवाला काला, मोटा और खुशमिज़ाज व्यक्ति था जो पहले कैप्टन को 'लँगड़ा पागल' कहकर मज़ाक उड़ाता था, परंतु कैप्टन की मृत्यु की खबर देते समय उसकी आँखें नम हो गईं—जिससे उसके भीतर छिपी संवेदनशीलता प्रकट हुई।",
          [
            "शारीरिक व स्वभावगत चित्रण + अंत में आँसू पोंछने का भावुक परिवर्तन।"
          ],
          "'आँखें पोंछते हुए उदास होना' अवश्य लिखें।",
          [
            2020,
            2024,
            2025
          ]
        ],
        [
          "कृतिका · साना-साना हाथ जोड़ि",
          2024,
          4,
          "'कितना कम लेकर ये समाज को कितना अधिक लौटा देती हैं'—लेखिका ने पहाड़ी श्रमिक स्त्रियों के संदर्भ में ऐसा क्यों कहा?",
          "दुर्गम पहाड़ी रास्तों को चौड़ा करने के लिए अपनी जान जोखिम में डालकर, पीठ पर बच्चों को बाँधे पत्थर तोड़ती पहाड़ी स्त्रियाँ अत्यंत कम मज़दूरी लेकर पूरे देश को सुरक्षित सड़कें और सौंदर्य प्रदान करती हैं—उनका श्रम अमूल्य है।",
          [
            "पत्थर तोड़ती स्त्रियों का कठिन जीवन व श्रम।",
            "न्यूनतम वेतन के बदले देश-समाज को अमूल्य योगदान।"
          ],
          "मधु कांकरिया का नाम व श्रम-सम्मान का संदेश लिखें।",
          [
            2019,
            2023,
            2024
          ]
        ],
        [
          "CBSE व्याकरण · पद परिचय",
          2025,
          2,
          "रेखांकित पदों का पद परिचय दीजिए: '**रमेश** रोज़ **सुंदर** कविता लिखता है।'",
          "(1) रमेश: व्यक्तिवाचक संज्ञा, पुल्लिंग, एकवचन, कर्ता कारक ('लिखता है' क्रिया का कर्ता)। (2) सुंदर: गुणवाचक विशेषण, स्त्रीलिंग, एकवचन, विशेष्य 'कविता' का विशेषण।",
          [
            "हर पद के कम-से-कम 4 सटीक व्याकरणिक बिंदु लिखें।"
          ],
          "विशेषण के साथ उसका 'विशेष्य' अवश्य लिखें।",
          [
            2021,
            2024,
            2025
          ]
        ]
      ],
      "marathi": [
        [
          "CBSE मराठी · शब्दांच्या जाती",
          2025,
          2,
          "विकारी व अविकारी शब्दांच्या जातींची नावे उदाहरणासह लिहा.",
          "विकारी (४): नाम (शाळा), सर्वनाम (तो), विशेषण (सुंदर), क्रियापद (वाचतो). अविकारी (४): क्रियाविशेषण अव्यय (हळूहळू), शब्दयोगी अव्यय (झाडाखाली), उभयान्वयी अव्यय (आणि), केवलप्रयोगी अव्यय (शाब्बास!).",
          [
            "४ विकारी + ४ अविकारी प्रत्येकी एका उदाहरणासह."
          ],
          "विकारी म्हणजे बदलणारे, अविकारी म्हणजे न बदलणारे.",
          [
            2021,
            2024,
            2025
          ]
        ],
        [
          "CBSE मराठी · समास",
          2024,
          2,
          "समासाचे चार मुख्य प्रकार प्रत्येकी एका उदाहरणासह लिहा.",
          "(१) अव्ययीभाव (प्रतिदिन), (२) तत्पुरुष — द्विगू (पंचवटी), (३) द्वंद्व (आईवडील), (४) बहुव्रीही (गजानन).",
          [
            "चारही प्रकारांची अचूक नावे व विग्रह लिहा."
          ],
          "विग्रह लिहिल्यास पूर्ण गुण निश्चित होतात.",
          [
            2020,
            2023,
            2024
          ]
        ],
        [
          "CBSE मराठी · प्रयोग ओळखा",
          2025,
          2,
          "प्रयोग ओळखा: (१) 'राम आंबा खातो.' (२) 'रामाने आंबा खाल्ला.' (३) 'रामाने रावणाला मारले.'",
          "(१) कर्तरी प्रयोग (कर्त्यानुसार क्रियापद), (२) कर्मणी प्रयोग (कर्मानुसार क्रियापद), (३) भावे प्रयोग (कर्ता व कर्म दोघांनाही प्रत्यय; क्रियापद तृतीय पुरुषी नपुंसकलिंगी एकवचनी).",
          [
            "कर्ता/कर्म प्रत्ययावरून तिन्ही प्रयोग झटपट ओळखा."
          ],
          "दोघांनाही प्रत्यय असेल तर नेहमी भावे प्रयोग!",
          [
            2021,
            2024,
            2025
          ]
        ],
        [
          "CBSE मराठी · काळ रूपांतर",
          2024,
          2,
          "काळाचे तीन मुख्य प्रकार व प्रत्येकाचे चार उपप्रकार उदाहरणांसह स्पष्ट करा.",
          "वर्तमानकाळ, भूतकाळ व भविष्यकाळ; प्रत्येकाचे ४ उपप्रकार—साधा, अपूर्ण, पूर्ण व रीती काळ (उदा. 'मी वाचतो', 'मी वाचत आहे', 'मी वाचले आहे', 'मी वाचत असतो').",
          [
            "रीती काळ नेहमी सततची सवय/रीत दर्शवतो."
          ],
          "क्रियापदाचा शेवट अचूक ठेवा.",
          [
            2022,
            2024
          ]
        ],
        [
          "CBSE मराठी · निबंधलेखन",
          2025,
          5,
          "आत्मकथनात्मक निबंध लिहिताना कोणते तीन नियम पाळावेत?",
          "(१) संपूर्ण निबंध प्रथमपुरुषी ('मी') निवेदनात लिहावा; (२) संबंधित वस्तू/निसर्गघटकाचा जन्म, प्रवास, अनुभव व व्यथा भावस्पर्शी पद्धतीने मांडाव्यात; (३) शेवटी समाजाला सकारात्मक संदेश द्यावा.",
          [
            "प्रथमपुरुषी निवेदन + भावनिक संवाद + सकारात्मक समारोप."
          ],
          "कधीही 'ती नदी म्हणाली' असे तृतीयपुरुषी लिहू नका!",
          [
            2021,
            2025
          ]
        ]
      ],
      "it": [
        [
          "Part B · Writer Styles",
          2025,
          2,
          "Name all 6 style categories available in LibreOffice Writer.",
          "The 6 style categories are: (1) Page Style, (2) Paragraph Style, (3) Character Style, (4) Frame Style, (5) List Style, and (6) Table Style.",
          [
            "List all 6 names accurately; shortcut F11 opens Styles deck."
          ],
          "Do not miss Frame or Table style.",
          [
            2021,
            2023,
            2025
          ]
        ],
        [
          "Part B · Calc Solver vs Goal Seek",
          2024,
          3,
          "Why is Solver considered a more elaborate form of Goal Seek in LibreOffice Calc?",
          "Goal Seek adjusts only ONE variable cell without constraints to hit a single target, whereas Solver handles MULTIPLE variable cells simultaneously, supports mathematical constraints (`<=`, `>=`, `=`, Integer), and can maximise, minimise, or target an objective formula.",
          [
            "Compare number of variables (1 vs multiple).",
            "Mention constraints and maximise/minimise capability."
          ],
          "Menu path for both: Tools → Goal Seek / Tools → Solver.",
          [
            2020,
            2023,
            2024
          ]
        ],
        [
          "Part B · RDBMS Referential Integrity",
          2025,
          3,
          "What is Referential Integrity? Explain 'Update Cascade' and 'Set NULL' options in LibreOffice Base.",
          "Referential Integrity ensures Foreign Key values in a child table always match an existing Primary Key in the parent table. 'Update Cascade' automatically updates matching child Foreign Keys when a parent PK changes; 'Set NULL' replaces child Foreign Keys with NULL when a parent record is deleted.",
          [
            "Define Referential Integrity.",
            "Explain Update Cascade and Set NULL cleanly."
          ],
          "Prevents 'orphan records' in linked tables.",
          [
            2021,
            2024,
            2025
          ]
        ],
        [
          "Part B · SQL DDL vs DML",
          2024,
          3,
          "Differentiate between DDL and DML commands in SQL with two examples each.",
          "DDL (Data Definition Language) defines or alters database structure (`CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`); DML (Data Manipulation Language) retrieves or modifies row data inside tables (`SELECT`, `INSERT`, `UPDATE`, `DELETE`).",
          [
            "Contrast schema/structure vs row data.",
            "Give 2 exact SQL keywords for each."
          ],
          "Never put `DELETE` in DDL or `DROP` in DML.",
          [
            2020,
            2022,
            2024
          ]
        ],
        [
          "Part B · Ergonomics & 20-20-20 Rule",
          2025,
          2,
          "What is Computer Vision Syndrome (CVS) and how does the 20-20-20 rule prevent it?",
          "CVS is eye strain, dryness, and blurred vision caused by prolonged screen focus. The 20-20-20 rule prevents it: every 20 minutes, look at an object 20 feet away for at least 20 seconds to relax eye muscles.",
          [
            "Define CVS.",
            "State exact 20 min / 20 feet / 20 seconds rule."
          ],
          "Also mention Carpal Tunnel Syndrome for wrist ergonomics.",
          [
            2022,
            2024,
            2025
          ]
        ]
      ]
    },
    "mh": {
      "maths": [
        [
          "Algebra · Linear Equations (Cramer's Rule)",
          2025,
          3,
          "Solve using Cramer's Rule: $3x - 4y = 10$ and $4x + 3y = 5$.",
          "$D = 3(3) - (-4)(4) = 25$; $D_x = 10(3) - (-4)(5) = 50$; $D_y = 3(5) - 10(4) = -25$. Therefore $x = D_x/D = 50/25 = 2$ and $y = D_y/D = -25/25 = -1$.",
          [
            "Write determinants $D, D_x, D_y$ cleanly in vertical bars.",
            "Compute $D = 25, D_x = 50, D_y = -25$.",
            "Conclude $(x, y) = (2, -1)$."
          ],
          "Guaranteed 3M MH SSC Algebra question—double-check signs of $-4$!",
          [
            2019,
            2022,
            2024,
            2025
          ]
        ],
        [
          "Algebra · Arithmetic Progression",
          2024,
          3,
          "Find the sum of all even natural numbers from 1 to 150.",
          "AP is $2, 4, 6, \\dots, 150$ with $a = 2, d = 2, t_n = 150 \\Rightarrow n = 75$. Sum $S_{75} = \\frac{75}{2}(2 + 150) = 75 \\times 76 = 5700$.",
          [
            "Identify $a = 2, d = 2, t_n = 150$.",
            "Find $n = 75$ using $t_n = a + (n-1)d$.",
            "Apply $S_n = \\frac{n}{2}(t_1 + t_n) = 5700$."
          ],
          "Using $S_n = \\frac{n}{2}(t_1 + t_n)$ is faster and less error-prone.",
          [
            2020,
            2023,
            2024
          ]
        ],
        [
          "Algebra · Financial Planning (GST)",
          2025,
          3,
          "A trader bought an article for taxable value ₹8,000 and sold it for ₹10,000 at 18% GST. Find ITC, Output Tax, and GST payable.",
          "Input Tax (ITC) $= 18\\%$ of $8000 = ₹1,440$; Output Tax $= 18\\%$ of $10000 = ₹1,800$; GST Payable $= \\text{Output Tax} - \\text{ITC} = 1800 - 1440 = ₹360$ (CGST ₹180 + SGST ₹180).",
          [
            "Compute ITC on purchase taxable value.",
            "Compute Output Tax on sale taxable value.",
            "Subtract: Payable GST = ₹360."
          ],
          "Always split final GST into CGST + SGST if asked.",
          [
            2020,
            2023,
            2025
          ]
        ],
        [
          "Geometry · Pythagoras & Apollonius",
          2024,
          3,
          "State and prove the Pythagoras Theorem using similarity of right-angled triangles.",
          "In right $\\triangle ABC$ ($\\angle B = 90^\\circ$), draw $BD \\perp AC$. By similarity of right triangles, $\\triangle ABC \\sim \\triangle ADB \\Rightarrow AB^2 = AC \\cdot AD$ and $\\triangle ABC \\sim \\triangle BDC \\Rightarrow BC^2 = AC \\cdot DC$. Adding gives $AB^2 + BC^2 = AC(AD + DC) = AC^2$.",
          [
            "Draw altitude $BD \\perp AC$.",
            "Prove $AB^2 = AC \\cdot AD$ and $BC^2 = AC \\cdot DC$.",
            "Add equations and substitute $AD + DC = AC$."
          ],
          "Most repeated 3-mark theorem in MH SSC Geometry!",
          [
            2019,
            2022,
            2024
          ]
        ],
        [
          "Geometry · Circle (Cyclic Quadrilateral Theorem)",
          2025,
          3,
          "Prove that opposite angles of a cyclic quadrilateral are supplementary.",
          "In cyclic quadrilateral $\\square ABCD$, $\\angle B = \\frac{1}{2} m(\\text{arc } ADC)$ and $\\angle D = \\frac{1}{2} m(\\text{arc } ABC)$ by Inscribed Angle Theorem. Adding gives $\\angle B + \\angle D = \\frac{1}{2}[m(\\text{arc } ADC) + m(\\text{arc } ABC)] = \\frac{1}{2}(360^\\circ) = 180^\\circ$.",
          [
            "Apply Inscribed Angle Theorem to $\\angle B$ and $\\angle D$.",
            "Add both equations; total circle measure is $360^\\circ$.",
            "Conclude $\\angle B + \\angle D = 180^\\circ$ and similarly $\\angle A + \\angle C = 180^\\circ$."
          ],
          "Write 'Inscribed Angle Theorem' as the exact reason.",
          [
            2019,
            2023,
            2025
          ]
        ]
      ],
      "science": [
        [
          "Science 1 · Gravitation (Kepler's Laws)",
          2025,
          3,
          "State Kepler's three laws of planetary motion.",
          "(1) Law of Orbits: Planets revolve around the Sun in elliptical orbits with the Sun at one focus. (2) Law of Areas: The line joining planet and Sun sweeps equal areas in equal intervals of time. (3) Law of Periods: Square of orbital period is directly proportional to the cube of mean distance ($T^2 \\propto r^3$).",
          [
            "State all 3 laws verbatim with neat ellipse diagram.",
            "Write $T^2 / r^3 = K$ (constant)."
          ],
          "Draw the elliptical orbit diagram with shaded equal areas.",
          [
            2019,
            2022,
            2024,
            2025
          ]
        ],
        [
          "Science 1 · Heat (Anomalous Behaviour of Water)",
          2024,
          3,
          "Explain the anomalous behaviour of water with Hope's Apparatus and state its significance for aquatic life.",
          "Between $0^\\circ\\text{C}$ and $4^\\circ\\text{C}$, water contracts on heating and expands on cooling, having maximum density at $4^\\circ\\text{C}$. In freezing winters, $4^\\circ\\text{C}$ denser water stays at the pond bottom while lighter ice ($0^\\circ\\text{C}$) floats on top as an insulator, allowing aquatic organisms to survive below.",
          [
            "State exact temperature range $0^\\circ\\text{C}$ to $4^\\circ\\text{C}$ and max density at $4^\\circ\\text{C}$.",
            "Explain insulating ice layer protecting aquatic life."
          ],
          "Mention Hope's Apparatus thermometers T1 and T2.",
          [
            2020,
            2023,
            2024
          ]
        ],
        [
          "Science 1 · Effects of Electric Current",
          2025,
          3,
          "State Fleming's Left-Hand Rule and Right-Hand Rule, and mention the device working on each.",
          "Left-Hand Rule (Electric Motor): Thumb = Force/Motion, Forefinger = Magnetic Field, Middle finger = Current. Right-Hand Rule (Electric Generator): Thumb = Motion of conductor, Forefinger = Magnetic Field, Middle finger = Induced Current.",
          [
            "Specify mutually perpendicular thumb, forefinger, middle finger.",
            "Pair Left-Hand → Motor; Right-Hand → Generator."
          ],
          "Never swap Motor and Generator!",
          [
            2019,
            2023,
            2025
          ]
        ],
        [
          "Science 2 · Life Processes in Living Organisms",
          2024,
          5,
          "Distinguish between Mitosis and Meiosis (any 4 points) and state the significance of each.",
          "Mitosis occurs in somatic cells, produces 2 identical diploid ($2n$) daughter cells in 1 division (growth & repair); Meiosis occurs in germ cells, produces 4 genetically varied haploid ($n$) gametes in 2 divisions with crossing-over (maintains chromosome number across generations).",
          [
            "Make a clean 2-column table covering cell type, divisions, daughter cells, and ploidy.",
            "Add 1-line significance for each."
          ],
          "Tabular format scores fastest in MH SSC Science 2.",
          [
            2019,
            2022,
            2024
          ]
        ],
        [
          "Science 2 · Heredity & Evolution",
          2025,
          3,
          "Define Transcription, Translation, and Translocation in protein synthesis.",
          "(1) Transcription: Synthesis of mRNA from DNA template inside nucleus. (2) Translation: tRNA brings specific amino acids matching mRNA triplet codons at the ribosome. (3) Translocation: Ribosome moves from one end of mRNA to the other by one triplet codon at a time.",
          [
            "Define all 3 terms in exact sequence: Transcription → Translation → Translocation."
          ],
          "Remember 'triplet codon' in Translation and Translocation.",
          [
            2020,
            2023,
            2025
          ]
        ]
      ],
      "sst": [
        [
          "History · Historiography (Western Tradition)",
          2025,
          3,
          "Explain Karl Marx's 'Class Theory' and Feminist Historiography (Simone de Beauvoir).",
          "Karl Marx wrote *Das Kapital*, viewing history as a struggle between the class owning means of production and the exploited working class. Feminist historiography (pioneered by Simone de Beauvoir) emphasised rethinking history from women's perspective and studying their social, economic, and political roles.",
          [
            "Mention *Das Kapital* and class struggle.",
            "Mention Simone de Beauvoir and inclusion of women's perspectives."
          ],
          "Always include book title *Das Kapital*.",
          [
            2020,
            2023,
            2025
          ]
        ],
        [
          "History · Applied History",
          2024,
          3,
          "How is Applied History useful in preserving Tangible and Intangible Cultural Heritage?",
          "Applied History uses historical expertise to conserve Tangible heritage (monuments, ancient sites, manuscripts, artefacts) and Intangible heritage (oral traditions, classical arts, festivals, traditional skills), creating jobs in museums, archives, and heritage tourism.",
          [
            "Distinguish Tangible vs Intangible heritage with examples.",
            "Link to conservation and career opportunities."
          ],
          "Give 2 examples each of tangible & intangible heritage.",
          [
            2019,
            2022,
            2024
          ]
        ],
        [
          "History · Tourism & History",
          2025,
          3,
          "What are the professional opportunities available in the Tourism and Hospitality industry?",
          "Tourism generates employment for local guides, translators, hotel/resort staff, travel agents, heritage-site conservationists, handicraft artisans, and transport operators—boosting local economy and foreign exchange.",
          [
            "List 4–5 concrete career/income roles clearly."
          ],
          "Connect heritage tourism to Maharashtra's forts and Ajanta-Ellora.",
          [
            2020,
            2024,
            2025
          ]
        ],
        [
          "Political Science · Election Commission",
          2024,
          3,
          "Explain any four functions of the Election Commission of India.",
          "(1) Preparing and updating voters' lists; (2) Deciding election schedules and enforcing the Model Code of Conduct; (3) Recognising political parties and allotting election symbols; (4) Scrutinising candidate nominations and resolving election disputes.",
          [
            "Write 4 crisp numbered functions; cite Article 324."
          ],
          "Mention 'Article 324' and 'Model Code of Conduct'.",
          [
            2019,
            2022,
            2024
          ]
        ],
        [
          "Geography · Physiography (India vs Brazil)",
          2025,
          4,
          "Compare the physiographic divisions of India and Brazil.",
          "India has 5 divisions: Himalayas, North Indian Plains, Peninsular Plateau, Coastal Plains, and Island Groups. Brazil has 5 divisions: The Highlands, Great Escarpment, Coastal Region, The Plains (Amazon & Paraguay-Parana), and Island Groups. India has high snow-clad Himalayas; Brazil has no high fold mountains—only the Guiana & Brazilian Highlands.",
          [
            "List all 5 physiographic divisions of both countries.",
            "Highlight key contrast: Himalayas vs Great Escarpment/Highlands."
          ],
          "Comparative table scores full 4/4 in SSC Geography.",
          [
            2019,
            2023,
            2025
          ]
        ],
        [
          "Geography · Climate & Natural Vegetation",
          2024,
          3,
          "Why does the northeastern part of the Brazilian Highlands receive very little rainfall (Drought Quadrilateral)?",
          "Moisture-laden Southeast Trade Winds blowing from the Atlantic Ocean are blocked by the steep **Great Escarpment**, causing heavy orographic rainfall on the windward coastal side; as winds cross into the leeward rain-shadow area beyond the highlands, they become dry, creating the semi-arid 'Drought Quadrilateral'.",
          [
            "Name Southeast Trade Winds & Great Escarpment barrier.",
            "Explain windward orographic rain vs leeward rain-shadow effect."
          ],
          "Always use the exact textbook term 'Drought Quadrilateral'.",
          [
            2020,
            2022,
            2024
          ]
        ]
      ],
      "english": [
        [
          "Unit 1 · An Encounter of a Special Kind",
          2025,
          2,
          "How did the narrator rescue the baby langur and what did the mother langur's eyes express?",
          "The narrator threw stones to chase away the ferocious dominant male langur, gently picked up the injured baby, cleaned its wounds, and offered it peeled banana; when the mother reclaimed her baby, her eyes overflowed with silent gratitude and universal motherhood.",
          [
            "Mention chasing away the dominant male + first aid.",
            "Highlight the mother langur's silent gratitude."
          ],
          "Author: Tapan Mukherjee.",
          [
            2020,
            2023,
            2025
          ]
        ],
        [
          "Unit 2 · The Pulley (George Herbert)",
          2024,
          5,
          "Write a 5-mark Paragraph Appreciation of 'The Pulley' by George Herbert.",
          "The poem 'The Pulley' is written by metaphysical poet George Herbert. Each five-line stanza follows the rhyme scheme ABABA. Key figures of speech include Metaphor (comparing restlessness to a spiritual pulley), Pun (on the word 'Rest' meaning both remaining blessing and peace), and Alliteration ('glass of blessings'). The central theme explains why God bestowed strength, beauty, wisdom, and pleasure upon mankind yet withheld 'Rest'—so that weariness would gently draw humans back toward their Creator.",
          [
            "Write as ONE smooth paragraph covering Title/Poet (1M), Rhyme Scheme ABABA (1M), Figures of Speech (1M), Central Idea (2M)."
          ],
          "Never use bullets in MH SSC Q.3(B)!",
          [
            2019,
            2022,
            2024
          ]
        ],
        [
          "Language Study · Direct to Indirect Speech",
          2025,
          2,
          "Change into Indirect Speech: The teacher said to the students, 'Work hard to achieve your goals.'",
          "The teacher advised the students to work hard to achieve their goals.",
          [
            "Imperative sentence → use reporting verb 'advised' + `to + V1` ('to work').",
            "Change pronoun 'your' → 'their'."
          ],
          "Imperatives never use 'that'—always use `to + V1`.",
          [
            2021,
            2024,
            2025
          ]
        ],
        [
          "Language Study · Not Only...But Also",
          2024,
          1,
          "Rewrite using 'not only...but also': 'He is a talented singer and a skilled painter.'",
          "He is not only a talented singer but also a skilled painter.",
          [
            "Place 'not only' right before the first parallel noun phrase and 'but also' before the second."
          ],
          "Keep both halves grammatically parallel.",
          [
            2020,
            2024
          ]
        ],
        [
          "Writing Skills · View–Counterview",
          2025,
          5,
          "List four strong Counterview points against 'Online Education Can Completely Replace Traditional Schools'.",
          "(1) Classroom learning builds vital face-to-face social skills and teamwork; (2) Hands-on science labs, sports, and arts cannot be replicated on screens; (3) Prolonged screen time harms eyesight and attention span; (4) Digital divide excludes rural and low-income students.",
          [
            "Present in a cohesive paragraph with an apt title (NOT loose bullets)."
          ],
          "Give a crisp title like 'Why Traditional Schools Remain Irreplaceable'.",
          [
            2022,
            2025
          ]
        ]
      ],
      "hindi": [
        [
          "लोकभारती गद्य · गोवा: जैसा मैंने देखा",
          2025,
          2,
          "लेखक ने गोवा के समुद्र तटों की कौन-सी विशेषताएँ बताई हैं?",
          "बेनालियम बीच शांत, रेतीला व मछुआरों की सुबह की गतिविधि के लिए प्रसिद्ध है, जबकि कलंगुट व अंजुना तट पर्यटकों, जल-क्रीड़ाओं (वॉटर स्पोर्ट्स) और जीवंत संस्कृति के लिए जाने जाते हैं।",
          [
            "बेनालियम (शांत) बनाम कलंगुट (रौनक भरा) दोनों का अंतर लिखें।"
          ],
          "यात्रा-वर्णन लेखक विनय शर्मा का नाम याद रखें।",
          [
            2020,
            2023,
            2025
          ]
        ],
        [
          "लोकभारती पद्य · कृषक गान",
          2024,
          2,
          "कवि दिनेश भारद्वाज ने अन्नदाता किसान को 'विश्व का पालक' क्यों कहा है?",
          "कड़ी धूप, मूसलाधार वर्षा और कड़ाके की ठंड सहकर किसान धरती से अन्न उगाता है और स्वयं अभावों में रहकर भी संपूर्ण संसार का पेट भरता है; इसलिए वह सच्चा 'विश्व-पालक' है।",
          [
            "किसान के त्याग, श्रम और अन्नदाता रूप का वर्णन करें।"
          ],
          "स्वमत में किसान सम्मान पर सकारात्मक पंक्ति जोड़ें।",
          [
            2019,
            2022,
            2024
          ]
        ],
        [
          "लोकभारती पूरक पठन · हम उस धरती की संतति हैं",
          2025,
          2,
          "कव्वाली में बालक और बालिकाओं ने भारत की किन वीरांगनाओं व महापुरुषों का गौरवगान किया है?",
          "बालकों ने ध्रुव, प्रह्लाद, भरत, शिवाजी व महाराणा प्रताप का उल्लेख किया, जबकि बालिकाओं ने रानी लक्ष्मीबाई, रजिया सुल्ताना, दुर्गावती, अहिल्याबाई व चाँदबीबी के शौर्य का गौरवगान किया।",
          [
            "दोनों पक्षों से 3–3 ऐतिहासिक नाम लिखें।"
          ],
          "संदेश: स्त्री-पुरुष दोनों राष्ट्र के समान निर्माता हैं।",
          [
            2021,
            2024,
            2025
          ]
        ],
        [
          "लोकभारती व्याकरण · अर्थ के आधार पर वाक्य भेद",
          2024,
          2,
          "निर्देशानुसार बदलिए: (1) 'तुम्हारी यात्रा मंगलमय हो।' (पहचानिए) (2) 'आज वर्षा हो रही है।' (प्रश्नार्थक वाक्य बनाइए)",
          "(1) इच्छार्थक वाक्य (शुभकामना का भाव) (2) क्या आज वर्षा हो रही है?",
          [
            "शुभकामना/आशीर्वाद = इच्छार्थक वाक्य।",
            "प्रश्नार्थक में 'क्या' व अंत में '?' लगाएँ।"
          ],
          "विरामचिह्न (?) न भूलें।",
          [
            2020,
            2023,
            2024
          ]
        ],
        [
          "लोकभारती रचना · विज्ञापन लेखन",
          2025,
          5,
          "'योग प्रशिक्षण केंद्र' हेतु आकर्षक विज्ञापन तैयार करने के पाँच अनिवार्य तत्व लिखिए।",
          "(1) स्पष्ट आयताकार बॉक्स, (2) आकर्षक नारा ('स्वस्थ तन, प्रसन्न मन!'), (3) 4–5 मुख्य विशेषताएँ (प्रशिक्षित गुरु, प्रातःकालीन बैच, प्रथम सप्ताह निःशुल्क), (4) समय व शुल्क छूट, (5) संपर्क पता, मोबाइल व ई-मेल।",
          [
            "केवल पेन से स्वच्छ मांडणी करें (पेंसिल चित्र आवश्यक नहीं)।"
          ],
          "शब्द-सीमा 50–60 शब्द रखें।",
          [
            2021,
            2024,
            2025
          ]
        ]
      ],
      "marathi": [
        [
          "मराठी गद्य · चूडीवाला",
          2025,
          3,
          "स्वमत: अब्दुल चूडीवाल्याची निस्वार्थ सेवा तुम्हाला कोणती प्रेरणा देते?",
          "दरवर्षी संक्रांत व ज्येष्ठ पौर्णिमेला स्वखर्चाने कुष्ठरोग्यांच्या वसाहतीत जाऊन भगिनींना बांगड्या भरणारा अब्दुल समाजाला शिकवतो की उपेक्षितांना मदतीपेक्षा प्रेमाचा व सन्मानाचा स्पर्श अधिक महत्त्वाचा असतो.",
          [
            "अब्दुलचे निस्वार्थ कार्य + माणुसकी हाच खरा धर्म हा विचार."
          ],
          "लेखिका जयश्री रुईकर यांचा संदर्भ द्या.",
          [
            2020,
            2023,
            2025
          ]
        ],
        [
          "मराठी गद्य · बीज पेरले गेले",
          2024,
          2,
          "चंदू बोर्डे यांच्या क्रिकेट प्रवासात गुरूंचे व सरावाचे महत्त्व कसे दिसून येते?",
          "लहानपणी मैदानाबाहेरचा चेंडू आणण्यापासून सुरू झालेली त्यांची आवड कठोर सराव, शिस्त आणि प्रशिक्षकांच्या प्रोत्साहनामुळे भारतीय कसोटी संघाच्या नेतृत्वापर्यंत पोहोचली.",
          [
            "लहानपणची गोडी + सातत्यपूर्ण सराव + मार्गदर्शन."
          ],
          "आत्मचरित्रात्मक प्रेरणादायी पाठ.",
          [
            2021,
            2024
          ]
        ],
        [
          "मराठी पद्य · रंग मजेचे रंग उदयाचे",
          2025,
          2,
          "कवयित्री अंजली कुलकर्णी यांनी निसर्ग जपण्याचे आवाहन का केले आहे?",
          "काँक्रीटच्या जंगलामुळे व प्रदूषणाने निसर्ग नष्ट होत चालला आहे; आज झाडे, पक्षी व हिरवाई जपली तरच उद्याच्या पिढीला स्वच्छ, सुंदर आणि रंगीत जग अनुभवता येईल.",
          [
            "पर्यावरण रक्षण व उद्याच्या पिढीचा विचार स्पष्ट करा."
          ],
          "कृती २ (आ) मध्येही ही कविता महत्त्वाची आहे.",
          [
            2020,
            2023,
            2025
          ]
        ],
        [
          "मराठी स्थूलवाचन · व्युत्पत्ती कोश",
          2024,
          3,
          "मराठी व्युत्पत्ती कोशाची निर्मिती कोणी व केव्हा केली? तिचे दोन उपयोग लिहा.",
          "१९३८ च्या मुंबई अखिल भारतीय मराठी साहित्य संमेलनात कृ. पां. कुलकर्णी यांच्याकडे व्युत्पत्ती कोशाची जबाबदारी सोपवली गेली व १९४६ मध्ये पहिला कोश प्रसिद्ध झाला. उपयोग: (१) शब्दांचे मूळ रूप कळते; (२) काळानुसार झालेले अर्थ व उच्चारबदल समजतात.",
          [
            "१९३८ संमेलन, कृ. पां. कुलकर्णी, १९४६ प्रकाशन अचूक लिहा."
          ],
          "हे तीन आकडे व नाव नेहमी अधोरेखित करा.",
          [
            2019,
            2022,
            2024
          ]
        ],
        [
          "मराठी व्याकरण · वाक्प्रचार व शब्दसंपत्ती",
          2025,
          2,
          "अर्थ लिहून वाक्यात उपयोग करा: (१) गहीवरून येणे (२) तोंडदेखले बोलणे",
          "(१) गहीवरून येणे = मन भरून येणे — सैनिकाच्या शौर्यकथेने सर्व उपस्थितांचे मन गहीवरून आले. (२) तोंडदेखले बोलणे = वरवरची खोटी स्तुती करणे — तोंडदेखले बोलणाऱ्या मित्रांपेक्षा स्पष्ट बोलणारे हितचिंतक बरे.",
          [
            "अर्थ (०.५M) + मूळ वाक्प्रचाराचा वाक्यप्रयोग (०.५M)."
          ],
          "वाक्यात वाक्प्रचार अधोरेखित करा.",
          [
            2021,
            2024,
            2025
          ]
        ]
      ],
      "it": [
        [
          "HTML5 · Audio & Video Tags",
          2025,
          2,
          "State four attributes of the HTML5 `<video>` tag and their functions.",
          "(1) `controls`: displays Play/Pause/Volume bar; (2) `autoplay`: starts video automatically; (3) `loop`: repeats playback endlessly; (4) `poster`: shows a preview thumbnail image before playback starts.",
          [
            "List 4 exact attributes with 1-line explanations."
          ],
          "Include `<source src='...' type='video/mp4'>` inside `<video>`.",
          [
            2021,
            2024,
            2025
          ]
        ],
        [
          "CSS3 · Position Property",
          2024,
          2,
          "Differentiate between `position: relative`, `position: absolute`, and `position: fixed` in CSS3.",
          "`relative` offsets an element from its own normal position; `absolute` positions it relative to its nearest positioned ancestor; `fixed` pins it to the browser viewport so it stays visible while scrolling.",
          [
            "Give crisp 1-line distinction for each of the 3 values."
          ],
          "Default CSS position value is `static`.",
          [
            2020,
            2023,
            2024
          ]
        ],
        [
          "JavaScript · Form Validation",
          2025,
          3,
          "Write the key JavaScript checks used to validate a student registration form (empty name, numeric mobile, valid email).",
          "(1) Empty check: `name.trim() === ''`; (2) Numeric 10-digit mobile check: `isNaN(mob) || mob.length !== 10`; (3) Basic email check: `email.indexOf('@') < 1 || email.lastIndexOf('.') < email.indexOf('@') + 2`.",
          [
            "Provide all 3 clean validation conditions."
          ],
          "Client-side validation gives instant feedback before server submit.",
          [
            2021,
            2024,
            2025
          ]
        ],
        [
          "Networking · PAN, LAN, MAN, WAN",
          2024,
          2,
          "Arrange PAN, LAN, MAN, and WAN in increasing order of geographical coverage with one example each.",
          "PAN (Bluetooth headset, ~10m) < LAN (School computer lab) < MAN (City cable TV network) < WAN (Global Internet).",
          [
            "Order strictly smallest to largest + 1 concrete example each."
          ],
          "LAN has the highest speed and lowest error rate.",
          [
            2020,
            2022,
            2024
          ]
        ],
        [
          "Cyber Security · CIA Triad & IPR",
          2025,
          3,
          "Explain the CIA Triad of Cyber Security and differentiate between Plagiarism and Software Piracy.",
          "CIA Triad: **Confidentiality** (protecting data via encryption/2FA), **Integrity** (preventing unauthorised tampering), and **Availability** (ensuring reliable access). Plagiarism is copying someone's written/creative work as your own without credit; Software Piracy is unauthorised copying or distribution of licensed software.",
          [
            "Define C, I, and A clearly.",
            "Contrast Plagiarism (academic/creative credit) vs Piracy (copyrighted software)."
          ],
          "Mention 2FA and HTTPS under Confidentiality.",
          [
            2021,
            2024,
            2025
          ]
        ]
      ]
    }
  }
};
