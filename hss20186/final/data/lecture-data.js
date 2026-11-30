// Cards built from lectures/Lecture-01..21.md. {{answer|alt}} marks blanks.
// Blank rule: only blank things worth memorizing (names, defining features, order, classification) — never filler words.
//  T(lec,"Term|alias","description with {{key details}}")
//      -> card A: description shown with details filled in, you type the TERM        (keyword blank → description)
//      -> card B: TERM shown, description with {{details}} blanked, you fill them    (keyword → description blanks)
//  W(lec,"sentence with {{composer}} / {{work}} blanks")  -> composer·work recall
//  F(lec,"sentence with {{blanks}}")                       -> fact
const THEORY=(function(){
const CATS={term:{label:"Term",ask:"Which term is this?"},work:{label:"Composer·Work",ask:""},fact:{label:"Fact",ask:""}};
const Q=[];
const T=(lec,term,text,extra)=>Q.push({cat:"term",lec,term,text,extra});
const W=(lec,text,extra)=>Q.push({cat:"work",lec,text,extra});
const F=(lec,text,extra)=>Q.push({cat:"fact",lec,text,extra});
/* ---------- L1 ---------- */
T(1,"Gregorian chant|chant","The one-line, {{monophonic}} music of the {{Roman Catholic Church}}; no harmony, no instruments, no regular rhythm, narrow pitch range, speech-like.");
T(1,"Monophony|monophonic","Texture of {{one melody}} with {{no harmony}}.");
T(1,"Polyphony|polyphonic","Texture of multiple {{independent}} melodic lines sounding at once; developed {{after}} chant.");
T(1,"Melismatic","Text setting with {{many notes}} sung on {{one syllable}}.");
F(1,"Order of music history: {{Middle Ages}} → {{Renaissance}} → {{Baroque}} → {{Classical}} → {{Romantic}} → Post-Romantic/Impressionist → Twentieth century.");
F(1,"Order inside the Middle Ages: {{Early Christian period}} → {{Gregorian chant}} → development of {{polyphony}}.");
F(1,"Medieval social hierarchy, top → bottom: {{Pope/Church}} and {{Monarch}}, then Nobles, Knights, Merchants/farmers/craftsmen, Peasants.");
W(1,"Contrast piece played against chant in class: \"Panis Angelicus\" by {{César Franck}}, which has a female voice, instrument, harmony, tonality and clear cadence.");
F(1,"Gregorian chant has no {{female voice}}, no {{instrument}}, no {{harmony}} and no {{rhythm}}; narrow pitch range, speech-like.");
/* ---------- L2 ---------- */
T(2,"Syllabic chant|syllabic","{{One}} note per syllable; direct reading; {{narrow}} pitch range.");
T(2,"Melismatic chant","{{Many}} notes per syllable; complex reading; {{broad}} pitch range.");
F(2,"\"Gloria in excelsis Deo\" is {{syllabic}}; \"Kyrie eleison\" is {{melismatic}}.");
F(2,"Chant is named after Pope {{Gregory the Great|Gregory I|Gregory}}.");
F(2,"Major scale half steps lie between notes {{3–4}} and {{7–8}}; minor scale half steps between {{2–3}} and {{5–6}}.");
F(2,"The authentic church modes are {{Dorian}}, {{Phrygian}}, {{Lydian}} and {{Mixolydian}}; each has a plagal \"Hypo-\" mode.");
F(2,"In modes {{1, 2, 5 and 6}} the B can be flatted.");
F(2,"Chant was sung in the church, by men in {{monasteries}} and by women in {{convents|nunneries}}.");
T(2,"Secular music","Non-church music — the \"{{pop music}}\" of the {{Middle Ages}}.");
/* ---------- L3 ---------- */
F(3,"The seven white-note modes: {{Ionian}}, Dorian, Phrygian, Lydian, Mixolydian, {{Aeolian}}, {{Locrian}}.");
T(3,"Minstrels","Medieval {{secular}} singer-poets; songs of {{love}}, romance or historical events.");
F(3,"French minstrels are the {{Trouvères}} and {{Troubadours}}; German minstrels are the {{Minnesingers}}.");
W(3,"\"Unter der linden\" — {{Walther von der Vogelweide}}, a {{Minnesinger}} song.");
W(3,"\"Latento di Tristano\" — {{Anonymous}}, medieval secular {{dance}} music.");
T(3,"Rhythm","The time domain of music: {{long or short}} durations of tones. Chant has {{none}}.");
T(3,"Meter","Long and short tones repeating in a {{pattern}}; clearly felt in {{dance}}.");
F(3,"Sacred music: place {{church}}, lyrics {{Latin}}, instruments {{no}}. Secular music: place {{castle/palace}}, lyrics {{native language}}, instruments {{yes}}.");
F(3,"Medieval music, {{dance}} and {{poem}} were closely linked.");
/* ---------- L4 ---------- */
T(4,"Organum","The earliest {{polyphonic}} music: a second voice added to a {{Gregorian}} melody at a {{5th|fifth}} or {{4th|fourth}}.");
F(4,"In organum the original chant is the {{principal}} voice and the added voice is the {{organal}} voice.");
F(4,"Three types of organum: {{parallel}}, {{contrary}}, {{crossing}}.");
T(4,"Pythagoras","Proposed the theory of musical {{intervals}}: the {{simpler}} the number ratio, the more consonant the sound.");
F(4,"Interval ratios: octave {{2:1}}, perfect 5th {{3:2}}, perfect 4th {{4:3}}, major 3rd {{5:4}}, minor 3rd {{6:5}}.");
W(4,"\"Rex caeli\" — {{Anonymous}}, {{organum}} with principal voice + organal voice.");
F(4,"Polyphony went from {{improvised}} to {{notated}}; it is the most important feature in the development of {{Western}} music.");
/* ---------- L5 ---------- */
T(5,"Notre Dame School","Paris composers of {{organum}}: {{Léonin|Leonin}} and {{Pérotin|Perotin}}.");
W(5,"{{Léonin}} — \"Alleluia Pascha nostrum\": organum with a {{duplum}} over a sustained {{tenor}}; first known composer of {{polyphony}}.");
W(5,"{{Pérotin}} — \"Viderunt Omnes\": organum expanded to {{four}} voices (quadruplum, triplum, duplum, tenor).");
F(5,"Pérotin was Léonin's {{successor}}; he expanded organum by increasing the number of {{voice parts}}.");
F(5,"The development of organum ended with the invention of {{rhythm notation}}.");
T(5,"Ars Nova","French music of the {{later Middle Ages}}; \"{{new art}}\"; triple meter gives way to {{duple}} meter.");
F(5,"Triple meter (3/4) symbolized the perfection of the {{Trinity}}; Renaissance composers preferred {{duple}} meter (2/4).");
W(5,"{{Guillaume de Machaut}} — \"Ma fin est mon commencement\": a polyphonic {{rondeau|chanson}} whose B section is {{backward|retrograde}} of the A section.");
W(5,"{{Machaut}} — \"La Messe de Nostre Dame\": the Agnus Dei is a polyphonic {{Mass}}.");
F(5,"Machaut composed both {{sacred}} and {{secular}} music and was notable for using {{polyphony}} in secular music.");
F(5,"Baude Cordier wrote a {{heart-shaped}} score of a chanson about {{love}}.");
T(5,"Mass","The most {{solemn}} ritual of the Catholic Church; divided into the {{Ordinary}} (same every day) and the {{Proper}} (varies by day).");
F(5,"The Ordinary of the Mass: {{Kyrie}}, {{Gloria}}, {{Credo}}, {{Sanctus}}, {{Agnus Dei}}.");
F(5,"The Proper of the Mass: {{Introit}}, {{Gradual}}, {{Alleluia|Tract}}, {{Offertory}}, {{Communion}}.");
F(5,"Order of the Mass: {{Introit}} → Kyrie → {{Gloria}} → Gradual → Alleluia → {{Credo}} → Offertory → {{Sanctus}} → Agnus Dei → {{Communion}}.");
W(5,"{{Hildegard of Bingen}} — \"Kyrie\" and \"Alleluia, O virga mediatrix\"; {{Palestrina}} — Gloria from the \"Pope Marcellus Mass\".");
/* ---------- L6 ---------- */
T(6,"A cappella","Voices {{alone}}, with {{no instruments}}; the Renaissance was its golden age.");
T(6,"Imitation","Voices {{echoing}} one another's melody in turn; the basis of Renaissance {{polyphony}}.");
T(6,"Motet","{{Sacred}} polyphony with a {{Latin}} text; composed in {{northern}} Europe; texts praising the {{Virgin Mary}} were popular.");
W(6,"{{Josquin des Prez}} — \"Ave Maria\": a {{motet}} for {{4}} voices (Superius, Altus, Tenor, Bassus) entering by {{imitation}}.");
F(6,"Josquin was born in {{northern}} Europe and worked for courts in {{Italy}}; he wrote motets and Masses.");
T(6,"Madrigal","{{Secular}}, polyphonic, {{a cappella}} music set to {{poetry}}; {{Italian}}.");
F(6,"Two secular genres joining poetry and music: French {{chanson}} and Italian {{madrigal}}.");
T(6,"Part song","A {{separate line}} for {{each singer}}, combined into a harmonious whole.");
T(6,"Word painting","Music that directly reflects the {{meaning}} of the words: \"death\" → {{harsh dissonance}}; \"heaven\", \"star\" → {{ascending}} line.");
W(6,"{{Luca Marenzio}} — \"Solo e pensoso\": a madrigal for {{five}} voices; word painting on \"{{sospirando}}\" (sighing).");
/* ---------- L7 ---------- */
F(7,"Baroque = era of {{absolute monarchy}}; courts modeled on {{Versailles}}, whose {{Hall of Mirrors}} shows the love of elaborate decoration.");
F(7,"Court musical establishment: {{opera}} troupes, {{chapel choirs}}, {{orchestras}}.");
F(7,"Vivaldi was a {{priest}} and composer; Handel was an {{opera impresario}}.");
T(7,"Homophony|homophonic","One {{main melody}} accompanied by {{chords}}.");
F(7,"Polyphony = two or more melodic lines of {{relatively equal}} importance, with {{imitation}}.");
F(7,"Texture over time: Middle Ages {{monophonic}} → Renaissance–Baroque {{polyphonic}} → Classical onward {{homophonic}}.");
W(7,"Renaissance vs. Baroque: {{Josquin}}'s \"Ave Maria\" (polyphony) vs. {{Caccini}}'s \"Amarilli mia bella\" (homophony / monody).");
T(7,"Florentine Camerata","Aristocratic {{humanists}} in {{Florence}} who wanted to revive the music-drama of {{ancient Greece}}, stressing the emotional power of the {{text}}; Giovanni de' {{Bardi}}.");
T(7,"Monody","{{Solo}} melody moving freely over {{simple chords}}; an expressive \"{{new style}}\".");
F(7,"The most notable new genre of the Baroque was {{opera}}.");
T(7,"Figured bass|basso continuo|continuo","A bass line with {{numbers (figures)}} under the notes showing the {{chords}} to play above it.");
/* ---------- L8 ---------- */
T(8,"Opera","Large-scale {{music drama}} combining poetry, acting, scenery, costumes with {{singing}} and {{instrumental}} music.");
T(8,"Libretto","The {{text}} of an opera; earliest ones based on {{mythology}}, epic poetry, ancient history.");
F(8,"Components of opera: orchestral {{overture}}, {{arias}} (lyrical songs), {{recitatives}} (speechlike), and ensembles including {{choruses}}.");
T(8,"Aria","A {{lyrical}} song in an opera.");
T(8,"Recitative","{{Speechlike}} declamation of the text in an opera.");
W(8,"{{Monteverdi}} — \"Orfeo\" (L'Orfeo, favola in musica): legend of {{Orpheus}}, written for the Carnival at {{Mantua}}.");
W(8,"Monteverdi's last opera is \"The Coronation of Poppea\"; the first public opera houses opened in {{Venice}}.");
F(8,"Orfeo plot: Act I wedding joy → Act II Eurydice dies of a {{snake}} bite → Act III Orpheus crosses the lake to the {{Underworld}} → Act IV Orpheus {{looks back}} and loses her → Act V {{Apollo}} takes him to Heaven.");
F(8,"Rulers of the Underworld in Orfeo: {{Pluto|Plutone}} and {{Proserpina}}; the opera ends with the dance {{moresca}}.");
F(8,"Monteverdi stands between the {{Renaissance}} and the {{Baroque}}.");
/* ---------- L9 ---------- */
F(9,"Baroque music drama genres: {{opera}}, {{cantata}}, {{oratorio}}.");
T(9,"Cantata","From {{cantare}} (\"to sing\"); early Italian: 1–2 {{soloists}} with simple accompaniment, built on {{recitativos and arias}}; short; sacred or secular.");
W(9,"{{J. S. Bach}} — \"Coffee Cantata\": a {{secular}} cantata (\"Without my morning coffee…\").");
W(9,"{{J. S. Bach}} — \"Wachet auf, ruft uns die Stimme\", BWV 140: a {{Lutheran church}} cantata that elaborates the weekly {{hymn}}.");
F(9,"Bach's life: born in {{Eisenach}}; Weimar court organist; Cöthen; cantor at St. Thomas Church in {{Leipzig}}; works include St. Matthew Passion and Mass in B Minor.");
T(9,"Oratorio","From \"place of {{prayer}}\"; large-scale dramatic genre with a {{sacred}} text; soloists, chorus, orchestra; {{biblical}} story; {{not staged or costumed}}.");
F(9,"Opera vs. oratorio: both have {{aria and recitative}}; only opera has {{costume, acting, stage}}; only oratorio has a {{narrator (testo)}}.");
T(9,"Testo","The {{narrator}} in an {{oratorio}} (absent in opera).");
T(9,"BWV","The {{work catalogue}} number of {{Bach}}.");
/* ---------- L10 ---------- */
F(10,"The oratorio began in the {{oratory}} (prayer room), where {{Saint Philip Neri}} promoted lay singing.");
W(10,"{{Handel}} (born in {{Halle}}, settled in {{London}}) invented the {{English oratorio}} (Italian + English style; trusted poets; entrepreneurial venture).");
W(10,"{{Handel}} wrote the operas Giulio Cesare, Tamerlano, Rodelinda and the oratorios Saul, Israel in Egypt, Messiah and Jephtha (his last).");
F(10,"Handel became completely {{blind}} and was buried in {{Westminster Abbey}}.");
W(10,"Handel — \"Messiah\": premiere in {{Dublin}}; libretto from {{biblical}} verses; Part 1 {{Christmas}}, Part 2 {{Easter}}, Part 3 {{Redemption}}.");
W(10,"\"Rejoice greatly\" — {{soprano}} aria, Messiah Part {{1}}; \"Hallelujah Chorus\" — Messiah Part {{2}}.");
W(10,"{{Riccardo Broschi}} — \"Ombra fedele\" from \"Idaspe\"; sung by the castrato {{Farinelli}} (film: \"Farinelli, Il Castrato\").");
W(10,"{{Handel}}'s \"Rinaldo\" contains the aria \"Lascia ch'io pianga\" (listening list).");
/* ---------- L11 ---------- */
F(11,"Baroque string makers: {{Stradivarius}}, {{Guarneri}}, {{Amati}}; {{gut}} strings gave a softer but more penetrating sound.");
F(11,"Baroque instrumental music: long flowing lines with {{ornamentation}} (trills, turns); contrast of {{loud and soft}}, solo and ensemble; {{contrapuntal}} texture; {{harpsichord}} for basso continuo.");
T(11,"Concerto","A {{solo}} player (or players) with an {{orchestra}}, built on {{contrast}}.");
T(11,"Concerto grosso","Contrast of a {{small group}} vs. the {{full orchestra}} (orchestra vs. orchestra).");
T(11,"Solo concerto","Contrast of a {{solo, duo or trio}} against the {{orchestra}}.");
F(11,"Three kinds of contrast in a concerto: {{tempo}} (fast–slow–fast), {{sonority}} (orchestra–solo–orchestra), {{loudness}} (f–p–f–p).");
T(11,"Ritornello form","An orchestral {{refrain}} alternating with virtuosic {{solo episodes}}.");
W(11,"{{Vivaldi}} (born in {{Venice}}) wrote over 230 violin concertos; \"The Four Seasons\" = four solo violin concertos.");
T(11,"Program music","Music accompanied by a {{poem}} or story, with the music {{mirroring}} the action described.");
F(11,"Spring, 1st movement: {{solo violin trills|violin trills|trills}} = birds; {{whispering orchestra|whispering strings}} = murmuring brooks; {{minor-key scales|minor scales}} = thunder and lightning.");
W(11,"{{Vivaldi}} — \"Double Concerto\" Op. 3 No. 8, played by {{David and Igor Oistrakh}}.");
T(11,"Tutti","The {{whole ensemble}}.");
/* ---------- L12 ---------- */
T(12,"Baroque suite|suite","A group of short {{dances}} in the {{same key}} with contrasting tempi; a precedent for the Classical {{multimovement}} cycle.");
F(12,"{{Allemande}} — German, duple. {{Courante}} — French, triple, fast. {{Sarabande}} — Spanish, triple, accent on the {{second}} beat. {{Gigue|Jig}} — Ireland/England, {{6/8 or 12/8}}, fast.");
F(12,"Optional dances inserted before the gigue: {{Minuet}}, {{Bourrée}}, {{Passepied}}, {{Gavotte}}.");
W(12,"{{Handel}} — \"Sarabande\" (listening list).");
W(12,"{{Handel}} — \"Water Music\" Suite No. 2 in {{D}}, HWV 349, movement \"Alla Hornpipe\"; played for a royal party on the {{Thames}}.");
F(12,"Alla Hornpipe form: A ({{D major}}) – B ({{B minor}}, strings and woodwinds only) – A, i.e. {{ternary}} form.");
T(12,"Binary form","{{Two}}-part form: {{A-B}}.");
T(12,"Ternary form","{{Three}}-part form: {{A-B-A}}.");
/* ---------- L13 ---------- */
F(13,"Baroque keyboard instruments: the {{organ}} and the {{harpsichord}}.");
F(13,"Free-style keyboard pieces: {{toccata}} and {{prelude}} (show dexterity); organised style: {{fugue}}.");
T(13,"Fugue","An organised keyboard form with {{3 or 4}} voices; a {{theme}} pervades the whole structure, entering {{voice by voice}}.");
T(13,"Subject","The main theme of a fugue, stated {{alone}} at the beginning in {{one}} voice.");
T(13,"Answer","The other voices {{imitating}} the subject, starting on a {{different tone}}.");
/* ---------- L14 ---------- */
F(14,"The Viennese School: {{Haydn}}, {{Mozart}} and {{Beethoven}}.");
F(14,"New challenges of Classical music: exploring the {{major-minor}} system and large-scale instrumental form ({{sonata form|sonata}}).");
F(14,"Social background: {{patronage}} of the aristocracy gave composers security; later music moved from palace to {{concert hall}} with the rise of the {{public concert}}.");
W(14,"Haydn was employed at the {{Eszterháza|Esterhaza}} Palace in {{Hungary}}.");
T(14,"Theme","A musical idea used as a {{building block}}.");
T(14,"Motive|motif","A {{fragment}} of a theme.");
T(14,"Sequence","Repetition of motives at a {{higher or lower}} level.");
F(14,"A theme can be varied through its {{melodic outline|melody}}, {{rhythm}} or {{harmony}}.");
T(14,"Absolute music","Instrumental music that communicates through {{form}}, with no story or text.");
F(14,"Multimovement cycle: I {{Allegro}} in {{sonata-allegro|sonata}} form; II slow, theme and variations or {{A-B-A|ABA}}; III {{minuet and trio}} (later scherzo); IV lively {{sonata-allegro|sonata}} or {{rondo}}.");
T(14,"Chamber music","Music for a {{small ensemble}} of {{2}} to about 10 players.");
F(14,"A string quartet is {{two violins|2 violins}}, a {{viola}} and a {{cello}}.");
F(14,"A piano trio is {{violin}}, piano and {{cello}}.");
W(14,"{{Mozart}} — 12 Variations on \"{{Ah, vous dirai-je Maman|Ah vous dirai-je Maman|Twinkle Twinkle Little Star}}\", K. 265, for {{piano}}.");
W(14,"{{Haydn}} — \"{{Emperor|Kaiser}}\" String Quartet, Op. 76 No. {{3}}; the {{2nd|second}} movement is a theme and variations.");
F(14,"The Emperor Quartet slow movement is based on Haydn's hymn for Emperor {{Franz II|Franz}}, written when {{Napoleon|Napoleonic}}'s armies invaded.");
/* ---------- L15 ---------- */
T(15,"Exposition","Sonata-form section that {{states}} the themes: first theme in the {{tonic}}, bridge, second theme in a {{contrasting|dominant}} key, closing theme; it is {{repeated}}.");
T(15,"Development","Sonata-form section that builds tension through frequent {{modulation}} and {{fragmentation}} of themes and motives.");
T(15,"Recapitulation","Restatement in sonata form: both themes now in the {{tonic}}, often followed by a {{coda}}.");
T(15,"Bridge","Passage that {{modulates}} from the first theme to the second theme's key.");
T(15,"Coda","Closing section added after the {{recapitulation}}.");
T(15,"Minuet","Originally a {{Baroque}} court dance in {{triple|3/4}} meter, used as the {{third}} movement.");
F(15,"Minuet and trio form: {{Minuet}} – {{Trio}} – {{Minuet}}; \"{{Da Capo|D.C.}}\" means from the beginning.");
F(15,"Two popular expanded chamber genres in Mozart's day: {{Divertimento}} and {{Serenade}}.");
W(15,"{{Mozart}} — \"{{Eine kleine Nachtmusik|A Little Night Music}}\", K. 525: a serenade for outdoor entertainment in {{four|4}} movements.");
F(15,"Eine kleine Nachtmusik I: {{sonata-allegro|sonata}} form in {{G}} major; theme 1 is an ascending \"{{rocket}}\" theme; theme 2 is graceful, in {{D}} major.");
F(15,"Eine kleine Nachtmusik III: {{minuet and trio}} form, tempo {{Allegretto}}.");
W(15,"Mozart copied down {{Allegri}}'s \"{{Miserere}}\" note for note after hearing it once.");
/* ---------- L16 ---------- */
T(16,"Sonata","Instrumental work for {{one or two|1 or 2}} instruments in {{three or four|3 or 4}} contrasting movements.");
F(16,"Beethoven was born in {{Bonn}}, moved to {{Vienna}}, and wrote {{32|thirty-two}} piano sonatas and {{9|nine}} symphonies.");
T(16,"Heiligenstadt Testament|Heiligenstadt","Beethoven's famous handwritten document from the time of his {{hearing}} loss.");
F(16,"Beethoven's periods: First — Classical elements from {{Haydn}} and {{Mozart}}; Middle — strong {{dynamic}} contrasts, explosive {{accents}}, longer movements; Third — more {{chromatic}} harmony.");
F(16,"The symphony's roots: the {{Italian}} opera {{overture}} in three sections, {{fast-slow-fast|fast slow fast}}.");
W(16,"{{Haydn}}, \"father of the symphony\", wrote over {{100}} symphonies and established the {{four|4}}-movement structure.");
W(16,"Beethoven's Symphony No. {{3}}, \"{{Eroica}}\", was originally dedicated to {{Napoleon}}.");
W(16,"Beethoven's Symphony No. {{9}}, \"{{Choral}}\", adds vocal soloists and chorus; text: {{Schiller}}'s \"{{Ode to Joy|An die Freude}}\".");
F(16,"Symphony No. 5 main motive: \"{{Fate}} knocking at the door\", rhythm short-short-short-{{long}}; key {{C minor}}, Op. {{67}}.");
F(16,"Symphony No. 5 movements: I {{sonata-allegro|sonata}} form; II {{theme and variations}}; III {{scherzo}} and trio; IV sonata-allegro in {{C major}}.");
F(16,"Fifth Symphony I: theme 2 is lyrical, in the {{woodwinds}}, {{E-flat|Eb}} major; the development opens with a {{horn}} call; the recapitulation has a brief {{oboe}} cadenza.");
/* ---------- L17 ---------- */
T(17,"Opera seria","\"{{Serious}}\" Italian opera on myth and history, mainly {{recitatives}} and {{arias}}, displaying star singers to the {{aristocracy}}.");
T(17,"Opera buffa","Italian {{comic}} opera with everyday plots, in the {{vernacular}}, for a rising {{merchant}} class.");
F(17,"Comic opera by country: England — {{ballad opera}}; Germany — {{Singspiel}}; France — {{opéra comique|opera comique}}; Italy — {{opera buffa}}.");
W(17,"Librettist of opera seria: {{Metastasio|Pietro Metastasio}}.");
W(17,"{{Da Ponte}} wrote the librettos for Don Giovanni, The Marriage of {{Figaro}} and {{Così fan tutte|Cosi fan tutte}}.");
F(17,"Mozart was born in {{Salzburg}}; his father was {{Leopold}}.");
W(17,"{{Mozart}} — \"The {{Magic Flute}}\", K. 620: a {{Singspiel}} and his {{last|final}} opera.");
F(17,"Magic Flute characters: {{Pamina}} is the daughter of the {{Queen of the Night}}; {{Sarastro}} is the priest; {{Tamino}} and {{Papageno}} are the two men.");
/* ---------- L18 ---------- */
F(18,"Classicism stresses {{reason}}, restraint and {{objectivity}}; Romanticism stresses {{emotion}}, excess and {{subjectivity}}.");
F(18,"Romantic music: expanded {{pitch}} and {{dynamic}} range, rapid {{tempo}} change, free {{form}}, relation to {{literature}}.");
T(18,"Lied|Lieder|Art song|Kunstlied","German {{poem}} set for voice with {{piano}} accompaniment.");
F(18,"Lied poets: {{Goethe}}, {{Heine}}, {{Müller|Muller}}; composers: {{Schubert}} → {{Schumann}} → {{Wolf}}, Strauss.");
T(18,"Strophic form|Strophic","The {{same}} melody is repeated for every stanza.");
T(18,"Through-composed|Through composed","Composed from beginning to end {{without}} repetition of large sections.");
T(18,"Modified strophic form|Modified strophic","A melody repeats for some stanzas, with {{new}} material when the poem requires it.");
T(18,"Schubertiad|Schubertiade|Schubertiads","Musical gathering at friends' or sponsors' {{homes}} featuring Schubert.");
W(18,"{{Schubert}} composed more than {{600}} Lieder.");
W(18,"{{Schubert}} — \"{{Erlkönig|Elfking|Erlkonig}}\", D. 328: a {{Lied}} with four characters: narrator, {{father}}, {{child|son}}, {{Elfking}}.");
F(18,"Erlkönig: the piano's rapid repeated octaves in {{triplets}} imitate {{horse's hooves|horse hooves|hooves}}; the father sings in a {{low}} range, the son {{high}}, the Elfking in {{major}} mode.");
F(18,"Berlioz's orchestra (Symphonie fantastique) included {{ophicleides}} and cornets; Tchaikovsky's Nutcracker used the {{celesta}}.");
/* ---------- L19 ---------- */
F(19,"19C piano improvements: {{metal}} frame, higher string tension, better action, range from {{5}} to {{7}} octaves; factory {{mass production}} cut cost.");
T(19,"Character piece|Short lyric piano piece","Short {{lyric}} piano piece in a {{free}}, almost improvisational form.");
T(19,"Nocturne","A character piece whose name means a \"{{night}}\" piece.");
T(19,"Impromptu","A character piece \"on the {{spur of the moment}}\".");
T(19,"Intermezzo","A character piece whose name means \"{{interlude}}\".");
F(19,"Dances turned into piano pieces: Polish {{mazurka}} and {{polonaise}}; Viennese {{waltz}} and scherzo.");
W(19,"{{Liszt}}, a {{Hungarian}} pianist, created the solo piano {{recital}}; the craze around him was \"{{Lisztomania|Liztomania}}\".");
W(19,"{{Liszt}} — \"{{La Campanella}}\" (played by Evgeny Kissin).");
W(19,"{{Chopin}}, \"the {{poet}} of the piano\", was born in {{Poland}} and spent his career in {{Paris}}.");
T(19,"Rubato","\"{{Robbed}} time\": liberties with the rhythm without upsetting the basic {{beat}}.");
W(19,"{{Chopin}} — Ballade No. 2 in {{F}} major, Op. {{38}}.");
W(19,"{{George Sand}}, a novelist, was Chopin's lover.");
/* ---------- L20 ---------- */
T(20,"Program music","Instrumental music with {{literary}} or {{pictorial}} associations; the program is given by the {{composer}} in the title or a note.");
T(20,"Absolute music","Music without a {{program}}, relying entirely on structures of {{sound}}.");
W(20,"Program vs. absolute symphony in class: program — {{Berlioz}}; absolute — {{Brahms}}.");
W(20,"{{Clara Schumann}} — \"Four Fleeting Pieces\", Op. 15: conveys {{mood}} or character.");
W(20,"{{Berlioz}} — \"{{Symphonie fantastique}}\": a {{five|5}}-movement program symphony inspired by the actress {{Harriet Smithson|Smithson}}.");
T(20,"Idée fixe|Idee fixe|Fixed idea","A {{recurrent}} theme representing the {{beloved}}.");
F(20,"Symphonie fantastique: I Reveries, Passions; II A {{Ball}}; III Scene in the {{Fields}}; IV March to the {{Scaffold}}; V Dream of a {{Witches' Sabbath|Witches Sabbath}}.");
F(20,"Symphonie fantastique: in II the idée fixe returns in {{waltz}} time; in IV it appears on the {{clarinet}} before the blade falls; V parodies the {{Dies irae}}.");
W(20,"{{Brahms}} studied with {{Robert Schumann|Schumann}}, settled in {{Vienna}}, and wrote the \"Four Serious Songs\".");
F(20,"Brahms Symphony No. {{3}}, 3rd movement: {{ternary|ABA}} form; the A melody is played by the {{cello|cellos}}, the B figure by the {{woodwinds}}.");
/* ---------- L21 ---------- */
F(21,"Romantic opera styles: Italy — {{love}} stories, simple lyric arias; Germany — {{myth}}, complex melody; France — {{ballet}}, splendid staging.");
F(21,"Italian Romantic opera composers: {{Rossini}} → {{Donizetti}} → {{Bellini}} → {{Verdi}}.");
W(21,"{{Verdi}}, a {{nationalist}}, wrote simple but appealing melodies and intense dramatic situations.");
W(21,"{{Verdi}} — \"{{La Traviata}}\" (\"The Fallen Woman\"), based on a work by {{Dumas|Alexandre Dumas}}, premiered in {{Venice}}.");
F(21,"La Traviata: {{Violetta}} is loved by {{Alfredo}}, whose father is {{Giorgio Germont|Giorgio}}.");
return {CATS,Q};})();
