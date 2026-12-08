// Final exam: quiz slides of the student presentations after the midterm. Verified against the slides.
// {lec:106 Strings, 107 Classicism, 108 Wind, 109 Romanticism, 110 Orchestra}; opts in slide order; a = index of correct option.
const STUDENT = (function(){
const Q=[];
const M=(lec,q,opts,a,exp)=>Q.push({lec,q,opts,a,exp});
const S=(lec,q,alts,exp)=>Q.push({lec,q,short:alts,exp});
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
M(109,"Which event reshaped Europe's political order after the Napoleonic Wars and formed part of the historical context for rising nationalism?",["The Congress of Vienna","The Congress of Berlin","The Congress of Paris","The Congress of Verona"],0,"");
M(109,"Who called instrumental music \"the most Romantic of all the arts\"?",["Lord Byron","E.T.A. Hoffmann","Victor Hugo"],1,"In his review of Beethoven's Fifth.");
M(109,"In the flower photo, which bouquet stood for the sublime?",["The white peonies","The black roses","Neither: the sublime is always calm and pleasant"],1,"The sublime mixes beauty with awe and fear.");
M(109,"Which of the following is a key characteristic of Romantic art?",["Strict symmetry and rational order","Emotional intensity and individual expression","Complete rejection of nature","Exclusive focus on ancient Greek ideals"],1,"");
M(109,"What does \"the Sublime\" refer to in Romantic art?",["Perfect symmetry and mathematical proportion","The beauty of small decorative objects","Awe and wonder mixed with fear before overwhelming nature","Accurate imitation of classical sculptures"],2,"");
M(109,"Which style did the new Palace of Westminster use to evoke England's political past?",["Ancient Egyptian","Gothic","Modernist","Baroque"],1,"");
/* Orchestra (110) */
M(110,"Which instrument belongs to the woodwind family?",["Violin","Flute","Trumpet","Timpani"],1,"");
M(110,"Which family is usually at the front of an orchestra?",["Brass","Percussion","Woodwinds","Strings"],3,"");
M(110,"When did the modern orchestra begin to develop?",["In the 1600s","In the 1900s","In the 2000s","Last year"],0,"");
M(110,"What changed in many orchestras during the 1800s?",["They stopped using strings","They became larger","They had only one player","They stopped playing music"],1,"");
M(110,"Which pair often led ensembles from within the group before baton conducting became widespread?",["First violinist and keyboard player","Principal trumpet and timpanist","Principal cello and principal bassoon","First horn and principal flute"],0,"Both could guide the ensemble while playing.");
M(110,"The horns enter after a long rest. What helps them come in together?",["A cutoff just before their entrance","A cue given after the horns start","Eye contact and a preparatory gesture just before the entrance","A signal to play louder several measures later"],2,"The cue gives the players a shared moment to enter.");
M(110,"Which piece opens with the famous \"short-short-short-long\" four-note motif?",["Boléro","Beethoven's Symphony No. 5","The Planets","Star Wars (Main Title)"],1,"The \"fate\" motif.");
M(110,"Which piece calls for real cannon fire in its finale?",["The Four Seasons","Boléro","1812 Overture","Mars, the Bringer of War"],2,"Tchaikovsky's cannons.");
return Q;})();
