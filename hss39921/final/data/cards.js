// HSS39921 final cards (jazz-11 ~ jazz-20). Criteria: exam-prep/question-criteria.md
//   N(cat, lec, "Answer|alias", ...clueLines)      name it from the description
//   F(cat, lec, "Title", "text", extra)            fill the blanks
//     {{answer|alias}}            blank
//     {{~answer}}                 order-free with the other ~ blanks of the same card
//     {{answer::wrong1;wrong2}}   blank with choices (used when the sentence alone does not show what is asked)
const CARDS=(function(){ // wrapped so the helper names do not clash with the app
const CARDS=[];
const N=(cat,lec,answer,...lines)=>CARDS.push({type:"name",cat,lec,answer,lines});
const F=(cat,lec,title,text,extra)=>CARDS.push({type:"fill",cat,lec,title,text,extra});

/* ===================== Lecture 11 — Thelonious Monk ===================== */
N("people",11,"Thelonious Monk|Monk","Pianist and composer with unorthodox, angular melodies","Revolutionary use of dissonance and note clusters","Silence is an active part of the musical statement");
N("people",11,"Thelonious Monk|Monk","Comping that sets up spaces framed by resounding punches","Often stopped comping, leaving the soloist with only bass and drums","Percussive touch; notes left ringing");
N("people",11,"Thelonious Monk|Monk","Composed the jazz standards “Straight, No Chaser”, “Well, You Needn't” and “Round Midnight”");
F("people",11,"Thelonious Monk — melody","• Chord progressions severely challenged improvisers\n• Melodies were {{unorthodox::conventional;simple;borrowed}}, {{angular::smooth;stepwise;flowing}} and sometimes disjointed");
F("people",11,"Thelonious Monk — melody","• Melodies are angular, memorable, sometimes {{disjointed::symmetrical;flowing;stepwise}}\n• Phrasing is {{unusual::symmetrical;predictable;conventional}}");
F("people",11,"Thelonious Monk — composition","• Compositions have a logic and {{symmetry::swing;volume;speed}} all their own\n• So concise that they cannot withstand {{tampering::rehearsal;recording;dancing}}");
F("tech",11,"Thelonious Monk — rhythmic placement","• Expert at placing {{accents|accent}} in {{irregular::regular;predictable;downbeat}} order");
F("tech",11,"Thelonious Monk — harmony","• Revolutionary use of {{dissonance}}\n• Tension from seconds, {{tritones|tritone}}, chromatic notes and unexpected voicings");
F("tech",11,"Thelonious Monk — harmony","• Tension from {{~seconds|2nds}}, tritones, {{~chromatic|chromaticism}} notes and unexpected chord voicings");
F("tech",11,"Thelonious Monk — harmony","• Uses unexpected chord {{voicings|voicing::tempos;meters;fingerings}}\n• Harmony brings unexpected {{resolutions|resolution}}");
F("tech",11,"Thelonious Monk — dissonance","• Dissonance does not have to {{resolve|be resolved}} immediately; it is part of the music's character");
F("tech",11,"Thelonious Monk — rhythm","• Melodies often begin in {{unexpected::predictable;identical;soft}} places\n• Accents {{interrupt::follow;reinforce;double}} the regular pulse");
F("tech",11,"Thelonious Monk — rhythm","• A simple motif sounds surprising through rhythmic {{displacement}}, silence and {{repetition}}");
F("tech",11,"Thelonious Monk — improvisation","• Develops short {{motifs|motif}} rather than only long streams of notes\n• Uses {{silence|space}} as an active part of the statement");
F("tech",11,"Thelonious Monk — piano","• Sparse phrases, pauses and {{abrupt::gentle;delayed;slurred}} attacks\n• Uses note {{clusters|cluster}}");
F("tech",11,"Thelonious Monk — space","• Deliberately {{sparse::dense;rapid;ornate}} phrases\n• Also uses {{pauses|pause::trills;runs;glissandos}}");
F("tech",11,"Thelonious Monk — touch","• {{Percussive::Legato;Muted;Delicate}} touch, sometimes sharply articulated\n• Likes the {{lower|low}} register");
F("tech",11,"Thelonious Monk — tone","• Dark and {{rough::bright;light;sweet}} tone quality\n• Lets notes {{ring::fade quickly;bend;slide}} long after the keys are struck");
F("people",11,"Thelonious Monk — comparison","• Percussive key striking and dark tone resemble {{Ellington|Duke Ellington}}\n• Monk's voicings convey more blunt {{starkness::sweetness;lightness;warmth}}");
F("tech",11,"Thelonious Monk — comping","• Unlike conventional {{bop|bebop}} comping\n• Sets up spaces framed by resounding {{punches::trills;runs;smears}}");
F("tech",11,"Thelonious Monk — comping","• Often {{stopped::doubled;sped up;softened}} comping for long passages\n• The soloist then had only {{bass and drums|drums and bass::piano and guitar;horns and piano;guitar and vibraphone}}");
F("people",11,"Thelonious Monk — influences","• {{Stride}} piano technique suggests Fats Waller");
N("work",11,"Straight, No Chaser|Straight No Chaser","Tune made of basically one idea repeated, each time in a different part of the measure with a different ending","Shifting accents over a 12-bar blues");
F("work",11,"“Straight, No Chaser”","• Basically {{one|1::three;four;twelve}} idea played again and again, each time in a different part of the {{measure|bar}} with a different ending");
F("work",11,"“Straight, No Chaser”","• Shifting {{accents|accent}} create depth in simplicity\n• Melody is set on the {{12-bar blues|12 bar blues|twelve bar blues}} progression");

/* ===================== Lecture 12 — Terms, bebop musicians ===================== */
N("term",12,"Harmony","Two or more notes played together");
F("term",12,"Harmony","{{Two|2::Four;Five;Six}} or more notes played together","jazz-1 슬라이드는 “3 or more notes”로 정의함");
N("term",12,"Interval","Two notes sounded at once and the distance between them");
F("term",12,"Interval","Two notes sounded at once and the {{distance}} between them");
N("term",12,"Triad|Triads","The chord behind the harmony of most classical and popular music");
F("term",12,"Triad","A chord of {{three|3::two;four;five}} notes, used by most classical and popular music");
N("term",12,"Consonant|Consonance","Pitches that sound pleasant together");
F("term",12,"Consonant","Pitches sound {{pleasant::unpleasant}} together");
N("term",12,"Dissonant|Dissonance","Pitches that sound unpleasant together");
F("term",12,"Dissonant","Pitches sound {{unpleasant::pleasant}} together");
N("term",12,"Chord progression|Chord progressions","Groupings of chords paired with meter");
F("term",12,"Chord progression","Groupings of chords paired with {{meter|metre}}");
N("term",12,"Riff","Short repeated phrase of melody or harmony");
F("term",12,"Riff","A short {{repeated}} phrase of melody or {{harmony}}");
N("term",12,"Timbre|Tone color","The character of a sound as distinct from its pitch, length and intensity");
F("term",12,"Timbre","Tone {{color|colour}}: distinct from pitch, length and {{intensity}}");
F("term",12,"7 elements of music","{{~Rhythm}}, {{~Melody}}, {{~Harmony}}, {{~Timbre}}, {{~Dynamics}}, {{~Texture}}, {{~Form}}");
F("term",12,"4 musical textures","{{~Monophonic}}, {{~Homophonic}}, {{~Polyphonic}}, {{~Heterophonic}}");
F("theory",12,"Perfect consonant intervals","{{~unison}}, {{~octave}}, {{~perfect 5th|perfect fifth|5th|fifth}}");
F("theory",12,"Other consonant intervals","Major and minor {{~3rd|third|thirds|3rds}}, major and minor {{~6th|sixth|sixths|6ths}}");
F("theory",12,"Mildly dissonant intervals","{{~major 2nd|major second}}, {{~minor 7th|minor seventh}}, {{~perfect 4th|perfect fourth}}, {{~augmented 4th|augmented fourth}}, {{~diminished 5th|diminished fifth}}");
F("theory",12,"Strongly dissonant intervals","{{~minor 2nd|minor second}} and {{~major 7th|major seventh}}");

N("people",12,"John Lewis|Lewis","Pianist of the Dizzy Gillespie big band and the Modern Jazz Quartet","Special interest: combining classical music with jazz");
F("people",12,"John Lewis","• Pianist of the {{Dizzy Gillespie|Gillespie}} big band\n• Pianist of the {{Modern Jazz Quartet|MJQ}}");
F("people",12,"John Lewis","• Special interest: {{Third Stream}} music\n• Light touch and a gift for {{understated::explosive;complex;percussive}} melody");
N("genre",12,"Third Stream|Third Stream music","Idiom combining classical music with jazz","Classical instrumentation and forms + jazz improvisation and swing feeling");
F("genre",12,"Third Stream","Mixes the instrumentation and forms of {{classical}} music with jazz {{improvisation}} and swing feeling");
F("genre",12,"Third Stream","Mixes classical instrumentation and forms with jazz improvisation and jazz {{swing}} feeling");

N("lineup",12,"Modern Jazz Quartet|MJQ","Milt Jackson (vibraphone), John Lewis (piano), Percy Heath (bass), Connie Kay (drums)");
N("lineup",12,"Modern Jazz Quartet|MJQ","Delicate, dignified sound likened to classical chamber music","A cool kind of bebop");
F("lineup",12,"Modern Jazz Quartet — sound","• Delicate, polished sound likened to classical {{chamber}} music\n• Created a {{cool}} kind of bebop");
F("lineup",12,"Modern Jazz Quartet — sound","• Milt Jackson's graceful, relaxed style meshed with Lewis's light touch and {{understated::explosive;percussive;dense}} melody");

N("people",12,"Bud Powell|Powell","The most imitated of all bop pianists","One of the first modern jazz piano styles");
F("people",12,"Bud Powell","• The most {{imitated}} of all bop pianists\n• Served as the {{model::rival;accompanist;critic}} for other pianists");
F("people",12,"Bud Powell — playing","• {{Speed::Volume;Silence;Humor}} and dexterity: solos almost matched the inventions of Parker and Gillespie");

N("people",12,"Oscar Peterson|Peterson","Tempos so fast that bassists and drummers can barely keep up","Full, orchestral ballad style");
F("people",12,"Oscar Peterson","• Extraordinary facility and {{endurance::restraint;sight-reading;patience}}\n• {{Ballad}} style is full and orchestral");
F("people",12,"Oscar Peterson","• Ballad style is full and {{orchestral}}\n• More {{swing}} feeling than any other bop-era pianist");

F("genre",12,"Bebop-era rhythm section","The {{~clarinet}} and {{~guitar}} became unimportant and disappeared as rhythm section members");

/* ===================== Lecture 13 — Sarah Vaughan ===================== */
N("people",13,"Sarah Vaughan|Vaughan","Best known singer to emerge from the bop era","Contralto with a tone darker and richer than Billie Holiday's");
N("people",13,"Sarah Vaughan|Vaughan","Quick, prominent vibrato like an opera singer","Vocal improvisation phrased like a saxophone or trumpet solo");
N("people",13,"Sarah Vaughan|Vaughan","Hired as singer and second pianist by the Earl Hines Orchestra","Then joined Billy Eckstine's band");
N("people",13,"Sarah Vaughan|Vaughan","Known songs: “Broken-Hearted Melody”, “Misty”, “Send in the Clowns”");
F("people",13,"Sarah Vaughan","• Best known singer to emerge from the {{bop|bebop}} era\n• Voice type: {{contralto|alto}}");
F("people",13,"Sarah Vaughan — tone","• Darker and more richly textured than {{~Billie Holiday|Holiday}} and {{~Ella Fitzgerald|Fitzgerald}}");
F("people",13,"Sarah Vaughan — range","• Range deepened over the years into {{tenor}} and almost {{baritone}} range");
F("people",13,"Sarah Vaughan — range","• Deep low notes to brilliant high notes\n• Smooth moves between vocal {{registers|register}}");
F("tech",13,"Sarah Vaughan — delivery","• Quick, prominent {{vibrato}}, like {{opera}} singers");
F("tech",13,"Sarah Vaughan — delivery","• Milked every note for its last {{vibration::breath;syllable;beat}}\n• Drew the maximum {{drama::silence;speed;volume}} from each phrase");
F("tech",13,"Sarah Vaughan — vibrato control","• Adds warmth, depth and {{emotional::rhythmic;harmonic;technical}} intensity to long notes");
N("tech",13,"Vibrato","A slight, regular fluctuation in pitch around a central note");
F("tech",13,"Vibrato","A slight, regular fluctuation in {{pitch}} around a central note");
F("people",13,"Sarah Vaughan — voice color","• Rich, flexible {{timbre|tone}}: soft and intimate, powerful and dramatic, or playful");
F("tech",13,"Sarah Vaughan — bebop phrasing","• Complex melodic lines, {{chromatic}} notes and unexpected {{intervals|interval}}");
F("tech",13,"Sarah Vaughan — improvisation","• Often {{reinterpreted::copied exactly;avoided;shortened}} the original melody\n• Improvisations resembled a saxophone or {{trumpet}} solo");
F("people",13,"Sarah Vaughan — training","• Studied {{~piano}} and {{~organ}}, and sang in a church choir");
F("work",13,"Sarah Vaughan — hits","Later big hit: “{{Broken-Hearted Melody|Broken Hearted Melody}}”");
F("work",13,"Sarah Vaughan — with Gillespie and Parker","Recorded the song “{{Lover Man}}” together");

/* ===================== Lecture 14 — Billie Holiday ===================== */
N("people",14,"Billie Holiday|Holiday","Narrow vocal range used masterfully","Conversational, behind-the-beat delivery","Muted timbre");
N("people",14,"Billie Holiday|Holiday","Heard and praised by producer John Hammond","Hit with Teddy Wilson");
N("people",14,"Billie Holiday|Holiday","Recorded the protest song “Strange Fruit”");
N("work",14,"What a Little Moonlight Can Do","Billie Holiday's hit with Teddy Wilson that became a jazz standard");
F("work",14,"Billie Holiday — hit with Teddy Wilson","The hit that became a jazz standard: “{{What a Little Moonlight Can Do}}”");
F("tech",14,"Billie Holiday — phrasing","• Stretched words and phrases to create {{swing}} and off-beat timing");
F("tech",14,"Billie Holiday — delivery","• {{Syllable-by-syllable|syllable by syllable}} articulation\n• Conversational, {{behind}}-the-beat delivery");
F("tech",14,"Billie Holiday — tone","• {{Muted}} timbre\n• A lighter {{upper::lower;chest;middle}} range used for contrast");
F("tech",14,"Billie Holiday — tone","• Mid-range {{nasality}} softened by {{breathy}} tones or sliding off notes");
F("people",14,"Billie Holiday — approach","• Highly personal, {{emotionally|emotional|emotion|emotive}}-driven style\n• Turned songs into personal {{stories::exercises;dances;arrangements}}");
F("people",14,"Billie Holiday — range","• {{Narrow::Wide;Huge;Operatic}} vocal range, about an {{octave}} and a half, used masterfully");
F("people",14,"Billie Holiday (compared with Sarah Vaughan)","Rhythm: {{behind-the-beat|behind the beat::on top of the beat;bebop-oriented;double-time}}, stretching the melody to emphasize words");
F("people",14,"Sarah Vaughan (compared with Billie Holiday)","• Versatile singer with a powerful, {{flexible}} voice\n• Rich, controlled tone and {{vibrato}}");
F("people",14,"Sarah Vaughan (compared with Billie Holiday)","• Range: {{wide::narrow;limited;one octave}}, allowing technical feats\n• Rhythm: {{bebop|bop}}-oriented phrasing");
N("work",14,"Strange Fruit","Protest song against lynching that began as a poem by Abel Meeropol");
F("work",14,"“Strange Fruit”","A {{protest}} song condemning the {{lynching}} of African Americans in the South");
F("work",14,"“Strange Fruit” — symbolism","The fruit stands for the lynched {{bodies}} of Black people, contrasted with pastoral images of the {{South::North;West;Midwest}}");
F("work",14,"“Strange Fruit” — origin","A poem by {{Abel Meeropol|Meeropol}}, inspired by a {{photograph|photo}} of two lynched teenagers");
F("work",14,"“Strange Fruit” — impact","Holiday's recording reached a wider {{audience|public}}; one of the earliest and most powerful {{protest}} songs");

/* ===================== Lecture 15 — Contrafact, blues form, scales, Alpert ===================== */
N("tech",15,"Contrafact|Contrafact composition","A new melody laid over a familiar harmonic structure","The use of borrowed chord progressions");
F("tech",15,"Contrafact","A new {{melody}} overlaid on a familiar {{harmonic}} structure");
F("tech",15,"Contrafact","The use of borrowed {{chord progressions|chord progression|chords}}");
F("theory",15,"12-bar blues — shape","{{Three|3::Two;Five;Six}} lines of {{four|4::two;six;eight}} bars");
F("theory",15,"12-bar blues — line 1 (bars 1–4)","Roman numerals: {{I IV I I|I-IV-I-I::I I IV I;I IV V I;IV IV I I}}");
F("theory",15,"12-bar blues — line 2 (bars 5–8)","Roman numerals: {{IV IV I I|IV-IV-I-I::I IV I I;IV I V I;V IV I I}}");
F("theory",15,"12-bar blues — line 3 (bars 9–12)","Roman numerals: {{V IV I V|V-IV-I-V::IV V I I;V I IV I;I IV V I}}");
N("theory",15,"Major pentatonic|Major pentatonic scale","Scale degrees 1, 2, 3, 5, 6");
N("theory",15,"Minor pentatonic|Minor pentatonic scale","Scale degrees 1, b3, 4, 5, b7");
F("theory",15,"Major pentatonic — degrees","{{1 2 3 5 6|12356}}");
F("theory",15,"Minor pentatonic — degrees","{{1 b3 4 5 b7|1 ♭3 4 5 ♭7}}");
F("theory",15,"C major pentatonic","Notes: {{C D E G A|CDEGA}}");
F("theory",15,"C minor pentatonic","Notes: {{C Eb F G Bb|C E♭ F G B♭}}");
F("theory",15,"Major blues scale","Major pentatonic + blue note {{b3|♭3|flat 3}}");
F("theory",15,"Minor blues scale","Minor pentatonic + blue note {{b5|♭5|flat 5}}");
F("theory",15,"C major blues scale","Notes: {{C D Eb E G A|C D E♭ E G A}}");
F("theory",15,"C minor blues scale","Notes: {{C Eb F Gb G Bb|C E♭ F G♭ G B♭}}");
F("theory",15,"Bebop scale","A regular 7-note scale plus one chromatic {{passing}} note, making {{8|eight}} notes");
F("theory",15,"Bebop scale — use","A jazz scale used mainly for {{improvisation}}");
F("theory",15,"Bebop scale — why it works","The notes fit {{4/4|four four}} swing, so strong chord tones land on strong {{beats|beat}}");
F("theory",15,"Bebop scale — players","Used by {{~Dizzy Gillespie|Gillespie}} and {{~Charlie Parker|Parker}}");
F("theory",15,"Major bebop scale — recipe","Major scale + {{b6|♭6|#5|♯5|flat 6|sharp 5}}");
F("theory",15,"Major bebop scale — formula","{{1 2 3 4 5 #5 6 7|1 2 3 4 5 b6 6 7|1 2 3 4 5 #5/b6 6 7}}");
F("theory",15,"C major bebop scale","Notes: {{C D E F G G# A B|C D E F G Ab A B}}");
F("theory",15,"Bebop scale with an added b6 — chords","Used over all {{major::minor;dominant;diminished}} chords");
F("theory",15,"Bebop scales","The most common one is the {{dominant}} bebop scale");
N("theory",15,"Dominant bebop|Dominant bebop scale","Mixolydian plus a major 7th");
F("theory",15,"Dominant bebop scale — recipe","{{Mixolydian}} + {{major 7|major 7th|major seventh|7}}");
F("theory",15,"Dominant bebop scale — formula","{{1 2 3 4 5 6 b7 7|1 2 3 4 5 6 ♭7 7}}");
F("theory",15,"C dominant bebop scale","Notes: {{C D E F G A Bb B|C D E F G A B♭ B}}");
F("theory",15,"Mixolydian + major 7 — chords","This bebop scale is used over {{dominant::major;minor;half-diminished}} 7th chords");
F("theory",15,"Natural minor bebop scale","Natural minor + {{major 7|major 7th|major seventh}}","jazz-9 슬라이드의 minor bebop은 Dorian + major 3rd");
F("theory",15,"A natural minor bebop scale","Notes: {{A B C D E F G G#|A B C D E F G G♯}}");
F("theory",15,"Dorian bebop scale","Dorian + {{major 7|major 7th|major seventh}}","jazz-15 기준. jazz-9 슬라이드의 minor bebop은 Dorian + major 3rd");
F("theory",15,"A Dorian bebop scale","Notes: {{A B C D E F# G G#|A B C D E F♯ G G♯}}");
N("people",15,"Herb Alpert|Alpert","The only musician with a Billboard Hot 100 No. 1 both as a vocalist and as an instrumentalist");
F("people",15,"Herb Alpert","• Reached No. 1 both as a {{~vocalist|singer}} and as an {{~instrumentalist}}");
N("work",15,"Rise","Herb Alpert's No. 1 as an instrumentalist");
N("work",15,"This Guy's in Love with You|This Guy's in Love","Herb Alpert's No. 1 as a vocalist");

/* ===================== Lecture 16 — Cool jazz, jazz terms ===================== */
N("genre",16,"Cool Jazz|Cool","Softer and easier to follow than bebop","Formal arrangements with elements of classical music");
N("genre",16,"Cool Jazz|Cool","Relaxed tempos and lighter tone","Often adds flute, French horn and tuba");
F("genre",16,"Cool jazz","Softer and easier to follow than {{bebop|bop}}; phrases and improvisation are more obviously {{melodic::rhythmic;complex;aggressive}}");
F("genre",16,"Cool jazz","{{Relaxed::Frantic;Irregular;Double}} tempos and a {{lighter::darker;heavier;rawer}} tone");
F("genre",16,"Cool jazz — improvisation","Less {{frenetic::melodic;relaxed;soft}} and more focused on melodic {{development}}");
F("genre",16,"Cool jazz — tone","Softer tones and a more {{subtle::aggressive;complex;explosive}} approach to dynamics and rhythm");
F("genre",16,"Cool jazz — arrangements","{{Formal::Collective;Spontaneous;Riff-only}} arrangements borrowing from {{classical}} music");
F("genre",16,"Cool jazz — arrangements","Arrangements are more complex and {{sophisticated::primitive;improvised;spontaneous}}");
F("genre",16,"Cool jazz — added instruments","{{~flute}}, {{~French horn|horn}} and tuba alongside jazz instruments");
F("genre",16,"Cool jazz — added instruments","flute, French horn and {{tuba}} alongside jazz instruments");
F("genre",16,"Cool jazz — a mistaken impression","Not all {{West Coast}} Jazz of that period is cool jazz");
F("genre",16,"Cool jazz — the label","It is not limited to musicians of any particular {{~race}} or geographic {{~region}}");
N("work",16,"Birth of the Cool","Miles Davis's landmark cool jazz album");
F("work",16,"Miles Davis — landmark cool jazz album","{{Birth of the Cool}}");
N("people",16,"Dave Brubeck|Brubeck","Pianist and composer of cool jazz famous for innovative time signatures");
F("people",16,"Dave Brubeck","• Pianist and composer of {{cool}} jazz\n• Famous for innovative {{time signatures|time signature|meters}}");
N("people",16,"Chet Baker|Baker","Key figure of cool jazz with smooth trumpet playing and vocal stylings");
N("people",16,"Miles Davis|Davis","Key cool jazz figure whose landmark record is “Birth of the Cool”");

N("term",16,"Cool","A relaxed, smooth and laid-back style of playing or attitude");
N("term",16,"Bop","Short name for the fast-paced, complex modern jazz style");
N("term",16,"Gig","A jazz performance or job");
N("term",16,"Chops","A musician's technical skill or ability, especially on an instrument");
N("term",16,"Standards|Standard|Jazz standards","Classic tunes that are widely played and recognized");
N("term",16,"Walk|Walking|Walking bass","Bass playing that keeps the rhythmic and harmonic foundation");
N("term",16,"Scoops|Scoop","Smooth or fast runs up or down the scale, often used in improvisation");
N("term",16,"Groove","The rhythmic feel of a piece");
N("term",16,"Swing","A jazz rhythm with a lively, bouncing feeling");
N("term",16,"Head","The main composed melody of a tune, usually played at the beginning and end");
N("term",16,"Blue Notes|Blue note","Slightly flattened notes that add expressiveness and emotional tone");
N("term",16,"Croon","To sing in a soft, mellow and expressive style");
N("term",16,"Cat","Slang for a musician");
N("term",16,"Hip","Being fashionable");
N("term",16,"Jazzed","Excited or enthusiastic");
N("term",16,"Blowing form","The chord progression used for improvisation");
N("term",16,"Lick","A musical phrase, or a piece of impressive playing");
N("term",16,"Hot","An energetic, intense style of playing");

/* ===================== Lecture 17 — Chet Baker ===================== */
N("people",17,"Chet Baker|Baker","Largest initial exposure with the Gerry Mulligan quartet","Played briefly with Charlie Parker");
N("people",17,"Chet Baker|Baker","Signature sound from a Harmon mute","Lyrical, understated, “less is more”");
F("people",17,"Chet Baker — core style","• Picks just the right few {{notes}}\n• A {{mellow::tense;fiery;festive}} mood");
F("people",17,"Chet Baker — core style","• {{Soft::Harsh;Brassy;Piercing}} tone\n• Swings in an {{easy::aggressive;complex;frantic}} way");
F("people",17,"Chet Baker — core style","• {{Melodic|lyrical::Percussive;Harsh;Abrupt}} ideas over long {{phrases|phrase}}");
F("tech",17,"Chet Baker — lyricism","• Highly melodic, singing lines that flow smoothly\n• A {{voice|vocal}}-like quality");
F("tech",17,"Chet Baker — muted tone","• Often used a {{Harmon}} mute\n• A soft, warm, {{introspective::aggressive;bright;piercing}} signature sound");
F("tech",17,"Chet Baker — understatement","• Subtle {{dynamics}}, delicate rather than loud\n• Less is more: simplicity and {{restraint::volume;speed;flashiness}}");
F("tech",17,"Chet Baker — poetic phrasing","• Focus on {{~mood}} and {{~melody}} over technical showmanship");
F("genre",17,"Cool jazz — instead of explosive bebop lines","Focus on {{~space}}, {{~balance}}, mood and melodic beauty");
F("genre",17,"Cool jazz — instead of explosive bebop lines","Focus on space, balance, {{~mood}} and {{~melodic beauty|beauty}}");
F("genre",17,"Cool jazz — characteristics","{{Relaxed::Frantic;Heavy;Raw}} feeling, softer tone, {{lyrical}} melodies");
F("genre",17,"Cool jazz — characteristics","Emotional {{subtlety::explosion;distance;complexity}}, less {{aggressive::melodic;relaxed;lyrical}} phrasing");
F("genre",17,"Cool jazz vs bebop","Smooth improvisation, as opposed to the {{fiery::mellow;quiet;subtle}} intensity of bebop");

/* ===================== Lecture 18 — Hard bop, Montgomery, Rollins ===================== */
N("genre",18,"Hard Bop|Funky Jazz|Soul Jazz","Gradual continuation of bebop whose melodies draw on blues, R&B and gospel","Powerful, emotive sound");
N("genre",18,"Hard Bop","Hard-driving, fiery; dark, heavy and raw tone");
N("genre",18,"Hard Bop","Art Blakey, Horace Silver, Clifford Brown, Sonny Rollins");
F("genre",18,"Hard bop — other names","Also dubbed “{{~funky jazz|funky}}” and “{{~soul jazz|soul}}”");
F("genre",18,"Hard bop — melody sources","{{~blues}}, R&B and {{~gospel}}");
F("genre",18,"Hard bop — melody sources","blues, {{rhythm and blues|R&B|r and b}} and gospel: a powerful, emotive sound");
F("genre",18,"Hard bop — features","Improvisation, complex {{rhythmic|rhythm}} structures and {{repetitive}} melodies");
F("genre",18,"Hard bop — who spread the label","{{~Journalists}} and record {{~companies}}");
F("genre",18,"Hard bop — why “hard”","A hard-hitting, {{stronger|strong::softer;slower;lighter}} beat; the Jazz Messengers sound {{tougher::softer;lighter;quieter}} than bebop rhythm sections");
F("genre",18,"Hard bop — who created it","{{African-American|African American|black}} musicians who grew up with bop and {{rhythm and blues|R&B|r and b}}");
F("people",18,"Hard bop musicians","{{~Clifford Brown|Brown}}, {{~Max Roach|Roach}}, Sonny Rollins, Art Blakey, Horace Silver, Jackie McLean, J.J. Johnson");
F("people",18,"Hard bop musicians","Clifford Brown, Max Roach, {{~Sonny Rollins|Rollins}}, {{~Art Blakey|Blakey}}, Horace Silver, Jackie McLean, J.J. Johnson");
F("people",18,"Hard bop musicians","Clifford Brown, Max Roach, Sonny Rollins, Art Blakey, {{~Horace Silver|Silver}}, {{~Jackie McLean|McLean}}, J.J. Johnson");
F("people",18,"Hard bop musicians","{{~J.J. Johnson|JJ Johnson|J J Johnson}}, {{~Benny Golson|Golson}}, Oliver Nelson, Wayne Shorter, Lee Morgan, Miles Davis, Jimmy Smith, Wes Montgomery");
F("people",18,"Hard bop musicians","J.J. Johnson, Benny Golson, {{~Oliver Nelson|Nelson}}, {{~Wayne Shorter|Shorter}}, Lee Morgan, Miles Davis, Jimmy Smith, Wes Montgomery");
F("people",18,"Hard bop musicians","J.J. Johnson, Benny Golson, Oliver Nelson, Wayne Shorter, {{~Lee Morgan|Morgan}}, {{~Miles Davis|Davis}}, Jimmy Smith, Wes Montgomery");
F("people",18,"Hard bop musicians","J.J. Johnson, Benny Golson, Oliver Nelson, Wayne Shorter, Lee Morgan, Miles Davis, {{~Jimmy Smith|Smith}}, {{~Wes Montgomery|Montgomery}}");
N("genre",18,"Soul Jazz","Earthy, bluesy melodic concept with repetitive, dance-like rhythms");
F("genre",18,"Soul jazz","An {{earthy}}, bluesy melodic concept and repetitive, {{dance}}-like rhythms");
F("genre",18,"Soul jazz — relation","Some listeners equate it with funky {{hard bop}}; many musicians do not see the two as {{continuous::opposed;popular;melodic}}");
F("genre",18,"Soul jazz — sound","{{Wider::Softer;Thinner;Lighter}} and harsher tones with more basic, {{simplified::complex;dense;ornate}} piano chords");
F("genre",18,"Soul jazz — gospel","“Soul” suggests the {{church}}; gospel elements such as {{triadic}} harmonies appeared in jazz");
F("theory",18,"Gospel cadence","“{{Amen}} chords” are the {{plagal}} cadence");
N("theory",18,"Plagal cadence|Plagal","The gospel “amen chords”");
F("genre",18,"Cool vs Hard bop — tone color","Cool: {{light}}\nHard bop: {{dark}}");
F("genre",18,"Cool vs Hard bop — tone weight","Cool: {{light}}\nHard bop: {{heavy}}");
F("genre",18,"Cool vs Hard bop — tone texture","Cool: {{soft}}\nHard bop: {{raw}}");
F("genre",18,"Cool vs Hard bop — melodic conception","Cool: {{simple}}\nHard bop: {{complex}}");
F("genre",18,"Cool vs Hard bop — overall character","Cool: {{relaxed}}, cool\nHard bop: hard-driving, {{fiery}}");
F("genre",18,"Cool vs Hard bop — overall character","The darker style is {{hard-driving|hard driving::relaxed;understated;laid-back}} and fiery");
F("genre",18,"Cool — principal influences","{{~swing}} and {{~bebop|bop}}");
F("genre",18,"Dark, heavy, raw style — principal influence","Its single entry in the comparison table is {{bebop::swing;ragtime;stride}}");
F("people",18,"Alto saxophone styles","Cool: {{Lee Konitz|Konitz}}\nHard bop: {{Charlie Parker|Parker}}");
F("people",18,"Trumpet styles","Cool: {{Miles Davis|Davis}}");
F("people",18,"Hard bop trumpet styles","{{~Dizzy Gillespie|Gillespie}}, {{~Fats Navarro|Navarro}}, Miles Davis");
F("people",18,"Hard bop trumpet styles","Dizzy Gillespie, Fats Navarro, {{Miles Davis|Davis}}");

N("people",18,"Wes Montgomery|Montgomery","Plucked with the thumb instead of a pick","Extensive use of octaves");
N("tech",18,"Thumb Picking|Thumb picking technique","Plucking without a pick for a warm, mellow tone with a softer attack");
N("tech",18,"Octave Playing|Octaves","Melodies and solos played with the index and middle fingers at once for a full, rich sound");
F("tech",18,"Wes Montgomery — signature","• Plucked with the {{thumb}} instead of a pick\n• Extensive use of {{octaves|octave}}");
F("tech",18,"Wes Montgomery — strokes","• {{Down::Up;Rest;Sweep}} strokes for single notes\n• Strokes in both directions for {{chords}} and octaves");
F("people",18,"Wes Montgomery — origin of the technique","• Developed it for the benefit of the {{neighbors|neighbours}}, not for technical reasons");
F("tech",18,"Wes Montgomery — thumb picking","• Warm, {{mellow}} tone\n• Softer {{attack}} and greater control");
F("tech",18,"Wes Montgomery — octave playing","• Uses the {{~index}} and {{~middle}} fingers simultaneously");
F("tech",18,"Wes Montgomery — harmony and solos","• Innovative chord {{voicings|voicing}} and complex harmonies\n• Integrated melodic {{bass}} lines into solos");
F("people",18,"Wes Montgomery — roots","• Drew on {{~blues}} and {{~gospel}} traditions for a soulful quality");
F("people",18,"Wes Montgomery — phrasing","• Smooth, melodic solos with a strong sense of {{swing}}");

N("people",18,"Sonny Rollins|Rollins","Tenor saxophonist known for motivic development and silence");
N("people",18,"Sonny Rollins|Rollins","Composer of “St. Thomas”, “Oleo”, “Doxy” and “Airegin”");
F("people",18,"Sonny Rollins — tone","• American {{tenor}} saxophonist\n• Warm, full tone, {{gritty::airy;thin;detached}} and soulful");
F("tech",18,"Sonny Rollins — solos","• Combine melodic development, {{rhythmic|rhythm::visual;vocal;formal}} vitality and {{harmonic|harmony::theatrical;lyrical;electronic}} sophistication");
F("tech",18,"Sonny Rollins — building solos","• Builds solos from short, memorable {{motifs|motif}}\n• Master of {{silence|space}}");
F("tech",18,"Sonny Rollins — repetition","• Revisits and {{varies::abandons;doubles;slows}} motifs: logical and engaging");

N("term",18,"Funky","A groove-based style within hard bop, influenced by gospel and soul");
N("term",18,"Solo","A section where a single musician improvises");
N("term",18,"Improvisation","Spontaneous composition of music during performance");
N("term",18,"Riff","A repeated melodic or rhythmic phrase that creates a musical motif");
N("term",18,"Groove","The rhythmic feel created by the interaction of the instruments");

/* ===================== Lecture 19 — Miles Davis ===================== */
N("people",19,"Miles Davis|Davis","Trumpeter and bandleader who pioneered modal jazz and jazz-rock fusion","Signature Harmon mute");
N("people",19,"Miles Davis|Davis","Defined jazz for three generations of listeners","Never limited to one band style");
N("people",19,"Miles Davis|Davis","Created an original trumpet style and later changed it significantly","The changed style became a basis for Wynton Marsalis and others");
N("people",19,"Miles Davis|Davis","Trumpeter of the septet with John Scofield and Darryl Jones");
N("people",19,"Miles Davis|Davis","Trumpeter of the group with guitarists Carlos Santana and Robben Ford");
F("people",19,"Miles Davis — role","• Recorded and promoted several styles before they became {{trends|trend::standards;records;classics}}");
F("people",19,"Miles Davis — scope","• Defined jazz for {{three|3::one;two;five}} generations of listeners\n• Never limited to one particular {{band}} style");
F("people",19,"Miles Davis — trumpet style","• First evident in Charlie Parker's band\n• Influenced {{cool}} jazz and hard bop trumpeters");
F("people",19,"Miles Davis — recordings","• Served as {{textbooks|textbook}} for modern musicians, as those of {{Louis Armstrong|Armstrong}} and Lester Young had");
F("people",19,"Miles Davis — recordings as models","• Like the recordings of Louis Armstrong and {{Lester Young|Young}} for earlier players");
F("people",19,"Miles Davis — changed trumpet style","• Later basis for {{~Wynton Marsalis|Marsalis}}, {{~Terence Blanchard|Blanchard}} and Wallace Roney");
F("people",19,"Miles Davis — changed trumpet style","• Later basis for Wynton Marsalis, Terence Blanchard and {{Wallace Roney|Roney}}");
N("work",19,"Birth of the Cool","Sessions joining Gil Evans's orchestration with Gerry Mulligan, Lee Konitz and Miles Davis");
F("work",19,"“Birth of the Cool” sessions","• Combined {{Gil Evans|Evans}}'s orchestration style with cool instrumental styles");
F("work",19,"“Birth of the Cool” sessions","• Cool styles of {{~Gerry Mulligan|Mulligan}}, {{~Lee Konitz|Konitz}} and Davis");
N("work",19,"Kind of Blue","Miles Davis album that pioneered modal jazz");
F("work",19,"Miles Davis — modal jazz album","{{Kind of Blue}}");
F("work",19,"Miles Davis — fusion albums","{{~In a Silent Way}} and {{~Bitches Brew}}");
N("genre",19,"Jazz Fusion|Fusion|Jazz-Rock Fusion|Jazz Rock","Blends jazz with rock, funk and electronic music");
F("genre",19,"Davis's fusion — ingredients","Modal jazz + {{~rock}} + {{~funk}} music");
F("genre",19,"Fusion — blend","Jazz with rock, funk and {{electronic}} music");
F("tech",19,"Miles Davis — tone","• Smooth, mellow, muted sound, often through a {{Harmon}} mute");
F("tech",19,"Miles Davis — phrasing","• Mastered {{~silence}} and {{~space}}");
F("tech",19,"Miles Davis — melody","• {{Sparse::Dense;Rapid;Loud}} yet melodic lines: simplicity over technical complexity");
F("people",19,"Miles Davis — evolution of style","{{bebop|bop}} → modal jazz → avant-garde and {{fusion|jazz fusion}}");
F("tech",19,"Miles Davis — interaction","• Improvisations featured {{call-and-response|call and response}} with the {{rhythm}} section");
F("people",19,"Miles Davis — genres","• Played a vital role in {{cool}} jazz\n• Also contributed to {{hard bop}}");
F("genre",19,"The style Davis also contributed to","Hard bop: a {{~bluesy::cool;classical;orchestral}} and {{~soulful::restrained;atonal;notated}} extension of bebop");
F("genre",19,"Cool jazz (Davis)","Relaxed tempos, lighter sound and emphasis on {{arrangement|arrangements}}");
N("genre",19,"Modal Jazz|Modal","Modes rather than chord progressions as the basis for improvisation and composition");
F("genre",19,"Modal jazz — basis","Musical {{modes|mode}} rather than chord {{progressions|progression|changes}}");
F("genre",19,"Modal jazz — time on a mode","Stays on one scale or mode {{longer::briefly;rarely;never}}, giving more melodic {{freedom}}");
F("genre",19,"Modal jazz — modes","{{~Dorian}}, {{~Phrygian}}, Lydian");
F("genre",19,"Modal jazz — modes","Dorian, Phrygian, {{Lydian}}");
F("genre",19,"Modal jazz — harmony","Changes {{less::more;faster;constantly}} often, staying {{static::dense;chromatic;unstable}} for several measures");
F("genre",19,"Modal jazz — focus","{{Melody}} and atmosphere: tone color and {{mood}} without fast chord changes");
F("genre",19,"Modal jazz — departure","From {{bebop|bop}}'s rapid harmonic changes toward a relaxed, {{spacious::crowded;percussive;frantic}} sound");

N("lineup",19,"Kind of Blue sessions|Kind of Blue","Davis, Cannonball Adderley, John Coltrane, Bill Evans, Wynton Kelly, Paul Chambers, Jimmy Cobb");
N("lineup",19,"Miles Davis Septet|Davis Septet","John Scofield (electric guitar), Darryl Jones (bass guitar), Robert Irving III (keyboards), Steve Thornton (percussion)");
N("lineup",19,"Miles Davis Group|Davis Group","Carlos Santana and Robben Ford (guitars), Adam Holzman (synthesizer), Felton Crews (bass)");

/* ===================== Lecture 20 — Coltrane, avant-garde, free jazz ===================== */
N("people",20,"John Coltrane|Coltrane","Tenor and soprano saxophonist famous for “sheets of sound”");
N("people",20,"John Coltrane|Coltrane","Created A Love Supreme and laid the foundation of Spiritual Jazz");
N("people",20,"John Coltrane|Coltrane","Ballad lead-ins resembling Johnny Hodges's long smears");
N("lineup",20,"John Coltrane Quartet|Coltrane Quartet","McCoy Tyner (piano), Jimmy Garrison (double bass), Elvin Jones (drums)");
F("lineup",20,"John Coltrane Quartet — leader","Played {{~tenor}} and {{~soprano}} saxophone");
F("tech",20,"John Coltrane — virtuosity","• Rapid, complex lines and mastery of many {{scales|scale}}\n• Fast fluid runs and wide {{intervallic|interval}} leaps");
F("tech",20,"John Coltrane — sound","• Cathedral-like {{overtones|overtone}}");
F("tech",20,"John Coltrane — approach","• Inspired by Miles Davis's {{modal}} jazz\n• Modes allowed longer {{melodic}} lines");
N("tech",20,"Sheets of Sound|Sheet of Sound","Layering rapid, overlapping notes into a dense, textured sound");
F("tech",20,"John Coltrane — famous technique","“{{Sheets of Sound|Sheet of Sound}}”: rapid, overlapping notes");
F("tech",20,"John Coltrane — techniques","• Sheets of sound and sheets of {{melodic}} lines\n• {{Multiphonics|Multi phonics|Multi-phonics}}");
F("tech",20,"John Coltrane — harmony","• Chord {{substitutions|substitution}} and complex {{modulations|modulation}}");
F("tech",20,"John Coltrane — tonality","• Moved through multiple {{tonal}} centers");
F("tech",20,"John Coltrane — timbre","• Used {{circular}} breathing and the {{soprano}} saxophone");
F("people",20,"John Coltrane — early influences","{{~bebop|bop}} and {{~hard bop}}");
F("people",20,"John Coltrane — later work","• Embraced {{free}} jazz\n• More open, experimental and {{collective}} improvisation");
F("tech",20,"John Coltrane — ballads","• An outstanding player of {{slow::fast;atonal;march-like}}, pretty melodies\n• A few deep, full tones that seemed to {{glow::clash;fade;bend}}");
F("tech",20,"John Coltrane — ballads","• Scalewise lead-ins to dramatically timed {{high}} notes, like {{Johnny Hodges|Hodges}}'s smears");
N("work",20,"Giant Steps","John Coltrane recording that showcases rapid chord changes and technical mastery");
N("work",20,"Blue Train","John Coltrane recording that exemplifies hard bop improvising with intricate lines");
N("work",20,"A Love Supreme","John Coltrane work demonstrating spiritual improvisation and modal development");
F("work",20,"Coltrane — rapid chord changes","“{{Giant Steps}}”");
F("work",20,"Coltrane — hard bop improvising","“{{Blue Train}}”");
F("work",20,"Coltrane — spiritual album","{{A Love Supreme}}");
N("genre",20,"Spiritual Jazz","Music as prayer, meditation and spiritual discovery");
F("genre",20,"Spiritual Jazz — foundation","Laid from the album {{A Love Supreme}} on");
F("genre",20,"Music and spirituality","Music as {{prayer}}: expressing devotion and gratitude to God");
F("genre",20,"Music and spirituality","Music as {{meditation}}: awareness through repetition and concentration");
F("genre",20,"Music and spirituality","Music as spiritual {{awakening}}: seeking enlightenment through exploration");
F("genre",20,"Music and spirituality","Music as universal {{love::order;silence;memory}}: compassion and human unity");
F("genre",20,"Music and spirituality","Music as {{transcendence}}: moving beyond musical boundaries and human limits");
F("genre",20,"Music and spirituality","Music as a divine {{connection::performance;contest;tradition}} between humanity and God");
F("genre",20,"Coltrane's free jazz period","Beyond conventional harmonic, rhythmic and {{structural}} boundaries\nSound itself instead of preset {{chord progressions|chord progression|chords}}");
F("genre",20,"Coltrane's free jazz period","Freedom of expression, {{collective}} improvisation, experimental sounds and spiritual {{transcendence}}");
N("tech",20,"Overblowing","Producing intense, distorted, expressive saxophone sounds");
N("tech",20,"Multiphonics|Multi phonics|Multi-phonics","Producing multiple pitches simultaneously");
N("tech",20,"Altissimo|Altissimo register","Range beyond the saxophone's conventional upper register");
N("tech",20,"Screams and Cries","Vocal-like sounds expressing emotional and spiritual intensity");
N("tech",20,"Extreme Dynamics","Contrasting quiet, meditative passages with explosive expression");
N("tech",20,"Motivic Repetition","Repeating phrases to build tension and a trance-like atmosphere");
F("tech",20,"Overblowing","Intense, {{distorted}} and expressive sounds");
F("tech",20,"Screams and cries","{{Vocal|Voice}}-like sounds for emotional intensity");
F("tech",20,"Motivic repetition","Builds tension and a {{trance}}-like atmosphere");
F("tech",20,"Extreme dynamics","Quiet, {{meditative::frantic;march-like;swinging}} passages against explosive ones");
F("tech",20,"Altissimo register","Beyond the conventional {{upper|high}} register");

N("genre",20,"Avant-Garde Jazz|Avant-Garde","Combines art-music composition with jazz","Keeps composed melodies and predetermined meters and tonalities");
F("genre",20,"Avant-garde jazz — definition","Combines {{art}} music and composition with jazz");
F("genre",20,"Avant-garde jazz and free jazz","Originally {{synonymous::unrelated;opposed;competing}}, but much of it became distinct");
F("genre",20,"Avant-garde jazz — rejected conventions","Those of {{~bebop|bop}} and {{~post bop|postbop|post-bop}}");
F("genre",20,"Avant-garde jazz — aim","To blur the division between the {{~written}} and the {{~spontaneous}}");
F("genre",20,"Avant-garde jazz — organization","Composed {{melodies|melody}} and shifting but {{predetermined}} meters and tonalities");
F("genre",20,"Avant-garde jazz — organization","Keeps a distinction between {{~soloists|soloist}} and {{~accompaniment}}");
N("genre",20,"Free Jazz|Free Improvisation","Experimental approach that breaks regular tempos, tones and chord changes");
N("genre",20,"Free Jazz|Free Improvisation","Draws on world music and unusual or invented instruments","Sound for its own sake");
F("genre",20,"Free jazz — definition","An {{experimental::commercial;traditional;notated}} approach to jazz {{improvisation::arrangement;dance;notation}}");
F("genre",20,"Free jazz — broken conventions","Regular {{~tempos|tempo}}, {{~tones|tone}} and chord changes");
F("genre",20,"Free jazz — broken conventions","Regular tempos, tones and {{chord changes|chord change|chords}}");
F("genre",20,"Free jazz — motive","Bebop, hard bop and {{modal}} jazz felt too {{limiting::popular;quiet;short}}");
F("genre",20,"Free jazz — related term","Often combined with or substituted for “{{avant-garde|avant garde}} jazz”");
F("genre",20,"Free jazz — European name","“Free {{improvisation}}”");
F("genre",20,"Free jazz — other names","“{{~creative}} music” and “{{~art}} music”");
F("genre",20,"Free jazz — group size","Usually small groups or individuals, though free jazz {{big bands|big band}} have existed");
F("genre",20,"Free jazz — roots","Described as a return to primitive, often {{religious::commercial;military;courtly}}, roots");
F("genre",20,"Free jazz — sources","{{~world}} music and {{~ethnic}} music traditions");
F("genre",20,"Free jazz — instruments","{{~African}} or {{~Asian}} instruments, unusual ones, or invented ones");
F("genre",20,"Free jazz — emphasis","Emotional intensity and {{sound}} for its own sake, exploring {{timbres|timbre}}");

N("people",20,"Ornette Coleman|Coleman","Principal founder of free jazz","Concept of harmolodic music");
N("people",20,"Ornette Coleman|Coleman","Album “The Shape of Jazz to Come”","Later group Prime Time explored funk");
F("people",20,"Ornette Coleman — instruments","Saxophone, {{~violin|violinist}} and {{~trumpet|trumpeter}}; also a composer");
F("people",20,"Ornette Coleman — status","Principal founder of {{free}} jazz");
N("work",20,"Free Jazz: A Collective Improvisation|Free Jazz","The Ornette Coleman album that gave the genre its name");
F("work",20,"Ornette Coleman — album behind a genre name","{{Free Jazz: A Collective Improvisation|Free Jazz}}");
N("lineup",20,"Ornette Coleman's group|Coleman group|Ornette Coleman","Ed Blackwell, Don Cherry, Charlie Haden, Billy Higgins");
F("work",20,"Ornette Coleman — controversial album","{{The Shape of Jazz to Come|Shape of Jazz to Come}}");
F("people",20,"Ornette Coleman — playing","Often dispensed with chord and harmony based playing for a jarring, {{free::formal;written;restrained}} approach");
F("lineup",20,"Ornette Coleman — later group","{{Prime Time}}, which explored {{funk}}");
F("tech",20,"Ornette Coleman — concept","{{Harmolodic|Harmolodics}} music: one's own logic expressed in sound, producing a sensation of {{unison}}");
N("tech",20,"Harmolodics|Harmolodic|Harmolodic music","Ornette Coleman's concept: one's own logic expressed in sound, producing a sensation of unison");

N("people",20,"Cecil Taylor|Taylor","Emphasizes textures rather than musical lines","No modern jazz swing feeling");
N("people",20,"Cecil Taylor|Taylor","Pianist whose style is a major alternative to mainstream modern jazz");
F("people",20,"Cecil Taylor — position","Pianist; a major {{alternative::imitation;continuation;simplification}} to mainstream modern jazz");
F("tech",20,"Cecil Taylor — feel","• No modern jazz {{swing}} feeling\n• Emphasizes {{textures|texture}} rather than lines");
F("tech",20,"Cecil Taylor — note groups","Layered note groups form sound {{shapes|shape}}, not {{singable}} phrases");
F("tech",20,"Cecil Taylor — figures","• Textures rich in internal {{movement}}\n• Quick, tightly packed {{staccato}} figures");

/* ===================== Lecture 21 — Guitar Heroes, Scales, Post-Bop, Acid Jazz ===================== */
N("people",21,"Jimi Hendrix|Hendrix","Electric guitarist: creative use of feedback, distortion, the wah-wah pedal and the fuzz box","Fondness for aggressive dissonance and incredibly loud volume");
F("people",21,"Jimi Hendrix — sound manipulation","• Creative use of {{~feedback}} and {{~distortion}}");
F("people",21,"Jimi Hendrix — devices","• Sound-manipulating devices: the {{~wah-wah|wah wah|wah}} pedal and the {{~fuzz box|fuzz|fuzzbox}}");
F("people",21,"Jimi Hendrix — style","• Fondness for aggressive {{dissonance}} and incredibly loud {{volume}}");

N("tech",21,"Arpeggio","Type of broken chord: the notes of a chord are played or sung one after another, rising or descending");
N("tech",21,"Strum","Sweeping action of a finger or pick over several strings simultaneously");
N("tech",21,"Hammer-on","Fretting-hand finger brought down sharply onto the fingerboard behind a fret, causing a note to sound","Opposite of the pull-off");
N("tech",21,"Pull-off","Pulling the finger that is holding the sounding part of a string off the fingerboard","Opposite of the hammer-on");
N("tech",21,"Palm mute","Side of the picking hand rests across the strings very close to the bridge while plucking, so the sound is damped");
N("tech",21,"Power chord","Root note and the fifth (plus octaves of them)","Played on amplified, distorted guitar; key element of many styles of rock");
N("tech",21,"Legato","Notes played smoothly and connected, with no silence between notes","Needed for slurred performance");
N("tech",21,"Vibrato","A regular, pulsating change of pitch");
N("tech",21,"Slide","An object is placed against the strings while playing","Creates glissando effects and deep vibrato");
N("tech",21,"Bending","Fretted string is pushed sideways by the fretting fingers, perpendicular to its vibrating length","Raises the pitch of the note");
N("tech",21,"Alternate picking","Alternating downward and upward strokes in a continuous fashion","At high speed on one note it is called tremolo picking");
N("tech",21,"Sweep picking","Single notes on consecutive strings with one sweeping motion of the pick","Fast, fluid sound; both hands work in unison");
N("tech",21,"Hybrid picking","Picking with a pick and one or more fingers, alternately or simultaneously");
N("tech",21,"Tapping","A string is fretted and set into vibration in one motion by striking it onto the fretboard, with either hand");
N("tech",21,"Volume swell","Volume knob (or pedal) starts at zero and is raised as the note is played","Sometimes called violining because it sounds like a bowed violin");
N("tech",21,"Shred guitar","Virtuoso lead guitar solo style based on advanced, complex techniques, especially rapid passages and effects","Whammy-bar abuse, finger-tapping, diminished and harmonic scales");
N("tech",21,"Harmonics|Overtones|Harmonic","String touched lightly (not fully pressed) at an exact point while it sounds","Pitch is always higher than the fundamental frequency of the string");
F("tech",21,"Power chord","• Consists of the {{~root}} note and the {{~fifth|5th}}");
F("tech",21,"Alternate picking — high speed","• Performed at high speed on a single note, it may be called {{tremolo picking|tremolo}}");
F("tech",21,"Volume swell — nickname","• Sometimes called “{{violining}}” because the sound resembles a bowed violin");
F("tech",21,"Harmonics — other name","• Harmonics may also be called “{{overtones|overtone}}”");
F("tech",21,"Hybrid picking","• Picking with a {{~pick}} and one or more {{~fingers|finger}}");
F("tech",21,"Palm mute","• The side of the picking hand rests across the strings very close to the {{bridge}}");
F("tech",21,"Bending","• Fretted strings are pushed sideways, which {{increases|raises}} the {{pitch}} of the note");
F("tech",21,"Slide","• An object against the strings creates {{glissando}} effects and deep {{vibrato}}");
F("tech",21,"Shred guitar","• Associated with fast {{~alternate picking}}, sweep-picked {{~arpeggios|arpeggio}} and finger-tapping");
F("tech",21,"Fretting-hand finger actions","• Bringing a finger down sharply behind a fret so a note sounds: {{hammer-on|hammer on}}\n• Pulling the finger off the string: {{pull-off|pull off}}");

N("theory",21,"Major pentatonic scale|Major pentatonic","Formula 1, 2, 3, 5, 6","In C major: C, D, E, G, A");
N("theory",21,"Minor pentatonic scale|Minor pentatonic","Formula 1, b3, 4, 5, b7","In A minor: A, C, D, E, G");
F("theory",21,"Pentatonic scale — smoother sound","• The absence of {{half steps|half step|semitones}} removes some dissonant intervals, giving a smoother, more {{consonant}} sound");
N("theory",21,"Yo scale|Yo","Japanese pentatonic with intervals 1, 2, 4, 5, 6","Described as bright, similar to a major pentatonic; folk songs and early popular music");
N("theory",21,"In Sen scale|In Sen|Insen","Japanese pentatonic with intervals 1, b2, 4, 5, b7","Dark, dramatic sound; creates an exotic and mysterious atmosphere");
N("theory",21,"Hirajoshi scale|Hirajoshi","Japanese pentatonic with intervals 1, 2, b3, 5, b6","Haunting, melancholic sound that evokes nostalgia");
F("theory",21,"The three Japanese pentatonic scales","{{~Yo}}, {{~In Sen|Insen}} and {{~Hirajoshi}}");
F("theory",21,"Yo scale — sound","• Described as {{bright::dark;melancholic;mysterious}}, similar to a major pentatonic scale");
F("theory",21,"In Sen scale — sound","• Described as {{dark::bright;cheerful;warm}} or dramatic because of its minor intervals");
F("theory",21,"Hirajoshi scale — sound","• Haunting and {{melancholic::bright;cheerful;energetic}}; often used to evoke {{nostalgia}}");
N("theory",21,"Minor blues scale","Formula 1, b3, 4, b5, 5, b7","In C: C, Eb, F, Gb, G, Bb");
N("theory",21,"Major blues scale","Formula 1, 2, b3, natural 3, 5, 6","In C: C, D, Eb, E, G, A");
F("theory",21,"Blue notes","• The blues scale uses the flattened {{~third|3rd}}, {{~fifth|5th}} and {{~seventh|7th}}, giving tension and expressiveness");
F("theory",21,"Blues scale — combining","• Often combined with the {{major}} scale or the {{Mixolydian}} scale for more complex melodies");

N("genre",21,"Post-bop|Post bop|Postbop","Combines principles of bebop, hard bop, modal jazz and avant-garde jazz, yet departs from earlier jazz traditions","Small combo jazz pioneered by Miles Davis");
F("genre",21,"Post-bop — combined principles","• Combined principles of {{~bebop|bop}}, {{~hard bop}}, {{~modal jazz|modal}} and {{~avant-garde jazz|avant-garde}}");
F("genre",21,"Post-bop — pioneer","• Small combo jazz pioneered by {{Miles Davis|Davis}}");
F("genre",21,"Post-bop — freer elements","• {{Forms|Form}}, tempos and meters are freer; band members are featured {{composers|composer}}");
F("genre",21,"Post-bop — harmony","• Incorporates {{~modal}} and {{~chordal}} harmonies, flexible form, melodic variation and free improvisation");
N("genre",21,"Acid jazz","Blends jazz, funk, hip-hop, disco and soul","Jazz instrumentation, upbeat rhythms and samples of classic jazz recordings mixed with electronic elements","Groovy basslines; popular in dance clubs");
F("genre",21,"Acid jazz — ingredients","• Jazz, {{~funk}}, {{~hip-hop|hip hop}}, {{~disco}} and {{~soul}}");
F("genre",21,"Acid jazz — building material","• Uses {{samples|sample}} from classic jazz, funk and soul tracks, which are {{looped|loop}} to create new compositions");
F("genre",21,"Acid jazz — sound","• Jazz instrumentation, {{upbeat|up beat}} rhythms and groovy {{basslines|bassline}}");

return CARDS;})();

// ALIAS: old card id -> new card id. Add an entry whenever a card's id changes (its category, title,
// first 80 chars of the text / answer + first clue line), so study progress follows the card.
// Never delete entries: users who skipped a version are migrated through the whole chain.
// Use `node quiz-final/idtool.js check` to see which ids changed. Format: "old id": "new id"
const ALIAS={
  "lineup|Modern Jazz Quartet — sound|• {{Milt Jackson|Jackson}}'s graceful, relaxed style meshed with Lewis's light t":"lineup|Modern Jazz Quartet — sound|• Milt Jackson's graceful, relaxed style meshed with Lewis's light touch and {{u",
  "term|Consonant|Pitches sound {{pleasant}} together":"term|Consonant|Pitches sound {{pleasant::unpleasant}} together",
  "term|Dissonant|Pitches sound {{unpleasant}} together":"term|Dissonant|Pitches sound {{unpleasant::pleasant}} together",
  "people|Thelonious Monk — influences|• {{Stride}} piano technique suggests Fats {{Waller}}":"people|Thelonious Monk — influences|• {{Stride}} piano technique suggests Fats Waller",
  "people|Miles Davis — trumpet style|• First evident in {{Charlie Parker|Parker}}'s band\n• Influenced {{cool}} jazz a":"people|Miles Davis — trumpet style|• First evident in Charlie Parker's band\n• Influenced {{cool}} jazz and hard bop",
};
