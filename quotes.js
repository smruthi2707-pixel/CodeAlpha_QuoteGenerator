// Daily Dose of Inspiration
// CodeAlpha Random Quote Generator
// 200 famous quotations across 10 categories

const quotes = [];

function addCategory(category, entries) {
    entries.forEach(([text, author, source]) => {
        quotes.push({
            text: text,
            author: author,
            category: category,
            type: "famous",
            source: source
        });
    });
}


// CATEGORY 1: MOTIVATION

addCategory("Motivation", [
    ["Well done is better than well said.", "Benjamin Franklin", "Poor Richard's Almanack"],
    ["Nothing great was ever achieved without enthusiasm.", "Ralph Waldo Emerson", "Circles"],
    ["To strive, to seek, to find, and not to yield.", "Alfred, Lord Tennyson", "Ulysses"],
    ["Our doubts are traitors, and make us lose the good we oft might win, by fearing to attempt.", "William Shakespeare", "Measure for Measure"],
    ["If Winter comes, can Spring be far behind?", "Percy Bysshe Shelley", "Ode to the West Wind"],
    ["Act, act in the living Present!", "Henry Wadsworth Longfellow", "A Psalm of Life"],
    ["Let us, then, be up and doing, with a heart for any fate.", "Henry Wadsworth Longfellow", "A Psalm of Life"],
    ["Still achieving, still pursuing, learn to labor and to wait.", "Henry Wadsworth Longfellow", "A Psalm of Life"],
    ["The readiness is all.", "William Shakespeare", "Hamlet"],
    ["The fault, dear Brutus, is not in our stars, but in ourselves.", "William Shakespeare", "Julius Caesar"],
    ["Awake, arise, or be for ever fallen!", "John Milton", "Paradise Lost"],
    ["Grow old along with me! The best is yet to be.", "Robert Browning", "Rabbi Ben Ezra"],
    ["He who desires but acts not, breeds pestilence.", "William Blake", "The Marriage of Heaven and Hell"],
    ["Do your work, and I shall know you.", "Ralph Waldo Emerson", "Self-Reliance"],
    ["The power which resides in him is new in nature.", "Ralph Waldo Emerson", "Self-Reliance"],
    ["Only that day dawns to which we are awake.", "Henry David Thoreau", "Walden"],
    ["Not knowing when the dawn will come, I open every door.", "Emily Dickinson", "Poems"],
    ["Things without all remedy should be without regard: what's done is done.", "William Shakespeare", "Macbeth"],
    ["Drive thy business, let not that drive thee.", "Benjamin Franklin", "The Way to Wealth"],
    ["I am the master of my fate.", "William Ernest Henley", "Invictus"]
]);


// CATEGORY 2: SELF-LOVE

addCategory("Self-love", [
    ["Trust thyself: every heart vibrates to that iron string.", "Ralph Waldo Emerson", "Self-Reliance"],
    ["To thine own self be true.", "William Shakespeare", "Hamlet"],
    ["I celebrate myself, and sing myself.", "Walt Whitman", "Song of Myself"],
    ["I am large, I contain multitudes.", "Walt Whitman", "Song of Myself"],
    ["To love oneself is the beginning of a lifelong romance.", "Oscar Wilde", "An Ideal Husband"],
    ["Nothing can bring you peace but yourself.", "Ralph Waldo Emerson", "Self-Reliance"],
    ["Insist on yourself; never imitate.", "Ralph Waldo Emerson", "Self-Reliance"],
    ["The Soul selects her own Society.", "Emily Dickinson", "Poems"],
    ["Whoso would be a man must be a nonconformist.", "Ralph Waldo Emerson", "Self-Reliance"],
    ["Nothing is at last sacred but the integrity of your own mind.", "Ralph Waldo Emerson", "Self-Reliance"],
    ["I exist as I am, that is enough.", "Walt Whitman", "Song of Myself"],
    ["I am not an earth nor an adjunct of an earth.", "Walt Whitman", "Song of Myself"],
    ["I sound my barbaric yawp over the roofs of the world.", "Walt Whitman", "Song of Myself"],
    ["I'm Nobody! Who are you?", "Emily Dickinson", "Poems"],
    ["The Soul unto itself is an imperial friend.", "Emily Dickinson", "Poems"],
    ["I am no bird; and no net ensnares me.", "Charlotte Brontë", "Jane Eyre"],
    ["I care for myself.", "Charlotte Brontë", "Jane Eyre"],
    ["I always deserve the best treatment, because I never put up with any other.", "Jane Austen", "Emma"],
    ["Our bodies are our gardens, to the which our wills are gardeners.", "William Shakespeare", "Othello"],
    ["My life is for itself and not for a spectacle.", "Ralph Waldo Emerson", "Self-Reliance"]
]);


// CATEGORY 3: LIFE

addCategory("Life", [
    ["All the world's a stage.", "William Shakespeare", "As You Like It"],
    ["Forever is composed of Nows.", "Emily Dickinson", "Poems"],
    ["The mass of men lead lives of quiet desperation.", "Henry David Thoreau", "Walden"],
    ["I went to the woods because I wished to live deliberately.", "Henry David Thoreau", "Walden"],
    ["Life is real! Life is earnest!", "Henry Wadsworth Longfellow", "A Psalm of Life"],
    ["The world is too much with us; late and soon.", "William Wordsworth", "The World Is Too Much with Us"],
    ["We are such stuff as dreams are made on.", "William Shakespeare", "The Tempest"],
    ["Lost time is never found again.", "Benjamin Franklin", "Poor Richard's Almanack"],
    ["Sweet are the uses of adversity.", "William Shakespeare", "As You Like It"],
    ["There is nothing either good or bad, but thinking makes it so.", "William Shakespeare", "Hamlet"],
    ["Our life is frittered away by detail.", "Henry David Thoreau", "Walden"],
    ["The sun is but a morning star.", "Henry David Thoreau", "Walden"],
    ["And 'tis my faith that every flower enjoys the air it breathes.", "William Wordsworth", "Lines Written in Early Spring"],
    ["A thing of beauty is a joy for ever.", "John Keats", "Endymion"],
    ["Beauty is truth, truth beauty.", "John Keats", "Ode on a Grecian Urn"],
    ["To see a World in a Grain of Sand and a Heaven in a Wild Flower.", "William Blake", "Auguries of Innocence"],
    ["Man was made for Joy and Woe.", "William Blake", "Auguries of Innocence"],
    ["There are more things in heaven and earth, Horatio, than are dreamt of in your philosophy.", "William Shakespeare", "Hamlet"],
    ["Nowadays people know the price of everything and the value of nothing.", "Oscar Wilde", "The Picture of Dorian Gray"],
    ["What do we live for, if it is not to make life less difficult to each other?", "George Eliot", "Middlemarch"]
]);


// CATEGORY 4: HAPPINESS

addCategory("Happiness", [
    ["And then my heart with pleasure fills, and dances with the daffodils.", "William Wordsworth", "I Wandered Lonely as a Cloud"],
    ["My heart leaps up when I behold a rainbow in the sky.", "William Wordsworth", "My Heart Leaps Up"],
    ["There is no duty we so much underrate as the duty of being happy.", "Robert Louis Stevenson", "An Apology for Idlers"],
    ["When the green woods laugh with the voice of joy.", "William Blake", "Songs of Innocence: Laughing Song"],
    ["I happy am, Joy is my name.", "William Blake", "Songs of Innocence: Infant Joy"],
    ["The sun does arise, and make happy the skies.", "William Blake", "Songs of Innocence: The Echoing Green"],
    ["A poet could not but be gay, in such a jocund company.", "William Wordsworth", "I Wandered Lonely as a Cloud"],
    ["Thou wast not born for death, immortal Bird!", "John Keats", "Ode to a Nightingale"],
    ["Where are the songs of Spring? Ay, where are they? Think not of them, thou hast thy music too.", "John Keats", "To Autumn"],
    ["The world is so full of a number of things, I'm sure we should all be as happy as kings.", "Robert Louis Stevenson", "A Child's Garden of Verses"],
    ["I dearly love a laugh.", "Jane Austen", "Pride and Prejudice"],
    ["To sit in the shade on a fine day, and look upon verdure, is the most perfect refreshment.", "Jane Austen", "Mansfield Park"],
    ["With mirth and laughter let old wrinkles come.", "William Shakespeare", "The Merchant of Venice"],
    ["Journeys end in lovers meeting.", "William Shakespeare", "Twelfth Night"],
    ["Under the greenwood tree, who loves to lie with me.", "William Shakespeare", "As You Like It"],
    ["A little Madness in the Spring is wholesome even for the King.", "Emily Dickinson", "Poems"],
    ["To make a prairie it takes a clover and one bee.", "Emily Dickinson", "Poems"],
    ["I believe a leaf of grass is no less than the journey-work of the stars.", "Walt Whitman", "Song of Myself"],
    ["The music in my heart I bore, long after it was heard no more.", "William Wordsworth", "The Solitary Reaper"],
    ["Content makes poor men rich; discontent makes rich men poor.", "Benjamin Franklin", "Poor Richard's Almanack"]
]);


// CATEGORY 5: HEALING AND PEACE

addCategory("Healing and Peace", [
    ["Hope is the thing with feathers.", "Emily Dickinson", "Poems"],
    ["To err is human; to forgive, divine.", "Alexander Pope", "An Essay on Criticism"],
    ["Hope springs eternal in the human breast.", "Alexander Pope", "An Essay on Man"],
    ["Simplify, simplify.", "Henry David Thoreau", "Walden"],
    ["Rest is not idleness.", "John Lubbock", "The Use of Life"],
    ["Come forth into the light of things, let Nature be your teacher.", "William Wordsworth", "The Tables Turned"],
    ["That best portion of a good man's life, his little, nameless, unremembered acts of kindness and of love.", "William Wordsworth", "Lines Composed a Few Miles above Tintern Abbey"],
    ["Nature never did betray the heart that loved her.", "William Wordsworth", "Lines Composed a Few Miles above Tintern Abbey"],
    ["The quality of mercy is not strained.", "William Shakespeare", "The Merchant of Venice"],
    ["It droppeth as the gentle rain from heaven upon the place beneath.", "William Shakespeare", "The Merchant of Venice"],
    ["Let us not burden our remembrances with a heaviness that's gone.", "William Shakespeare", "The Tempest"],
    ["The purest treasure mortal times afford is spotless reputation.", "William Shakespeare", "Richard II"],
    ["They also serve who only stand and wait.", "John Milton", "When I Consider How My Light Is Spent"],
    ["After great pain, a formal feeling comes.", "Emily Dickinson", "Poems"],
    ["The heart asks pleasure first, and then, excuse from pain.", "Emily Dickinson", "Poems"],
    ["Our sweetest songs are those that tell of saddest thought.", "Percy Bysshe Shelley", "To a Skylark"],
    ["There lives more faith in honest doubt, believe me, than in half the creeds.", "Alfred, Lord Tennyson", "In Memoriam A.H.H."],
    ["Better by far you should forget and smile than that you should remember and be sad.", "Christina Rossetti", "Remember"],
    ["We will grieve not, rather find strength in what remains behind.", "William Wordsworth", "Ode: Intimations of Immortality"],
    ["Away! away! for I will fly to thee.", "John Keats", "Ode to a Nightingale"]
]);


// CATEGORY 6: CONFIDENCE AND COURAGE

addCategory("Confidence and Courage", [
    ["Cowards die many times before their deaths.", "William Shakespeare", "Julius Caesar"],
    ["The valiant never taste of death but once.", "William Shakespeare", "Julius Caesar"],
    ["Courage is resistance to fear, mastery of fear, not absence of fear.", "Mark Twain", "Pudd'nhead Wilson"],
    ["Be not afraid of greatness.", "William Shakespeare", "Twelfth Night"],
    ["Boldness be my friend.", "William Shakespeare", "Cymbeline"],
    ["I am the captain of my soul.", "William Ernest Henley", "Invictus"],
    ["My head is bloody, but unbowed.", "William Ernest Henley", "Invictus"],
    ["I have not winced nor cried aloud.", "William Ernest Henley", "Invictus"],
    ["Screw your courage to the sticking-place, and we'll not fail.", "William Shakespeare", "Macbeth"],
    ["What a piece of work is a man!", "William Shakespeare", "Hamlet"],
    ["Once more unto the breach, dear friends, once more.", "William Shakespeare", "Henry V"],
    ["All things are ready, if our minds be so.", "William Shakespeare", "Henry V"],
    ["Speak what you think now in hard words.", "Ralph Waldo Emerson", "Self-Reliance"],
    ["Society everywhere is in conspiracy against the manhood of every one of its members.", "Ralph Waldo Emerson", "Self-Reliance"],
    ["We never know how high we are till we are called to rise.", "Emily Dickinson", "Poems"],
    ["Afoot and light-hearted I take to the open road.", "Walt Whitman", "Song of the Open Road"],
    ["Henceforth I ask not good-fortune, I myself am good-fortune.", "Walt Whitman", "Song of the Open Road"],
    ["What though the field be lost? All is not lost.", "John Milton", "Paradise Lost"],
    ["I can live alone, if self-respect, and circumstances require me so to do.", "Charlotte Brontë", "Jane Eyre"],
    ["Be just, and fear not.", "William Shakespeare", "Henry VIII"]
]);


// CATEGORY 7: SUCCESS AND DISCIPLINE

addCategory("Success and Discipline", [
    ["He that can have patience can have what he will.", "Benjamin Franklin", "Poor Richard's Almanack"],
    ["Industry need not wish.", "Benjamin Franklin", "Poor Richard's Almanack"],
    ["Diligence is the mother of good luck.", "Benjamin Franklin", "The Way to Wealth"],
    ["Little strokes fell great oaks.", "Benjamin Franklin", "The Way to Wealth"],
    ["Order is Heaven's first law.", "Alexander Pope", "An Essay on Man"],
    ["There are no gains without pains.", "Benjamin Franklin", "The Way to Wealth"],
    ["One today is worth two tomorrows.", "Benjamin Franklin", "The Way to Wealth"],
    ["A small leak will sink a great ship.", "Benjamin Franklin", "The Way to Wealth"],
    ["If you would be wealthy, think of saving as well as getting.", "Benjamin Franklin", "The Way to Wealth"],
    ["Sloth makes all things difficult, but industry all easy.", "Benjamin Franklin", "The Way to Wealth"],
    ["He that rises late must trot all day.", "Benjamin Franklin", "The Way to Wealth"],
    ["Plough deep while sluggards sleep.", "Benjamin Franklin", "The Way to Wealth"],
    ["Early to bed and early to rise, makes a man healthy, wealthy and wise.", "Benjamin Franklin", "The Way to Wealth"],
    ["Men of few words are the best men.", "William Shakespeare", "Henry V"],
    ["Suit the action to the word, the word to the action.", "William Shakespeare", "Hamlet"],
    ["Studies serve for delight, for ornament, and for ability.", "Francis Bacon", "Of Studies"],
    ["Crafty men contemn studies, simple men admire them, and wise men use them.", "Francis Bacon", "Of Studies"],
    ["The heights by great men reached and kept were not attained by sudden flight.", "Henry Wadsworth Longfellow", "The Ladder of St. Augustine"],
    ["Build to-day, then, strong and sure, with a firm and ample base.", "Henry Wadsworth Longfellow", "The Builders"],
    ["Perseverance, dear my lord, keeps honour bright.", "William Shakespeare", "Troilus and Cressida"]
]);


// CATEGORY 8: DREAMS AND AMBITIONS

addCategory("Dreams and Ambitions", [
    ["We are all in the gutter, but some of us are looking at the stars.", "Oscar Wilde", "Lady Windermere's Fan"],
    ["Ah, but a man's reach should exceed his grasp, or what's a heaven for?", "Robert Browning", "Andrea del Sarto"],
    ["Hitch your wagon to a star.", "Ralph Waldo Emerson", "Civilization"],
    ["There is a tide in the affairs of men.", "William Shakespeare", "Julius Caesar"],
    ["The mind is its own place.", "John Milton", "Paradise Lost"],
    ["If you have built castles in the air, your work need not be lost; that is where they should be.", "Henry David Thoreau", "Walden"],
    ["Now put the foundations under them.", "Henry David Thoreau", "Walden"],
    ["I learned this, at least, by my experiment: that if one advances confidently in the direction of his dreams, and endeavors to live the life which he has imagined, he will meet with a success unexpected in common hours.", "Henry David Thoreau", "Walden"],
    ["I cannot rest from travel: I will drink life to the lees.", "Alfred, Lord Tennyson", "Ulysses"],
    ["Come, my friends, 'tis not too late to seek a newer world.", "Alfred, Lord Tennyson", "Ulysses"],
    ["My purpose holds to sail beyond the sunset.", "Alfred, Lord Tennyson", "Ulysses"],
    ["How dull it is to pause, to make an end, to rust unburnish'd, not to shine in use!", "Alfred, Lord Tennyson", "Ulysses"],
    ["The lunatic, the lover, and the poet, are of imagination all compact.", "William Shakespeare", "A Midsummer Night's Dream"],
    ["The poet's eye, in a fine frenzy rolling, doth glance from heaven to earth, from earth to heaven.", "William Shakespeare", "A Midsummer Night's Dream"],
    ["I dwell in Possibility.", "Emily Dickinson", "Poems"],
    ["The long brown path before me leading wherever I choose.", "Walt Whitman", "Song of the Open Road"],
    ["I tramp a perpetual journey.", "Walt Whitman", "Song of Myself"],
    ["What is now proved was once only imagined.", "William Blake", "The Marriage of Heaven and Hell"],
    ["The road of excess leads to the palace of wisdom.", "William Blake", "The Marriage of Heaven and Hell"],
    ["All that we see or seem is but a dream within a dream.", "Edgar Allan Poe", "A Dream Within a Dream"]
]);


// CATEGORY 9: PERSONAL GROWTH

addCategory("Personal Growth", [
    ["Knowledge comes, but wisdom lingers.", "Alfred, Lord Tennyson", "Locksley Hall"],
    ["A little learning is a dangerous thing.", "Alexander Pope", "An Essay on Criticism"],
    ["Reading maketh a full man; conference a ready man; and writing an exact man.", "Francis Bacon", "Of Studies"],
    ["A foolish consistency is the hobgoblin of little minds.", "Ralph Waldo Emerson", "Self-Reliance"],
    ["The Child is father of the Man.", "William Wordsworth", "My Heart Leaps Up"],
    ["Experience is the name every one gives to their mistakes.", "Oscar Wilde", "Lady Windermere's Fan"],
    ["Some books are to be tasted, others to be swallowed, and some few to be chewed and digested.", "Francis Bacon", "Of Studies"],
    ["Histories make men wise; poets witty; the mathematics subtile.", "Francis Bacon", "Of Studies"],
    ["Read not to contradict and confute; nor to believe and take for granted; nor to find talk and discourse; but to weigh and consider.", "Francis Bacon", "Of Studies"],
    ["True wit is Nature to advantage dressed.", "Alexander Pope", "An Essay on Criticism"],
    ["Good nature and good sense must ever join.", "Alexander Pope", "An Essay on Criticism"],
    ["The fool who persists in his folly will become wise.", "William Blake", "The Marriage of Heaven and Hell"],
    ["You never know what is enough unless you know what is more than enough.", "William Blake", "The Marriage of Heaven and Hell"],
    ["Envy is ignorance; imitation is suicide.", "Ralph Waldo Emerson", "Self-Reliance"],
    ["To be great is to be misunderstood.", "Ralph Waldo Emerson", "Self-Reliance"],
    ["How many a man has dated a new era in his life from the reading of a book!", "Henry David Thoreau", "Walden"],
    ["Brevity is the soul of wit.", "William Shakespeare", "Hamlet"],
    ["The fool doth think he is wise, but the wise man knows himself to be a fool.", "William Shakespeare", "As You Like It"],
    ["Negative Capability, that is when man is capable of being in uncertainties, Mysteries, doubts, without any irritable reaching after fact and reason.", "John Keats", "Letter to George and Thomas Keats, December 1817"],
    ["Tell all the truth but tell it slant.", "Emily Dickinson", "Poems"]
]);


// CATEGORY 10: LOVE AND RELATIONSHIPS

addCategory("Love and Relationships", [
    ["The course of true love never did run smooth.", "William Shakespeare", "A Midsummer Night's Dream"],
    ["Love looks not with the eyes, but with the mind.", "William Shakespeare", "A Midsummer Night's Dream"],
    ["Love is not love which alters when it alteration finds.", "William Shakespeare", "Sonnet 116"],
    ["How do I love thee? Let me count the ways.", "Elizabeth Barrett Browning", "Sonnets from the Portuguese 43"],
    ["If I can stop one heart from breaking, I shall not live in vain.", "Emily Dickinson", "Poems"],
    ["Love is enough.", "William Morris", "Love Is Enough"],
    ["A friend is a person with whom I may be sincere.", "Ralph Waldo Emerson", "Friendship"],
    ["A friend may well be reckoned the masterpiece of nature.", "Ralph Waldo Emerson", "Friendship"],
    ["Love's not Time's fool.", "William Shakespeare", "Sonnet 116"],
    ["Shall I compare thee to a summer's day?", "William Shakespeare", "Sonnet 18"],
    ["For thy sweet love remembered such wealth brings that then I scorn to change my state with kings.", "William Shakespeare", "Sonnet 29"],
    ["But if the while I think on thee, dear friend, all losses are restored and sorrows end.", "William Shakespeare", "Sonnet 30"],
    ["It is an ever-fixed mark that looks on tempests and is never shaken.", "William Shakespeare", "Sonnet 116"],
    ["O my Luve is like a red, red rose that's newly sprung in June.", "Robert Burns", "A Red, Red Rose"],
    ["'Tis better to have loved and lost than never to have loved at all.", "Alfred, Lord Tennyson", "In Memoriam A.H.H."],
    ["You must allow me to tell you how ardently I admire and love you.", "Jane Austen", "Pride and Prejudice"],
    ["You pierce my soul. I am half agony, half hope.", "Jane Austen", "Persuasion"],
    ["Every atom of your flesh is as dear to me as my own.", "Charlotte Brontë", "Jane Eyre"],
    ["That Love is all there is, is all we know of Love.", "Emily Dickinson", "Poems"],
    ["Nothing in the world is single.", "Percy Bysshe Shelley", "Love's Philosophy"]
]);