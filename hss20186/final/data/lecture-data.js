// Final exam cards, lectures 14–21. Criteria: exam-prep/question-criteria.md
//   T(lec,"Term|alias","description with {{key details}}")  -> card A: type the TERM / card B: fill the details
//   F(lec,"context sentence with {{key words}}")             -> typed blanks (max 2). "{{~a}} {{~b}}" = either order
//   C(lec,"context + question",["correct","wrong",...],"why") -> multiple choice (first option is correct; shuffled)
const THEORY=(function(){
const CATS={term:{label:"Term",ask:"Which term is this?"},fact:{label:"Blank",ask:""},choice:{label:"Choice",ask:""}};
const Q=[];
const T=(lec,term,text,extra)=>Q.push({cat:"term",lec,term,text,extra});
const F=(lec,text,extra)=>Q.push({cat:"fact",lec,text,extra});
const C=(lec,text,opts,exp)=>Q.push({cat:"choice",lec,text,opts,exp});

/* ================= L14 — Classicism ================= */
F(14,"The {{Viennese}} School of the Classical era: Haydn, Mozart and Beethoven.");
F(14,"Name the three composers of the Viennese School of the Classical era: {{~Haydn}}, {{~Mozart}}, {{~Beethoven}}.");
F(14,"One new challenge for Classical composers was to explore the possibilities of the {{major-minor|major minor|tonal}} system.");
F(14,"The other new challenge was a large-scale form for instrumental music: {{sonata form|sonata}}.");
T(14,"Patronage","Sponsorship by the {{aristocracy|aristocrats|nobility|nobles::merchant class;church;ticket-buying public}}, which gave Classical composers economic security.");
F(14,"Under aristocratic patronage, music was written for {{social::religious;military;public}} events at court.");
C(14,"As Classical music moved from the palace to the concert hall, public audiences wanted the latest works. What was the result?",["Composers became more productive", "Composers relied only on older works", "Works were kept for private court use", "Composers turned back to church music"],"Rise of the public concert → greater productivity.");
C(14,"Which opportunity for women belongs to the social background of the Classical era?",["Professional opera singers, court instrumentalists and music teachers for nobles", "Directing public orchestras and composing for the church only", "Singing in church choirs but never in opera", "Teaching only in public conservatories"],"The slide names the pianist Maria Anna Mozart.");
C(14,"The Classical era treats instrumental music as a \"conversation without words\". What serves as its building block, to be developed afterwards?",["The theme","The libretto","The cadence","The basso continuo"]);
T(14,"Theme","A musical idea used as a {{building block::closing formula;bass line;ornament}} of a work.");
T(14,"Motive|Motif","A fragment of a theme.");
T(14,"Sequence","Repetition of a motive at a {{higher or lower|higher or a lower::louder or softer;faster or slower;major or minor}} level.");
F(14,"Thematic {{development}} gives instrumental music its coherence and logic.");
F(14,"Mozart's variations on \"Ah, vous dirai-je Maman\" show how a theme can be varied: through its melodic outline, its {{~rhythm::harmony;libretto;title}} or its {{~harmony::rhythm;libretto;title}}.");
C(14,"Mozart's piano work on the tune \"Ah, vous dirai-je Maman\" is an example of which procedure?",["Theme and variations", "Sonata-allegro form", "Rondo form", "Minuet and trio"]);
T(14,"Form|Musical form","The structure of a musical conversation; for example sonata, rondo or ABA.");
C(14,"What is said about the forms of the Classical style?",["They are fixed and present a fully worked-out rational argument", "They are free and almost improvisational", "They change freely from one performance to the next", "They are shaped mainly by the words of a poem"]);
F(14,"Classical forms help listeners build {{expectations::memories;opinions;dance steps}} and listening strategies.");
T(14,"Multimovement cycle|Multi-movement cycle","The sequence of sections or movements that instrumental music follows.");
F(14,"Classical thinking contrasts {{program}} music, which communicates a story or text, with {{absolute}} music, which communicates through form.");
C(14,"General scheme of the multimovement cycle: which form does the FIRST movement usually take?",["Sonata-allegro form", "A-B-A form", "Minuet and trio", "Theme and variations"]);
F(14,"The second movement of the cycle contrasts with the first: it is slow and lyrical, in A-B-A form or {{theme and variations|theme & variations}}.");
C(14,"General scheme: the optional dancelike THIRD movement was a minuet and trio in the Classical era. What replaced it later?",["Scherzo and trio","Sonata-rondo","Theme and variations","Gigue"]);
C(14,"General scheme of the multimovement cycle: which forms suit the LAST movement?",["Sonata-allegro, rondo or sonata-rondo", "A-B-A form only", "Minuet and trio only", "Theme and variations on a hymn"]);
T(14,"Theme and variations|Theme & variations|Variations","A form in which some original ideas are {{retained::removed;reversed;doubled}} while others are {{altered::kept;copied;ignored}}.");
T(14,"Chamber music","Music for a small ensemble, from two to about ten players.");
T(14,"String quartet","The most influential Classical chamber genre: two violins, a {{viola}} and a {{cello}}.");
C(14,"Which is said about the string quartet in the Classical era?",["It was enjoyed by a small group of cultivated music lovers", "It was enjoyed mainly by large outdoor crowds", "It served mainly to open operas", "It was a minor genre that the great composers avoided late in life"],"The late quartets of Haydn, Mozart and Beethoven contain most profound music.");
T(14,"Duo sonata","Chamber genre for one string instrument with piano.");
F(14,"The two duo sonata pairings are {{~violin}} with piano and {{~cello}} with piano.");
T(14,"Piano trio","Chamber genre for {{violin}}, piano and {{cello}}.");
F(14,"Haydn's \"Emperor\" Quartet: its second movement is a set of {{variations|theme and variations}} on a hymn for the Austrian emperor {{Franz II|Franz::Joseph II;Leopold II;Napoleon}}.");
C(14,"Why did Haydn write the hymn that appears in the \"Emperor\" Quartet?",["To raise patriotism when Napoleon's armies invaded","To celebrate Napoleon's coronation","As a funeral piece for Mozart","As a dance for an outdoor serenade"],"Gott erhalte Franz den Kaiser became Austria's national anthem.");
C(14,"What status did Haydn's hymn \"Gott erhalte Franz den Kaiser\" have?",["Austrian national anthem", "French revolutionary song", "Lutheran chorale", "Opera aria from The Magic Flute"]);
C(14,"Among the Classical-era timeline works, which pair belongs to Haydn?",["Emperor Quartet and the \"Military\" Symphony","Moonlight Sonata and Symphony No. 5","Don Giovanni and the Requiem","Eine kleine Nachtmusik and a piano concerto in G"]);
C(14,"Which set of works on the Classical-era timeline is by Mozart?",["Eine kleine Nachtmusik, a Piano Concerto in G, Don Giovanni, Requiem","Emperor Quartet, Military Symphony","Moonlight Sonata, Symphony No. 5","Erlkönig, Symphonie fantastique"]);
C(14,"The Classical timeline represents Beethoven with Symphony No. 5 and which piano work?",["Moonlight Sonata","La Campanella","Four Fleeting Pieces","Maple Leaf Rag"]);

/* ================= L15 — Sonata form, minuet, serenade ================= */
T(15,"Exposition","The {{statement::development;restatement;transition}} of sonata form: first theme in the tonic, bridge, second theme in a {{contrasting|dominant::identical;tonic;home}} key, closing theme.");
T(15,"Development","Middle part of sonata form: builds tension through frequent {{modulation}} and the {{fragmentation}} of themes and motives.");
T(15,"Recapitulation","The restatement of sonata form, in which both themes are heard in the {{tonic}}.");
T(15,"Bridge","Passage between the two themes; it {{modulates}} in the first part of sonata form but rarely does so when the material returns.");
T(15,"Coda","An added closing section after the {{recapitulation}}, ending with a cadence in the tonic.");
C(15,"Which belongs to the exposition of sonata-allegro form?",["An optional slow introduction, and usually a repeat of the whole section","Frequent modulation to foreign keys","The second theme transposed to the tonic","A coda with a final cadence in the tonic"]);
C(15,"Where does the closing theme of the exposition cadence?",["In the contrasting key", "In the tonic", "In a series of foreign keys", "It has no cadence"]);
C(15,"How does the recapitulation differ from the exposition?",["The second theme now appears in the tonic", "The second theme moves further to the dominant", "The bridge becomes the main place of modulation", "The first theme returns in a foreign key"]);
F(15,"Before the recapitulation begins, the development makes a transition back to the {{tonic}}.");
F(15,"Name the three main parts of sonata-allegro form in order: {{Exposition}} → {{Development}} → {{Recapitulation}}.");
T(15,"Minuet","Originally a {{Baroque}} court dance in {{triple|3/4}} meter; it became the third movement of the Classical cycle.");
F(15,"The Classical third movement plays the {{Minuet}}, then the {{Trio}}, then the first section again.");
T(15,"Da Capo|D.C.","Instruction to return and play again {{from the beginning::from the trio;from the coda;at half speed}}.");
T(15,"Fine","The mark showing where the piece ends after returning to the start.");
C(15,"The third movement pairs the minuet with a \"trio\". What is the basic meaning of \"trio\"?",["Music for three instruments", "A three-movement concerto", "A song with three stanzas", "A dance in duple meter"],"In minuet and trio form it comes between the two minuets.");
F(15,"Two popular expanded chamber genres in Mozart's day were the {{~divertimento}} and the {{~serenade}}.");
C(15,"Mozart's Eine kleine Nachtmusik was intended for which purpose?",["Public entertainment in outdoor performance","A church service","An opera overture","Private piano practice"]);
C(15,"Eine kleine Nachtmusik, FIRST movement: which form?",["Sonata-allegro form","Minuet and trio","Sectional rondo form","Theme and variations"]);
C(15,"Eine kleine Nachtmusik, SECOND movement (Romanza): which form?",["Rondo form", "Sonata-allegro form", "Minuet and trio", "Theme and variations"]);
C(15,"Eine kleine Nachtmusik, THIRD movement: which form?",["Minuet and trio","Sonata-rondo form","Sonata-allegro form","Through-composed"]);
C(15,"Eine kleine Nachtmusik, FOURTH movement: which form?",["Sonata-rondo form","Minuet and trio","Theme and variations","Strophic form"]);
C(15,"In the first movement of Eine kleine Nachtmusik, how do the two themes contrast?",["An aggressive rising \"rocket\" theme vs. a graceful, less hurried theme", "A graceful opening theme vs. an aggressive \"rocket\" second theme", "Two aggressive rising themes in the same character", "A slow singing theme vs. a hurried repetitive theme"]);
C(15,"Eine kleine Nachtmusik, third movement: how does the trio theme differ from the minuet theme?",["The trio is more lyrical and connected; the minuet is accented and decisive", "The trio is accented and decisive; the minuet is lyrical and connected", "The trio changes to duple meter", "The trio is a set of variations on the minuet"]);

/* ================= L16 — Beethoven ================= */
T(16,"Sonata","Instrumental work for one or two instruments in three or four contrasting {{movements}}; important for {{amateurs::professionals;church choirs;military bands}} at home as well as for concerts.");
C(16,"Besides amateurs at home, for whom was the sonata an important genre?",["Composers such as Mozart and Beethoven performing their own music at concerts", "Opera seria star singers", "Large symphony orchestras", "Church organists accompanying worship"]);
C(16,"Which support helped Beethoven in Vienna?",["Aristocrats and a middle-class public going to concerts","A single church employer","The French court of Napoleon","An opera guild"]);
T(16,"Heiligenstadt Testament|Heiligenstadt","Beethoven's handwritten document connected with his loss of {{hearing::sight;patron;fortune}}.");
F(16,"Beethoven's {{first|early}} period reflects the Classical elements he inherited from Haydn and Mozart.");
F(16,"Beethoven's middle period shows traits closer to Romanticism: strong {{dynamic::rhythmic;textural;tonal}} contrasts, explosive {{accents::rests;trills;cadences}} and longer movements.");
C(16,"Which is a trait of Beethoven's middle period?",["Longer movements", "Shorter movements", "A return to basso continuo", "Avoidance of accents"]);
C(16,"Which describes Beethoven's THIRD period?",["More chromatic harmonies and a skeletal language that transcended his time", "Classical elements inherited from Haydn and Mozart", "A turn to strict Baroque fugue writing alone", "Simple melodies in the manner of Italian opera"]);
T(16,"Symphony","A multimovement work for {{orchestra}}, central to Classical instrumental music.");
F(16,"The symphony grew from the Italian opera {{overture}}, whose three sections followed the order {{fast-slow-fast|fast slow fast}}.");
C(16,"What happened to the three sections of the Italian opera overture?",["First played to introduce an opera, they eventually became separate movements","They turned into recitative and aria","They merged into a single fugue","They became the minuet and trio"]);
F(16,"Called the \"father of the {{symphony}}\", Haydn established its {{four-movement|four movement|4-movement}} structure.");
C(16,"Beethoven's first two symphonies are closest in style to which composers?",["Haydn and Mozart", "Berlioz and Liszt", "Bach and Handel", "Schubert and Schumann"]);
F(16,"Beethoven's Third Symphony, the Eroica, expanded the possibilities of the genre and was originally dedicated to {{Napoleon|Bonaparte}}.");
C(16,"How was Beethoven's Third Symphony quickly interpreted?",["As a personal narrative of individual heroism", "As a funeral work for Napoleon", "As a portrait of country life", "As a religious confession of faith"]);
C(16,"Why did Beethoven tear up the dedication of the Eroica?",["Napoleon declared himself emperor","Napoleon banned his music","The French Revolution had just begun","Haydn criticised the work"],"He had at first admired Napoleon; the original title was Bonaparte.");
C(16,"How did Beethoven's attitude toward Napoleon change after Napoleon rose to power following the French Revolution?",["Great admiration at first, then disillusion", "Hostility at first, then admiration", "Indifference throughout", "Admiration that grew once Napoleon was emperor"]);
C(16,"Which statement about Beethoven's Fifth Symphony is correct?",["It is viewed as a model of the genre that both fits and pushes beyond the Classical cycle", "It adds vocal soloists and a chorus", "It was originally titled Bonaparte", "It follows the three-section overture plan"]);
F(16,"Fifth Symphony: the main motive, described as \"{{Fate::Death;Victory;Love}} knocking at the door\", dominates the symphony.");
C(16,"What is the rhythm of the Fifth Symphony's main motive?",["Short–short–short–long","Long–short–short–short","Short–long–short–long","Long–long–long–short"]);
C(16,"Fifth Symphony: which forms do the SECOND and THIRD movements use?",["Theme and variations; scherzo and trio","Sonata-allegro; rondo","Rondo; minuet and trio","A-B-A song form; fugue"]);
F(16,"The first and last movements of the Fifth Symphony are both in {{sonata-allegro|sonata allegro|sonata}} form.");
C(16,"In the development of the Fifth Symphony's first movement, what is mainly worked on?",["The four-note motive, moved through sequences and varied", "A new lyrical theme unrelated to the opening", "Only the second theme, unchanged", "A dance tune from the third movement"]);
T(16,"Cadenza","A brief solo passage in which one player stands out from the ensemble.");
F(16,"In Beethoven's Ninth, the \"{{Choral::Eroica;Pastoral;Military}}\" Symphony, vocal soloists and a {{chorus|choir}} join the orchestra.");
C(16,"Which text does the finale of Beethoven's Ninth set?",["Schiller's \"Ode to Joy\"", "Goethe's \"Erlkönig\"", "A libretto by Da Ponte", "A Latin Mass"]);
C(16,"What does the finale of the Ninth prophesy?",["A time when all people will be brothers", "Napoleon's final victory", "The return of the aristocracy", "The end of public concerts"]);

/* ================= L17 — Opera and Mozart ================= */
T(17,"Opera seria","Serious, tragic Italian opera inherited from the Baroque, consisting mainly of {{~recitatives|recitative}} and {{~arias|aria}}.");
C(17,"What was opera seria designed to display, and to whom?",["The virtuosity of star singers, to the aristocracy","Everyday humour, to merchants","Ballet spectacle, to the church","Folk tunes, to peasants"]);
C(17,"Which statement about opera seria is correct?",["It was a serious, formalized genre reflecting the society of its time", "It was a comic genre in the vernacular", "It arose to replace recitative with spoken dialogue", "It was written for a merchant-class audience"]);
C(17,"What stories did Metastasio's opera seria librettos tell?",["Stories of kings and heroes", "Everyday middle-class comedy", "Folk tales in local dialect", "Biblical oratorio scenes"]);
T(17,"Opera buffa","Italian {{comic::tragic;sacred;mythological}} opera with down-to-earth plots, sung in the {{vernacular}}.");
F(17,"The audience of opera buffa was a rising {{merchant::aristocratic;peasant;clerical}} class; as the Age of Revolution approached, comic opera became an important social force.");
C(17,"As the Age of Revolution approached, what did comic opera become?",["An important social force", "A private entertainment for the aristocracy", "A form of church music", "A purely instrumental genre"]);
C(17,"Which is NOT a feature of opera buffa?",["Remote concerns of gods and mythological heroes","Farcical situations and humorous dialogue","Popular tunes","Realistic human emotions"]);
C(17,"Which set of features (subject, cast, stage) describes opera SERIA, as opposed to opera buffa?",["Myth and history, many actors, decorated stage","Everyday experience, few actors, simple stage","Everyday experience, many actors, simple stage","Myth and history, few actors, simple stage"]);
C(17,"Which set of features (subject, cast, stage) describes opera BUFFA, as opposed to opera seria?",["Everyday experience, few actors, simple stage","Myth and history, many actors, decorated stage","Myth and history, few actors, decorated stage","Everyday experience, many actors, decorated stage"]);
F(17,"Comic opera took national forms: in Germany it was the {{Singspiel}}, in England the {{ballad}} opera.");
F(17,"The French form of comic opera was the {{opéra comique|opera comique}}; the Italian form was the opera {{buffa}}.");
T(17,"Libretto","The words of an opera that are set to music.");
C(17,"Who wrote the librettos for Don Giovanni, The Marriage of Figaro and Così fan tutte?",["Da Ponte", "Metastasio", "Schiller", "Dumas"]);
C(17,"Opera culminates in Mozart's works. Which group lists three of his operas used as examples?",["Don Giovanni, The Marriage of Figaro, The Magic Flute","Rigoletto, La Traviata, Die Walküre","Orfeo, Rinaldo, The Magic Flute","Don Giovanni, Madame Butterfly, Così fan tutte"]);
C(17,"Which describes Mozart's career and output?",["A freelance musician who contributed to nearly all Classical genres", "A court composer who wrote mainly operas", "A church organist who wrote mainly sacred music", "A Viennese virtuoso who wrote mainly piano sonatas"]);
F(17,"The Magic Flute, Mozart's last opera, belongs to the German genre called {{Singspiel}}.");
C(17,"The Magic Flute: who is Pamina's mother?",["The Queen of the Night","Sarastro","Papageno","Violetta"]);
C(17,"The Magic Flute: which character is the priest?",["Sarastro","Tamino","Papageno","Germont"]);
C(17,"Besides Pamina, Sarastro and the Queen of the Night, which pair are characters of The Magic Flute?",["Tamino and Papageno", "Alfredo and the Baron", "Figaro and Don Giovanni", "Orfeo and Euridice"]);

/* ================= L18 — Romanticism and the Lied ================= */
T(18,"Romanticism|Romantik","The movement that set emotion and feeling against Classical {{reason::emotion;imagination;nature}}, and subjectivity against {{objectivity::tradition;virtuosity;nationalism}}.");
C(18,"Which group describes Romanticism rather than Classicism?",["Exuberance, excess, subjectivity","Restraint, caution, objectivity","Reason, thought, balance","Fixed forms, rational argument, restraint"]);
F(18,"Romantic music expanded the {{~pitch::dynamic;historical;price}} range and the {{~dynamic::pitch;historical;price}} range.");
F(18,"Romantic music also used rapid changes of {{tempo::instrument;key signature;performer}}, free form, and a close relation to {{literature::mathematics;architecture;church ritual}}.");
C(18,"Which social change belongs to Romantic music?",["Music moved from palace and church to the public concert hall and orchestras grew", "Music moved from public halls back to aristocratic courts", "Composers depended more on court patronage than before", "Chamber ensembles replaced the orchestra in concert halls"]);
C(18,"How did the position of musicians change in the Romantic era?",["They gained freedom, and popular solo performers became stars", "They returned to service as court servants", "They stopped performing as soloists", "They worked only for the church"]);
C(18,"The violinist Paganini and the pianist Liszt illustrate which Romantic phenomenon?",["Popular solo performers becoming \"stars\"","Anonymous court musicians","The decline of instrumental music","The return of opera seria"]);
F(18,"The Romantic orchestra's greater {{size::speed;silence;simplicity}} appears in works by Berlioz, Brahms and Tchaikovsky.");
C(18,"On the Romantic timeline, which work is by Tchaikovsky?",["The Nutcracker", "Peer Gynt", "Requiem", "Die Walküre"]);
T(18,"Lied|Lieder|Art song|Kunstlied","A German {{poem}} set for voice with {{piano}} accompaniment.");
C(18,"Three links between music and literature: which pairing is correct for the art song?",["Direct relation of poem and music","Musical expression of a poem without singing","A message communicated by instruments alone","Music with no relation to words"]);
T(18,"Poetic music","Music that is the musical expression of a poem.");
C(18,"In the music–literature scheme, program music is described as:",["A message communicated by music","The direct union of poem and voice","Music without any association","A spoken drama with songs"]);
F(18,"The Lied flourished in Germany and Austria; its common themes were love, {{longing::war;comedy;politics}} and the beauty of {{nature::the city;the court;machines}}.");
C(18,"Whose poems are named as sources of Lieder?",["Goethe, Heine, Müller", "Dumas, Hugo, Austen", "Metastasio, Da Ponte, Dumas", "Shakespeare, Byron, Sand"]);
C(18,"In which order do the great composers of the Lied follow one another?",["Schubert → Schumann → Wolf and Strauss","Wolf → Schubert → Mozart","Brahms → Schubert → Liszt","Schumann → Haydn → Strauss"]);
F(18,"The great appeal of the Romantic art song was partly due to the popularity and availability of the {{piano}}.");
C(18,"Comparing a poem that is spoken with the same poem sung shows what?",["The expressive potential of song", "That poems should not be set to music", "The superiority of instrumental music", "The rules of sonata form"]);
T(18,"Strophic form|Strophic","Song structure in which the same melody is repeated for every stanza.");
T(18,"Through-composed|Through composed","Song composed from beginning to end without repetition of large sections.");
T(18,"Modified strophic form|Modified strophic","A mix: a melody repeats for some stanzas, with new material when the poem requires it.");
F(18,"Name the three song structures: {{~strophic|strophic form}}, {{~through-composed|through composed|through composed form}} and {{~modified strophic|modified strophic form}}.");
T(18,"Schubertiad|Schubertiade|Schubertiads","A musical gathering in the {{homes::churches;opera houses;public squares}} of friends or sponsors where Schubert's music was performed.");
C(18,"What characterises Schubert's Lieder style?",["Somber lyricism and a subtle interaction of voice and accompaniment","Virtuoso choral counterpoint","Plain recitative without accompaniment","Large orchestral program music"]);
C(18,"How is Schubert introduced as a song composer?",["A songwriting prodigy", "A late starter who wrote few songs", "Mainly an opera composer", "A virtuoso who avoided song"]);
C(18,"Which Lied, composed when Schubert was young, brought him public recognition?",["Erlkönig (Elfking)", "In the Lovely Month of May", "Jeanie with the Light Brown Hair", "The Year"]);
F(18,"In Erlkönig, the piano's rapid repeated octaves in {{triplets}} imitate the horse's {{hooves|hoofs::heartbeat;breathing;whip}}.");
C(18,"Erlkönig: which four characters does one singer portray?",["Narrator, father, child, Elfking","Narrator, mother, daughter, priest","Father, son, doctor, Death","Poet, lover, miller, brook"]);
C(18,"Erlkönig: how are father and son distinguished?",["Father in a low range, son in a high range","Father in a high range, son in a low range","Father in major mode, son in a speaking voice","Both in the same range, only the piano changes"]);
C(18,"Erlkönig: how is the Elfking's music set apart?",["Major mode and melodic, cajoling at first, then threatening","Minor mode and speechlike throughout","The lowest range with no accompaniment","A chorus joins for his lines"]);
C(18,"Erlkönig: how does the story end?",["The father reaches home with the child dead in his arms", "The child escapes with the Elfking's daughters", "The father kills the Elfking", "The child wakes from a dream"]);
C(18,"Erlkönig: what does the child's cry do as the story progresses?",["It grows more dissonant and terrified", "It grows calmer as the father reassures", "It repeats unchanged each time", "It fades into silence after the first time"]);
C(18,"Erlkönig: how does the father explain away what the child sees and hears?",["A streak of mist, wind in dry leaves, old willows", "A fever, a dream, the moon", "Thunder, a river, an owl", "Travellers, church bells, shadows of the house"]);
C(18,"Erlkönig: which of these does the Elfking use to lure the child?",["His daughters", "A golden sword", "A magic flute", "A letter from the mother"]);
C(18,"Erlkönig: how does the narrator deliver the ending?",["Almost in speech", "In a soaring aria", "As a duet with the Elfking", "With a repeated refrain"]);
C(18,"On the Romantic timeline, which opera is by Verdi?",["Rigoletto","Die Walküre","Madame Butterfly","Peer Gynt"]);
C(18,"On the Romantic timeline, which opera is by Wagner?",["Die Walküre","Rigoletto","Madame Butterfly","The Nutcracker"]);
C(18,"On the Romantic timeline, which opera is by Puccini?",["Madame Butterfly","Rigoletto","Die Walküre","The Year"]);
C(18,"On the Romantic timeline, which work is by Fanny Mendelssohn Hensel?",["The Year","In the Lovely Month of May","Jeanie with the Light Brown Hair","The Banjo"]);
C(18,"On the Romantic timeline, which work is by Chopin?",["Mazurka in B-flat minor","The Year","Maple Leaf Rag","Peer Gynt"]);
C(18,"On the Romantic timeline, which song is by Robert Schumann?",["In the Lovely Month of May","Jeanie with the Light Brown Hair","Elfking","The Year"]);
C(18,"On the Romantic timeline, which song is by Stephen Foster?",["Jeanie with the Light Brown Hair","In the Lovely Month of May","The Banjo","Maple Leaf Rag"]);
C(18,"On the Romantic timeline, which piano work is by Louis Moreau Gottschalk?",["The Banjo","Maple Leaf Rag","La Campanella","The Year"]);
C(18,"On the Romantic timeline, which work is by Scott Joplin?",["Maple Leaf Rag","The Banjo","Peer Gynt","Prelude to \"The Afternoon of a Faun\""]);
C(18,"On the Romantic timeline, which work is by Grieg?",["Peer Gynt","The Nutcracker","Requiem","Die Walküre"]);
C(18,"On the Romantic timeline, which work is by Gabriel Fauré?",["Requiem","Peer Gynt","Prelude to \"The Afternoon of a Faun\"","Rigoletto"]);
C(18,"On the Romantic timeline, which work is by Debussy?",["Prelude to \"The Afternoon of a Faun\"","Symphonie fantastique","Requiem","The Nutcracker"]);

/* ================= L19 — Piano, Liszt, Chopin ================= */
F(19,"The Romantic era was the piano's golden age: it shaped the taste of the new mass {{public::aristocracy;clergy;court}}, with melody and {{harmony::percussion;orchestration;text}} on one instrument.");
C(19,"What status did the piano reach in Romantic concert life?",["The most important solo instrument in the concert hall", "Mainly a continuo instrument in the orchestra", "An instrument used only in churches", "A rarity found only at court"]);
C(19,"Which technical improvements gave the Romantic piano greater power and range?",["Metal frame, higher string tension, improved action", "Wooden frame, lower string tension, lighter action", "Plucked strings, two manuals, organ stops", "Gut strings, shorter keyboard, softer hammers"]);
F(19,"Factory manufacturing brought {{mass::limited;handmade;court-only}} production of pianos and a reduced {{cost::quality;size;range}}.");
T(19,"Character piece","A short {{lyric::dramatic;polyphonic;orchestral}} piano piece in a {{free::strict;sonata;fugal}}, almost improvisational form.");
C(19,"Which character-piece title means an \"interlude\"?",["Intermezzo","Impromptu","Nocturne","Prelude"]);
C(19,"Which character-piece title suggests something made \"on the spur of the moment\"?",["Impromptu","Intermezzo","Nocturne","Polonaise"]);
C(19,"Which character-piece title means a \"night piece\"?",["Nocturne","Impromptu","Prelude","Mazurka"]);
C(19,"Which group lists character-piece genres?",["Prelude, intermezzo, impromptu, nocturne","Allemande, courante, sarabande, gigue","Recitative, aria, chorus, overture","Mass, motet, madrigal, chanson"]);
F(19,"Piano versions of dances include the Polish {{~mazurka}} and {{~polonaise}}.");
F(19,"Piano versions of dances also include the Viennese {{waltz}} and the {{scherzo}}.");
C(19,"Which group names composers of Romantic piano music?",["Schubert, Chopin, Liszt, Mendelssohn, the Schumanns, Brahms","Monteverdi, Handel, Vivaldi","Rossini, Donizetti, Bellini","Machaut, Josquin, Palestrina"]);
F(19,"Liszt created a new kind of musical event, the solo piano {{recital}}.");
C(19,"Why did Liszt place the piano parallel to the front of the stage?",["So the audience could see his every movement", "So the sound would be softer in the hall", "So he could conduct an orchestra from the keyboard", "So a second pianist could sit beside him"]);
C(19,"Which describes Liszt as a musician?",["A theatrical pianist fascinated by the piano's technical possibilities", "A shy composer who avoided public performance", "A violinist who wrote only chamber music", "A singer famous for Lieder"]);
T(19,"Lisztomania|Liztomania","The frenzy of audiences around a star pianist.");
C(19,"Which work illustrates Liszt's dazzling, difficult piano writing?",["La Campanella","Erlkönig","Four Fleeting Pieces","Eine kleine Nachtmusik"]);
T(19,"Salon","The more private setting for Romantic piano music, alongside the concert hall.");
F(19,"Chopin, \"the {{poet}} of the piano\", wrote music that is central to the pianist's repertory.");
C(19,"Which list matches Chopin's output?",["Ballades, sonatas, études, mazurkas, polonaises, nocturnes","Operas, oratorios and cantatas","Symphonies and string quartets","Lieder cycles and Masses"]);
T(19,"Rubato","\"{{Robbed::Free;Rolling;Broken}} time\": liberties with the rhythm without upsetting the basic {{beat}}.");
C(19,"Chopin's Op. 38 in F major belongs to which genre?",["Ballade", "Nocturne", "Waltz", "Sonata"]);

/* ================= L20 — Program vs. absolute music ================= */
T(20,"Program music","Instrumental music with {{~literary::pictorial;religious;mathematical}} or {{~pictorial::literary;religious;mathematical}} associations; the composer supplies the program in the title or a note.");
T(20,"Absolute music","Music without a story, relying entirely on structures of {{sound::story;words;images}} for its expressive power.");
F(20,"Program music grew from the Romantic wish to reflect the intensity of {{personal::religious;national;scientific}} experience.");
C(20,"Which composer represents program music, against Brahms for absolute music, in the Romantic symphony?",["Berlioz", "Schubert", "Verdi", "Chopin"]);
C(20,"Berlioz's Overture to King Lear is given as program music because it portrays:",["Specific characters and events", "Only the general mood of a work", "Only structures of sound", "A single recurring dance rhythm"]);
C(20,"Clara Schumann's Four Fleeting Pieces show a program of which kind?",["The mood or character of the work", "Specific characters and events of a play", "A story printed in an explanatory note about a hero", "A painting described scene by scene"]);
C(20,"Which two figures did Berlioz greatly admire?",["Beethoven and Shakespeare", "Mozart and Goethe", "Haydn and Schiller", "Verdi and Dumas"]);
C(20,"Who inspired the idée fixe of Symphonie fantastique?",["The actress Harriet Smithson", "The pianist Clara Schumann", "The novelist George Sand", "The pianist Maria Anna Mozart"]);
T(20,"Idée fixe|Idee fixe|Fixed idea","A recurrent theme that stands for the beloved and haunts the artist.");
T(20,"Program symphony","A multimovement orchestral work that follows a story.");
F(20,"Symphonie fantastique is a program symphony in {{five|5}} movements, based on Berlioz's {{personal::religious;national;scientific}} experience.");
C(20,"What sets off the visions in the story of Symphonie fantastique?",["A lovesick young musician takes opium and falls into a heavy sleep","A father rides through the night with his child","A poet reads Shakespeare aloud","A soldier returns from Napoleon's war"]);
C(20,"Symphonie fantastique, movement I (Reveries, Passions): what happens musically?",["The idée fixe is introduced as a soaring melody","The idée fixe is cut off by a blade","The Dies irae is parodied","Two shepherds pipe a duet"]);
C(20,"Symphonie fantastique, movement II (A Ball): which is correct?",["A dance movement in ternary form; the idée fixe returns in waltz time","A march to execution","A pastoral scene with shepherds","A witches' dance with bells"]);
C(20,"Symphonie fantastique, movement III (Scene in the Fields): what mood did Berlioz aim for?",["Sorrowful loneliness","Triumphant joy","Comic farce","Military pride"]);
F(20,"Symphonie fantastique IV (the march to the scaffold): the idée fixe returns for an instant and is interrupted by the fall of the {{blade::curtain;baton;final bell}}.");
C(20,"How does movement IV of Symphonie fantastique end after the fall of the blade?",["Pizzicato bass notes, then loud triumphant chords", "A quiet shepherd duet", "A slow return of the waltz", "A solo voice singing the Dies irae"]);
C(20,"Symphonie fantastique IV: what does the artist dream?",["He has killed his beloved and is led to execution","He dances with her at a ball","He walks with shepherds in the country","He attends her wedding"]);
C(20,"Symphonie fantastique V (Dream of a Witches' Sabbath): what happens to the idée fixe?",["It becomes a vulgar, grotesque tune","It turns into a calm hymn","It disappears completely","It is sung by a soloist"]);
F(20,"The last movement of Symphonie fantastique parodies the chant {{Dies irae}} and combines it with the witches' {{dance::march;prayer;lament}}.");
F(20,"In movement IV of Symphonie fantastique, the first theme later returns {{inverted|in inversion}}.");
C(20,"Symphonie fantastique I: what does the program describe?",["Weariness before meeting the beloved, then volcanic love, delirious suffering and religious consolation", "A summer evening in the country with piping shepherds", "A funeral attended by fearsome spirits", "A brilliant ball where the beloved appears"]);
C(20,"Symphonie fantastique III: what happens in the scene in the fields?",["Calm with two piping shepherds, then painful forebodings when she appears", "A march to the scaffold", "A waltz at a ball", "A witches' dance with tolling bells"]);
C(20,"Symphonie fantastique V: what happens at the sabbath?",["Spirits gather for his funeral and the beloved joins the diabolical dance", "He wins back the beloved at a ball", "Shepherds comfort him in the fields", "He wakes calmly from the opium dream"]);
C(20,"Symphonie fantastique, movement IV: which describes its two main themes?",["A downward minor scale theme and a diabolical march tune", "An upward major scale theme and a diabolical march tune", "A downward minor scale theme and a pastoral pipe tune", "A broad chorale and a graceful waltz"]);
T(20,"Pizzicato","A string technique: the strings are {{plucked::bowed;struck;muted}}.");
C(20,"Which is NOT said about absolute music?",["Its composer supplies a story in an explanatory note","It is music for its own sake","It dominates orchestral concerts","Listeners are free to interpret it individually"]);
C(20,"How did Romantic composers treat the three- or four-movement cycle in absolute music?",["Kept its basic parts but did not always follow the traditional rules", "Abandoned movements altogether", "Followed Classical rules more strictly than before", "Required every movement to be in sonata form"]);
C(20,"Which traits mark absolute music in the Romantic era?",["Lyrical \"singing\" themes, harmonic experiments, individual expression", "Recitative, aria and chorus", "Strict imitation of Classical themes and harmony", "A printed story for every movement"]);
C(20,"Absolute music, \"music for its own sake\", was dominant in which setting?",["Orchestral concerts", "Opera houses", "Church services", "Dance halls"]);
F(20,"Public concert halls led to larger orchestras and therefore to {{longer::shorter;simpler;quieter}}, more {{expansive::compact;fixed;sparse}} structures.");
C(20,"What was Brahms's relationship with Robert and Clara Schumann?",["He studied with Robert, was taken into their home, and later supported Clara", "He taught Robert and later quarrelled with Clara", "He competed with Robert for the same post and avoided the family", "He was Clara's pupil but never met Robert"]);
C(20,"Which work was prompted by Clara Schumann's declining health?",["Brahms's Four Serious Songs","Schumann's Fleeting Pieces","Berlioz's King Lear","Schubert's Erlkönig"]);
C(20,"Brahms's Symphony No. 3, third movement, has which form?",["Ternary (A–B–A')","Sonata-allegro","Theme and variations","Through-composed"]);

/* ================= L21 — Romantic opera ================= */
C(21,"Romantic opera developed national styles. Which describes ITALY?",["Love stories with lyric arias and simple melodies","Myths with complicated melody","Ballet with splendid sets and costumes","Everyday comedy with spoken dialogue"]);
C(21,"Which describes GERMAN Romantic opera?",["Myth, with complicated melody","Love stories with simple melody","Ballet and splendid staging","Ballad tunes in English"]);
C(21,"Which describes FRENCH Romantic opera?",["Ballet and splendid stage decoration and costumes","Myth with complicated melody","Simple arias without scenery","Comic Singspiel"]);
F(21,"Italian Romantic opera did not use the new Romantic {{chromatic}} harmony; it relied on lyric {{arias|aria}}.");
T(21,"Aria","A lyric solo song in an opera.");
C(21,"Which is the chronological order of these Italian opera composers?",["Rossini → Donizetti → Bellini → Verdi", "Rossini → Bellini → Donizetti → Verdi", "Donizetti → Rossini → Bellini → Verdi", "Rossini → Donizetti → Verdi → Bellini"]);
F(21,"Verdi, a {{nationalist::royalist;classicist;mystic}}, tried to preserve {{Italian::German;French;Viennese}} musical styles.");
C(21,"What characterises Verdi's operas?",["Simple but appealing melodies and intense dramatic situations","Complex myths with endless melody","Comic plots with spoken dialogue","Ballet-centred spectacle without arias"]);
F(21,"The title of Verdi's La Traviata means \"The {{Fallen::Forgotten;Chosen;Hidden}} Woman\".");
C(21,"Verdi's La Traviata is based on which work?",["La dame aux camélias by Dumas", "A Midsummer Night's Dream by Shakespeare", "Ode to Joy by Schiller", "A libretto about kings by Metastasio"]);
C(21,"La Traviata: who is the heroine, loved by Alfredo?",["Violetta Valéry","Pamina","Giorgio Germont","Harriet Smithson"]);
C(21,"La Traviata: who loves the heroine Violetta?",["Alfredo Germont", "Tamino", "Papageno", "Sarastro"]);
C(21,"La Traviata: what is Giorgio Germont's relation to Alfredo?",["His father","His patron","His rival","His brother"]);
C(21,"La Traviata: who is Violetta's patron?",["A baron", "Giorgio Germont", "Alfredo", "Her father"]);
return {CATS,Q};})();
const ALIAS={
 "choice|Compare opera seria with opera buffa. Which row is correct for opera SERIA?": "choice|Which set of features (subject, cast, stage) describes opera SERIA, as opposed to opera bu",
 "choice|Compare opera seria with opera buffa. Which row is correct for opera BUFFA?": "choice|Which set of features (subject, cast, stage) describes opera BUFFA, as opposed to opera se",
 "choice|In which order does the slide trace the Lied composers?": "choice|In which order do the great composers of the Lied follow one another?",
 "choice|Which lists the Italian opera composers in the slide's order?": "choice|Which is the chronological order of these Italian opera composers?",
 "choice|Which group lists the three Mozart operas highlighted as examples of opera culminating in ": "choice|Opera culminates in Mozart's works. Which group lists three of his operas used as examples",
 "choice|Which work illustrates Liszt's dazzling, difficult piano writing in class?": "choice|Which work illustrates Liszt's dazzling, difficult piano writing?",
 "choice|Chopin's Op. 38 in F major, heard in class, belongs to which genre?": "choice|Chopin's Op. 38 in F major belongs to which genre?",
 "choice|The Poem & Music discussion compares speaking with singing in order to show what?": "choice|Comparing a poem that is spoken with the same poem sung shows what?",
 "choice|The third movement pairs the minuet with a \"trio\". How does the slide define a trio?": "choice|The third movement pairs the minuet with a \"trio\". What is the basic meaning of \"trio\"?"
};
// MUST: core cards for the night before the exam. "T:Term" = both cards of that term, otherwise a unique piece of the card text.
const MUST={"14": ["T:Theme", "T:Sequence", "T:Chamber music", "T:String quartet", "program}} music, which communicates", "which form does the FIRST movement", "T:Theme and variations"], "15": ["three main parts of sonata-allegro", "T:Exposition", "T:Development", "T:Recapitulation", "T:Minuet", "FIRST movement: which form", "FOURTH movement: which form"], "16": ["T:Heiligenstadt Testament", "THIRD period", "middle period shows", "Italian opera {{overture}}", "father of the", "Why did Beethoven tear up", "knocking at the door", "SECOND and THIRD movements", "Choral"], "17": ["T:Opera seria", "T:Opera buffa", "Singspiel}}, in England", "Which set of features (subject, cast, stage) describes opera SERIA", "Mozart's last opera", "NOT a feature of opera buffa"], "18": ["T:Romanticism", "T:Lied", "T:Strophic form", "T:Through-composed", "T:Schubertiad", "imitate the horse", "four characters", "father and son distinguished", "program music is described as"], "19": ["T:Character piece", "T:Rubato", "solo piano {{recital", "poet}}", "technical improvements", "Polish {{~mazurka", "night piece"], "20": ["T:Program music", "T:Absolute music", "T:Idée fixe", "T:Program symphony", "program symphony in {{five", "movement II (A Ball)", "Dies irae}} and combines", "V (Dream of", "Symphony No. 3, third movement"], "21": ["describes ITALY", "GERMAN Romantic opera", "FRENCH Romantic opera", "Verdi, a {{nationalist", "based on which work", "T:Aria"]};

