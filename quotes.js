// Daily Dose of Inspiration
// CodeAlpha Random Quote Generator
// 100 original + 100 famous quotations

const quotes = [];


// Function to add quotes to the collection

function addCategory(category, originals, famous) {

    originals.forEach(text => {
        quotes.push({
            text: text,
            author: "Daily Dose Originals",
            category: category,
            type: "original"
        });
    });

    famous.forEach(([text, author]) => {
        quotes.push({
            text: text,
            author: author,
            category: category,
            type: "famous"
        });
    });
}


// CATEGORY 1: MOTIVATION

addCategory("Motivation", [

    // 10 original quotes

    "Your dreams deserve more than your doubts.",
    "Small steps can take you extraordinary distances.",
    "Begin before your fears convince you to wait.",
    "Your potential is greater than your hesitation.",
    "A difficult beginning does not decide your ending.",
    "Make your determination stronger than your excuses.",
    "Every attempt teaches you something that waiting cannot.",
    "Some breakthroughs begin with an ordinary decision.",
    "Keep building even when nobody is watching.",
    "Let today's effort become tomorrow's confidence."

], [

    // 10 famous quotes

    ["Well done is better than well said.", "Benjamin Franklin"],
    ["Nothing great was ever achieved without enthusiasm.", "Ralph Waldo Emerson"],
    ["To strive, to seek, to find, and not to yield.", "Alfred, Lord Tennyson"],
    ["Our doubts are traitors, and make us lose the good we oft might win, by fearing to attempt.", "William Shakespeare"],
    ["If winter comes, can spring be far behind?", "Percy Bysshe Shelley"],
    ["The secret of getting ahead is getting started.", "Attributed to Mark Twain"],
    ["Energy and persistence conquer all things.", "Benjamin Franklin"],
    ["They can because they think they can.", "Virgil"],
    ["Fortune favors the bold.", "Traditional Latin proverb"],
    ["Act, act in the living Present!", "Henry Wadsworth Longfellow"]

]);


// CATEGORY 2: SELF-LOVE

addCategory("Self-love", [

    // 10 original quotes

    "Your worth is not measured by someone else's attention.",
    "Become a place where your own heart feels welcome.",
    "You deserve kindness on your unfinished days too.",
    "Do not shrink yourself to fit another person's expectations.",
    "You are more than the things you have yet to achieve.",
    "Speak to yourself with the gentleness you offer others.",
    "Your imperfections do not cancel your beauty.",
    "Make room for the person you already are.",
    "Your value remains even when your productivity changes.",
    "Let your relationship with yourself be built on respect."

], [

    // 10 famous quotes

    ["Trust thyself: every heart vibrates to that iron string.", "Ralph Waldo Emerson"],
    ["To thine own self be true.", "William Shakespeare"],
    ["I celebrate myself, and sing myself.", "Walt Whitman"],
    ["I am large, I contain multitudes.", "Walt Whitman"],
    ["To love oneself is the beginning of a lifelong romance.", "Oscar Wilde"],
    ["No one can make you feel inferior without your consent.", "Eleanor Roosevelt"],
    ["Nothing can bring you peace but yourself.", "Ralph Waldo Emerson"],
    ["Insist on yourself; never imitate.", "Ralph Waldo Emerson"],
    ["A man cannot be comfortable without his own approval.", "Mark Twain"],
    ["The soul selects her own society.", "Emily Dickinson"]

]);


// CATEGORY 3: LIFE

addCategory("Life", [

    // 10 original quotes

    "Life is made of moments that rarely announce their importance.",
    "Not every beautiful chapter needs a perfect beginning.",
    "Collect experiences that make your heart feel awake.",
    "Ordinary days often hold extraordinary memories.",
    "You cannot rewrite yesterday, but you can write differently today.",
    "A meaningful life is not necessarily a busy one.",
    "Notice the moments you would miss if they disappeared.",
    "Let your memories contain more than your responsibilities.",
    "Make time for things that cannot be measured in achievements.",
    "Your story is still unfolding beyond the page you are on."

], [

    // 10 famous quotes

    ["All the world's a stage.", "William Shakespeare"],
    ["The unexamined life is not worth living.", "Socrates, as recorded by Plato"],
    ["Forever is composed of nows.", "Emily Dickinson"],
    ["Life is a journey, not a destination.", "Traditional saying"],
    ["The mass of men lead lives of quiet desperation.", "Henry David Thoreau"],
    ["I went to the woods because I wished to live deliberately.", "Henry David Thoreau"],
    ["Life is real! Life is earnest!", "Henry Wadsworth Longfellow"],
    ["The world is too much with us.", "William Wordsworth"],
    ["We are such stuff as dreams are made on.", "William Shakespeare"],
    ["Lost time is never found again.", "Benjamin Franklin"]

]);


// CATEGORY 4: HAPPINESS

addCategory("Happiness", [

    // 10 original quotes

    "Joy does not always arrive with an invitation.",
    "Let small pleasures have a permanent place in your life.",
    "A genuine laugh can brighten an otherwise ordinary day.",
    "Happiness sometimes begins with noticing what is already here.",
    "You do not need a special occasion to celebrate being alive.",
    "Let gratitude remind you of the things ambition overlooks.",
    "A little wonder can make a familiar world feel new.",
    "Happiness need not be impressive to be real.",
    "Allow beautiful moments to be enough on their own.",
    "Some treasures are conversations, sunsets and shared laughter."

], [

    // 10 famous quotes

    ["A thing of beauty is a joy for ever.", "John Keats"],
    ["The best way to cheer yourself up is to try to cheer somebody else up.", "Mark Twain"],
    ["Happiness depends upon ourselves.", "Aristotle"],
    ["A merry heart doeth good like a medicine.", "Proverbs 17:22, King James Version"],
    ["He is richest who is content with the least.", "Attributed to Socrates"],
    ["The most wasted of all days is one without laughter.", "Nicolas Chamfort"],
    ["Enjoy the present hour.", "Horace"],
    ["There is no duty we so much underrate as the duty of being happy.", "Robert Louis Stevenson"],
    ["I wandered lonely as a cloud.", "William Wordsworth"],
    ["My heart leaps up when I behold a rainbow in the sky.", "William Wordsworth"]

]);


// CATEGORY 5: HEALING AND PEACE

addCategory("Healing and Peace", [

    // 10 original quotes

    "Healing does not need to follow someone else's calendar.",
    "Some days, making room for peace is enough.",
    "You can remember the past without living inside it.",
    "Allow yourself to rest without turning rest into a reward.",
    "Not every feeling needs an immediate explanation.",
    "Give your heart time to understand what has changed.",
    "You can let go without pretending something never mattered.",
    "A gentle beginning is still a beginning.",
    "Your difficult days are not the entirety of your story.",
    "Let your recovery be a journey rather than a competition."

], [

    // 10 famous quotes

    ["Hope is the thing with feathers.", "Emily Dickinson"],
    ["To err is human; to forgive, divine.", "Alexander Pope"],
    ["Hope springs eternal in the human breast.", "Alexander Pope"],
    ["Simplify, simplify.", "Henry David Thoreau"],
    ["This too shall pass.", "Traditional proverb"],
    ["Better than a thousand hollow words, is one word that brings peace.", "Dhammapada"],
    ["Rest is not idleness.", "John Lubbock"],
    ["There is a time for everything.", "Ecclesiastes 3:1, paraphrased"],
    ["Blessed are the peacemakers.", "Matthew 5:9"],
    ["Come forth into the light of things, let Nature be your teacher.", "William Wordsworth"]

]);


// CATEGORY 6: CONFIDENCE AND COURAGE

addCategory("Confidence and Courage", [

    // 10 original quotes

    "Courage can speak even when your voice trembles.",
    "Do not wait for fear to disappear before taking a step.",
    "Your voice deserves to be heard before it becomes perfect.",
    "Every skill was once unfamiliar to the person who mastered it.",
    "Trust yourself enough to make an independent decision.",
    "You can be nervous and capable at the same time.",
    "Confidence grows when you keep promises to yourself.",
    "Do not let one unsuccessful attempt define your abilities.",
    "Be willing to surprise yourself.",
    "Standing by your values is a form of confidence."

], [

    // 10 famous quotes

    ["Cowards die many times before their deaths.", "William Shakespeare"],
    ["The only thing we have to fear is fear itself.", "Franklin D. Roosevelt"],
    ["Courage is resistance to fear, mastery of fear, not absence of fear.", "Mark Twain"],
    ["Be not afraid of greatness.", "William Shakespeare"],
    ["He who is brave is free.", "Attributed to Seneca"],
    ["Boldness be my friend.", "William Shakespeare"],
    ["It is never too late to be wise.", "Daniel Defoe"],
    ["The brave man is not he who does not feel afraid, but he who conquers that fear.", "Nelson Mandela"],
    ["I am not afraid of storms, for I am learning how to sail my ship.", "Louisa May Alcott"],
    ["Dare to be wise.", "Horace"]

]);


// CATEGORY 7: SUCCESS AND DISCIPLINE

addCategory("Success and Discipline", [

    // 10 original quotes

    "Build habits that support the future you imagine.",
    "Consistency gives ordinary effort extraordinary possibilities.",
    "Your goals deserve more than occasional attention.",
    "Learning slowly is better than pretending to understand quickly.",
    "Make progress a practice rather than an accident.",
    "Finish small tasks to build trust in your larger ambitions.",
    "Success becomes more meaningful when you understand how you achieved it.",
    "Do not sacrifice understanding for the appearance of progress.",
    "Learn the foundations before reaching for the shortcuts.",
    "Take pride in the knowledge behind your accomplishments."

], [

    // 10 famous quotes

    ["An investment in knowledge pays the best interest.", "Benjamin Franklin"],
    ["Knowledge itself is power.", "Francis Bacon"],
    ["He that can have patience can have what he will.", "Benjamin Franklin"],
    ["Genius is one percent inspiration and ninety-nine percent perspiration.", "Thomas Edison"],
    ["Industry need not wish.", "Benjamin Franklin"],
    ["Diligence is the mother of good luck.", "Benjamin Franklin"],
    ["Never leave that till tomorrow which you can do today.", "Benjamin Franklin"],
    ["By failing to prepare, you are preparing to fail.", "Attributed to Benjamin Franklin"],
    ["Order is Heaven's first law.", "Alexander Pope"],
    ["Little strokes fell great oaks.", "Benjamin Franklin"]

]);


// CATEGORY 8: DREAMS AND AMBITIONS

addCategory("Dreams and Ambitions", [

    // 10 original quotes

    "Outgrowing an old dream can make room for a more meaningful one.",
    "Your imagination can introduce you to a different future.",
    "Do not let familiarity become the boundary of your imagination.",
    "Dreams become clearer when you begin exploring them.",
    "You can build something meaningful from an ordinary idea.",
    "Allow your ambitions to evolve alongside your understanding.",
    "Do not mistake a temporary limitation for a permanent boundary.",
    "Give your ambitions a chance to become memories.",
    "Turn your possibilities into something you can touch.",
    "Your next chapter deserves your participation."

], [

    // 10 famous quotes

    ["We are all in the gutter, but some of us are looking at the stars.", "Oscar Wilde"],
    ["Ah, but a man's reach should exceed his grasp, or what's a heaven for?", "Robert Browning"],
    ["Hold fast to dreams.", "Langston Hughes"],
    ["The future belongs to those who believe in the beauty of their dreams.", "Attributed to Eleanor Roosevelt"],
    ["Go confidently in the direction of your dreams.", "Henry David Thoreau, adapted"],
    ["Not failure, but low aim, is crime.", "James Russell Lowell"],
    ["Hitch your wagon to a star.", "Ralph Waldo Emerson"],
    ["There is a tide in the affairs of men.", "William Shakespeare"],
    ["The mind is its own place.", "John Milton"],
    ["Imagination is more important than knowledge.", "Albert Einstein"]

]);


// CATEGORY 9: PERSONAL GROWTH

addCategory("Personal Growth", [

    // 10 original quotes

    "There is beauty in becoming at your own pace.",
    "Stay curious about the person you have not yet become.",
    "Growth sometimes looks like changing your mind.",
    "Give yourself opportunities to discover unexpected talents.",
    "A new perspective can transform an old problem.",
    "Keep learning beyond the things you are required to know.",
    "The person you are becoming deserves your patience.",
    "Every new skill adds another possibility to your future.",
    "Let your growth make you kinder as well as stronger.",
    "Become someone who never stops discovering what is possible."

], [

    // 10 famous quotes

    ["Knowledge comes, but wisdom lingers.", "Alfred, Lord Tennyson"],
    ["A little learning is a dangerous thing.", "Alexander Pope"],
    ["Reading maketh a full man; conference a ready man; and writing an exact man.", "Francis Bacon"],
    ["A foolish consistency is the hobgoblin of little minds.", "Ralph Waldo Emerson"],
    ["The child is father of the man.", "William Wordsworth"],
    ["Experience is the name every one gives to their mistakes.", "Oscar Wilde"],
    ["I think, therefore I am.", "René Descartes"],
    ["The roots of education are bitter, but the fruit is sweet.", "Attributed to Aristotle"],
    ["Knowing others is intelligence; knowing yourself is true wisdom.", "Lao Tzu, translated"],
    ["He who opens a school door, closes a prison.", "Attributed to Victor Hugo"]

]);


// CATEGORY 10: LOVE AND RELATIONSHIPS

addCategory("Love and Relationships", [

    // 10 original quotes

    "Love should make room for the person you truly are.",
    "Some people make ordinary moments feel like home.",
    "A meaningful connection grows through understanding, not perfection.",
    "Choose relationships where kindness is a habit.",
    "The smallest gestures can carry the deepest affection.",
    "Love is also remembering the little things.",
    "A beautiful friendship makes silence feel comfortable.",
    "Care for people without forgetting to care for yourself.",
    "Let honesty be the foundation of the connections you treasure.",
    "The best relationships leave room for both togetherness and individuality."

], [

    // 10 famous quotes

    ["The course of true love never did run smooth.", "William Shakespeare"],
    ["Love looks not with the eyes, but with the mind.", "William Shakespeare"],
    ["Love is not love which alters when it alteration finds.", "William Shakespeare"],
    ["How do I love thee? Let me count the ways.", "Elizabeth Barrett Browning"],
    ["If I can stop one heart from breaking, I shall not live in vain.", "Emily Dickinson"],
    ["Love is enough.", "William Morris"],
    ["A friend is a person with whom I may be sincere.", "Ralph Waldo Emerson"],
    ["A friend may well be reckoned the masterpiece of nature.", "Ralph Waldo Emerson"],
    ["Friendship is the only cement that will ever hold the world together.", "Woodrow Wilson"],
    ["And now abideth faith, hope, charity, these three; but the greatest of these is charity.", "1 Corinthians 13:13, King James Version"]

]);


