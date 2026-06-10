const genQuoteBtn = document.getElementById('button');
genQuoteBtn.addEventListener('click', generateQuotes);

function generateQuotes() {
  let quotes = [
    {
      quote:
        'The only limit to our realization of tomorrow is our doubts of today.',
      author: 'Franklin D. Roosevelt',
    },
    {
      quote: 'Do what you can, with what you have, where you are.',
      author: 'Theodore Roosevelt',
    },
    {
      quote: 'Be yourself; everyone else is already taken.',
      author: 'Oscar Wilde',
    },
    {
      quote: 'This above all: to thine own self be true.',
      author: 'William Shakespeare',
    },
    {
      quote: 'Strive not to be a success, but rather to be of value.',
      author: 'Albert Einstein',
    },
    { quote: 'I think, therefore I am.', author: 'René Descartes' },
    {
      quote: 'The only true wisdom is in knowing you know nothing.',
      author: 'Socrates',
    },
    {
      quote: 'Let the beauty of what you love be what you do.',
      author: 'Rumi',
    },
    {
      quote: 'The way to get started is to quit talking and begin doing.',
      author: 'Walt Disney',
    },
    {
      quote: 'To live is the rarest thing in the world. Most people exist.',
      author: 'Oscar Wilde',
    },
    {
      quote: 'Time you enjoy wasting is not wasted time.',
      author: 'Marthe Troly-Curan',
    },
    { quote: 'Everything you can imagine is real.', author: 'Pablo Picasso' },
    {
      quote: 'Simplicity is the ultimate sophistication.',
      author: 'Leonardo da Vinci',
    },
    { quote: 'What we think, we become.', author: 'Buddha' },
    { quote: 'Happiness depends upon ourselves.', author: 'Aristotle' },
    {
      quote: 'Act as if what you do makes a difference. It does.',
      author: 'William James',
    },
    { quote: 'Dream big and dare to fail.', author: 'Norman Vaughan' },
    {
      quote: "It always seems impossible until it's done.",
      author: 'Nelson Mandela',
    },
    {
      quote: "Don't count the days, make the days count.",
      author: 'Muhammad Ali',
    },
    {
      quote: 'Light tomorrow with today!',
      author: 'Elizabeth Barrett Browning',
    },
    { quote: 'Turn your wounds into wisdom.', author: 'Oprah Winfrey' },
    {
      quote: "Change the game, don't let the game change you.",
      author: 'Macklemore',
    },
    {
      quote: 'The power of imagination makes us infinite.',
      author: 'John Muir',
    },
    {
      quote: 'Keep your face always toward the sunshine.',
      author: 'Walt Whitman',
    },
    {
      quote: "Believe you can and you're halfway there.",
      author: 'Theodore Roosevelt',
    },
    { quote: 'Every moment is a fresh beginning.', author: 'T.S. Eliot' },
    {
      quote: 'Never regret anything that made you smile.',
      author: 'Mark Twain',
    },
    { quote: 'Die with memories, not dreams.', author: 'Unknown' },
    { quote: 'Aspire to inspire before we expire.', author: 'Unknown' },
    { quote: 'Everything changes when you change.', author: 'Jim Rohn' },
    { quote: 'Grow through what you go through.', author: 'Unknown' },
    { quote: 'Do it with passion or not at all.', author: 'Unknown' },
    { quote: 'Make each day your masterpiece.', author: 'John Wooden' },
    { quote: 'Fall seven times, stand up eight.', author: 'Japanese Proverb' },
    { quote: 'Yesterday you said tomorrow. Just do it.', author: 'Nike' },
    {
      quote: 'Doubt kills more dreams than failure ever will.',
      author: 'Suzy Kassem',
    },
    { quote: 'If you want it, work for it.', author: 'Unknown' },
    {
      quote: 'Focus on the journey, not the destination.',
      author: 'Greg Anderson',
    },
    {
      quote: 'The mind is everything. What you think you become.',
      author: 'Buddha',
    },
    {
      quote: 'Love all, trust a few, do wrong to none.',
      author: 'William Shakespeare',
    },
    {
      quote: 'Quiet people have the loudest minds.',
      author: 'Stephen Hawking',
    },
    {
      quote: "You miss 100% of the shots you don't take.",
      author: 'Wayne Gretzky',
    },
    {
      quote: 'The standard you walk past is the standard you accept.',
      author: 'David Hurley',
    },
    {
      quote: 'Great expectations are the prelude to great achievements.',
      author: 'Cleanth Brooks',
    },
    { quote: 'Knowledge speaks, but wisdom listens.', author: 'Jimi Hendrix' },
    {
      quote: 'All limitations are self-imposed.',
      author: 'Oliver Wendell Holmes',
    },
    {
      quote: 'Beginnings are usually scary and endings are usually sad.',
      author: 'Sandra Bullock',
    },
    {
      quote: "If it matters to you, you'll find a way.",
      author: 'Charlie Gilkey',
    },
    { quote: 'An unexamined life is not worth living.', author: 'Socrates' },
    {
      quote: 'Reality is merely an illusion, albeit a very persistent one.',
      author: 'Albert Einstein',
    },
  ];
  let randomQuoteSelection = Math.floor(Math.random() * quotes.length);
  console.log(`Random array position ${randomQuoteSelection} selected`);
  let theQuote = quotes[randomQuoteSelection].quote;
  let theAuthor = quotes[randomQuoteSelection].author;
  document.getElementById('quoteText').innerText = theQuote;
  document.getElementById('authorText').innerText = theAuthor;
}
