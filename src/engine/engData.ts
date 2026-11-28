import {
  parseBundleBlock,
  parseMatchBlock,
  RawQuestionDraft,
  shuffleDet,
  esc,
} from './helpers';
import type { QuestionType } from './types';

function parseEngRows(
  sub: string,
  qType: QuestionType,
  stemPrefix: string,
  raw: string,
  seedBase: number
): RawQuestionDraft[] {
  const lines = raw
    .trim()
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  return lines.map((line, i) => {
    const parts = line.split('|').map((x) => x.trim());
    const [prompt, ans, distStr, note] = parts;
    const dists = distStr.split(';;').map((x) => x.trim());
    if (dists.length !== 3) {
      throw new Error(`English row needs 3 distractors (;; separated): ${line}`);
    }
    const opts = shuffleDet([ans, ...dists], seedBase + i * 97);
    const stem = stemPrefix ? `${stemPrefix} ${prompt}` : prompt;
    const exp = `<strong>Correct Answer: ${esc(ans)}.</strong> ${esc(note)}`;
    return {
      sec: 'eng',
      sub,
      qType,
      stem,
      opts,
      ans: opts.indexOf(ans),
      exp,
    };
  });
}

// ---------------- EASY TIER (150 MCQs: 15 per block × 10 syllabus areas) ----------------
const ENG_EASY_ARTICLES = `
Choose the correct article: "___ honest police officer always upholds the rule of law."|An|A;;The;;No article|'Honest' starts with a silent 'h' and a vowel sound (/ɒnɪst/), so 'An' is used.
Choose the correct article: "She is pursuing ___ MBA degree from Jammu University."|an|a;;the;;no article|'MBA' begins with the vowel sound /em/, requiring the indefinite article 'an'.
Choose the correct article: "___ Jhelum flows peacefully through the heart of Srinagar."|The|A;;An;;No article|Proper names of rivers always take the definite article 'The'.
Choose the correct article: "Iron is ___ useful metal in constructing railway bridges."|a|an;;the;;no article|'Useful' begins with the consonant glide sound /juː/, so 'a' is used instead of 'an'.
Choose the correct article: "He plays ___ santoor during cultural evenings in Kashmir."|the|a;;an;;no article|Musical instruments used in a general/representative sense take 'the'.
Choose the correct article: "___ gold found in ancient jewellery was pure."|The|A;;An;;No article|A specific, defined quantity of an uncountable noun ('gold found in ancient jewellery') takes 'The'.
Choose the correct article: "It took us ___ hour and a half to cross Zoji La pass."|an|a;;the;;no article|'Hour' begins with a silent 'h' producing a vowel sound, requiring 'an'.
Choose the correct article: "Mount Everest is ___ highest peak in the Himalayan range."|the|a;;an;;no article|Superlative adjectives ('highest') always take the definite article 'the'.
Choose the correct article: "___ honesty is the best policy in public service."|No article|A;;An;;The|Abstract uncountable nouns used in a general sense do not take an article.
Choose the correct article: "They stayed at ___ one-star guesthouse near Katra."|a|an;;the;;no article|'One' begins with the consonant sound /wʌn/, so it takes 'a'.
Choose the correct article: "___ Tribune is widely read across northern India."|The|A;;An;;No article|Names of newspapers take the definite article 'The'.
Choose the correct article: "We saw ___ European tourist photographing Martand Sun Temple."|a|an;;the;;no article|'European' begins with the consonant /j/ sound (/jʊə/), taking 'a'.
Choose the correct article: "Wait for me at ___ entrance of the examination hall."|the|a;;an;;no article|Specific definite location understood by both speaker and listener takes 'the'.
Choose the correct article: "___ rich should help the underprivileged during winter."|The|A;;An;;No article|'The + adjective' ('The rich') denotes the whole class of people.
Choose the correct article: "He submitted ___ FIR at the nearest police station."|an|a;;the;;no article|'FIR' begins with the vowel sound /ef/, requiring 'an'.
`;

const ENG_EASY_TENSES = `
Choose the correct tense: "The Jhelum Express ___ Jammu Tawi every morning at 6:00 AM."|leaves|left;;is leaving;;had left|Habitual or scheduled daily timetables use the Simple Present tense ('leaves').
Choose the correct tense: "The cadets ___ their morning parade before the Commander arrived."|had completed|complete;;are completing;;will complete|An action finished prior to another past action ('arrived') uses Past Perfect ('had completed').
Choose the correct tense: "Listen! Someone ___ at the guardroom door."|is knocking|knocks;;knocked;;had knocked|An action happening at the exact moment of speaking uses Present Continuous.
Choose the correct tense: "India ___ independence from British rule in August 1947."|attained|attains;;has attained;;is attaining|A definite completed past event with a past time marker ('in 1947') takes Simple Past.
Choose the correct tense: "She ___ in Srinagar since 2018."|has been living|is living;;lives;;lived|An action starting in the past and continuing to the present with 'since' uses Present Perfect Continuous.
Choose the correct tense: "If it rains tomorrow, we ___ the outdoor drill."|will postpone|postponed;;would postpone;;had postponed|First Conditional (If + Simple Present) takes 'will + base verb' in the main clause.
Choose the correct tense: "Water ___ at 100 degrees Celsius under standard atmospheric pressure."|boils|is boiling;;boiled;;will have boiled|Universal scientific truths take the Simple Present tense.
Choose the correct tense: "When I called him last night, he ___ his mock test."|was revising|revises;;has revised;;will revise|An ongoing past action interrupted by another past action uses Past Continuous.
Choose the correct tense: "By next June, the recruits ___ their basic training."|will have finished|finish;;finished;;were finishing|'By + future time' indicates completion prior to a future point, requiring Future Perfect.
Choose the correct tense: "Neither of the witnesses ___ present at the scene yesterday."|was|were;;are;;have been|'Neither of + plural noun' takes a singular verb ('was' for past yesterday).
Choose the correct tense: "Look at those dark clouds; it ___ soon."|is going to rain|rained;;had rained;;was raining|Immediate future prediction supported by visible present evidence uses 'is going to'.
Choose the correct tense: "The constable ___ his duty diligently for the past ten years."|has performed|performed;;was performing;;performs|'For the past ten years' connecting past to present takes Present Perfect ('has performed').
Choose the correct tense: "He always ___ his uniform neatly before inspection."|presses|pressed;;is pressing;;had pressed|Adverbs of routine frequency ('always') take Simple Present.
Choose the correct tense: "Before the ambulance reached, passers-by ___ first aid."|had given|give;;will give;;are giving|Earlier of two past events takes Past Perfect ('had given').
Choose the correct tense: "Two and two ___ four."|make|made;;are making;;had made|Mathematical facts take Simple Present tense.
`;

const ENG_EASY_CLAUSES = `
Identify the underlined clause type: "I know <u>where the suspect hid the keys</u>."|Noun Clause|Adjective Clause;;Adverb Clause;;Principal Clause|Answers 'know what?' — functioning as the direct object of the verb 'know'.
Identify the underlined clause type: "The officer <u>who solved the case</u> received a commendation."|Adjective (Relative) Clause|Noun Clause;;Adverb Clause of Reason;;Coordinate Clause|Modifies the noun 'officer', acting as an Adjective/Relative Clause.
Identify the underlined clause type: "We stopped patrolling <u>because heavy fog reduced visibility</u>."|Adverb Clause of Reason|Noun Clause;;Adjective Clause;;Conditional Clause|Explains why the action stopped, introduced by 'because'.
Identify the underlined clause type: "<u>Although the mountain pass was icy</u>, the convoy reached safely."|Adverb Clause of Concession|Noun Clause;;Adjective Clause;;Adverb Clause of Time|Introduced by 'Although', expressing contrast/concession.
Identify the underlined clause type: "Wait here <u>until the senior inspector returns</u>."|Adverb Clause of Time|Adjective Clause;;Noun Clause;;Adverb Clause of Place|Indicates when to stop waiting, introduced by subordinator 'until'.
Identify the underlined clause type: "<u>That he spoke the truth</u> is evident from the CCTV footage."|Noun Clause|Adverb Clause;;Adjective Clause;;Main Clause|Acts as the grammatical subject of the verb 'is'.
Identify the underlined clause type: "This is the exact spot <u>where the ancient coin was discovered</u>."|Adjective Clause|Noun Clause;;Adverb Clause of Manner;;Independent Clause|Qualifies the noun 'spot', making it an Adjective/Relative Clause.
Identify the underlined clause type: "Walk carefully <u>lest you should slip on the wet stairs</u>."|Adverb Clause of Purpose|Noun Clause;;Adjective Clause;;Adverb Clause of Place|Expresses negative purpose ('for fear that'), always paired with 'should'.
Identify the underlined clause type: "She speaks English <u>as fluently as her sister does</u>."|Adverb Clause of Comparison|Noun Clause;;Adjective Clause;;Adverb Clause of Condition|Compares degree/manner of speaking using 'as...as'.
Identify the underlined clause type: "The question is <u>whether the bridge will reopen before dusk</u>."|Noun Clause|Adjective Clause;;Adverb Clause;;Coordinate Clause|Functions as a subject complement after linking verb 'is'.
Identify the underlined clause type: "<u>If you practise daily</u>, your accuracy will improve steadily."|Adverb Clause of Condition|Noun Clause;;Adjective Clause;;Adverb Clause of Place|Introduced by 'If', expressing the condition for improvement.
Identify the underlined clause type: "The letter <u>that arrived this morning</u> carries the posting orders."|Adjective Clause|Noun Clause;;Adverb Clause;;Principal Clause|Modifies the noun 'letter'.
Identify the underlined clause type: "Put the ledger back <u>where you found it</u>."|Adverb Clause of Place|Adjective Clause;;Noun Clause;;Adverb Clause of Reason|Modifies the verb 'Put', answering 'where?'.
Identify the underlined clause type: "He worked hard <u>so that he might qualify for the merit list</u>."|Adverb Clause of Purpose|Noun Clause;;Adjective Clause;;Adverb Clause of Concession|Introduced by 'so that', indicating the aim/purpose of working hard.
Identify the underlined clause type: "She asked me <u>why I was checking the OMR sheet twice</u>."|Noun Clause|Adjective Clause;;Adverb Clause of Reason;;Coordinate Clause|Direct object of the reporting verb 'asked'.
`;

const ENG_EASY_PRONOUNS = `
Choose the correct pronoun: "Between you and ___, this analytical test is fair."|me|I;;myself;;mine|After a preposition ('Between'), the objective pronoun 'me' is required.
Choose the correct pronoun: "Each of the candidates must carry ___ own admit card."|his or her|their;;them;;yours|'Each' is grammatically singular, requiring singular possessive pronoun.
Choose the correct pronoun: "This is the boy ___ won the district rifle-shooting gold."|who|whom;;whose;;which|'Who' is the subjective relative pronoun functioning as subject of 'won'.
Choose the correct pronoun: "The recruits helped ___ during the steep obstacle climb."|one another|each himself;;oneself;;themself|For mutual aid among more than two persons, 'one another' is standard.
Choose the correct pronoun: "The dog wagged ___ tail happily upon seeing the handler."|its|it's;;their;;his|'Its' (without apostrophe) is the possessive pronoun; 'it's' means 'it is'.
Choose the correct pronoun: "The officer ___ you spoke to yesterday has been promoted."|whom|who;;whose;;which|'Whom' serves as the object of the preposition 'to'.
Choose the correct pronoun: "One must always fulfil ___ constitutional duties."|one's|his;;their;;its|When 'One' is used indefinitely as subject, its possessive form is 'one's'.
Choose the correct pronoun: "This notebook is ___, not yours."|mine|my;;me;;I|Independent possessive pronoun used without a following noun is 'mine'.
Choose the correct pronoun: "She blames ___ for missing the easy numerical question."|herself|himself;;themselves;;itself|Reflexive pronoun matching singular feminine subject 'She' is 'herself'.
Choose the correct pronoun: "The bicycle ___ brakes failed has been sent for repair."|whose|who;;whom;;that|Possessive relative determiner indicating ownership ('the bicycle's brakes') is 'whose'.
Choose the correct pronoun: "Both sisters blamed ___ for arriving late at the parade ground."|each other|one another;;themselves;;himself|Between exactly two persons, 'each other' is preferred.
Choose the correct pronoun: "It was ___ who alerted the control room first."|he|him;;himself;;his|Formal grammar uses the nominative/subjective case ('he') after 'It was'.
Choose the correct pronoun: "___ of these two routes leads to Sonamarg?"|Which|Who;;Whom;;What|When selecting from a limited, known set ('these two'), use 'Which'.
Choose the correct pronoun: "Everybody in the squad submitted ___ physical fitness form."|his or her|their;;its;;ours|'Everybody' is an indefinite singular pronoun requiring singular agreement.
Choose the correct pronoun: "The trophy was shared equally among ___."|us|we;;ourselves;;our|Preposition 'among' takes the objective pronoun 'us'.
`;

const ENG_EASY_PREPOSITIONS = `
Choose the correct preposition: "The suspect was accused ___ forging official documents."|of|with;;for;;from|The verb 'accuse' always collocates with the preposition 'of'.
Choose the correct preposition: "He is senior ___ me by three years in police service."|to|than;;from;;over|Latin comparatives ending in '-ior' (senior, junior, superior, prior) take 'to', not 'than'.
Choose the correct preposition: "The helicopter hovered directly ___ the flood-affected village."|over|in;;between;;under|'Over' indicates vertical position directly above without contact.
Choose the correct preposition: "We must abide ___ the traffic regulations on highways."|by|with;;to;;on|The phrasal verb 'abide by' means to obey or follow a rule.
Choose the correct preposition: "She has been preparing for JKSSB exams ___ six months."|for|since;;from;;at|A duration or period of time ('six months') takes 'for'.
Choose the correct preposition: "The parcel was divided equally ___ the four platoons."|among|between;;into;;beside|'Among' is used for distribution across three or more entities.
Choose the correct preposition: "He congratulated his teammate ___ winning the medal."|on|for;;at;;with|'Congratulate' takes 'on' before the achievement or gerund.
Choose the correct preposition: "The train arrived ___ Jammu Tawi station right on schedule."|at|in;;on;;to|Specific transport points/stations take 'at'.
Choose the correct preposition: "Do not laugh ___ someone who is trying to learn."|at|on;;over;;upon|'Laugh at' means to mock or ridicule.
Choose the correct preposition: "She is very fond ___ Kashmiri saffron kahwa."|of|for;;with;;in|The adjective 'fond' always takes 'of'.
Choose the correct preposition: "The cat jumped ___ the wooden table to catch the insect."|onto|between;;among;;under|'Onto' denotes movement to a position on top of a surface.
Choose the correct preposition: "He died ___ cardiac arrest while jogging."|of|from;;by;;with|Use 'died of' for a disease or internal medical cause.
Choose the correct preposition: "The bridge spans ___ the Chenab gorge at great height."|across|along;;into;;below|'Across' denotes extending from one side to the opposite side.
Choose the correct preposition: "Prefer milk ___ sugary soft drinks for better stamina."|to|than;;over;;from|The verb 'prefer' takes the preposition 'to' when comparing two nouns.
Choose the correct preposition: "The constable prevented the crowd ___ entering the restricted zone."|from|to;;against;;with|'Prevent' follows the structure 'prevent someone from doing something'.
`;

const ENG_EASY_HOMOPHONES = `
Choose the correct word: "The police must ___ the illegal weapons immediately."|seize|cease;;seas;;sees|'Seize' means to take hold of forcibly or confiscate; 'cease' means to stop.
Choose the correct word: "Please keep ___ inside the hospital corridor."|quiet|quite;;quit;;quote|'Quiet' means silent/calm; 'quite' means completely or fairly.
Choose the correct word: "Regular morning exercise will positively ___ your endurance."|affect|effect;;infect;;defect|'Affect' is the verb meaning to influence; 'effect' is normally the noun (result).
Choose the correct word: "The witness gave an ___ account of the road accident."|oral|aural;;moral;;floral|'Oral' relates to spoken words; 'aural' relates to the ear/hearing.
Choose the correct word: "The mountain expedition climbed to the highest ___."|peak|peek;;pique;;pike|'Peak' is a mountain summit; 'peek' is a quick look; 'pique' is irritation/curiosity.
Choose the correct word: "A good leader acts with fairness and sound ___."|principle|principal;;principally;;principals|'Principle' means a fundamental rule or moral code; 'principal' is a school head or main sum.
Choose the correct word: "The driver applied the ___ just before the sharp turn."|brakes|breaks;;barks;;bricks|'Brakes' are devices that slow vehicles; 'breaks' means fractures or pauses.
Choose the correct word: "She bought fresh ___ to bake bread for the camp."|flour|flower;;floor;;flaw|'Flour' is milled grain powder; 'flower' is a blossom.
Choose the correct word: "The suspect tried to ___ from the custody van."|flee|flea;;fly;;flue|'Flee' means to run away; 'flea' is a tiny jumping insect.
Choose the correct word: "Heavy snowfall may ___ our journey across Banihal."|alter|altar;;allot;;alley|'Alter' means to change; 'altar' is a sacred table in a shrine.
Choose the correct word: "We could not ___ the bitter cold without warm woollens."|bear|bare;;beer;;bier|'Bear' means to endure; 'bare' means uncovered.
Choose the correct word: "The committee will ___ the new constable recruitment rules."|adopt|adapt;;adept;;adoptive|'Adopt' means to formally accept/approve; 'adapt' means to adjust; 'adept' means skilled.
Choose the correct word: "Always write notes on clean ___ rather than loose scraps."|stationery|stationary;;statuary;;sanctuary|'Stationery' (-ery) means writing materials; 'stationary' (-ary) means not moving.
Choose the correct word: "The stray dog wagged its ___ beside the gate."|tail|tale;;tell;;teal|'Tail' is an animal appendage; 'tale' is a story.
Choose the correct word: "He waited for a whole ___ before the bus arrived."|week|weak;;wick;;wake|'Week' is seven days; 'weak' means lacking strength.
`;

const ENG_EASY_SYN_ANT = `
Choose the SYNONYM of <strong>VIGILANT</strong>:|Watchful|Careless;;Sleepy;;Reckless|Vigilant means keeping careful watch for possible danger or difficulties.
Choose the SYNONYM of <strong>CANDID</strong>:|Frank|Deceitful;;Secretive;;Cunning|Candid means truthful and straightforward.
Choose the SYNONYM of <strong>ABUNDANT</strong>:|Plentiful|Scarce;;Meagre;;Rare|Abundant means existing in large quantities; plentiful.
Choose the SYNONYM of <strong>COURAGEOUS</strong>:|Brave|Timid;;Cowardly;;Fearful|Courageous means showing bravery in the face of danger.
Choose the SYNONYM of <strong>DILIGENT</strong>:|Hardworking|Lazy;;Negligent;;Idle|Diligent means showing persistent and careful effort.
Choose the SYNONYM of <strong>TRANQUIL</strong>:|Peaceful|Chaotic;;Noisy;;Agitated|Tranquil means free from disturbance; calm and peaceful.
Choose the SYNONYM of <strong>CONCISE</strong>:|Brief|Wordy;;Lengthy;;Rambling|Concise means giving a lot of information clearly in few words.
Choose the SYNONYM of <strong>REMEDY</strong>:|Cure|Harm;;Injury;;Disease|Remedy means a treatment or solution that cures or relieves.
Choose the ANTONYM of <strong>ANCIENT</strong>:|Modern|Archaic;;Antique;;Primitive|Ancient refers to the distant past; its direct opposite is Modern.
Choose the ANTONYM of <strong>GENEROUS</strong>:|Stingy|Charitable;;Kind;;Liberal|Generous means willing to give freely; Stingy means unwilling to share/spend.
Choose the ANTONYM of <strong>OPTIMISTIC</strong>:|Pessimistic|Hopeful;;Cheerful;;Confident|Optimistic expects positive outcomes; Pessimistic expects the worst.
Choose the ANTONYM of <strong>TRANSPARENT</strong>:|Opaque|Clear;;Lucid;;See-through|Transparent lets light pass clearly; Opaque blocks light completely.
Choose the ANTONYM of <strong>VICTORY</strong>:|Defeat|Triumph;;Success;;Conquest|Victory means winning; Defeat means losing.
Choose the ANTONYM of <strong>ARRIVAL</strong>:|Departure|Entry;;Approach;;Coming|Arrival is reaching a destination; Departure is leaving it.
Choose the ANTONYM of <strong>FLEXIBLE</strong>:|Rigid|Pliable;;Elastic;;Adaptable|Flexible bends easily; Rigid is stiff and unyielding.
`;

const ENG_EASY_IDIOMS = `
What is the meaning of the idiom <strong>'Once in a blue moon'</strong>?|Very rarely|Every single night;;With great anger;;At the wrong moment|'Once in a blue moon' refers to something happening extremely rarely.
What is the meaning of the idiom <strong>'A blessing in disguise'</strong>?|A good thing that seemed bad at first|A hidden criminal;;An expensive gift;;A sudden storm|Something initially unfortunate that later brings unexpected benefit.
What is the meaning of the idiom <strong>'Break the ice'</strong>?|Start a friendly conversation to ease tension|Melt frozen lakes;;Cause a serious fight;;Quit a hard job|To relieve awkwardness or formality at the beginning of a meeting.
What is the meaning of the idiom <strong>'Hit the nail on the head'</strong>?|Describe something with exact accuracy|Hurt oneself with a hammer;;Miss an easy target;;Delay an urgent task|To pinpoint the exact truth or root cause of a matter.
What is the meaning of the idiom <strong>'Burn the midnight oil'</strong>?|Study or work late into the night|Waste fuel carelessly;;Start a forest fire;;Sleep through the afternoon|Refers to working diligently late at night (from older oil-lamp days).
What is the meaning of the idiom <strong>'Under the weather'</strong>?|Feeling slightly ill or unwell|Standing outside in rain;;Predicting snowfall;;Travelling by ship|'Under the weather' means feeling mildly sick or out of sorts.
What is the meaning of the idiom <strong>'Piece of cake'</strong>?|A task that is very easy|A costly dessert;;A bitter quarrel;;A secret plan|Used to describe something accomplished effortlessly.
What is the meaning of the idiom <strong>'Spill the beans'</strong>?|Reveal secret information accidentally or deliberately|Cook dinner in haste;;Drop groceries on floor;;Refuse to cooperate|To disclose confidential information prematurely.
What is the meaning of the idiom <strong>'Costs an arm and a leg'</strong>?|Is extremely expensive|Is physically dangerous;;Is completely free;;Requires hard running|Indicates an exorbitant financial price.
What is the meaning of the idiom <strong>'Let the cat out of the bag'</strong>?|Expose a hidden secret|Adopt a stray pet;;Escape from prison;;Lose all luggage|To accidentally reveal a secret.
What is the meaning of the idiom <strong>'Bite the bullet'</strong>?|Face a difficult situation bravely|Eat unhealthy food;;Shoot without aiming;;Retreat from duty|To endure a painful or unpleasant inevitability with courage.
What is the meaning of the idiom <strong>'Call it a day'</strong>?|Stop working for the remainder of the day|Wake up at sunrise;;Make a phone call;;Name a public holiday|To conclude work or effort for the day.
What is the meaning of the idiom <strong>'Cut corners'</strong>?|Do something cheaply or carelessly by skipping steps|Trim garden hedges;;Drive faster on highways;;Draw neat squares|To sacrifice quality or thoroughness to save time or money.
What is the meaning of the idiom <strong>'On cloud nine'</strong>?|Feeling extremely happy and elated|Flying in heavy fog;;Confused about directions;;Facing severe danger|Describes a state of blissful joy.
What is the meaning of the idiom <strong>'Read between the lines'</strong>?|Understand the hidden or implied meaning|Skip every second page;;Memorise poetry aloud;;Write with a ruler|To infer unstated intentions behind spoken or written words.
`;

const ENG_EASY_ANALOGIES = `
Complete the analogy: <strong>Doctor : Hospital :: Teacher : ___</strong>|School|Court;;Garage;;Airport|A doctor works primarily in a hospital; a teacher works in a school.
Complete the analogy: <strong>Thermometer : Temperature :: Barometer : ___</strong>|Atmospheric Pressure|Wind Speed;;Humidity;;Earthquake|Thermometer measures temperature; Barometer measures atmospheric pressure.
Complete the analogy: <strong>Book : Author :: Painting : ___</strong>|Painter|Publisher;;Sculptor;;Printer|A book is created by an author; a painting is created by a painter.
Complete the analogy: <strong>Fish : Gills :: Human : ___</strong>|Lungs|Fins;;Scales;;Wings|Fish breathe through gills; humans breathe through lungs.
Complete the analogy: <strong>Pen : Write :: Knife : ___</strong>|Cut|Erase;;Sew;;Read|A pen is used to write; a knife is used to cut.
Complete the analogy: <strong>Day : Night :: Light : ___</strong>|Darkness|Sun;;Bright;;Shadow|Direct antonym pair: Day is opposite of Night; Light is opposite of Darkness.
Complete the analogy: <strong>Bird : Nest :: Lion : ___</strong>|Den|Hive;;Web;;Burrow|Natural shelter: Birds dwell in a nest; lions dwell in a den.
Complete the analogy: <strong>Odometer : Distance :: Clock : ___</strong>|Time|Mass;;Speed;;Volume|Odometer measures distance travelled; clock measures time.
Complete the analogy: <strong>Cobbler : Shoes :: Tailor : ___</strong>|Clothes|Furniture;;Bread;;Medicines|A cobbler makes/repairs shoes; a tailor stitches clothes.
Complete the analogy: <strong>Soldier : Regiment :: Player : ___</strong>|Team|Library;;Parliament;;Fleet|Individual-to-collective unit: Soldiers form a regiment; players form a team.
Complete the analogy: <strong>Hot : Scalding :: Cold : ___</strong>|Freezing|Warm;;Tepid;;Mild|Degree of intensity: Scalding is extreme hot; Freezing is extreme cold.
Complete the analogy: <strong>Puppy : Dog :: Kitten : ___</strong>|Cat|Sheep;;Horse;;Goat|Young-to-adult animal pair: Puppy grows into a dog; kitten into a cat.
Complete the analogy: <strong>Eye : Sight :: Ear : ___</strong>|Hearing|Smell;;Taste;;Touch|Sensory organ to sense: Eye perceives sight; ear perceives hearing.
Complete the analogy: <strong>Wood : Carpenter :: Iron : ___</strong>|Blacksmith|Mason;;Potter;;Goldsmith|Raw material to artisan: Carpenter works wood; blacksmith works iron.
Complete the analogy: <strong>January : Month :: Monday : ___</strong>|Day|Year;;Hour;;Decade|Member-to-category: January is a month; Monday is a day.
`;

const ENG_EASY_PUNCTUATION = `
Choose the correctly punctuated sentence (quoted direct question):|"Where are you going?" asked the inspector.|"Where are you going" asked the inspector?;;"Where are you going?", asked the inspector.;;"Where are you going." asked the inspector?|Direct questions inside quotation marks take the question mark inside the closing quote without a trailing period.
Choose the correctly punctuated sentence (patrol equipment series):|The patrol carried torches, radios, maps, and first-aid kits.|The patrol carried torches; radios; maps and first-aid kits.;;The patrol carried torches, radios: maps and first-aid kits.;;The patrol carried, torches, radios, maps, and first-aid kits.|Simple list items in a series are separated by commas.
Choose the correctly punctuated sentence (exclamatory 'What a' clause):|What a breathtaking view of Dal Lake!|What a breathtaking view of Dal Lake?;;What a breathtaking view of Dal Lake,;;What a breathtaking view, of Dal Lake.|Exclamatory sentences starting with 'What a...' end with an exclamation mark.
Choose the correctly punctuated sentence (abbreviated title and city series):|Dr. Sharma visited Srinagar, Jammu, and Leh last month.|Dr Sharma visited Srinagar Jammu and Leh last month.;;Dr. Sharma visited Srinagar; Jammu; and Leh last month.;;Dr. Sharma, visited Srinagar, Jammu, and Leh, last month.|Standard abbreviation 'Dr.' plus commas separating proper city names.
Choose the correctly punctuated sentence (contraction of 'It is'):|It's a pleasant morning in Pahalgam.|Its' a pleasant morning in Pahalgam.;;Its a pleasant morning in Pahalgam.;;It's a pleasant, morning in Pahalgam.|'It's' (with apostrophe) is the contraction for 'It is'.
Choose the correctly punctuated sentence (singular possessive noun):|The officer's uniform was spotless.|The officers's uniform was spotless.;;The officer uniform's was spotless.;;The officers uniform was spotless.|Singular possession ('the uniform of the officer') takes apostrophe + s ('officer's').
Choose the correctly punctuated sentence (introductory 'However'):|However, the convoy reached before sunset.|However the convoy, reached before sunset.;;However: the convoy reached before sunset.;;However; the convoy reached before sunset.|Introductory conjunctive adverbs like 'However' at the start of a sentence are followed by a comma.
Choose the correctly punctuated sentence (colon before formal list):|Please bring the following items: a pen, a ruler, and a folder.|Please bring the following items; a pen, a ruler, and a folder.;;Please bring, the following items: a pen, a ruler, and a folder.;;Please bring the following items? a pen, a ruler, and a folder.|A colon introduces a formal list following an independent clause.
Choose the correctly punctuated sentence (introductory 'Yes'):|Yes, I have completed all one hundred questions.|Yes I have completed, all one hundred questions.;;Yes; I have completed all one hundred questions.;;Yes! I have, completed all one hundred questions.|Introductory interjection 'Yes' is set off with a comma.
Choose the correctly punctuated sentence (hyphenated compound adjective):|She bought a well-known handbook on Indian Polity.|She bought a well known, handbook on Indian Polity.;;She bought a well: known handbook on Indian Polity.;;She bought a well; known handbook on Indian Polity.|Compound adjectives preceding a noun ('well-known handbook') are hyphenated.
Choose the correctly punctuated sentence (exclamatory interjection 'Alas'):|Alas! We missed the early train from Katra.|Alas? We missed the early train from Katra.;;Alas: We missed the early train from Katra.;;Alas; We missed the early train from Katra.|Strong interjections expressing sorrow ('Alas!') take an exclamation mark.
Choose the correctly punctuated sentence (irregular plural possessive 'children'):|The children's playground was recently renovated.|The childrens' playground was recently renovated.;;The childrens playground was recently renovated.;;The child'sren playground was recently renovated.|Irregular plural nouns not ending in -s ('children') form possessives with 's ('children's').
Choose the correctly punctuated sentence (indirect reported question):|She asked whether the test would begin at 10:00 AM.|She asked whether the test would begin at 10:00 AM?;;She asked, whether the test would begin at 10:00 AM?;;She asked whether, the test would begin at 10:00 AM.|Indirect reported questions end with a full stop (period), never a question mark.
Choose the correctly punctuated sentence (non-essential appositive):|Rohan, my eldest cousin, joined the armed forces.|Rohan my eldest cousin, joined the armed forces.;;Rohan, my eldest cousin joined the armed forces.;;Rohan; my eldest cousin; joined the armed forces.|Non-essential appositives ('my eldest cousin') must be enclosed by commas on both sides.
Choose the correctly punctuated sentence (abrupt break with em-dash):|Wait—did you hear the siren outside?|Wait, did you hear the siren outside.;;Wait: did you hear the siren outside.;;Wait; did you hear the siren outside.|An em-dash marks a sudden break or shift, and the question ends with a question mark.
`;

// ---------------- MEDIUM TIER (150 MCQs: Analytical traps across 10 topics) ----------------
const ENG_MED_ARTICLES = `
Choose the correct article usage: "___ wisdom of Solomon is admired across generations."|The|A;;An;;No article|Abstract nouns become definite and take 'The' when particularised by an 'of'-phrase ('of Solomon').
Choose the correct article usage: "He was elected ___ Chairperson of the inquiry committee."|no article|a;;an;;the|With appointing/electing verbs ('elected, made, appointed'), unique official titles take NO article.
Choose the correct article usage: "___ United Kingdom and ___ Netherlands signed the trade pact."|The / the|A / a;;No article / no article;;The / no article|Pluralised or compound political country names ('United Kingdom', 'Netherlands') take 'The'.
Choose the correct article usage: "More than one ___ student volunteered for flood relief."|no article (singular noun)|a;;the;;an|In the structure 'More than one + singular noun', no second article precedes 'student'.
Choose the correct article usage: "The higher the altitude, ___ thinner the atmospheric air becomes."|the|a;;an;;no article|Parallel double comparatives always follow 'The + comparative..., the + comparative...'.
Choose the correct article usage: "Kalhana is sometimes called ___ Herodotus of Kashmir."|the|a;;an;;no article|Proper nouns used metaphorically as common class nouns take 'the' ('the Herodotus of Kashmir').
Choose the correct article usage: "He speaks ___ Kashmiri fluently, though he studied ___ French language."|no article / the|the / a;;a / no article;;the / no article|Names of languages alone omit 'the' ('Kashmiri'), while '[language] + language' takes 'the' ('the French language').
Choose the correct article usage: "She went to ___ prison to visit her uncle who is the warden."|the|a;;an;;no article|Visiting a public institution (school, hospital, prison) for a secondary purpose rather than primary confinement takes 'the'.
Choose the correct article usage: "What ___ splendid example of Karkota architecture this is!"|a|an;;the;;no article|Exclamatory 'What + a/an + singular countable noun' requires 'a' before 'splendid'.
Choose the correct article usage: "___ breakfast we had at the Dak Bungalow was delicious."|The|A;;An;;No article|Meals generally take no article, EXCEPT when specified by a defining clause ('we had at the Dak Bungalow').
Choose the correct article usage: "Both ___ Secretary and ___ Treasurer were absent." (referring to TWO different people)|the / the|the / no article;;a / no article;;no article / the|Repeating the article before the second noun indicates two distinct individuals; omitting it would mean one person holding both posts.
Choose the correct article usage: "He suffered from ___ pneumonia after camping near Thajiwas."|no article|a;;the;;an|Specific named diseases (malaria, pneumonia, typhoid) take zero article, unlike informal 'a cold' or 'a headache'.
Choose the correct article usage: "Rice is sold by ___ kilogram in the local market."|the|a;;an;;no article|Units of measurement in rate expressions follow 'by the + unit' ('by the kilogram').
Choose the correct article usage: "___ black and white cow is grazing in the meadow." (referring to ONE animal)|A|A / a;;The / the;;An|A single article before compound colour adjectives ('A black and white cow') signifies one dual-coloured animal.
Choose the correct article usage: "Little did he know that ___ few minutes of delay would cost him the seat."|a|the;;an;;no article|'A few' means a small positive number; 'few' alone implies scarcity/almost none.
`;

const ENG_MED_TENSES = `
Choose the correct verb form: "Hardly had the whistle blown ___ the sprinters surged forward."|when|than;;then;;while|Negative inversion 'Hardly/Scarcely had... when' pairs strictly with 'when' (whereas 'No sooner... than').
Choose the correct verb form: "If she ___ earlier, she would not have missed the interview."|had started|started;;would start;;has started|Third Conditional (unreal past) requires Past Perfect ('had started') in the 'if'-clause.
Choose the correct verb form: "It is high time the municipal council ___ the broken drains."|repaired|repairs;;will repair;;has repaired|'It is high time + subject' always takes the Past Subjunctive (V2 form 'repaired') to show overdue urgency.
Choose the correct verb form: "No sooner did the rain stop ___ the convoy resumed its climb."|than|when;;then;;that|'No sooner... than' always pairs with 'than'.
Choose the correct verb form: "I wish I ___ the exact altitude of Sinthan Top right now."|knew|know;;will know;;have known|'Wish' expressing a counterfactual present state requires Past Subjunctive ('knew').
Choose the correct verb form: "By the time the relief team arrives, the villagers ___ the snow from the track."|will have cleared|cleared;;are clearing;;had cleared|'By the time + Simple Present' for a future landmark requires Future Perfect ('will have cleared').
Choose the correct verb form: "The captain, as well as the twelve constables, ___ awarded a commendation."|was|were;;are;;have been|With 'as well as', the verb agrees with the FIRST subject ('The captain' -> singular 'was').
Choose the correct verb form: "She ___ for three hours before the power finally went out."|had been typing|has been typing;;typed;;is typing|Duration continuing up to a definite past event ('went out') requires Past Perfect Continuous.
Choose the correct verb form: "Suppose you ___ lost in a dense forest without GPS; what would you do?"|got|get;;will get;;had gotten|Hypothetical second conditional ('would you do') pairs with Simple Past ('got').
Choose the correct verb form: "The jury ___ divided in their opinions on the circumstantial evidence."|were|was;;is;;has been|When a collective noun ('jury') acts as disagreeing individuals ('divided in their opinions'), plural verb ('were') is required.
Choose the correct verb form: "Ten kilometres ___ a long distance to patrol on foot in winter."|is|are;;were;;have been|Distances, weights and sums treated as a single unified quantity take a singular verb ('is').
Choose the correct verb form: "He talks as if he ___ the entire criminal code by heart."|knew|knows;;will know;;has known|'As if / as though' expressing an unreal present supposition takes Past Subjunctive ('knew').
Choose the correct verb form: "Since he joined the force in 2020, he ___ three commendation discs."|has earned|earned;;had earned;;is earning|'Since + past point' paired with a present cumulative count takes Present Perfect ('has earned').
Choose the correct verb form: "Many a brave soldier ___ sacrificed his life guarding these passes."|has|have;;were;;are|'Many a + singular noun' always takes a singular verb ('has').
Choose the correct verb form: "Neither the driver nor the passengers ___ injured in the landslide."|were|was;;is;;has been|With 'Neither... nor', the verb agrees with the nearer subject ('passengers' -> plural 'were').
`;

const ENG_MED_CLAUSES = `
Identify the error/type: "<u>Had you informed the control room in advance</u>, backup would have arrived."|Conditional Clause (Inverted Third Conditional)|Noun Clause;;Adjective Clause;;Concessive Clause|Omitting 'If' and inverting 'Had + subject' forms a formal Inverted Conditional Clause.
Choose the correct connector for the clause: "Walk steadily ___ you should twist your ankle on the gravel."|lest|unless;;until;;otherwise|'Lest' expresses negative purpose and pairs with 'should + base verb' (never add 'not' after 'lest').
Choose the correct clause completion: "___ you submit the domicile certificate, your application remains incomplete."|Unless|Until;;Although;;Since|'Unless' introduces a negative condition ('if you do not'); 'Until' refers strictly to time.
Identify the defining vs non-defining clause: "My brother, <u>who lives in Anantnag</u>, is a civil engineer."|Non-defining Relative Clause|Defining Relative Clause;;Noun Clause;;Adverb Clause of Place|Set off by commas around a unique antecedent ('My brother'), adding extra non-essential information.
Choose the correct clause connector: "Scarcely had the sun risen ___ the mist cleared over Wular Lake."|when|than;;before;;while|'Scarcely / Hardly' takes 'when' (or 'before' in rare prose, standard exam rule is 'when').
Identify the function of the clause: "The rumour <u>that the exam was postponed</u> proved false."|Noun Clause in apposition to 'rumour'|Adjective Clause;;Adverb Clause of Reason;;Coordinate Clause|Here 'that' is a conjunction (not a relative pronoun, since it has no gap inside the clause), acting in apposition to 'rumour'.
Choose the correct subordinator: "___ hard he tried, he could not lift the jammed shutter."|However|Whatever;;Whichever;;Although|Structure 'However + adverb/adjective + subject + verb' expresses degree-based concession.
Identify the clause type: "She behaves <u>as though she had never seen snow before</u>."|Adverb Clause of Manner|Adjective Clause;;Noun Clause;;Adverb Clause of Result|Modifies 'behaves' by stating the manner of behaviour.
Choose the correct connector: "Wait at the checkpoint ___ the convoy passes safely."|until|unless;;lest;;whereas|'Until' specifies a time boundary up to an event.
Identify the clause type: "<u>Whatever decision the selection board takes</u> will bind all candidates."|Noun Clause (Subject)|Adjective Clause;;Adverb Clause of Condition;;Independent Clause|Nominal relative clause serving as the complete subject of 'will bind'.
Choose the correct connector: "He left early <u>in order that</u> he might catch the first train."|Adverb Clause of Purpose|Adverb Clause of Result;;Noun Clause;;Adjective Clause|'In order that + may/might' states intentional purpose.
Identify the clause type: "The fog was so dense <u>that visibility dropped below ten metres</u>."|Adverb Clause of Result (Consequence)|Adverb Clause of Purpose;;Noun Clause;;Adjective Clause|'So + adjective + that' introduces the consequence/result.
Choose the correct connector: "The patrol carried extra rations ___ the pass remained blocked."|in case|unless;;until;;despite|'In case' expresses precaution against a possible contingency.
Identify the clause type: "We met the exact engineer <u>whose design won the Chenab bridge tender</u>."|Adjective (Relative) Clause|Noun Clause;;Adverb Clause of Cause;;Coordinate Clause|Introduced by possessive relative 'whose', modifying 'engineer'.
Choose the correct connector: "No other river in Kashmir is so wide ___ the Jhelum near Wular."|as|than;;like;;that|Negative equative comparisons follow 'so + adjective + as' (or 'as...as').
`;

const ENG_MED_PRONOUNS = `
Choose the correct relative pronoun: "This is the finest documentary ___ I have ever watched."|that|which;;who;;whom|After superlative adjectives ('finest'), 'all', 'only', 'none', standard grammar prefers 'that' over 'which'.
Choose the correct pronoun: "The two officers blamed ___ for the miscommunication, not the clerk."|each other|one another;;themselves;;himself|Between two people, reciprocal pronoun 'each other' is exact.
Choose the correct pronoun: "Everyone must bring ___ own water bottle; ___ will not be provided."|his or her / it|their / they;;its / them;;one's / those|'Everyone' takes singular possessive; 'water bottle' is singular ('it').
Choose the correct pronoun: "Wait—___ did you say called from Headquarters?"|who|whom;;whose;;which|Test by removing parenthetical 'did you say': 'who called from Headquarters?' -> subjective 'who'.
Choose the correct pronoun: "The man and his dog ___ crossed the flooded stream were rescued."|that|who;;which;;whom|When an antecedent pairs a person and an animal/thing ('man and his dog'), use 'that'.
Choose the correct pronoun: "He availed ___ of the opportunity to attend the forensic workshop."|himself|him;;his;;oneself|Reflexive verb 'avail' always requires a reflexive pronoun ('avail oneself of').
Choose the correct pronoun: "Let you and ___ verify the attendance register together."|me|I;;myself;;mine|'Let' takes the objective case ('me'), not subjective 'I'.
Choose the correct pronoun: "The climate of Srinagar is cooler than ___ of Jammu in July."|that|those;;this;;it|Singular demonstrative 'that' stands in for 'the climate' to avoid illogical comparison.
Choose the correct pronoun: "The roads of Baramulla are broader than ___ of the old town."|those|that;;this;;these|Plural demonstrative 'those' stands in for plural 'the roads'.
Choose the correct pronoun: "None of the evidence ___ tampered with during transit."|was|were;;are;;have been|'Evidence' is an uncountable singular noun, so 'None of the evidence' takes singular 'was'.
Choose the correct pronoun: "___ of the three routes is safest during a blizzard?"|Which|Who;;What;;Whom|Selecting from a specified finite group ('three routes') takes 'Which'.
Choose the correct pronoun: "She is one of those officers who never neglect ___ duty."|their|her;;his;;its|Antecedent of 'who' is plural 'those officers', so plural 'their' agrees with 'who'.
Choose the correct pronoun: "He absented ___ from the afternoon briefing without prior leave."|himself|him;;his;;oneself|Transitive reflexive usage 'absent oneself from' requires 'himself'.
Choose the correct pronoun: "Who is there? It is only ___, sir."|I|myself;;mine;;my|Formal prescriptive grammar after 'It is' uses the nominative pronoun ('I'), never a standalone reflexive ('myself').
Choose the correct pronoun: "All ___ glitters is not gold."|that|which;;who;;whom|After indefinite 'All' (non-human), 'that' is mandatory instead of 'which'.
`;

const ENG_MED_PREPOSITIONS = `
Choose the correct preposition: "The new constable is remarkably proficient ___ cyber forensics."|in|with;;on;;for|'Proficient in' an academic or professional field is the standard idiomatic collocation.
Choose the correct preposition: "I completely disagree ___ your interpretation of Section 8."|with|from;;against;;on|Use 'disagree with' a person or a view/interpretation.
Choose the correct preposition: "The accused was acquitted ___ all charges due to lack of evidence."|of|from;;with;;for|The verb 'acquit' takes the preposition 'of' ('acquitted of charges').
Choose the correct preposition: "We should never hanker ___ unearned wealth or shortcuts."|after|for;;behind;;upon|'Hanker after' means to crave or yearn intensely.
Choose the correct preposition: "The committee consists ___ five retired judges and two officers."|of|in;;with;;from|'Consist of' means to be composed of (whereas 'comprise' takes NO 'of').
Choose the correct preposition: "Success in competitive exams depends ___ consistent daily revision."|on|with;;of;;from|'Depend on / upon' is the fixed prepositional verb.
Choose the correct preposition: "He is blind ___ the obvious flaws in his own argument."|to|of;;in;;for|'Blind in' refers to literal sightlessness in an eye; 'blind to' means ignoring faults/facts.
Choose the correct preposition: "The old fort was built ___ dressed limestone blocks."|of|from;;by;;with|Use 'made/built of' when the raw material remains physically visible without chemical transformation.
Choose the correct preposition: "Butter is made ___ fresh cow milk."|from|of;;by;;with|Use 'made from' when the original substance undergoes physical/chemical transformation.
Choose the correct preposition: "She has a strong aptitude ___ numerical problem-solving."|for|in;;at;;with|'Aptitude for' means natural talent or inclination toward a skill.
Choose the correct preposition: "The patrol officer was annoyed ___ the recruit's careless remark."|at|with;;for;;about|'Annoyed with' a person, but 'annoyed at' an action, remark or thing.
Choose the correct preposition: "The suspect parted ___ his accomplices outside Jammu."|from|with;;off;;by|'Part from' a person; 'part with' a possession or object.
Choose the correct preposition: "He could not cope ___ the sudden surge in highway traffic."|with|up with;;against;;for|Standard formal usage is 'cope with' (never 'cope up with').
Choose the correct preposition: "The investigation must be conducted ___ accordance with legal procedure."|in|by;;on;;under|Fixed prepositional phrase is 'in accordance with'.
Choose the correct preposition: "The suspect entered ___ the courtroom quietly." (Choose carefully)|no preposition|into;;inside;;at|'Enter' meaning physical entry into a room takes NO preposition; 'enter into' means to begin an agreement/discussion.
`;

const ENG_MED_HOMOPHONES = `
Choose the correct homophone pair: "The magistrate must ___ the truth, not ___ any illegal practice."|elicit / illicit|illicit / elicit;;elicit / elicit;;illicit / illicit|'Elicit' (verb) means to draw out information; 'illicit' (adjective) means unlawful.
Choose the correct word: "The patrol unit decided to ___ the convoy until weather cleared."|defer|differ;;deference;;deter|'Defer' means postpone; 'differ' means disagree; 'deference' is respectful submission.
Choose the correct word: "She remained ___ in her stance despite intense pressure."|disinterested|uninterested;;uninformed;;disillusioned|'Disinterested' means impartial/unbiased (ideal for a judge); 'uninterested' means bored.
Choose the correct word: "The detective's ___ observation uncovered the forged signature."|ingenious|ingenuous;;indigent;;indigenous|'Ingenious' means clever/inventive; 'ingenuous' means naive/innocent; 'indigent' means poor.
Choose the correct word: "The governor offered warm ___ to the visiting delegates."|compliments|complements;;compliants;;components|'Compliments' are praise; 'complements' are things that complete or enhance another.
Choose the correct word: "A heavy woollen ___ was draped over the wooden bench."|mantle|mantel;;metal;;mettle|'Mantle' is a cloak or covering layer; 'mantel' is a shelf above a fireplace; 'mettle' is courage.
Choose the correct word: "The new regulation will take ___ from the first day of next month."|effect|affect;;afflict;;inflict|Noun 'effect' in 'take effect' means become legally operative.
Choose the correct word: "He showed remarkable ___ under hostile cross-examination."|mettle|metal;;meddle;;medal|'Mettle' means spirit, courage and resilience under test.
Choose the correct word: "The lawyer cited a famous 1973 Supreme Court ___."|precedent|president;;precede;;proceeding|'Precedent' is an earlier legal decision serving as authority; 'president' is an office-holder.
Choose the correct word: "Excessive caffeine may ___ anxiety rather than calm nerves."|aggravate|aggregate;;alleviate;;abrogate|'Aggravate' means to worsen an existing problem; 'aggregate' means total sum.
Choose the correct word: "The suspect attempted to ___ arrest by changing vehicles."|evade|allude;;invade;;impede|'Evade' means to escape or avoid skillfully; 'allude' means to hint indirectly.
Choose the correct word: "The ___ of the mountain gorge echoed with rushing waters."|chasm|spasm;;prism;;schism|'Chasm' is a deep fissure or gorge; 'schism' is a division/split in a group.
Choose the correct word: "The judge refused to ___ the forged document as evidence."|accept|except;;expect;;intercept|'Accept' means receive/admit; 'except' means exclude.
Choose the correct word: "Careful proofreading helps ___ any ambiguity from official orders."|obviate|deviate;;alleviate;;emulate|'Obviate' means to anticipate and prevent/remove a difficulty entirely.
Choose the correct word: "The ___ weather forced hikers back to base camp."|inclement|clement;;imminent;;eminent|'Inclement' describes harsh, stormy weather; 'imminent' means about to happen; 'eminent' means distinguished.
`;

const ENG_MED_SYN_ANT = `
Choose the closest SYNONYM of <strong>PRAGMATIC</strong>:|Practical|Idealistic;;Visionary;;Dogmatic|Pragmatic means dealing with things sensibly and realistically based on practical outcomes.
Choose the closest SYNONYM of <strong>EPHEMERAL</strong>:|Transitory|Eternal;;Permanent;;Perpetual|Ephemeral means lasting for a very short time; transitory.
Choose the closest SYNONYM of <strong>UBIQUITOUS</strong>:|Omnipresent|Scarce;;Hidden;;Localised|Ubiquitous means seeming to be everywhere at once.
Choose the closest SYNONYM of <strong>MITIGATE</strong>:|Alleviate|Aggravate;;Intensify;;Provoke|Mitigate means to make less severe, painful or serious.
Choose the closest SYNONYM of <strong>SAGACIOUS</strong>:|Wise|Foolish;;Reckless;;Naive|Sagacious means having keen mental discernment and sound judgement.
Choose the closest SYNONYM of <strong>METICULOUS</strong>:|Scrupulous|Sloppy;;Hasty;;Careless|Meticulous means showing extreme care and precision about tiny details.
Choose the closest SYNONYM of <strong>CLANDESTINE</strong>:|Secret|Public;;Overt;;Transparent|Clandestine means kept secret or done covertly, especially for illicit purposes.
Choose the ANTONYM of <strong>LOQUACIOUS</strong>:|Taciturn|Talkative;;Garrulous;;Verbose|Loquacious means very talkative; Taciturn means reserved and uncommunicative.
Choose the ANTONYM of <strong>BENEVOLENT</strong>:|Malevolent|Kind;;Altruistic;;Philanthropic|Benevolent means well-meaning and kind; Malevolent means wishing harm.
Choose the ANTONYM of <strong>AUTHENTIC</strong>:|Spurious|Genuine;;Veritable;;Bona fide|Authentic means genuine; Spurious means false or counterfeit.
Choose the ANTONYM of <strong>FRUGAL</strong>:|Extravagant|Thrifty;;Economical;;Spartan|Frugal means sparing and economical; Extravagant means spending recklessly.
Choose the ANTONYM of <strong>AMBIGUOUS</strong>:|Explicit|Vague;;Equivocal;;Obscure|Ambiguous has multiple unclear meanings; Explicit is clear and unambiguous.
Choose the ANTONYM of <strong>INTREPID</strong>:|Timid|Fearless;;Valiant;;Dauntless|Intrepid means fearless and adventurous; Timid means easily frightened.
Choose the ANTONYM of <strong>PROLIFERATE</strong>:|Dwindle|Multiply;;Escalated;;Balloon|Proliferate means to increase rapidly in numbers; Dwindle means to diminish gradually.
Choose the ANTONYM of <strong>RECALCITRANT</strong>:|Compliant|Defiant;;Obstinate;;Unruly|Recalcitrant means stubbornly uncooperative; Compliant means willing to obey rules.
`;

const ENG_MED_IDIOMS = `
Identify the meaning of <strong>'Throw down the gauntlet'</strong>:|Issue a direct challenge|Surrender weapons;;Hide evidence;;Celebrate victory|Originating from medieval knights throwing a glove (gauntlet) to issue a challenge.
Identify the meaning of <strong>'Burn one's bridges'</strong>:|Destroy all chances of returning or reconciling|Build temporary roads;;Retreat carefully;;Save emergency funds|Taking an irreversible action that permanently severs prior ties.
Identify the meaning of <strong>'To smell a rat'</strong>:|Suspect deceit or foul play|Clean an old warehouse;;Adopt a pet;;Lose one's temper|To sense that something suspicious or dishonest is occurring.
Identify the meaning of <strong>'At sixes and sevens'</strong>:|In a state of confusion or disarray|Working six days a week;;Counting exact change;;Arriving punctually|Describes disorder, confusion or disagreement.
Identify the meaning of <strong>'Feather in one's cap'</strong>:|An honour or achievement to be proud of|A useless ornament;;A foolish mistake;;A hidden bribe|Refers to a notable accomplishment added to one's record.
Identify the meaning of <strong>'Keep at arm's length'</strong>:|Avoid becoming overly friendly or involved|Measure uniform sleeves;;Hug warmly;;Help financially|To maintain cautious emotional or social distance.
Identify the meaning of <strong>'Take with a pinch of salt'</strong>:|View a claim with healthy scepticism|Season food heavily;;Trust blindly;;Memorise verbatim|To not accept an exaggerated statement as 100% literal truth.
Identify the meaning of <strong>'Turn a deaf ear'</strong>:|Deliberately ignore a request or warning|Lose hearing temporarily;;Listen sympathetically;;Speak loudly|To refuse to heed advice, complaints or pleas.
Identify the meaning of <strong>'By fits and starts'</strong>:|Irregularly, without steady continuity|With extreme discipline;;At lightning speed;;From beginning to end|Doing something spasmodically with frequent stops and restarts.
Identify the meaning of <strong>'A white elephant'</strong>:|A costly possession that is burdensome and useless|A rare albino mammal;;An inexpensive bargain;;A loyal guardian|An asset whose maintenance outweighs its practical utility.
Identify the meaning of <strong>'Pay through the nose'</strong>:|Pay an excessively high price|Suffer a nosebleed;;Bribe quietly;;Borrow without interest|To be charged an exorbitant amount of money.
Identify the meaning of <strong>'In the doldrums'</strong>:|Feeling sluggish, depressed or stagnant|Sailing smoothly;;Winning every match;;Working overtime|Derived from equatorial calm winds; means low spirits or inactivity.
Identify the meaning of <strong>'Hold water'</strong>:|Stand up to logical scrutiny; remain valid|Carry heavy buckets;;Leak confidential files;;Delay departure|If an argument 'holds water', it is logically sound and convincing.
Identify the meaning of <strong>'Leave no stone unturned'</strong>:|Try every possible means to achieve a goal|Destroy historic ruins;;Give up prematurely;;Avoid physical labour|To conduct an exhaustive search or effort without overlooking anything.
Identify the meaning of <strong>'Steal someone's thunder'</strong>:|Take credit or attention away from another's achievement|Predict bad weather;;Copy exam answers;;Repair electrical wires|To upstage someone or pre-empt their big announcement.
`;

const ENG_MED_ANALOGIES = `
Complete the analogy: <strong>Numismatist : Coins :: Philatelist : ___</strong>|Postage Stamps|Butterflies;;Rocks;;Manuscripts|Numismatist collects/studies coins; Philatelist collects/studies postage stamps.
Complete the analogy: <strong>Cacophony : Noise :: Symphony : ___</strong>|Harmony|Silence;;Chaos;;Discord|Cacophony denotes harsh jarring sound; Symphony denotes harmonious musical blend.
Complete the analogy: <strong>Anarchy : Government :: Chaos : ___</strong>|Order|Riot;;War;;Fear|Absence-of pair: Anarchy is absence of government; Chaos is absence of order.
Complete the analogy: <strong>Scalpel : Surgeon :: Chisel : ___</strong>|Sculptor|Tailor;;Astronomer;;Pharmacist|Precision hand-tool to professional: Surgeon uses scalpel; sculptor uses chisel.
Complete the analogy: <strong>Tepid : Boiling :: Drizzle : ___</strong>|Downpour|Drought;;Mist;;Frost|Intensity scale: Boiling is intense heat vs tepid; Downpour is intense rain vs drizzle.
Complete the analogy: <strong>Archipelago : Islands :: Constellation : ___</strong>|Stars|Planets;;Rivers;;Trees|Collective grouping: Archipelago is a group of islands; Constellation is a group of stars.
Complete the analogy: <strong>Prologue : Novel :: Overture : ___</strong>|Opera|Chapter;;Epilogue;;Index|Introductory opening: Prologue introduces a novel; Overture introduces an opera.
Complete the analogy: <strong>Frugal : Miserly :: Confident : ___</strong>|Arrogant|Timid;;Humble;;Careful|Positive trait pushed to negative extreme: Frugal -> Miserly; Confident -> Arrogant.
Complete the analogy: <strong>Opaque : Light :: Impervious : ___</strong>|Fluid / Penetration|Sound;;Weight;;Colour|Blocking relationship: Opaque blocks light; Impervious blocks fluid/penetration.
Complete the analogy: <strong>Garrulous : Talkative :: Laconic : ___</strong>|Brief / Terse|Wordy;;Loud;;Polite|Synonym-pair logic: Garrulous = talkative; Laconic = brief/using very few words.
Complete the analogy: <strong>Botany : Plants :: Entomology : ___</strong>|Insects|Birds;;Fungi;;Fossils|Scientific branch to subject: Botany studies plants; Entomology studies insects.
Complete the analogy: <strong>Mitigate : Severity :: Pacify : ___</strong>|Anger|Joy;;Speed;;Height|Action to target reduced state: Mitigate reduces severity; Pacify reduces anger.
Complete the analogy: <strong>Epilogue : End :: Preface : ___</strong>|Beginning|Middle;;Appendix;;Footnote|Position in a book: Epilogue appears at the end; Preface appears at the beginning.
Complete the analogy: <strong>Malleable : Hammered :: Ductile : ___</strong>|Drawn into Wires|Shattered;;Dissolved;;Melted|Metal properties: Malleable metals hammer into sheets; Ductile metals draw into wires.
Complete the analogy: <strong>Antidote : Poison :: Vaccine : ___</strong>|Infection|Injury;;Hunger;;Fatigue|Countermeasure pair: Antidote neutralises poison; Vaccine prevents infection.
`;

const ENG_MED_PUNCTUATION = `
Choose the sentence punctuated with 100% accuracy (conjunctive adverb 'however'):|The report was clear; however, two annexures were missing.|The report was clear, however, two annexures were missing.;;The report was clear; however two annexures were missing.;;The report was clear: however; two annexures were missing.|Two independent clauses joined by 'however' require a semicolon before 'however' and a comma after it.
Choose the sentence punctuated with 100% accuracy (plural possessive 'officers'):|The officers' quarters were repainted before winter.|The officer's quarters were repainted before winter (multiple officers).;;The officers quarters' were repainted before winter.;;The officers's quarters were repainted before winter.|Plural noun ending in -s ('officers') takes only a trailing apostrophe ('officers'').
Choose the sentence punctuated with 100% accuracy ('its' vs 'it's' and hyphenation):|Its roof leaked because it's an eighty-year-old structure.|It's roof leaked because its an eighty-year-old structure.;;Its' roof leaked because its an eighty-year-old structure.;;Its roof leaked, because its an eighty year old structure.|'Its' = possessive; 'it's' = 'it is'; compound modifier before noun ('eighty-year-old') is hyphenated.
Choose the sentence punctuated with 100% accuracy (colon introducing three cities):|Three cities were inspected: Srinagar, Jammu, and Udhampur.|Three cities were inspected; Srinagar, Jammu, and Udhampur.;;Three cities were: inspected, Srinagar, Jammu, and Udhampur.;;Three cities were inspected—Srinagar; Jammu; and Udhampur.|A colon follows a complete independent clause to introduce a list.
Choose the sentence punctuated with 100% accuracy (interrupted direct exclamation):|"Stop!" shouted the sentry, "Show your identity pass."|"Stop" shouted the sentry! "Show your identity pass." ;;"Stop!", shouted the sentry, "Show your identity pass.";;"Stop"! shouted the sentry: "Show your identity pass."|An exclamation mark sits inside the first quotation without an extra comma after it.
Choose the sentence punctuated with 100% accuracy (compound noun possessive):|My sister-in-law's passport arrived on Tuesday.|My sister's-in-law passport arrived on Tuesday.;;My sister-in-laws' passport arrived on Tuesday.;;My sister-in-law passport's arrived on Tuesday.|Compound nouns form the singular possessive by adding 's to the final element ('sister-in-law's').
Choose the sentence punctuated with 100% accuracy (complex list with city-state pairs):|We visited Anantnag, J&K; Shimla, HP; and Dehradun, UK.|We visited Anantnag, J&K, Shimla, HP, and Dehradun, UK.;;We visited Anantnag; J&K, Shimla; HP, and Dehradun; UK.;;We visited Anantnag: J&K; Shimla: HP; and Dehradun: UK.|Semicolons separate complex list items that already contain internal commas.
Choose the sentence punctuated with 100% accuracy (paired parenthetical dashes):|The witness—whose testimony shifted twice—was recalled.|The witness, whose testimony shifted twice—was recalled.;;The witness—whose testimony shifted twice, was recalled.;;The witness; whose testimony shifted twice; was recalled.|Paired em-dashes (or paired commas) must match symmetrically on both sides of a parenthetical clause.
Choose the sentence punctuated with 100% accuracy (title and question mark):|Have you read Kalhana's epic chronicle, Rajatarangini?|Have you read Kalhanas' epic chronicle Rajatarangini?;;Have you read Kalhana's epic chronicle, Rajatarangini.;;Have you read, Kalhana's epic chronicle: Rajatarangini?|Singular proper noun possessive ('Kalhana's') and direct question ending with '?'.
Choose the sentence punctuated with 100% accuracy (avoiding comma splice):|He prefers quiet mornings; she enjoys bustling markets.|He prefers quiet mornings, she enjoys bustling markets.;;He prefers quiet mornings: she enjoys bustling markets.;;He prefers quiet mornings—she enjoys bustling markets.|Two closely linked independent clauses without a coordinating conjunction are joined cleanly by a semicolon, avoiding a comma splice.
Choose the sentence punctuated with 100% accuracy (direct address):|Please sign on the dotted line, Officer.|Please sign on the dotted line Officer.;;Please sign, on the dotted line Officer.;;Please sign on the dotted line; Officer.|Direct address ('Officer') at the end of a sentence is preceded by a comma.
Choose the sentence punctuated with 100% accuracy (plural decade):|The 1990s witnessed rapid expansion in desktop computing.|The 1990's witnessed rapid expansion in desktop computing.;;The 1990s' witnessed rapid expansion in desktop computing.;;The 1990s witnessed, rapid expansion in desktop computing.|Plural decades ('1990s') take 's' without an apostrophe in modern editorial style.
Choose the sentence punctuated with 100% accuracy (abbreviation 'etc.' mid-sentence):|You should bring warm gloves, woollen socks, etc., for Zoji La.|You should bring warm gloves, woollen socks etc. for Zoji La.;;You should bring warm gloves; woollen socks; etc for Zoji La.;;You should bring warm gloves, woollen socks, etc... for Zoji La.|'etc.' carries a period and is set off by commas when mid-sentence.
Choose the sentence punctuated with 100% accuracy (correlative conjunctions):|Either the commander or his deputy has signed the logbook.|Either the commander, or his deputy, has signed the logbook.;;Either, the commander or his deputy has signed the logbook.;;Either the commander or his deputy; has signed the logbook.|Do not insert commas separating correlative conjunction pairs ('Either... or') around simple noun phrases.
Choose the sentence punctuated with 100% accuracy (quoted question placement):|She asked, "Did the train cross Banihal on time?"|She asked, "Did the train cross Banihal on time"?;;She asked "Did the train cross Banihal on time?".;;She asked: "Did the train cross Banihal on time".|When the quoted clause itself is a question, '?' goes inside the closing quotation marks.
`;

// ---------------- HARD TIER (150 MCQs: 30 Matching + 60 Multi-Statement M + 60 Exception E) ----------------
const ENG_HARD_MATCH_RAW = `
Idioms & Phrases|Match the following Idioms with their Exact Meanings|Cut the Gordian knot:Solve a complex problem boldly|Throw in the towel:Admit defeat and quit|Play devil's advocate:Argue the opposing view to test logic|Keep one's powder dry:Stay prepared for future action|Idiomatic mastery tests figurative precision.
Idioms & Phrases|Match the following Idioms with their Exact Meanings|Cross the Rubicon:Take an irreversible decisive step|Pyrrhic victory:A win achieved at ruinous cost|Swan song:Final performance before retirement|Achilles' heel:A fatal vulnerable weak spot|Many classical English idioms trace back to Greek and Roman history.
Idioms & Phrases|Match the following Idioms with their Exact Meanings|Bite off more than one can chew:Take on a task beyond capacity|Beat around the bush:Avoid addressing the main point|Bark up the wrong tree:Pursue a mistaken course or suspect|Burn the candle at both ends:Exhaust oneself working late and early|Figurative expressions condense vivid warnings into short phrases.
Synonyms & Antonyms|Match the following Advanced Words with their Exact Synonyms|Ephemeral:Short-lived / Fleeting|Ubiquitous:Omnipresent|Recalcitrant:Stubbornly defiant|Sagacious:Discerning & Wise|Lexical precision separates near-synonyms from true equivalents.
Synonyms & Antonyms|Match the following Advanced Words with their Exact Antonyms|Loquacious:Taciturn|Benevolent:Malevolent|Spurious:Authentic|Extravagant:Frugal|Contrastive pairing strengthens vocabulary retention.
Synonyms & Antonyms|Match the following Advanced Words with their Exact Antonyms|Ambiguous:Explicit|Intrepid:Timorous|Proliferate:Dwindle|Alleviate:Exacerbate|Exacerbate means to make a bad situation worse.
Homonyms & Homophones|Match the following Confusable Words with their Meanings|Elicit:Draw out a response|Illicit:Unlawful / Forbidden|Imminent:About to occur soon|Eminent:Distinguished & Famous|Subtle vowel changes shift word class and meaning completely.
Homonyms & Homophones|Match the following Confusable Words with their Meanings|Complacent:Smugly self-satisfied|Complaisant:Eager to please / Obliging|Disinterested:Impartial / Unbiased|Uninterested:Bored / Indifferent|Distinguishing '-ent/-ant' pairs prevents subtle formal errors.
Homonyms & Homophones|Match the following Confusable Words with their Meanings|Precedent:Prior guiding example|President:Head of state or council|Prescribe:Authoritatively recommend|Proscribe:Formally forbid or ban|Notice 'prescribe' (recommend) vs 'proscribe' (outlaw).
Prepositions|Match the following Verbs with their Required Fixed Prepositions|Acquit:of (charges)|Abide:by (rules)|Abound:in / with (resources)|Abstain:from (habits)|Fixed prepositional verbs govern formal English syntax.
Prepositions|Match the following Adjectives with their Required Fixed Prepositions|Senior:to|Blind (figurative):to (flaws)|Proficient:in (a skill)|Compatible:with|Prepositional shifts often alter literal vs figurative sense.
Prepositions|Match the following Phrasal Verbs with their Meanings|Put off:Postpone|Put out:Extinguish|Put up with:Tolerate patiently|Put across:Communicate clearly|Changing the particle transforms the verb 'put' entirely.
Clauses & Grammar|Match the following Grammatical Constructions with Examples|Noun Clause:What she decided surprised everyone|Adjective Clause:The bridge that spans Chenab is iconic|Adverb Clause of Concession:Although it snowed, traffic moved|Adverb Clause of Purpose:Walk carefully lest you fall|Clause classification depends on syntactic function inside the sentence.
Punctuation|Match the following Punctuation Marks with their Primary Functions|Semicolon (;):Joins two closely related independent clauses|Colon (:):Introduces a list, explanation or formal quote|Em-dash (—):Sets off an abrupt parenthetical break|Hyphen (-):Links compound modifiers before a noun|Accurate punctuation clarifies clause boundaries and modifier scope.
Analogies|Match the following Word Pairs with their Logical Relationships|Scalpel : Surgeon:Tool to User|Archipelago : Islands:Collective to Member|Antidote : Poison:Countermeasure to Hazard|Tepid : Boiling:Degree of Intensity|Verbal analogies test structural semantic symmetry.
`;

// Add 15 more Hard Match lines to reach 30!
const ENG_HARD_MATCH_RAW_2 = `
Idioms & Phrases|Match the following Legal/Formal Idioms with Meanings|In black and white:In clear written/printed form|By hook or by crook:By any possible means, fair or foul|At loggerheads:In sharp disagreement|Under a cloud:Under suspicion or disfavour|Formal journalism frequently employs concise idiomatic shorthand.
Idioms & Phrases|Match the following Action Idioms with Meanings|Nip in the bud:Stop a problem at its earliest stage|Face the music:Accept unpleasant consequences bravely|Let sleeping dogs lie:Avoid stirring up an old trouble|Put the cart before the horse:Reverse the proper logical order|Understanding metaphorical origin prevents literal misreading.
Synonyms & Antonyms|Match the following Academic Words with Synonyms|Pragmatic:Realistic & Practical|Meticulous:Painstakingly Careful|Clandestine:Covert & Secret|Lucid:Clear & Intelligible|Academic registers rely on Latinate precision.
Synonyms & Antonyms|Match the following Academic Words with Antonyms|Opaque:Transparent|Rigid:Pliable|Abundant:Scarce|Candid:Evasive|Antonym sets help calibrate nuance across reading passages.
Homonyms & Homophones|Match the following Confusable Pairs with Meanings|Allusion:Indirect literary reference|Illusion:Deceptive sensory appearance|Canvas:Coarse woven cloth|Canvass:Solicit votes or opinions|Double-s vs single-s distinguishes noun 'canvas' from verb 'canvass'.
Homonyms & Homophones|Match the following Confusable Pairs with Meanings|Censure:Express severe disapproval|Censor:Suppress objectionable content|Defuse:Remove tension or a fuse|Diffuse:Spread out widely|Censure vs censor frequently appears in polity and editorial prose.
Articles & Determiners|Match the following Article Rules with Examples|Zero Article before meals (general):We eat breakfast at eight|Definite 'The' before unique rivers:The Chenab flows through Ramban|Indefinite 'An' before silent-h vowel:An honourable discharge|Double comparative 'The...the':The sooner, the better|Article selection tracks specificity, sound and idiomatic convention.
Tenses & Conditionals|Match the following Conditional Types with Structures|Zero Conditional (Facts):If water freezes, it expands|First Conditional (Real Future):If she runs, she will catch it|Second Conditional (Unreal Present):If I knew, I would tell you|Third Conditional (Unreal Past):If he had left, he would have arrived|Tense pairing across 'if' and main clauses enforces temporal logic.
Pronouns & Agreement|Match the following Pronouns/Quantifiers with Agreement Rules|Each / Everyone:Takes singular verb|Many a + singular noun:Takes singular verb|A number of + plural noun:Takes plural verb|The number of + plural noun:Takes singular verb|Distinguishing 'A number of' (plural) from 'The number of' (singular) is a classic exam staple.
Punctuation|Match the following Possessive/Contraction Forms with Meanings|Its:Belonging to it (possessive)|It's:It is / It has (contraction)|Who's:Who is / Who has (contraction)|Whose:Belonging to whom (possessive)|Never add an apostrophe to possessive 'its' or 'whose'.
Clauses & Connectors|Match the following Correlative Pairs with Correct Pairings|Hardly / Scarcely:when|No sooner:than|Not only:but also|Neither:nor|Correlative pairs must remain balanced and grammatically parallel.
Analogies|Match the following Scientific/Lexical Analogies with Pairs|Odometer : Distance:Anemometer : Wind Speed|Botany : Plants:Mycology : Fungi|Prologue : Beginning:Epilogue : End|Malleable : Sheets:Ductile : Wires|Domain knowledge reinforces verbal reasoning precision.
Prepositions|Match the following Spatial/Temporal Prepositions with Contexts|Among:More than two entities|Between:Two distinct entities (or mutual pairs)|Since:Specific starting point in time|For:Measured duration of time|Spatial and temporal precision prevents ambiguity in incident reports.
Tenses & Mood|Match the following Subjunctive/Inversion Patterns with Examples|Past Subjunctive (Overdue urgency):It is time we left|Counterfactual Wish:I wish he were here|Negative Inversion:Seldom have I seen such precision|Mandative Subjunctive:The court ordered that he appear|Formal English retains distinct subjunctive structures in official prose.
Punctuation|Match the following Quotation/List Rules with Applications|Comma inside quote:Used before attribution in American/general narrative|"Wait!" shouted he:Exclamation sits inside closing quotes|Introductory adverb ('However,'):Followed by comma after semicolon|Non-essential appositive:Enclosed by commas on both sides|Consistent punctuation reflects editorial discipline.
`;

// 60 Multi-Statement M-mode English Questions ("How many of the following sentences are grammatically/contextually correct?")
const ENG_HARD_STMT_RAW = `
Articles|M|Article Usage Rules|T:An honest officer earns the respect of the whole town.|T:The higher we climbed, the colder the mountain wind grew.|F:He is pursuing a MBA degree from a university in Jammu.|'MBA' starts with vowel sound /em/ -> 'an MBA', not 'a MBA'.
Articles|M|Definite Article 'The'|T:The Jhelum and the Chenab flow through Jammu and Kashmir.|T:She plays the violin at the annual cultural festival.|F:The honesty is always rewarded in the long run.|Abstract uncountable 'honesty' used generally takes no article.
Articles|M|Geographical & Institutional Articles|T:The Netherlands and the United Kingdom signed a maritime agreement.|T:He was elected Chairman of the selection board unanimously.|F:She went to the school daily as a regular Class 9 student.|Attending school for its primary purpose takes zero article ('went to school').
Articles|M|Phonetic & Metaphorical Articles|T:It took an hour to clear the fallen boulders near Ramban.|T:Kalhana is often described as the Herodotus of Kashmir.|F:We spotted an European trekker near Sonamarg meadow.|'European' begins with consonant /j/ glide -> 'a European'.
Articles|M|Compound Nouns & Rates|T:Apples are sold by the kilogram at Sopore fruit mandi.|T:A black and white horse was grazing near the fence (one horse).|T:What a splendid achievement by the young archer!|All three sentences follow exact standard article conventions.
Tenses|M|Sequence of Tenses & Conditionals|T:Had she left ten minutes earlier, she would have caught the bus.|T:It is high time the authorities repaired the damaged culvert.|F:If it will rain tomorrow, the parade will be shifted indoors.|Simple Present ('If it rains') must be used in the 'if'-clause, not 'will rain'.
Tenses|M|Past Perfect & Continuous|T:The train had already departed before we reached Katra station.|T:He has been preparing diligently since November last year.|F:I am knowing the answer to this trigonometry problem.|Stative verbs of cognition ('know') do not normally take continuous '-ing' form.
Tenses|M|Inversion & Correlative Tenses|T:No sooner did the whistle blow than the athletes sprinted.|T:Hardly had he entered the hall when the bell rang.|F:Scarcely had the rain stopped than the sun emerged.|'Scarcely' pairs with 'when', whereas 'No sooner' pairs with 'than'.
Tenses|M|Subjunctive & Universal Facts|T:I wish I were fluent in both Dogri and Kashmiri.|T:Water boils at 100°C at standard sea-level pressure.|F:The teacher told us that the Earth revolved around the Sun.|Universal scientific truths remain in Simple Present even after a past reporting verb.
Tenses|M|Subject-Verb Agreement with Tenses|T:Ten kilometres is too far to walk in blinding snowfall.|T:Many a candidate has scored above 90 in the easy tier.|F:Neither the inspector nor the constables was informed.|With 'Neither... nor', the verb agrees with nearer plural 'constables' -> 'were'.
Clauses|M|Clause Connectors & Conditionals|T:Unless you carry valid ID, you will not enter the exam hall.|T:Walk slowly lest you should slip on the frozen steps.|F:Walk carefully lest you should not fall into the trench.|'Lest' is already negative and must never be followed by 'not'.
Clauses|M|Relative & Noun Clauses|T:The rumour that the bridge had collapsed proved completely false.|T:However fast he ran, he could not overtake the express.|F:Wait at the gate unless the senior officer returns.|Time boundaries require 'until', not conditional 'unless'.
Clauses|M|Defining vs Non-Defining Clauses|T:My eldest sister, who teaches in Udhampur, won a state award.|T:This is the exact spot where the ancient coin hoard surfaced.|F:The book, that I borrowed yesterday, contains 300 pages.|Non-defining relative clauses enclosed in commas require 'which', never 'that'.
Clauses|M|Result & Purpose Clauses|T:The fog was so thick that drivers could barely see five metres.|T:He took detailed notes so that he might revise later.|T:Whatever verdict the panel delivers will be respected.|All three clauses are grammatically exact.
Clauses|M|Concession & Comparison|T:Although the ascent was steep, every recruit finished on time.|T:No other lake in India is as large in freshwater area as Wular.|F:Despite of heavy snowfall, the BRO cleared Zoji La rapidly.|'Despite' never takes 'of' ('In spite of' or 'Despite' alone).
Pronouns|M|Case & Reflexive Pronouns|T:Between you and me, the analytical tier requires calm focus.|T:He availed himself of every library resource available.|F:Let you and I review the OMR sheet together.|After 'Let', objective 'me' is required, not 'I'.
Pronouns|M|Relative Pronouns & Antecedents|T:This is the best essay that has been submitted this term.|T:The officer to whom you spoke handles cyber forensics.|F:All which glitters is not genuine gold.|After 'All', standard grammar uses 'that', not 'which'.
Pronouns|M|Agreement & Demonstratives|T:The climate of Gulmarg is far cooler than that of Samba.|T:The two brothers helped each other lift the heavy crate.|F:One must always keep his promise regardless of cost.|Indefinite pronoun 'One' requires consistent 'one's', not 'his'.
Pronouns|M|Distributive & Indefinite Pronouns|T:Each of the recruits carried his or her own compass.|T:None of the digital evidence was corrupted during transfer.|F:Every one of the five players forgot their jersey.|Singular 'Every one' requires singular 'his or her', not plural 'their'.
Pronouns|M|Possessives & Interrogatives|T:The dog injured its paw while crossing the rocky stream.|T:Which of these two tunnels is longer?|F:Myself Rohit Verma from Kathua district.|Reflexive pronouns cannot act alone as a sentence subject ('I am Rohit Verma').
Prepositions|M|Fixed Collocations|T:He is senior to every other officer in this battalion.|T:The accused was acquitted of all charges by the court.|F:The new syllabus comprises of five distinct sections.|'Comprise' means 'consist of' and takes NO 'of' in active voice.
Prepositions|M|Transport, Materials & Actions|T:We must abide by the instructions printed on the admit card.|T:Cheese is made from milk through bacterial fermentation.|F:She could not cope up with the sudden workload.|Standard English uses 'cope with', never 'cope up with'.
Prepositions|M|Physical vs Abstract Collocations|T:He is blind to the logical contradiction in his own statement.|T:The patrol divided the rations among the five outposts.|F:The principal congratulated the winner for her triumph.|'Congratulate' takes 'on' ('congratulated her on her triumph').
Prepositions|M|Motion, Time & Comparison|T:She prefers reading history books to watching television.|T:He has been stationed in Baramulla since January 2022.|F:Please discuss about the new duty roster after lunch.|Transitive 'discuss' takes a direct object without 'about'.
Prepositions|M|Verb + Preposition Traps|T:The suspect entered the room without knocking.|T:The inspector was annoyed at the delay in filing the report.|F:We are awaiting for the final answer key from the board.|'Await' already means 'wait for'; never pair 'await' with 'for'.
Homonyms & Homophones|M|Contextual Word Precision|T:The magistrate tried to elicit a clear timeline from the witness.|T:An impartial judge must remain completely disinterested.|F:She bought her new fountain pens from a stationary shop.|Writing supplies are 'stationery' (-ery); 'stationary' means motionless.
Homonyms & Homophones|M|Legal & Formal Pairs|T:The Supreme Court cited a binding 1994 constitutional precedent.|T:Inclement weather delayed the rescue helicopter by three hours.|F:Good leaders never compromise on moral principals.|Moral rules are 'principles'; 'principals' are school heads or sums.
Homonyms & Homophones|M|Action & Effect Confusables|T:The revised guideline will take effect from Monday morning.|T:Careful planning helped obviate major traffic bottlenecks.|F:Excessive noise will badly effect your concentration.|Verb required here is 'affect', not noun 'effect'.
Homonyms & Homophones|M|Sound-alike Traps|T:The mountaineers reached the summit peak before noon.|T:He showed tremendous mettle during the endurance test.|F:The judge decided to differ the hearing until next week.|To postpone is 'defer'; 'differ' means to disagree.
Homonyms & Homophones|M|Meaning Distinction|T:The suspect tried to evade arrest by abandoning the car.|T:Her ingenuous smile betrayed zero cunning or deceit.|F:The committee proscribed antibiotics to cure the infection.|Doctors 'prescribe' medicine; 'proscribe' means to outlaw or ban.
Synonyms & Antonyms|M|Contextual Vocabulary Accuracy|T:Choosing a pragmatic route saved both fuel and precious hours.|T:Online rumours are often ephemeral, fading within days.|F:Her meticulous handwriting was full of sloppy ink smudges.|Meticulous means extremely careful and neat, contradicting 'sloppy smudges'.
Synonyms & Antonyms|M|Contrastive Lexical Fit|T:A taciturn witness rarely volunteers unnecessary details.|T:Spurious medicines pose grave danger to public health.|F:His benevolent act was aimed at harming innocent neighbours.|Benevolent means kindly and charitable, never aiming to harm.
Synonyms & Antonyms|M|Precision in Register|T:Mitigating flood risk requires clearing blocked wetlands.|T:Explicit instructions leave zero room for confusion.|F:The frugal commander wasted lakhs on lavish golden banquets.|Frugal means economical/thrifty, contradicting wasteful extravagance.
Synonyms & Antonyms|M|Academic & Literary Nuance|T:Clandestine meetings were held in secret underground cellars.|T:Timid recruits hesitated before crossing the rope bridge.|F:Ambiguous guidelines made every step crystal clear and exact.|Ambiguous means vague and open to multiple interpretations.
Synonyms & Antonyms|M|Dynamic Verb Precision|T:Smartphones have become ubiquitous across rural and urban India.|T:Water reserves began to dwindle during the prolonged dry spell.|F:To exacerbate the pain, the medic applied a soothing cold balm.|Exacerbate means to worsen, contradicting a soothing balm.
Idioms & Phrases|M|Idiomatic Context Fit|T:Facing budget limits, we must cut our coat according to our cloth.|T:The tireless detective left no stone unturned to find the clue.|F:Since the exam was a piece of cake, almost everyone failed badly.|'Piece of cake' means effortless, contradicting mass failure.
Idioms & Phrases|M|Classical & Formal Idioms|T:Signing the accord meant crossing the Rubicon with no turning back.|T:A costly win that ruins the victor is called a Pyrrhic victory.|F:He threw in the towel when he proudly won first prize.|'Throw in the towel' means admitting defeat and quitting.
Idioms & Phrases|M|Figurative Accuracy|T:By reporting the error early, the clerk nipped the trouble in the bud.|T:He played devil's advocate to expose weak assumptions in our plan.|F:Because she worked steadily every day, she studied by fits and starts.|'By fits and starts' means irregularly, contradicting steady daily study.
Idioms & Phrases|M|Everyday Idioms|T:Take unverified social media posts with a pinch of salt.|T:The outdated machine proved a white elephant costing huge repairs.|F:He burned the midnight oil by sleeping peacefully at 8 PM.|'Burn the midnight oil' means working/studying late into the night.
Idioms & Phrases|M|Conversational Precision|T:Her diplomatic joke broke the ice at the tense summit.|T:The suspect's forged alibi simply did not hold water in court.|F:Keep dangerous temptations close rather than at arm's length.|'At arm's length' means maintaining safe distance.
Punctuation|M|Semicolons, Colons & Dashes|T:The storm intensified; therefore, all ferries were docked.|T:Three qualities matter most: integrity, stamina, and clarity.|F:The report was thorough, however, two tables were blurred.|Comma splice before 'however'; requires a semicolon before 'however'.
Punctuation|M|Apostrophes & Hyphens|T:The officers' mess was freshly painted before inspection.|T:She owns a well-preserved 19th-century manuscript.|F:The dog hurt it's front paw on a sharp stone.|Possessive pronoun is 'its', not contraction 'it's'.
Punctuation|M|Quotations & Interjections|T:"Stop!" ordered the guard, "Identify yourself."|T:She asked whether the patrol had crossed Pir Ki Gali.|F:She asked whether the patrol had crossed Pir Ki Gali?|Indirect reported questions take a period, not a question mark.
Punctuation|M|Complex Series & Appositives|T:We surveyed Leh, Ladakh; Doda, J&K; and Shimla, HP.|T:Kalhana, Kashmir's great 12th-century chronicler, wrote in Sanskrit.|F:The children's' park near Dal Lake reopened on Sunday.|Correct possessive of irregular plural 'children' is 'children's', not 'children's''.
Punctuation|M|Possessive & Decade Style|T:My brother-in-law's bicycle is parked near the gate.|T:The 1990s saw rapid expansion of mobile telephony.|F:Its' true that who's jacket this is remains unknown.|Requires 'It's true that whose jacket...'.
`;

// Add 15 more Hard M-mode English lines to hit 60!
const ENG_HARD_STMT_EXTRA = `
Articles|M|Zero Article & Idiomatic Expressions|T:He travelled from Jammu to Udhampur by train.|T:At dawn, the sentry walked on foot along the perimeter.|F:We waited for the lunch at 1 PM in the cafeteria.|Regular meal names used generally take no article ('for lunch').
Tenses|M|Future & Habitual Contrast|T:Once the tunnel opens next month, travel time will drop sharply.|T:By December, she will have served twenty years in the department.|F:He is believing every rumour circulating online today.|Stative verb 'believe' takes Simple Present ('believes').
Clauses|M|Parallelism & Ellipsis|T:Not only did he top the physical test, but he also scored 92 in theory.|T:Either the clerk or the superintendent has misplaced the file.|F:Neither she wrote the memo nor she signed the register.|Correlative 'Neither' must precede parallel verbs/nouns ('She neither wrote... nor signed...').
Pronouns|M|Quantifiers & Collective Nouns|T:The committee has submitted its unanimous report to the Chief Secretary.|T:A large number of candidates were waiting outside the gate.|F:The number of applicants have doubled this year.|'The number of + plural noun' takes a singular verb ('has doubled').
Prepositions|M|Idiomatic Prepositional Verbs|T:The inquiry officer insisted on examining the original ledger.|T:Do not tamper with the sealed OMR packets.|F:He ordered for three cups of Kashmiri kahwa.|Transitive 'order' takes direct object without 'for' ('ordered three cups').
Homonyms & Homophones|M|Official & Academic Usage|T:The council passed a resolution to censure the negligent contractor.|T:The team worked calmly to defuse the heated argument.|F:She tried to canvas votes without checking the voter roll.|Verb meaning to solicit votes is 'canvass' (double s).
Synonyms & Antonyms|M|Nuance in Context|T:A lucid explanation resolved every doubt in two minutes.|T:Prolonged drought exacerbated water scarcity across Kandi villages.|F:His candid confession hid the real motive completely.|Candid means completely frank and honest, not hiding motives.
Idioms & Phrases|M|Workplace & Legal Idioms|T:Please put your complaint in black and white so we can log it.|T:The witness was forced to face the music after lying under oath.|F:He let sleeping dogs lie by reopening a settled bitter dispute.|'Let sleeping dogs lie' means leaving old conflicts undisturbed.
Analogies|M|Structural Verbal Reasoning|T:'Odometer : Distance' shares the same logic as 'Anemometer : Wind Speed'.|T:'Botany : Plants' shares the same logic as 'Ornithology : Birds'.|F:'Prologue : Novel' shares the same logic as 'Epilogue : Opening'.|Epilogue is the closing section, opposite of Prologue.
Punctuation|M|Comma & Quotation Mechanics|T:"Where is the logbook?" asked the Sub-Inspector.|T:Wait—did you lock the strongroom door?|F:The recruits carried, whistles, torches, and first-aid kits.|Never place a comma between a transitive verb ('carried') and its direct objects.
Tenses|M|Conditional Inversion & Subjunctive|T:Were I in command, I would double the night pickets.|T:The magistrate ordered that the witness appear in person.|F:If I was a bird, I would fly across Pir Panjal.|Counterfactual conditional uses subjunctive 'were' ('If I were a bird').
Prepositions|M|Distinction in Meaning|T:He died of pneumonia, whereas his grandfather died from overwork.|T:She lives at Sector 4 in Trikuta Nagar, Jammu.|F:The thief jumped in the swollen canal to escape.|Motion into an enclosed space takes 'into', not static 'in'.
Clauses|M|Adverbial Clauses of Comparison & Time|T:She writes as legibly as any senior clerk in the office.|T:As soon as the siren sounded, traffic halted immediately.|F:No sooner the siren sounded than traffic halted.|Negative adverb 'No sooner' at sentence start triggers inversion ('No sooner did the siren sound than...').
Pronouns|M|Compound & Possessive Pronouns|T:Every officer and every constable did his or her duty bravely.|T:Whose signature appears at the bottom of the warrant?|F:Between you and I, the weather looks too stormy for trekking.|Preposition 'Between' requires objective 'me'.
Homonyms & Homophones|M|Subtle Semantic Pairs|T:The poem contained a subtle allusion to Kalhana's chronicle.|T:A desert mirage is an optical illusion caused by refraction.|F:The harsh judge showed great complement to the nervous witness.|Meaningful praise is 'compliment' (-i-); 'complement' (-e-) means completion.
`;

// 60 Hard E-mode English Questions ("Which sentence is grammatically/contextually INCORRECT?")
const ENG_HARD_EXC_RAW = `
Articles|E|Article Usage|T:An FIR was registered promptly at the nearest police post.|T:The Chenab flows beneath the world's highest railway arch bridge.|T:She bought a one-way ticket from Jammu to Katra.|F:He is an university graduate specialising in cyber forensics.|
Articles|E|Definite Article Rules|T:The higher the mountain pass, the thinner the atmospheric oxygen.|T:The Himalayas protect the Kashmir Valley from freezing northern winds.|T:Copper is a useful conductor in electrical wiring.|F:The wisdom is better than inherited gold.|
Articles|E|Institutional & Language Articles|T:He speaks Dogri at home and reads the English newspaper daily.|T:The United States and India jointly developed the NISAR satellite.|T:She went to the prison to interview the superintendent.|F:He was appointed the Chairman of the inquiry panel.|
Tenses|E|Verb Tense & Sequence|T:By next March, the cadets will have completed six months of drill.|T:Had the patrol checked the culvert, the accident would not have occurred.|T:Ten thousand rupees is a fair price for that vintage carpet.|F:She is working in this department since April 2019.|
Tenses|E|Conditional & Subjunctive Tenses|T:If I were the commander, I would reinforce the northern post.|T:It is high time the municipality repaired the broken streetlights.|T:Hardly had the whistle blown when the race commenced.|F:No sooner had he reached the gate when the siren rang.|
Tenses|E|Subject-Verb Concord|T:Neither the captain nor his soldiers were aware of the ambush.|T:The commander, accompanied by three scouts, is inspecting the bridge.|T:Many a recruit has qualified on the very first attempt.|F:Each of the fifty applicants have submitted original documents.|
Clauses|E|Subordinate Clauses|T:Unless you present a valid admit card, entry will be denied.|T:Walk steadily lest you should slip on the black ice.|T:Although the ascent was exhausting, nobody dropped out.|F:Wait at this checkpoint unless the escort vehicle arrives.|
Clauses|E|Relative Clauses|T:The news that the highway had reopened cheered stranded travellers.|T:My cousin, who lives in Bhaderwah, cultivates lavender.|T:This is the finest leather saddle that I have ever seen.|F:The man and his horse which crossed the river were cheered.|
Clauses|E|Correlative & Concession Clauses|T:However hard he tried, the jammed bolt refused to budge.|T:So dense was the fog that drivers switched on hazard lights.|T:Not only did she score top marks, but she also led the parade.|F:Despite of torrential rain, the convoy reached Srinagar safely.|
Pronouns|E|Pronoun Case & Agreement|T:Between you and me, the medium tier tests subtle grammar.|T:The climate of Pahalgam is cooler than that of Akhnoor.|T:One should always honour one's solemn oath of duty.|F:Everyone in the platoon forgot to polish their boots.|
Pronouns|E|Reflexive & Reciprocal Pronouns|T:The recruits helped one another carry the heavy sandbags.|T:She absented herself from the drill with prior permission.|T:The two brothers congratulated each other on qualifying.|F:Myself Inspector Tariq reporting from Baramulla headquarters.|
Pronouns|E|Relative & Interrogative Pronouns|T:To whom did you hand over the sealed OMR bundle?|T:Whose umbrella was left behind near the guardroom?|T:All that he told the magistrate proved verifiable.|F:Whom do you think deserves the gallantry medal?|
Prepositions|E|Fixed Prepositions|T:He is junior to me by two years in the Armed Police.|T:The accused was finally acquitted of all charges.|T:We must abide by the standing orders issued yesterday.|F:The official syllabus comprises of five compulsory sections.|
Prepositions|E|Verb-Preposition Traps|T:The detective insisted on inspecting the locked safe.|T:Please explain the new procedure to the newly joined clerks.|T:She prefers fresh kahwa to sweet aerated beverages.|F:We discussed about the security arrangements for two hours.|
Prepositions|E|Idiomatic Prepositions|T:She has a natural aptitude for mathematical reasoning.|T:He is blind to the glaring contradictions in his testimony.|T:The team coped admirably with the sudden snowfall.|F:We are eagerly awaiting for the official merit notification.|
Homonyms & Homophones|E|Confusable Word Pairs|T:The judge remained completely disinterested throughout the trial.|T:Police swiftly seized the illicit consignment at the checkpoint.|T:The new traffic rule will take effect from tomorrow morning.|F:Please purchase thirty answer booklets from the stationary vendor.|
Homonyms & Homophones|E|Lexical Accuracy|T:He showed extraordinary mettle while rescuing stranded hikers.|T:The lawyer cited a landmark 1973 Supreme Court precedent.|T:Inclement weather forced cancellation of the morning sortie.|F:He decided to differ the meeting until next Tuesday.|
Homonyms & Homophones|E|Precision in Meaning|T:Careful planning helped obviate delays at the toll plaza.|T:The suspect tried to evade capture by switching vehicles.|T:The doctor prescribed complete rest for three days.|F:Excessive screen glare can seriously effect your eyesight.|
Synonyms & Antonyms|E|Word Choice Consistency|T:A pragmatic officer chooses workable solutions over empty theory.|T:Online trends are often ephemeral, vanishing within weeks.|T:His lucid explanation cleared every candidate's confusion.|F:His taciturn nature made him chatter non-stop for three hours.|
Synonyms & Antonyms|E|Antonym/Synonym Consistency|T:Meticulous auditors verify every single voucher twice.|T:Spurious currency notes were detected by the bank scanner.|T:Ambiguous orders often cause confusion during emergencies.|F:The frugal commander squandered millions on golden banquets.|
Idioms & Phrases|E|Idiomatic Usage|T:The investigator left no stone unturned in tracing the missing file.|T:You should take unverified rumours with a pinch of salt.|T:Please submit your statement in black and white.|F:Because the drill was a piece of cake, nobody could finish it.|
Idioms & Phrases|E|Figurative Expressions|T:A Pyrrhic victory leaves the winner nearly ruined.|T:By arresting the ring-leader early, police nipped the racket in the bud.|T:His fabricated alibi simply did not hold water.|F:He burned the midnight oil by going to bed at 7:00 PM.|
Punctuation|E|Semicolons, Colons & Commas|T:The road was icy; however, the snow-chain convoy crossed safely.|T:Bring four items: an ID card, two photos, a pen, and the admit slip.|T:We visited Samba, J&K; Una, HP; and Ambala, Haryana.|F:The file was complete, however, the signature was missing.|
Punctuation|E|Apostrophes & Hyphens|T:The children's library in Srinagar opens at 9:00 AM.|T:He lives in a well-maintained bungalow near Gandhi Nagar.|T:My sister-in-law's posting order arrived today.|F:The cat licked it's bruised paw beside the hearth.|
Punctuation|E|Quotations & Questions|T:"Halt!" commanded the sentry, "Show your pass."|T:She asked whether the Chenab bridge trial succeeded.|T:What a serene sunrise over Manasbal Lake!|F:The inspector asked why the gate had been left unlocked?|
Articles|E|Subtle Article Rules|T:More than one constable received a bravery medal.|T:Both the driver and the conductor were questioned.|T:A little patience goes a long way in analytical exams.|F:He caught the pneumonia after trekking in wet boots.|
Tenses|E|Complex Tense Rules|T:Suppose you lost your compass in fog; how would you navigate?|T:Since joining in 2021, she has earned two commendations.|T:The crew were divided in their opinions about the detour.|F:By next Monday, the team will finished the audit.|
Clauses|E|Subtle Clause Errors|T:That he remained calm under pressure impressed the board.|T:He walked quickly in order that he might catch the shuttle.|T:In case it snows tonight, keep snow chains ready.|F:He behaved as though he knows everything about the case.|
Pronouns|E|Pronoun Traps|T:The streets of New Delhi are wider than those of Old Delhi.|T:She is one of those recruits who never shirk their duty.|T:Either of the two solutions is acceptable.|F:Between he and she, nobody revealed the confidential password.|
Prepositions|E|Preposition Traps|T:The table was made of seasoned Kashmir walnut wood.|T:Paper is made from wood pulp through chemical processing.|T:He parted from his family at Jammu railway station.|F:She entered into the examination hall silently at 9:45 AM.|
`;

// Wait: count ENG_HARD_EXC_RAW -> 30 lines! Let's add 30 more Hard E-mode English lines to reach 60!
const ENG_HARD_EXC_EXTRA = `
Articles|E|Zero Article & Specific Nouns|T:The gold mined in ancient Nubia was renowned for purity.|T:He travelled to Delhi by air for the national seminar.|T:An MLA from the constituency attended the inauguration.|F:The iron is stronger than pure aluminium in bridge girders.|
Articles|E|Countable vs Uncountable Articles|T:She offered me a piece of sound advice before the interview.|T:The French language shares vocabulary with Latin.|T:Little hope remained after three days of blizzard.|F:He gave me an useful advice about solving syllogisms.|
Tenses|E|Past & Present Perfect Contrast|T:She visited Ladakh in 2022 and returned with rare photographs.|T:Have you ever trekked up to Gangabal Lake?|T:The bell had already rung when we entered the auditorium.|F:I have seen that classic film last Sunday evening.|
Tenses|E|Future & Stative Verbs|T:The committee meets tomorrow morning to finalise the roster.|T:This mountain spring tastes refreshingly cold.|T:When you arrive at Baramulla, call the duty desk.|F:I am understanding every word of your explanation now.|
Clauses|E|Conjunction & Clause Balance|T:Scarcely had the convoy crossed Banihal when sleet began.|T:He worked hard so that his family might live comfortably.|T:Neither the clerk nor the peon knew the safe code.|F:Though he is wealthy yet he leads a simple life.|
Clauses|E|Noun & Adjective Clauses|T:What you say carries great weight with the inquiry panel.|T:The house in which Kalhana lived is lost to history.|T:You may sit wherever you find an empty bench.|F:The reason why he resigned was because he fell ill.|
Pronouns|E|Possessive & Objective Cases|T:Do you mind my opening the window for fresh air?|T:Everybody must submit his or her declaration before Friday.|T:Who broke the glass pane near the porch?|F:Me and my friend went to inspect the floodgate.|
Pronouns|E|Relative & Reflexive Usage|T:She is the only candidate who scored full marks in Computers.|T:He prides himself on never missing morning roll call.|T:Those who work consistently earn steady rewards.|F:The laptop which I bought it yesterday works smoothly.|
Prepositions|E|Collocations with Nouns & Verbs|T:There is no exception to this disciplinary rule.|T:He has full confidence in his unit's readiness.|T:The officer was charged with dereliction of duty.|F:He prevented the stranger to enter the restricted yard.|
Prepositions|E|Time & Agent Prepositions|T:The letter was signed by the Superintendent with a blue pen.|T:They have lived in Kishtwar for over two decades.|T:Divide this task between Riya and Aman.|F:The meeting will begin from 10:00 AM sharp tomorrow.|
Homonyms & Homophones|E|Vocabulary Precision|T:The committee gave its assent to the revised safety protocol.|T:Steep ascent up the ridge tested every recruit's lungs.|T:She remained complaisant and eager to assist newcomers.|F:The chef served warm apple pie for desert after dinner.|
Homonyms & Homophones|E|Spelling & Sense Traps|T:The soldier kept his rifle beside the wooden cot.|T:Besides Hindi and Urdu, she speaks fluent Dogri.|T:The council voted unanimously to approve the budget.|F:He offered wise council to the young probationer.|
Synonyms & Antonyms|E|Lexical Consistency|T:An intrepid mountaineer thrives on challenging ridges.|T:The authentic manuscript bore the monarch's genuine seal.|T:Verbose speeches often bore impatient audiences.|F:His laconic speech dragged on redundantly for four unbroken hours.|
Synonyms & Antonyms|E|Antonym/Synonym Context|T:Generous donors funded winter blankets for flood victims.|T:A rigid metal rod refuses to bend under light force.|T:The tranquil dawn calmed everyone's anxious nerves.|F:Her recalcitrant attitude made her obey every rule meekly.|
Idioms & Phrases|E|Idiom Context Traps|T:The veteran officer smelled a rat when dates did not match.|T:Waiting for rare snowfall in June happens once in a blue moon.|T:Clearing the toughest tier was a real feather in her cap.|F:Throwing down the gauntlet means surrendering peacefully without a fight.|
Idioms & Phrases|E|Figurative Logic|T:His promotion came as a blessing in disguise after a transfer.|T:Do not put the cart before the horse by buying frames before lenses.|T:The team worked tirelessly and called it a day at dusk.|F:Keeping a rival at arm's length means hugging them like a close sibling.|
Punctuation|E|Semicolon & Colon Errors|T:The evidence was scarce; consequently, the case closed.|T:Remember the golden rule: verify before you trust.|T:She read three classics: Godaan, Anandamath, and Gora.|F:My favourite subjects are: History, Polity, and Geography.|
Punctuation|E|Comma & Apostrophe Errors|T:Yes, the biometric attendance machine is working properly.|T:The soldiers' rifles were stacked neatly in the armoury.|T:Dr. Rao, our chief instructor, arrives at noon.|F:The 1980's produced classic personal computers.|
Punctuation|E|Hyphen & Question Rules|T:She delivered a well-researched briefing on cyber hygiene.|T:Wait—have you checked the backup battery voltage?|T:He is a twenty-two-year-old constable from Samba.|F:The officer asked me where was I posted last winter?|
Articles|E|Determiners & Articles|T:A few dedicated hours daily beat cramming at midnight.|T:The Ganga and the Yamuna meet at Prayagraj.|T:He plays cricket every Sunday morning.|F:She plays the chess with remarkable concentration.|
Tenses|E|Time Clauses & Conditionals|T:Unless the rain stops, the road remains slippery.|T:She had barely finished speaking when the alarm rang.|T:He told me that he had submitted the form earlier.|F:If he would have studied harder, he would have passed.|
Clauses|E|Redundancy & Clause Structure|T:Return the borrowed ledger where you found it.|T:Although the climb was brutal, nobody complained.|T:She speaks more clearly than her brother does.|F:Suppose if the train arrives late, what will we do?|
Pronouns|E|Relative & Distributive Traps|T:Neither of the two reports contains any factual error.|T:It is she who drafted the disaster response plan.|T:Whichever path you pick, carry a flashlight.|F:One of my friend lives near Shalimar Bagh.|
Prepositions|E|Adjective & Verb Prepositions|T:He is grateful to his mentor for steady guidance.|T:This pass is accessible only to authorised vehicles.|T:The bridge collapsed under the weight of mudslides.|F:She is married with an army engineer stationed in Leh.|
Homonyms & Homophones|E|Semantic Accuracy|T:The witness gave an oral statement recorded on audio.|T:Aural hygiene prevents long-term hearing loss.|T:The chemist weighed the powder on a sensitive scale.|F:Please insure that all gates are locked before 9 PM.|
Synonyms & Antonyms|E|Academic Precision|T:Ubiquitous CCTV cameras deterred petty theft in the market.|T:Proliferating fake portals confuse gullible applicants.|T:Dwindling water levels worried orchard owners.|F:The transparent glass wall completely blocked all daylight.|
Idioms & Phrases|E|Formal Idioms|T:He paid through the nose for last-minute winter airfare.|T:Do not cross your bridges before you come to them.|T:The rival team stole our thunder by announcing first.|F:Being on cloud nine means weeping in deep despair.|
Punctuation|E|Direct & Indirect Speech|T:"Always double-check your OMR bubbles," advised the mentor.|T:The mentor advised us to double-check our OMR bubbles.|T:Alas! The historic wooden bridge was damaged by floods.|F:"Always double-check your OMR bubbles", advised the mentor.|
Articles|E|Rare Article Cases|T:He was struck on the shoulder by a stray stone.|T:The rich are not always happier than the poor.|T:An SOS signal was beamed from the stranded trekker.|F:The Mount Everest stands on the Nepal-Tibet border.|
Tenses|E|Subtle Agreement|T:Bread and butter is his usual quick breakfast before duty.|T:Slow and steady wins the race.|T:The poet and philosopher has arrived for the lecture.|F:Neither of the two instruction manuals were available in the control room.|
`;

export function buildEngBank(): {
  easy: RawQuestionDraft[];
  medium: RawQuestionDraft[];
  hard: RawQuestionDraft[];
} {
  const easyPools = [
    parseEngRows('Articles', 'Direct', '', ENG_EASY_ARTICLES, 110001),
    parseEngRows('Tenses', 'Direct', '', ENG_EASY_TENSES, 111001),
    parseEngRows('Clauses', 'Direct', '', ENG_EASY_CLAUSES, 112001),
    parseEngRows('Pronouns', 'Direct', '', ENG_EASY_PRONOUNS, 113001),
    parseEngRows('Prepositions', 'Direct', '', ENG_EASY_PREPOSITIONS, 114001),
    parseEngRows('Homonyms & Homophones', 'Direct', '', ENG_EASY_HOMOPHONES, 115001),
    parseEngRows('Synonyms & Antonyms', 'Direct', '', ENG_EASY_SYN_ANT, 116001),
    parseEngRows('Idioms & Phrases', 'Direct', '', ENG_EASY_IDIOMS, 117001),
    parseEngRows('Analogies', 'Direct', '', ENG_EASY_ANALOGIES, 118001),
    parseEngRows('Punctuation', 'Direct', '', ENG_EASY_PUNCTUATION, 119001),
  ];

  // Interleave across the 10 tests so EVERY Easy test gets a balanced 15-question spread!
  const easy: RawQuestionDraft[] = [];
  for (let t = 0; t < 10; t++) {
    // 15 slots per test: 1 from each of the 10 pools + 5 rotating second items (t%2==0 gets first 5 extras, t%2==1 gets next 5)
    for (let p = 0; p < 10; p++) easy.push(easyPools[p][t]);
    const startP = (t % 2) * 5;
    for (let k = 0; k < 5; k++) easy.push(easyPools[startP + k][10 + Math.floor(t / 2)]);
  }

  const medPools = [
    parseEngRows('Articles', 'Direct', '', ENG_MED_ARTICLES, 120001),
    parseEngRows('Tenses', 'Direct', '', ENG_MED_TENSES, 121001),
    parseEngRows('Clauses', 'Direct', '', ENG_MED_CLAUSES, 122001),
    parseEngRows('Pronouns', 'Direct', '', ENG_MED_PRONOUNS, 123001),
    parseEngRows('Prepositions', 'Direct', '', ENG_MED_PREPOSITIONS, 124001),
    parseEngRows('Homonyms & Homophones', 'Direct', '', ENG_MED_HOMOPHONES, 125001),
    parseEngRows('Synonyms & Antonyms', 'Direct', '', ENG_MED_SYN_ANT, 126001),
    parseEngRows('Idioms & Phrases', 'Direct', '', ENG_MED_IDIOMS, 127001),
    parseEngRows('Analogies', 'Direct', '', ENG_MED_ANALOGIES, 128001),
    parseEngRows('Punctuation', 'Direct', '', ENG_MED_PUNCTUATION, 129001),
  ];
  const medium: RawQuestionDraft[] = [];
  for (let t = 0; t < 10; t++) {
    for (let p = 0; p < 10; p++) medium.push(medPools[p][t]);
    const startP = (t % 2) * 5;
    for (let k = 0; k < 5; k++) medium.push(medPools[startP + k][10 + Math.floor(t / 2)]);
  }

  const hardMatch = parseMatchBlock(
    'eng',
    [ENG_HARD_MATCH_RAW, ENG_HARD_MATCH_RAW_2].join('\n'),
    130001
  );
  const hardStmt = parseBundleBlock(
    'eng',
    [ENG_HARD_STMT_RAW, ENG_HARD_STMT_EXTRA].join('\n'),
    140001
  );
  const hardExc = parseBundleBlock(
    'eng',
    [ENG_HARD_EXC_RAW, ENG_HARD_EXC_EXTRA].join('\n'),
    150001
  );

  // Per Hard test (15 MCQs): 3 Matching + 6 Multi-Statement + 6 Exception = 15!
  const hard: RawQuestionDraft[] = [];
  for (let t = 0; t < 10; t++) {
    hard.push(...hardMatch.slice(t * 3, t * 3 + 3));
    hard.push(...hardStmt.slice(t * 6, t * 6 + 6));
    hard.push(...hardExc.slice(t * 6, t * 6 + 6));
  }

  return { easy, medium, hard };
}
