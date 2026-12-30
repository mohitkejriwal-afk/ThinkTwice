// questions.js = the DATA: every question in the app.
//
// Each question has five parts:
//   q:     the question
//   hints: one or more hints (Easy has two, Medium and Hard have one)
//   a:     the answer
//   ok:    words that count as correct when typed. For number answers, use digits: "5"
//   why:   a short explanation
//
// To add a question, copy a whole { ... }, line, paste it below, and edit the
// words inside the "quotes". Keep the quotes and commas exactly where they are.

const QUESTIONS = {
  "6-8": {
    "Maths": {
      "Easy": [
        { q: "There are 3 mangoes on a table. You take away 2. How many mangoes do you have?",
          hints: ["Read the last three words again.", "Who is holding the mangoes you took?"],
          a: "2 mangoes",
          ok: ["2"],
          why: "You took 2, so you have 2. The question didn't ask how many were left on the table." },
        { q: "Which is heavier: a kilo of feathers or a kilo of stones?",
          hints: ["Feathers are light, but how many would you need?", "Look at the word that appears twice."],
          a: "They weigh the same",
          ok: ["same", "equal", "neither", "both"],
          why: "A kilo is a kilo. You would just need a giant pile of feathers." },
        { q: "Some months have 31 days and some have 30. How many months have 28 days?",
          hints: ["It isn't only February.", "Does January have a 28th day?"],
          a: "All 12",
          ok: ["12", "all", "every"],
          why: "Every month has at least 28 days. Most have a few more." }
      ],
      "Medium": [
        { q: "5 birds are sitting on a wall. 2 of them decide to fly away. How many birds are on the wall?",
          hints: ["Is deciding the same as doing?"],
          a: "5 birds",
          ok: ["5"],
          why: "They only decided to fly. Nobody has left yet!" },
        { q: "One egg takes 10 minutes to boil. How long do 3 eggs take in the same pot, all together?",
          hints: ["Do the eggs have to wait for each other?"],
          a: "About 10 minutes",
          ok: ["10"],
          why: "They all boil at the same time, so you don't add the minutes up." },
        { q: "Riya has 4 brothers. Each brother has 1 sister. How many children are in the family?",
          hints: ["Who is each brother's sister?"],
          a: "5 children",
          ok: ["5"],
          why: "All 4 brothers share the same sister, Riya. 4 + 1 = 5." }
      ],
      "Hard": [
        { q: "I am a number. Turn me upside down and I get bigger by 3. What number am I?",
          hints: ["Try writing the numbers 1 to 9 and turning the paper around."],
          a: "6",
          ok: ["6"],
          why: "Upside down, 6 looks like 9, and 9 is 3 more than 6." },
        { q: "You have one long, straight ribbon. How many cuts do you need to make 4 pieces?",
          hints: ["How many pieces do you get after just one cut?"],
          a: "3 cuts",
          ok: ["3"],
          why: "One cut already gives 2 pieces. Every cut after that adds one more." },
        { q: "A snail is climbing 5 steps. Each day it goes up 3 steps. Each night it slips down 2. On which day does it reach the top?",
          hints: ["Draw the steps. Once it is at the top, does it still slip?"],
          a: "Day 3",
          ok: ["3"],
          why: "It starts day 2 on step 1 and day 3 on step 2. On day 3 it climbs 3 more and reaches step 5." }
      ]
    },
    "Science": {
      "Easy": [
        { q: "You leave a stone, a cork and an ice cube in a bowl of water overnight. Which one can't you find in the morning?",
          hints: ["Nobody took it.", "One of them can change into something else."],
          a: "The ice cube",
          ok: ["ice"],
          why: "It melted. It is still in the bowl, but now it is water too." },
        { q: "What gets wetter the more it dries?",
          hints: ["You use it after a bath.", "It dries you, not itself."],
          a: "A towel",
          ok: ["towel"],
          why: "As it dries you, it soaks up the water." },
        { q: "What follows you on a sunny day but vanishes when you walk into a dark room?",
          hints: ["It copies everything you do.", "It needs light to exist."],
          a: "Your shadow",
          ok: ["shadow"],
          why: "A shadow appears when you block light. With no light, there is nothing to block." }
      ],
      "Medium": [
        { q: "There was a puddle on a stone floor this morning. Nobody mopped it, nobody drank it, and it couldn't soak in. Now it's gone. Where did it go?",
          hints: ["Where does the water go when wet clothes dry?"],
          a: "Into the air",
          ok: ["air", "evaporat", "vapour", "vapor", "sky", "dried"],
          why: "The water turned into vapour you can't see. This is called evaporation." },
        { q: "An electric train is going north. The wind is blowing south. Which way does the train's smoke go?",
          hints: ["What makes this train move?"],
          a: "There is no smoke",
          ok: ["no smoke", "electric", "none", "nowhere", "doesnt", "no"],
          why: "An electric train runs on electricity. It doesn't burn coal, so it doesn't puff smoke." },
        { q: "A rooster lays an egg right on top of a roof. Which side does the egg roll down?",
          hints: ["Think about the bird, not the roof."],
          a: "There is no egg",
          ok: ["no egg", "dont lay", "cant lay", "doesnt", "hen", "male", "cannot"],
          why: "Roosters are male, and only hens lay eggs." }
      ],
      "Hard": [
        { q: "A tiny pebble sinks, but a huge, heavy log floats. How can that be?",
          hints: ["Imagine a pebble as big as the log. Which would be heavier?"],
          a: "The log is light for its size",
          ok: ["light for", "lighter than water", "dens", "wood"],
          why: "Floating isn't only about weight. Wood is lighter than the same amount of water, and stone is heavier." },
        { q: "You fill a glass with icy water. Soon the outside is wet, but the glass has no leak. Where did that water come from?",
          hints: ["What is touching the outside of the glass?"],
          a: "The air",
          ok: ["air", "condens", "vapour", "vapor"],
          why: "Air has invisible water in it. When it touches the cold glass, it turns back into drops." },
        { q: "You stand before a mirror in a room with no light at all. What do you see in the mirror?",
          hints: ["What does a mirror need to do its job?"],
          a: "Nothing",
          ok: ["nothing", "dark", "black"],
          why: "A mirror bounces light back to your eyes. With no light, there is nothing to bounce." }
      ]
    },
    "Geography": {
      "Easy": [
        { q: "What has rivers without water and cities without houses?",
          hints: ["You can fold it up.", "It helps you find your way."],
          a: "A map",
          ok: ["map", "atlas"],
          why: "A map shows where places are, using lines and symbols instead of the real things." },
        { q: "What can travel all around the world while staying in a corner?",
          hints: ["It is small and sticky.", "Look at an envelope."],
          a: "A postage stamp",
          ok: ["stamp"],
          why: "It stays in the corner of the envelope while the letter travels." },
        { q: "You wake up at a campsite with no compass and no phone. What can show you where east is?",
          hints: ["It is very, very far away.", "It is the reason morning is bright."],
          a: "The rising Sun",
          ok: ["sun", "sunrise"],
          why: "The Sun comes up in the east. But never look straight at it!" }
      ],
      "Medium": [
        { q: "You dig a hole 1 metre wide and 1 metre deep. How much soil is in the hole?",
          hints: ["What makes it a hole?"],
          a: "None",
          ok: ["none", "nothing", "no soil", "empty", "zero", "0", "no"],
          why: "You dug the soil out. That's why it is a hole!" },
        { q: "It is bedtime in India. Your cousin calls from America and says she just had breakfast. Is she joking?",
          hints: ["Can the Sun shine on both sides of a ball at once?"],
          a: "No, it's really morning there",
          ok: ["no", "morning"],
          why: "Earth is round and spins. When our side faces away from the Sun, her side faces it." },
        { q: "Before anyone discovered Mount Everest, what was the highest mountain in the world?",
          hints: ["Does a mountain need to be discovered to be tall?"],
          a: "Mount Everest",
          ok: ["everest"],
          why: "It was already the highest. People just didn't know it yet." }
      ],
      "Hard": [
        { q: "Polar bears are great hunters. Why don't wild polar bears ever eat penguins?",
          hints: ["Find where each one lives on a globe."],
          a: "They live at opposite ends of the Earth",
          ok: ["opposite", "north", "south", "different", "antarctic", "arctic", "pole", "far"],
          why: "Polar bears live in the far north. Wild penguins live almost entirely in the southern half of the world." },
        { q: "Sailors are lost at sea with water all around them, but they are very thirsty. Why don't they drink it?",
          hints: ["What does the sea taste like?"],
          a: "Sea water is too salty",
          ok: ["salt"],
          why: "Drinking it makes you even thirstier, because your body uses up water to get rid of the salt." },
        { q: "A plane flies straight west and never turns around. If it never runs out of fuel, where does it end up?",
          hints: ["Trace your finger around a ball."],
          a: "Back where it started",
          ok: ["start", "back", "same place", "began"],
          why: "Earth is round, so if you keep going west, you come back from the east." }
      ]
    }
  },

  "9-11": {
    "Maths": {
      "Easy": [
        { q: "When does 11 + 2 = 1?",
          hints: ["You probably have one on a wall at home.", "What comes after 12 on it?"],
          a: "On a clock",
          ok: ["clock", "watch", "oclock", "time"],
          why: "Two hours after 11 o'clock is 1 o'clock." },
        { q: "A farmer has 17 sheep. All but 9 run away. How many are left?",
          hints: ["Don't subtract yet.", "What does 'all but 9' mean?"],
          a: "9 sheep",
          ok: ["9"],
          why: "'All but 9' means every sheep except 9 ran away." },
        { q: "How many times can you subtract 5 from 25?",
          hints: ["Do it once. What number do you have now?", "Are you still subtracting from 25?"],
          a: "Once",
          ok: ["1", "once"],
          why: "After the first time, you are subtracting from 20, not 25." }
      ],
      "Medium": [
        { q: "Lily pads in a pond double every day. They cover the whole pond on day 20. On which day was the pond half covered?",
          hints: ["Work backwards from day 20."],
          a: "Day 19",
          ok: ["19"],
          why: "They double each day, so one day before full, the pond was half full." },
        { q: "Two fathers and two sons share 3 rotis. Each gets one whole roti. How?",
          hints: ["Can one person be both a father and a son?"],
          a: "There are only 3 people",
          ok: ["grand", "3 people", "father and a son"],
          why: "They are a grandfather, his son and his grandson. The one in the middle is both a father and a son." },
        { q: "A drawer has 10 black socks and 10 white socks. It is dark. How many must you take out to be sure of a matching pair?",
          hints: ["Imagine being as unlucky as possible."],
          a: "3 socks",
          ok: ["3"],
          why: "The first two might be different colours, but the third must match one of them." }
      ],
      "Hard": [
        { q: "A bat and a ball cost ₹110 together. The bat costs ₹100 more than the ball. How much is the ball?",
          hints: ["It isn't ₹10. Check: what would the bat cost then?"],
          a: "₹5",
          ok: ["5"],
          why: "The ball is ₹5 and the bat is ₹105. That is ₹100 more, and ₹110 in total." },
        { q: "5 machines take 5 minutes to make 5 toys. How long do 100 machines take to make 100 toys?",
          hints: ["How long does one machine take to make one toy?"],
          a: "5 minutes",
          ok: ["5"],
          why: "Each machine makes one toy in 5 minutes. 100 machines make 100 toys side by side." },
        { q: "You write every number from 1 to 100. How many times do you write the digit 9?",
          hints: ["Don't forget the nineties, and look carefully at 99."],
          a: "20 times",
          ok: ["20"],
          why: "It appears 10 times in the ones place (9, 19 ... 99) and 10 times in the tens place (90 to 99)." }
      ]
    },
    "Science": {
      "Easy": [
        { q: "A candle is burning. You cover it with a glass jar and it soon goes out. Nobody blew on it. What happened?",
          hints: ["Fire needs more than wax.", "What can't get into the jar?"],
          a: "It ran short of oxygen",
          ok: ["oxygen", "air"],
          why: "A flame needs oxygen from the air. The jar stops fresh air from getting in." },
        { q: "An astronaut inside the space station lets go of a pen. Where does it land?",
          hints: ["Think of videos of astronauts sleeping.", "Does it land at all?"],
          a: "It doesn't, it floats",
          ok: ["float", "nowhere", "doesnt", "does not"],
          why: "The station and everything in it are falling around Earth together, so the pen floats beside you." },
        { q: "You plant a seed upside down by mistake. Which way will the shoot grow?",
          hints: ["Farmers don't check every seed.", "Seeds can sense something that pulls on everything."],
          a: "Up",
          ok: ["up", "upward"],
          why: "Plants sense gravity. Shoots grow away from its pull and roots grow towards it." }
      ],
      "Medium": [
        { q: "You see lightning, and hear the thunder 5 seconds later. Did they happen at different times?",
          hints: ["Which reaches you faster, light or sound?"],
          a: "No, they happened together",
          ok: ["no", "same time", "together"],
          why: "Light reaches you almost at once. Sound is much slower, so the thunder arrives late." },
        { q: "A metal spoon and a wooden spoon sit in the same drawer all night. The metal one feels colder. Which one is colder?",
          hints: ["Your hand is not a thermometer."],
          a: "Neither, they're the same",
          ok: ["neither", "same", "both", "equal"],
          why: "Metal carries heat away from your hand faster, so it only feels colder." },
        { q: "On a sunny day, you put a thick coat on a snowman. Does he melt faster or slower?",
          hints: ["Does a coat make heat, or just slow it down?"],
          a: "Slower",
          ok: ["slower", "slow"],
          why: "A coat doesn't make heat. It slows heat moving through, so it keeps the warmth out." }
      ],
      "Hard": [
        { q: "A floating boat has a ladder with 10 rungs above the water. The tide rises by the height of 2 rungs. How many rungs are above the water now?",
          hints: ["What else rises when the water rises?"],
          a: "Still 10",
          ok: ["10"],
          why: "The boat floats, so it rises with the tide and takes the ladder with it." },
        { q: "An ice cube floats in a glass of water filled right to the brim. When the ice melts, does the glass overflow?",
          hints: ["The ice is already pushing some water out of its way."],
          a: "No",
          ok: ["no", "doesnt", "wont", "does not"],
          why: "Melted ice takes up just the space its underwater part was already using. Try it at home!" },
        { q: "Two astronauts are on the Moon and their radios are broken. There is no air to carry sound. How can they still hear each other talk?",
          hints: ["Can sound travel through things other than air?"],
          a: "By touching their helmets together",
          ok: ["helmet", "touch"],
          why: "Sound can travel through solids too, so it passes from one helmet to the other." }
      ]
    },
    "Geography": {
      "Easy": [
        { q: "Every direction you walk is south. Where are you?",
          hints: ["It is very cold.", "You can't go any further north."],
          a: "The North Pole",
          ok: ["north pole", "northpole"],
          why: "It is the most northern point on Earth, so every step away from it goes south." },
        { q: "You sail across an invisible line and it instantly becomes yesterday. What did you cross?",
          hints: ["It isn't the Equator.", "It is in the Pacific Ocean."],
          a: "The International Date Line",
          ok: ["date line", "dateline"],
          why: "The calendar date changes there. Cross it going east and you go back a day." },
        { q: "You can always see it ahead of you at sea, but you can never reach it. What is it?",
          hints: ["It moves when you move.", "It is where the sky seems to touch the water."],
          a: "The horizon",
          ok: ["horizon"],
          why: "It is just the furthest you can see before Earth curves away." }
      ],
      "Medium": [
        { q: "Your friend in Australia spends every Christmas at a hot, sunny beach. How is that possible in December?",
          hints: ["Earth is tilted. Which half leans towards the Sun in December?"],
          a: "It's summer there",
          ok: ["summer", "southern", "opposite"],
          why: "Seasons are opposite in the northern and southern halves of the world." },
        { q: "One winter day, a plane leaves Delhi at 2:00 pm and flies for 10 hours. It lands in London at 6:30 pm the same day. How?",
          hints: ["Whose clock says 6:30?"],
          a: "London's clocks are behind India's",
          ok: ["time zone", "timezone", "time differ", "behind", "clock", "different time"],
          why: "It is midnight in Delhi when the plane lands, but London is 5 and a half hours behind in winter." },
        { q: "Fossils of sea creatures have been found near the top of Mount Everest. Nobody carried them there. How did they get so high?",
          hints: ["Was it always a mountain?"],
          a: "The rock used to be under the sea",
          ok: ["sea", "ocean", "underwater", "under water", "seabed", "plate"],
          why: "Two huge pieces of Earth's crust pushed together and slowly lifted the old seabed up." }
      ],
      "Hard": [
        { q: "Antarctica is covered in ice, but scientists call it a desert. Why?",
          hints: ["Deserts don't have to be hot. What do they all lack?"],
          a: "Hardly any rain or snow falls there",
          ok: ["rain", "dry", "no snow", "little snow", "less snow", "precipitation"],
          why: "A desert is a very dry place, not a hot one. The ice built up over a very long time." },
        { q: "A house has four walls and every wall faces south. A bear walks past. What colour is the bear?",
          hints: ["First work out where the house must be."],
          a: "White",
          ok: ["white", "polar"],
          why: "The house must be at the North Pole, so the bear is a polar bear." },
        { q: "The Sun seems to move from east to west, but it is really Earth that is spinning. Which way does Earth spin?",
          hints: ["In a moving car, which way do the trees seem to go?"],
          a: "From west to east",
          ok: ["west to east", "to east", "to the east", "eastward", "towards east", "towards the east", "anticlockwise", "counterclockwise"],
          why: "Things you pass seem to move the opposite way, so the Sun seems to go west as we turn east." }
      ]
    }
  }
};
