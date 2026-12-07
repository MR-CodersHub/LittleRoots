/* ==========================================================================
   LittleRoots Dynamic Content Store (ES6)
   Powers: service-details.html (4 programmes) and blog-details.html (6 articles)
   Note: Age ranges, daily clock times, fees, and author bios are strictly
   configurable placeholders / conceptual overviews without invented claims.
   ========================================================================== */

(() => {
  'use strict';

  window.LittleRootsData = {
    programmes: {
      infant: {
        eyebrow: 'Programme Details • Infant Care',
        title: 'Infant Care Programme',
        formValue: 'Infant Care',
        ageNote: 'Age Group: Configured per centre care policy (enquire for availability)',
        intro:
          'A tranquil, unhurried care environment designed around gentle daily rhythms, responsive caregiving, sensory exploration, and reassuring warmth for our youngest children.',
        heroImage: '../assets/images/px-8504335.jpg',
        heroAlt: 'Caregiver smiling softly while an infant explores natural wooden stacking rings on a woven rug',
        overviewImage: '../assets/images/px-9455848.jpg',
        overviewAlt: 'Caregiver gently holding an infant’s hands in warm natural light',
        purpose:
          'Our Infant Care programme prioritises emotional security, consistent attachment, and gentle sensory discovery. Educators follow each baby’s cues for nourishment, rest, and calm engagement so transitions feel comforting and familiar.',
        environment:
          'Soft acoustic finishes, natural oak furnishings, low floor cushions, clean rest cribs, and curated natural wooden objects invite babies to reach, observe, roll, and explore safely at eye level.',
        suitability:
          'Suitable for families seeking attentive, small-group infant care rooted in responsive communication and calm everyday routines. Exact entry age criteria are shared directly by the centre during admission enquiries.',
        parentCommunication:
          'Caregivers maintain warm daily handovers covering feeding, rest comfort, mood, and gentle developmental observations—adapted to family preferences once enrolled.',
        activities: [
          {
            title: 'Sensory Basket Exploration',
            desc: 'Smooth wooden rings, natural linen textures, and soft grasping objects encourage gentle touch and curiosity.',
            image: '../assets/images/px-3975598.jpg'
          },
          {
            title: 'Tummy Time & Floor Movement',
            desc: 'Supportive soft mats and cushioned spaces encourage rolling, reaching, and early core strength.',
            image: '../assets/images/px-3094230.jpg'
          },
          {
            title: 'Warm Picture & Voice Storytime',
            desc: 'Gentle picture books, rhymes, and warm vocal interactions nurture early listening and comfort.',
            image: '../assets/images/px-19773956.jpg'
          },
          {
            title: 'Quiet Rest & Care Routines',
            desc: 'Peaceful rest corners with breathable bedding support unhurried naps and calm hygiene care.',
            image: '../assets/images/px-7937988.jpg'
          }
        ],
        benefits: [
          {
            area: 'Cognitive',
            detail: 'Cause-and-effect discovery through grasping, reaching, and observing textured objects.'
          },
          {
            area: 'Emotional',
            detail: 'Consistent, unhurried caregiver responses build a foundational sense of safety and trust.'
          },
          {
            area: 'Social',
            detail: 'Warm eye contact, gentle mirroring, and calm shared floor spaces support early connection.'
          },
          {
            area: 'Language',
            detail: 'Daily songs, responsive narration, and cozy picture books introduce early speech rhythms.'
          },
          {
            area: 'Physical',
            detail: 'Supported movement on safe floor mats builds neck, core, and hand coordination naturally.'
          }
        ],
        dailyRhythm: [
          {
            phase: 'Phase 01',
            title: 'Warm Welcome & Settling',
            desc: 'Gentle greeting with families, smooth handover notes, and unhurried transition onto floor play mats.'
          },
          {
            phase: 'Phase 02',
            title: 'Sensory Play & Songs',
            desc: 'Calm tactile exploration, soft wooden grasping objects, rhymes, and natural light observation.'
          },
          {
            phase: 'Phase 03',
            title: 'Nourishment, Hygiene & Rest',
            desc: 'Individualised feeding care, gentle hygiene routines, and quiet rest guided by each infant’s natural cues.'
          },
          {
            phase: 'Phase 04',
            title: 'Afternoon Comfort & Handover',
            desc: 'Soothing picture time, quiet cuddles, and thoughtful updates shared with parents at pickup.'
          }
        ]
      },

      preschool: {
        eyebrow: 'Programme Details • Preschool',
        title: 'Preschool Programme',
        formValue: 'Preschool',
        ageNote: 'Age Group: Configured per centre care policy (enquire for details)',
        intro:
          'Playful foundational learning that sparks curiosity, rich conversation, creative expression, and warm friendship skills in thoughtfully prepared classrooms.',
        heroImage: '../assets/images/px-8422147.jpg',
        heroAlt: 'Preschool educators guiding young children with an illustrated alphabet chart',
        overviewImage: '../assets/images/px-8422148.jpg',
        overviewAlt: 'Preschool children gathered around a round table shaping clay together',
        purpose:
          'Our Preschool programme bridges home routines and joyful group learning. Children choose purposeful activities, share ideas with peers, express themselves through art and storytelling, and grow confident in everyday independence.',
        environment:
          'Low open shelves with natural wooden blocks, cosy reading nooks, art studio tables, and indoor-outdoor spaces designed at child height.',
        suitability:
          'Designed for young children ready for collaborative play, emerging vocabulary, imaginative exploration, and structured-yet-gentle group routines.',
        parentCommunication:
          'Families receive regular updates on classroom themes, emerging interests, creative projects, and social moments through parent-educator check-ins.',
        activities: [
          {
            title: 'Storytelling & Reading Corners',
            desc: 'Small-group read-alouds and cosy tent nooks encourage listening, imagination, and new vocabulary.',
            image: '../assets/images/px-5608541.jpg'
          },
          {
            title: 'Creative Clay & Craft Tables',
            desc: 'Sculpting, cutting, and tactile crafting strengthen hand strength and joyful self-expression.',
            image: '../assets/images/px-8535626.jpg'
          },
          {
            title: 'Imaginative Role Play',
            desc: 'Play kitchens, wooden vehicles, and shared pretend scenarios foster turn-taking and empathy.',
            image: '../assets/images/px-8363089.jpg'
          },
          {
            title: 'Outdoor Garden Discovery',
            desc: 'Watering plants and active outdoor play connect children with nature and fresh air.',
            image: '../assets/images/px-16850898.jpg'
          }
        ],
        benefits: [
          {
            area: 'Cognitive',
            detail: 'Sorting, matching, building, and open-ended questioning deepen early reasoning skills.'
          },
          {
            area: 'Emotional',
            detail: 'Educators help children name feelings, practise patience, and celebrate everyday effort.'
          },
          {
            area: 'Social',
            detail: 'Group circle conversations and shared materials build cooperation, sharing, and kindness.'
          },
          {
            area: 'Language',
            detail: 'Songs, picture storytelling, and peer conversation steadily expand expressive confidence.'
          },
          {
            area: 'Physical',
            detail: 'Beading, brush painting, balance games, and garden play refine both fine and gross motor control.'
          }
        ],
        dailyRhythm: [
          {
            phase: 'Phase 01',
            title: 'Morning Circle & Welcome',
            desc: 'Warm greetings, group check-in, songs, and choosing morning play invitations.'
          },
          {
            phase: 'Phase 02',
            title: 'Creative & Sensory Stations',
            desc: 'Hands-on art, wooden construction, imaginative corners, and educator-guided small groups.'
          },
          {
            phase: 'Phase 03',
            title: 'Outdoor Play & Refreshment',
            desc: 'Handwashing hygiene routines, balanced nourishment breaks, active garden movement, and quiet rest.'
          },
          {
            phase: 'Phase 04',
            title: 'Story Gathering & Home Prep',
            desc: 'Afternoon picture books, tidying up together, and sharing highlights with arriving families.'
          }
        ]
      },

      kindergarten: {
        eyebrow: 'Programme Details • Kindergarten',
        title: 'Kindergarten Programme',
        formValue: 'Kindergarten',
        ageNote: 'Age Group: Configured per centre care policy (enquire for details)',
        intro:
          'Thoughtful school readiness nurturing early literacy, hands-on numeracy, collaborative problem-solving, independence, and joyful curiosity.',
        heroImage: '../assets/images/px-31864418.jpg',
        heroAlt: 'Young kindergarten learner focused on tactile Montessori materials at a wooden shelf',
        overviewImage: '../assets/images/px-8535147.jpg',
        overviewAlt: 'Educator guiding a child through a geometric pegboard problem-solving task',
        purpose:
          'Kindergarten at LittleRoots prepares children for primary school without sacrificing the joy of childhood. Through tactile literacy games, counting tools, group projects, and self-directed tasks, children build confidence and curiosity.',
        environment:
          'Organised wooden work stations, illustrated bookshelves, hands-on math and pattern apparatus, and open project space encouraging focus.',
        suitability:
          'Ideal for children transitioning toward primary school readiness who thrive with longer project focus, peer collaboration, and expressive literacy.',
        parentCommunication:
          'Educators share ongoing learning reflections and readiness milestones with parents to ensure a confident, supportive transition into formal schooling.',
        activities: [
          {
            title: 'Early Literacy & Reading Focus',
            desc: 'Guided phonics stories, independent book exploration, and expressive storytelling sessions.',
            image: '../assets/images/px-8653444.jpg'
          },
          {
            title: 'Hands-On Numeracy & Patterns',
            desc: 'Wooden abacuses, counting towers, and geometric boards make numbers visual and concrete.',
            image: '../assets/images/px-8923958.jpg'
          },
          {
            title: 'Studio Drawing & Easel Projects',
            desc: 'Observation sketching and multi-step art build planning focus and pencil control.',
            image: '../assets/images/px-18766022.jpg'
          },
          {
            title: 'Collaborative Group Inquiry',
            desc: 'Circle discussions invite children to share ideas, listen respectfully, and solve problems together.',
            image: '../assets/images/px-8613110.jpg'
          }
        ],
        benefits: [
          {
            area: 'Cognitive',
            detail: 'Multi-step problem-solving, pattern recognition, sequencing, and early scientific inquiry.'
          },
          {
            area: 'Emotional',
            detail: 'Resilience when trying new challenges, pride in personal work, and calm self-regulation.'
          },
          {
            area: 'Social',
            detail: 'Leadership in small groups, constructive listening, and empathy during collaborative tasks.'
          },
          {
            area: 'Language',
            detail: 'Phonemic awareness, storytelling structure, and joyful confidence speaking in front of peers.'
          },
          {
            area: 'Physical',
            detail: 'Refined pencil grip, scissor coordination, posture balance, and energetic outdoor games.'
          }
        ],
        dailyRhythm: [
          {
            phase: 'Phase 01',
            title: 'Morning Gathering & Inquiry',
            desc: 'Group welcome, shared calendar or weather observation, and setting learning intentions together.'
          },
          {
            phase: 'Phase 02',
            title: 'Literacy & Numeracy Workshops',
            desc: 'Hands-on Montessori-inspired materials, reading corners, and small-group problem-solving.'
          },
          {
            phase: 'Phase 03',
            title: 'Movement, Hygiene & Garden Break',
            desc: 'Handwashing, wholesome meal routines, outdoor active play, and mindful recharge time.'
          },
          {
            phase: 'Phase 04',
            title: 'Creative Studio & Reflection',
            desc: 'Easel drawing, music exploration, shared clean-up responsibility, and family connection.'
          }
        ]
      },

      'early-development': {
        eyebrow: 'Programme Details • Early Development',
        title: 'Early Development Activities',
        formValue: 'Early Development Activities',
        ageNote: 'Age Group: Flexible participation configured with the centre',
        intro:
          'Rich multi-sensory, creative, musical, and motor-skill experiences supporting holistic early childhood growth across every stage.',
        heroImage: '../assets/images/px-8435817.jpg',
        heroAlt: 'Child exploring luminous tactile sensory texture with both hands',
        overviewImage: '../assets/images/px-6437816.jpg',
        overviewAlt: 'Two young children exploring keys together on a wooden upright piano',
        purpose:
          'Our Early Development Activities enrich daily childcare through focused sensory play, rhythm and music, mindful movement, and fine-to-gross motor invitations tailored to each child’s emerging abilities.',
        environment:
          'Light tables, tactile trays, musical instruments, open-ended natural wood blocks, and cushioned movement mats arranged in inviting activity zones.',
        suitability:
          'Supports children across early stages who benefit from sensory-rich, movement-forward, and expressive creative experiences integrated into their week.',
        parentCommunication:
          'Educators share joyful insights on how your child engages with textures, movement, rhythm, and coordination during everyday play.',
        activities: [
          {
            title: 'Tactile Sensory Trays',
            desc: 'Safe light tables and natural tactile materials stimulate curiosity and focused calm.',
            image: '../assets/images/px-8435817.jpg'
          },
          {
            title: 'Music, Rhythm & Instruments',
            desc: 'Exploring melodic tones, clapping rhythms, and singing nurtures listening and coordination.',
            image: '../assets/images/px-6437816.jpg'
          },
          {
            title: 'Mindful Balance & Movement',
            desc: 'Playful stretching and balance games develop spatial awareness and joyful body confidence.',
            image: '../assets/images/px-6951911.jpg'
          },
          {
            title: 'Fine Motor Precision Play',
            desc: 'Wooden pegs, pincer grasping, and block stacking strengthen finger control for writing readiness.',
            image: '../assets/images/px-12585867.jpg'
          }
        ],
        benefits: [
          {
            area: 'Cognitive',
            detail: 'Sensory comparison, rhythm patterns, and spatial construction stimulate active brain connections.'
          },
          {
            area: 'Emotional',
            detail: 'Tactile and musical flow offer calming outlets for expression and emotional balance.'
          },
          {
            area: 'Social',
            detail: 'Shared rhythm games and group studio spaces cultivate joyful peer connection.'
          },
          {
            area: 'Language',
            detail: 'Describing textures, sounds, and movement actions builds rich descriptive vocabulary.'
          },
          {
            area: 'Physical',
            detail: 'Targeted balance, bilateral coordination, and finger dexterity through joyful play.'
          }
        ],
        dailyRhythm: [
          {
            phase: 'Phase 01',
            title: 'Sensory Welcome Invitation',
            desc: 'Calm table invitations with wooden shapes and natural textures for gentle focus.'
          },
          {
            phase: 'Phase 02',
            title: 'Music & Creative Expression',
            desc: 'Rhythmic songs, movement exploration, and watercolor or tactile studio play.'
          },
          {
            phase: 'Phase 03',
            title: 'Gross Motor & Garden Play',
            desc: 'Balance paths, stretching games, outdoor air, and mindful breathing moments.'
          },
          {
            phase: 'Phase 04',
            title: 'Calm Integration & Handover',
            desc: 'Quiet storytelling, water breaks, and sharing observed strengths with parents.'
          }
        ]
      }
    },

    articles: {
      'why-play-matters': {
        category: 'Early Learning',
        title: 'Why Play Matters in Early Childhood',
        attribution: 'LittleRoots Early Learning Journal',
        heroImage: '../assets/images/px-31061855.jpg',
        cardImage: '../assets/images/px-31061855.jpg',
        heroAlt: 'Natural handcrafted wooden building blocks arranged on a sunlit timber floor',
        excerpt:
          'Discover how open-ended play quietly lays the deepest foundations for curiosity, problem-solving, emotional balance, and lifelong confidence.',
        intro:
          'To an adult passing by, a child stacking wooden blocks or serving pretend tea may look like simple amusement. Yet beneath that calm concentration, extraordinary cognitive, emotional, and social growth is taking place.',
        bodyHtml: `
          <h2>Play Is How Young Minds Make Sense of the World</h2>
          <p>In the earliest years of life, children learn most deeply through direct, hands-on experience. When a toddler tests why a tall wooden tower tips over—and tries a wider base the second time—they are exploring balance, gravity, patience, and spatial reasoning without ever needing a worksheet.</p>
          <p>Open-ended materials such as smooth timber blocks, natural fabrics, clay, and sensory trays invite children to become active creators rather than passive observers. Because there is no single "right" way to use them, every child engages at their own developmental pace.</p>

          <h3>What Happens During Unhurried Free Play</h3>
          <ul>
            <li><strong>Executive Function &amp; Focus:</strong> Choosing an activity, sustaining attention, and adapting when plans change strengthens early self-regulation.</li>
            <li><strong>Rich Social Negotiation:</strong> Sharing materials in an imaginative play corner encourages turn-taking, empathy, and collaborative storytelling.</li>
            <li><strong>Emotional Processing:</strong> Through role play and creative expression, children safely explore everyday experiences, feelings, and new routines.</li>
          </ul>

          <h2>How Parents &amp; Educators Support Meaningful Play</h2>
          <p>Thoughtful play does not require complicated or noisy gadgets. Often, the calmest environments—warm lighting, uncluttered shelves, and unhurried time—spark the deepest imagination. When adults observe gently and ask open questions like "What are you building today?", children feel both respected and inspired.</p>
        `,
        takeaways: [
          'Open-ended materials like wooden blocks encourage problem-solving and independent curiosity.',
          'Unhurried play time allows children to build longer attention spans naturally.',
          'Pretend and social play help young children practise communication, empathy, and turn-taking.',
          'Calm, uncluttered spaces support deeper focus than overstimulating environments.'
        ]
      },

      'supporting-language-development': {
        category: 'Parenting Tips',
        title: 'Supporting Language Development Through Everyday Moments',
        attribution: 'LittleRoots Early Learning Journal',
        heroImage: '../assets/images/px-19773956.jpg',
        cardImage: '../assets/images/px-19773956.jpg',
        heroAlt: 'Caregiver reading an illustrated picture book warmly beside a young child',
        excerpt:
          'Warm conversation, cozy storytelling, and patient listening turn ordinary daily routines into rich language-building invitations.',
        intro:
          'Language flourishes long before a child reads their first sentence. Every shared song, picture book, and unhurried morning conversation helps build a confident communicator.',
        bodyHtml: `
          <h2>Conversation Happens in Everyday Routines</h2>
          <p>Children absorb words most naturally when speech connects directly to what they can see, touch, and feel right beside them. Naming textures during sensory play, describing colors on a garden walk, or talking gently through mealtime routines turns everyday care into rich vocabulary.</p>
          <h3>Simple Habits That Invite Speech</h3>
          <ul>
            <li><strong>Pause &amp; Listen Patiently:</strong> Giving young children a few extra seconds to gather their thoughts shows their voice matters.</li>
            <li><strong>Read Picture Books Aloud Together:</strong> Pointing to details, asking "What do you notice?" and reading favourite stories repeatedly builds narrative memory.</li>
            <li><strong>Sing Familiar Songs &amp; Rhymes:</strong> Musical rhythm highlights syllables, tone, and joyful listening for infants and preschoolers alike.</li>
          </ul>
          <h2>Honouring Every Stage of Expression</h2>
          <p>Whether a child communicates with coos, gestures, single words, or imaginative full sentences, warm responsiveness from trusted caregivers builds the trust needed for confident language growth.</p>
        `,
        takeaways: [
          'Narrate everyday sights, textures, and routines in calm, warm tones.',
          'Pause patiently after asking questions so children have time to form their own words.',
          'Re-reading favourite picture books strengthens vocabulary, memory, and emotional connection.',
          'Rhymes and songs make sound patterns memorable and joyful across early stages.'
        ]
      },

      'encouraging-creative-expression': {
        category: 'Creative Activities',
        title: 'Encouraging Creative Expression Beyond Perfect Outcomes',
        attribution: 'LittleRoots Early Learning Journal',
        heroImage: '../assets/images/px-8535626.jpg',
        cardImage: '../assets/images/px-8535626.jpg',
        heroAlt: 'Children crafting with paper and colorful markers in a sunlit studio room',
        excerpt:
          'Why valuing the process of painting, sculpting, and building nurtures original thinking, fine-motor control, and joyful confidence.',
        intro:
          'When children sit at an art table with watercolor paints, paper, and clay, the real treasure is rarely a tidy finished picture—it is the freedom to experiment, mix colors, and express ideas authentically.',
        bodyHtml: `
          <h2>Process-Focused Art Builds Creative Confidence</h2>
          <p>Process art invites young learners to explore materials without pre-made templates or adult expectations of what a tree or house "should" look like. When children decide which colors to blend or how clay feels in their hands, they practise genuine decision-making.</p>
          <h3>Everyday Creative Invitations</h3>
          <ul>
            <li><strong>Varied Natural Tools:</strong> Offer wide brushes, sponges, natural leaves, and soft clay alongside paper.</li>
            <li><strong>Ask Curious Questions:</strong> Try "Tell me about the colors you chose" rather than guessing what an artwork depicts.</li>
            <li><strong>Value Effort Over Perfection:</strong> Displaying children’s work thoughtfully at eye level communicates respect for their ideas.</li>
          </ul>
          <h2>Connecting Art With Motor &amp; Emotional Growth</h2>
          <p>Squeezing clay, holding brushes, snipping paper safely, and swirling paint strokes naturally build the hand and wrist strength children later use for writing, while offering a calm outlet for big feelings.</p>
        `,
        takeaways: [
          'Open-ended art supplies let children experiment freely without rigid templates.',
          'Describing textures and colors sparks richer reflection than judging final appearance.',
          'Clay, painting, and cutting naturally strengthen hand-eye coordination and grip.',
          'Respectful display of children’s creations reinforces self-belief and pride.'
        ]
      },

      'building-healthy-daily-habits': {
        category: 'Health & Wellbeing',
        title: 'Building Healthy Daily Habits in Warm, Predictable Ways',
        attribution: 'LittleRoots Early Learning Journal',
        heroImage: '../assets/images/px-5693056.jpg',
        cardImage: '../assets/images/px-5693056.jpg',
        heroAlt: 'Young child happily eating a wholesome fresh sandwich at a wooden table',
        excerpt:
          'Gentle routines around handwashing, wholesome nourishment, movement, and calm rest help children feel secure and capable.',
        intro:
          'Young children thrive when daily rhythms feel steady and understandable. Gentle habits around hygiene, nourishing food, active movement, and restful quiet time form the backbone of early wellbeing.',
        bodyHtml: `
          <h2>Predictability Creates Comfort</h2>
          <p>Knowing what generally comes next—washing hands before meals, tidying up blocks together, or winding down with a quiet book before rest—reduces stress and gives children reassuring independence.</p>
          <h3>Pillars of Gentle Daily Wellbeing</h3>
          <ul>
            <li><strong>Child-Height Hygiene Routines:</strong> Singing a short handwashing song turns everyday cleanliness into a cheerful, unhurried habit.</li>
            <li><strong>Positive Mealtime Atmosphere:</strong> Calm, unhurried tables encourage curiosity toward wholesome textures and balanced snacks.</li>
            <li><strong>Active Air &amp; Calm Rest:</strong> Pairing energetic outdoor play with soothing quiet periods respects young bodies’ natural energy cycles.</li>
          </ul>
          <h2>Consistency Between Home and Centre</h2>
          <p>When educators and families communicate openly about rest cues, comfort items, and nutrition preferences, children enjoy a seamless sense of care across both environments.</p>
        `,
        takeaways: [
          'Predictable sequences help young children feel safe and cooperative during transitions.',
          'Playful handwashing songs build joyful lifelong hygiene habits.',
          'Unhurried mealtimes promote positive attitudes toward fresh, wholesome foods.',
          'Balancing outdoor movement with calm rest supports steady mood and energy.'
        ]
      },

      'understanding-early-childhood-milestones': {
        category: 'Child Development',
        title: 'Understanding Early Childhood Milestones Without Comparison',
        attribution: 'LittleRoots Early Learning Journal',
        heroImage: '../assets/images/px-6969712.jpg',
        cardImage: '../assets/images/px-6969712.jpg',
        heroAlt: 'Child happily exploring fresh colorful vegetables on a plate during a calm meal',
        excerpt:
          'Every child grows along their own unfolding path—learn how educators observe progress warmly across social, physical, and cognitive areas.',
        intro:
          'Parents naturally wonder whether their child is developing comfortably. While general developmental patterns offer helpful guidance, each child unfolds in their own unique sequence and rhythm.',
        bodyHtml: `
          <h2>Observing the Whole Child</h2>
          <p>Rather than focusing narrowly on isolated checklists, early childhood educators look at the whole picture: how a child expresses curiosity, connects with trusted adults, moves their body, and navigates new sensory experiences.</p>
          <h3>Five Interconnected Areas of Growth</h3>
          <ul>
            <li><strong>Cognitive &amp; Curiosity:</strong> Noticing patterns, asking questions, and testing how objects work.</li>
            <li><strong>Language &amp; Expression:</strong> Sharing needs, enjoying stories, and engaging in back-and-forth exchanges.</li>
            <li><strong>Social &amp; Emotional:</strong> Seeking comfort when needed, showing curiosity toward peers, and growing independence.</li>
            <li><strong>Physical Coordination:</strong> Both large active movements and small hand-eye precision skills.</li>
            <li><strong>Creative Imagination:</strong> Exploring music, pretend scenarios, art materials, and original ideas.</li>
          </ul>
          <h2>Partnering Calmly With Educators</h2>
          <p>If you ever have questions about your child’s emerging strengths or areas needing gentle encouragement, open conversations during centre visits and parent check-ins provide supportive perspective.</p>
        `,
        takeaways: [
          'Children develop at natural individual paces across cognitive, physical, and social domains.',
          'Progress in one area (such as movement) often temporarily takes focus ahead of another.',
          'Observing curiosity, comfort, and communication gives a richer view than comparison.',
          'Open dialogue between parents and educators keeps support calm and responsive.'
        ]
      },

      'helping-children-develop-social-skills': {
        category: 'Centre Updates',
        title: 'Helping Children Develop Social Skills & Kind Friendships',
        attribution: 'LittleRoots Early Learning Journal',
        heroImage: '../assets/images/px-8926644.jpg',
        cardImage: '../assets/images/px-8926644.jpg',
        heroAlt: 'Three children smiling and reading a book together on comfortable classroom seating',
        excerpt:
          'Guided small-group play, gentle emotional coaching, and shared classroom stories help young children practise kindness and confidence.',
        intro:
          'Learning how to share space, ask for a turn, comfort a friend, and express boundaries are some of the most valuable life skills children begin exploring during early childhood.',
        bodyHtml: `
          <h2>Social Skills Grow Through Real Moments</h2>
          <p>Sharing and cooperation do not appear overnight—they grow gradually with patient modelling from caring adults. In warm small groups, educators guide children through moments of excitement, negotiation, and repair.</p>
          <h3>Ways Educators Model Gentle Connection</h3>
          <ul>
            <li><strong>Naming Emotions Calmly:</strong> Helping children put words to frustration or joy ("You really wanted a turn with the blue brush").</li>
            <li><strong>Collaborative Play Invitations:</strong> Setting up shared block mats, book corners, and garden watering cans that invite teamwork.</li>
            <li><strong>Respectful Boundaries:</strong> Teaching children both how to speak kindly and how to listen when a friend says "Wait, please."</li>
          </ul>
          <h2>Celebrating Everyday Kindness</h2>
          <p>Inside LittleRoots classrooms, small moments—handing a fallen crayon to a friend or welcoming a new classmate at circle time—are noticed and gently appreciated every day.</p>
        `,
        takeaways: [
          'Social confidence grows through patient adult modelling, not forced sharing.',
          'Naming feelings helps children learn calm self-expression during disagreements.',
          'Small-group reading and block play naturally foster cooperation and empathy.',
          'Consistent warmth at home and in care helps children feel secure among peers.'
        ]
      }
    }
  };
})();
