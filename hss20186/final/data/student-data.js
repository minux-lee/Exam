// Student-presentation quizzes (the exam scope for the student decks). Verified against the slides.
// {lec:101 Renaissance, 102 Voices, 103 Baroque, 104 Keyboard Instruments, 105 Rococo, 106 Strings, 107 Classicism, 108 Wind, 109 Romanticism}; opts in slide order; a = index of correct option.
const STUDENT = (function(){
const Q=[];
const M=(lec,q,opts,a,exp)=>Q.push({lec,q,opts,a,exp});
const S=(lec,q,alts,exp)=>Q.push({lec,q,short:alts,exp});
/* Renaissance (101) */
M(101,"In our course timeline, the Renaissance period is —",["400–1450","1450–1600","1600–1750","1750–1825"],1,"Middle Ages 400–1450 → Renaissance 1450–1600 → Baroque 1600–1750.");
M(101,"Which event of 1453 sent Greek scholars and their manuscripts into Italy?",["The Black Death","The Great Schism","The Fall of Constantinople","The Reformation"],2,"Greek scholars carried classical manuscripts into Italy.");
M(101,"Which core concept of Renaissance philosophy shifted from God-centred medieval thought to celebrate human potential, reason, and individual dignity?",["Scholasticism","Humanism","Absolutism","Mysticism"],1,"Humanism.");
M(101,"Which philosopher analyzed leadership and power as they actually were in The Prince?",["Shakespeare","Erasmus","Niccolò Machiavelli","Galileo"],2,"Machiavelli: realism in politics; beginning of modern political philosophy.");
M(101,"Which of the following is NOT a work from the High Renaissance?",["The Creation of Adam","Mona Lisa","The Holy Trinity","The School of Athens"],2,"The Holy Trinity (Masaccio) is Early Renaissance.");
M(101,"Which correctly matches each period of the Renaissance with its century?",["High Renaissance – 15th century","Early Renaissance – 16th century","Mannerism – late 15th & early 16th century","Proto Renaissance – 14th century"],3,"Proto Renaissance = 14th century.");
M(101,"How did the Renaissance end from an artistic perspective?",["Artists returned to Byzantine icons","Leonardo/Michelangelo/Raphael reached perfection; younger artists broke classical rules → elongated, contorted figures (Mannerism)","Painting was replaced by printing","Perspective was abandoned for flat gold backgrounds"],1,"Mannerism: El Greco, The Disrobing of Christ.");
M(101,"Which building is Renaissance? (A = Cologne Cathedral, B = Villa La Rotonda)",["A — Cologne Cathedral","B — Villa La Rotonda"],1,"Balanced body, classical columns, triangular temple front. Gothic buildings can be symmetrical too, so symmetry alone is not enough.");
M(101,"Which statement about Florence Cathedral's dome (Brunelleschi) is NOT correct?",["It consists of an inner shell and an outer shell","Structural ribs connect the two shells","A full wooden framework supported the dome during construction","The brickwork includes a herringbone pattern"],2,"Built without a full wooden support frame.");
M(101,"What did Galileo see through his telescope that proved not everything orbits the Earth?",["Rings of Saturn","Four moons orbiting Jupiter","A comet passing the Sun","Another Earth-like planet"],1,"Moons circling Jupiter → Earth is not the centre of everything.");
M(101,"Which is TRUE about the scientists of this period?",["They rejected all religion","They already used the modern scientific method","Kepler earned his living casting horoscopes, and Newton wrote extensively on alchemy","They worked mainly for universities, not for wealthy patrons"],2,"");
/* Voices (102) */
M(102,"Which performance is monophonic?",["A choir sings different notes in block chords","A group sings the same melody in unison","A singer performs with piano chords","Two singers perform independent melodies"],1,"One melodic line = monophony.");
M(102,"How did early organum develop from plainchant?",["Singers replaced Latin texts with local languages","Singers performed chant at a faster tempo","Singers added another voice part to the chant","Singers wrote the chant on a four-line staff"],2,"");
M(102,"Which statement is correct?",["Alto and Contralto always mean exactly the same thing","Contralto is a solo voice type, while Alto usually refers to a lower female choral part","Mezzo-soprano is lower than Contralto","Tenor is the lowest male voice type"],1,"");
M(102,"Two singers can have overlapping vocal ranges but still belong to different voice types. Why?",["Voice type is determined only by the highest note a singer can reach","Voice type is determined by the singer's age","Voice type also depends on tessitura, timbre, and vocal weight","Singers with overlapping ranges always belong to the same voice type"],2,"Tessitura = range where a singer is most comfortable.");
M(102,"Which part of the body is the primary sound source for the human voice?",["Tongue","Vocal folds","Oral cavity","Diaphragm"],1,"");
M(102,"A singer changes from \"ah\" to \"ee\". What changes the sound most directly?",["The lungs stop producing airflow","The fundamental frequency doubles","The shape of the vocal tract changes","The vocal folds stop vibrating"],2,"");
/* Baroque (103) */
M(103,"What does the Portuguese word barroco originally mean?",["A golden crown","An irregularly shaped pearl","A round church dome","A musical instrument"],1,"First an insult for strange, over-decorated art.");
M(103,"How did the Catholic Church respond to the Protestant Reformation?",["The Renaissance","The Glorious Revolution","The Counter-Reformation","The Scientific Revolution"],2,"");
M(103,"In a vanitas painting, what does the soap bubble mean?",["The painter loved clean hands","Life is beautiful, but bursts in a moment","A children's birthday party","Expensive Dutch soap"],1,"");
M(103,"Theatrum Mundi: when the curtain falls on the world's stage, what happens to the king and the beggar?",["The king takes a bow alone","The beggar asks for a refund","The stage is sold to a richer theater","Everyone takes off their costume"],3,"King or beggar, it is only a borrowed role.");
M(103,"Life Is a Dream (Calderón): you wake up as a prince, but it might all be a dream. What did Segismundo choose?",["\"It's a dream, I can do anything!\"","Go back to sleep","Act well, even in a dream","Lock his father in the tower"],2,"");
M(103,"Caravaggio plunged scenes into pitch-black darkness with an intense, theatrical beam of light. What is this technique called?",["Sfumato","Tenebrism","Pointillism","Fresco secco"],1,"From tenebroso = dark, shadowy.");
M(103,"Unlike Michelangelo's calm Renaissance David, how did Bernini depict David?",["Taking a peaceful nap after the battle","Sitting casually playing a harp","Caught mid-twist violently slinging the stone, brow furrowed, lips clenched","Hiding behind Goliath's shield"],2,"");
M(103,"In Bernini's Cornaro Chapel, flanking The Ecstasy of Saint Teresa, what unusual feature is built into the side walls?",["Real working organ pipes made of stone","High-relief marble theater boxes where the Cornaro family watches the miracle","Hidden bookshelves filled with Latin poetry","Secret doors reserved only for the Pope"],1,"");
M(103,"What do the curved rows of columns in St. Peter's Square suggest?",["Open arms welcoming people","Walls keeping people out","A road for horse racing"],0,"Bernini; St. Peter's Square = Welcome.");
M(103,"What message did Versailles (Hall of Mirrors) help Louis XIV send to visitors?",["France was wealthy and powerful","The king preferred a simple lifestyle","Decoration was unimportant"],0,"Hall of Mirrors = Power.");
/* Keyboard Instruments (104) */
M(104,"Which statement best describes keyboard instruments?",["They all use strings to produce sound","They are classified by the physical source of sound","They share a keyboard interface used to select and control pitches","They all change dynamics according to how hard the keys are pressed"],2,"");
M(104,"Which keyboard instrument is described? Strings are plucked; bright and clear attack; piano-like touch dynamics are limited; important in Baroque solo music and basso continuo.",["Organ","Clavichord","Harpsichord","Piano"],2,"");
M(104,"Which historical event enabled the piano to become a staple of middle-class living rooms?",["Renaissance Humanism","Industrial Revolution","The Baroque Monarchy"],1,"Mass production and widespread access for the bourgeoisie.");
S(104,"Unlike the quiet Clavichord, what social purpose did the heavily decorated Harpsichord serve during the Baroque era?",["Aristocratic display and status symbol","status symbol","display"],"Aristocratic display and status symbol — used for grand court gatherings, not private reflection.");
M(104,"Which one does NOT appear on the pipe organ?",["Pipes","Stops","Pedals","Strings"],3,"");
M(104,"Which property does NOT appear on the clavichord?",["Vibrato","Hammer","Pedals","Fretting"],2,"As marked on the slide.");
M(104,"Listen: which instrument is playing? (bright, plucked sound; fast repeated notes stay crisp with almost no sustain — Scarlatti, Sonata K. 141)",["Harpsichord","Pipe organ","Fortepiano","Modern piano"],0,"Scarlatti, Sonata K. 141, harpsichord.");
M(104,"Why do harpsichordists use ornaments instead of loud and soft contrast?",["Baroque composers never wrote any dynamic markings","The strings are plucked, so pressing harder barely changes the volume","The harpsichord's sustain pedal blurs all dynamics","Ornaments make each note louder than the others"],1,"A quill plucks the string the same way at any touch — expression comes from ornaments, articulation and timing.");
M(104,"Compared with Mozart's K. 331, what is most typical of Chopin's Op. 35?",["Short, symmetrical phrases with a light texture","Extreme dynamic contrast and deep, pedal-rich bass chords","It was written for the harpsichord","It imitates a Turkish military (Janissary) band"],1,"A and D describe Mozart's Alla Turca. Chopin Op. 35 is dark, dramatic and powerful.");
/* Rococo (105) */
M(105,"What did the French word rocaille originally describe?",["A royal court dance","Rock-and-shell decoration of grottoes and fountains","A type of harpsichord","A pastel paint"],1,"Rococo = rocaille + barocco, first used as an insult.");
M(105,"After Louis XIV died, where did fashionable life move?",["From Paris to Versailles","From Versailles to the salons of Paris","From France to Italy","From the city to the countryside"],1,"The Regent governed from Paris; nobles built private townhouses there.");
S(105,"Who was Louis XV's official favourite and a great patron of Rococo art?",["Madame de Pompadour","Pompadour"],"Backed Boucher, the Encyclopédie and Sèvres porcelain.");
M(105,"Which keyboard instrument gained popularity in the mid-18th century, allowing dynamic control using hammers?",["Organ","Harpsichord","Fortepiano","Accordion"],2,"");
M(105,"What is the primary musical characteristic of Galant style?",["Heavy religious choruses","A single clear melody with simple accompaniment","Extremely loud brass instruments","Complex 8-part polyphonic fugues"],1,"Homophony.");
M(105,"Which image is Rococo art? (Boucher, The Triumph of Venus vs. The Scream vs. a medieval devotional painting)",["A — The Scream","B — Boucher, The Triumph of Venus","C — medieval devotional painting"],1,"Rococo: pastel colour, flowing movement, sensual fantasy.");
M(105,"What defines a Rococo styled room?",["Monumental columns, dark tones, and an imposing ceremonial atmosphere","Bare walls, straight lines, and almost no decoration","Pale colours, curved gilded frames, shell motifs and mirrors"],2,"Light, curves and ornament. Baroque richness → Rococo intimacy.");
/* String Instruments (106) */
M(106,"Which instrument is tuned differently from the other three?",["Violin","Viola","Cello","Double bass"],3,"");
M(106,"Which instrument is usually played differently from the other three?",["Concert harp","Viola","Tenor viol","Cello"],0,"");
M(106,"Why did Marini ask players to bring the two thicker strings closer together?",["To extend the instrument's bass range","To help the bow sound three strings together","To reach higher positions on the fingerboard","To make changes of tuning quicker"],1,"Closer spacing helped the bow reach three strings for three-note chords.");
S(106,"What did a longer fingerboard help nineteenth-century violinists play?",["Higher notes","high notes","higher positions","higher pitches"],"A longer stopping surface for higher positions, closer to the bridge.");
M(106,"What is the hair of a traditional violin bow made from?",["Human hair","Horsehair","Sheep wool","Synthetic silk"],1,"");
M(106,"Which part of the bow adjusts the tension of the horsehair?",["Bridge","Screw","Scroll","Nut"],1,"");
M(106,"What is the musical form of the 2nd movement of Bach's Violin Sonata No.1 in G minor, BWV 1001?",["Fugue","Waltz","March","Lullaby"],0,"");
M(106,"In Mozart's original orchestration for Sinfonia Concertante in E-flat, K. 364, which two solo string instruments converse?",["Violin and Cello","Two violins","Violin and Viola","Cello and Double Bass"],2,"");
/* Classicism (107) */
S(107,"Which Latin word for the highest Roman citizen class gave rise to \"Classicism\"?",["Classicus"],"");
S(107,"Pre-Classical transition: which instrument's widespread adoption led to its popularity?",["Fortepiano","pianoforte","piano"],"");
M(107,"Who wrote \"What Is Enlightenment?\"",["Voltaire","Kant","Goethe"],1,"Immanuel Kant.");
M(107,"Which poem did Beethoven use in Symphony No. 9?",["Ode to Joy","Candide","Werther"],0,"Schiller's poem.");
M(107,"Which painting is Neoclassical?",["Boucher, The Toilet of Venus","David, The Death of Socrates","Turner, Snow Storm: Hannibal Crossing the Alps"],1,"Ancient story, clear outlines, moral lesson. Boucher = Rococo, Turner = Romantic.");
M(107,"What did Romantic painters care about most?",["Reason and order","Emotion and imagination","Playful, luxurious fun","Imitating ancient Greek statues"],1,"");
M(107,"Which is NOT a typical characteristic of Neoclassical architecture?",["Symmetry","Simplicity","Asymmetry","Monumentality"],2,"Asymmetry belongs to Rococo.");
M(107,"Which is NOT a direct background factor for the emergence of Neoclassical architecture?",["Technology and mass production from the Industrial Revolution","Experience of Greek and Roman culture through the Grand Tour","Excavations at Pompeii and Herculaneum","The Enlightenment's emphasis on reason"],0,"");
/* Wind Instruments (108) */
M(108,"Why is the saxophone classified as a woodwind instrument?",["It has a curved tube","It produces sound with a single reed","It has a flared bell","It is played with both hands"],1,"");
M(108,"Which brass instrument has more gradually widening tubing than a trumpet and often carries the melody in a brass band?",["Trombone","Tuba","French horn","Cornet"],3,"");
M(108,"Which innovation helped trumpets and horns play more notes easily?",["Longer bells","Valves","Wooden bodies"],1,"");
M(108,"Why did Renaissance musicians use recorder consorts?",["To make louder outdoor signals","To replace brass instruments","To play high and low musical parts together"],2,"");
M(108,"Same resonance mode, a trombone player extends the slide. What happens to the pitch?",["Pitch rises","Pitch stays the same","Pitch falls","Only volume changes"],2,"Longer air column, lower pitch.");
M(108,"Clarinet and saxophone both use a single reed. What best explains their different register jumps?",["One reed versus two reeds","Cylindrical versus conical bores","Tone holes versus no tone holes","Brass versus wood body"],1,"Cylinder: twelfth; cone: octave.");
M(108,"Which statement is correct?",["Mozart's Clarinet Concerto is written for two solo clarinets","The 3rd and 4th movements of Beethoven's Fifth continue without a break","In the 3rd movement of Symphonie fantastique, the English horn plays offstage","In the final-movement excerpt from Symphonie fantastique, the bassoon plays the idée fixe"],1,"");
M(108,"Which instruments form the solo group in Bach's Brandenburg Concerto No. 2?",["Trumpet, recorder, bassoon, violin","Trumpet, flute, oboe, violin","Trumpet, recorder, oboe, violin","Horn, recorder, oboe, violin"],2,"");
/* Romanticism (109) */
M(109,"Which is NOT a key characteristic of Romanticism?",["Emotion","Imagination","Balance and formal order","Individuality"],2,"Balance and order are Classical ideals.");
M(109,"Which event reshaped Europe's political order after the Napoleonic Wars and fed rising nationalism?",["The Congress of Vienna","The Congress of Berlin","The Congress of Paris","The Congress of Verona"],0,"");
M(109,"Who called instrumental music \"the most Romantic of all the arts\"?",["Lord Byron","E.T.A. Hoffmann","Victor Hugo"],1,"In his review of Beethoven's Fifth.");
M(109,"In the flower photo, which bouquet stood for the sublime?",["The white peonies","The black roses","Neither: the sublime is always calm and pleasant"],1,"The sublime mixes beauty with awe and fear.");
M(109,"Which of the following is a key characteristic of Romantic art?",["Strict symmetry and rational order","Emotional intensity and individual expression","Complete rejection of nature","Exclusive focus on ancient Greek ideals"],1,"");
M(109,"What does \"the Sublime\" refer to in Romantic art?",["Perfect symmetry and mathematical proportion","The beauty of small decorative objects","Awe and wonder mixed with fear before overwhelming nature","Accurate imitation of classical sculptures"],2,"");
M(109,"Which style did the new Palace of Westminster use to evoke England's political past?",["Ancient Egyptian","Gothic","Modernist","Baroque"],1,"");
return Q;})();
