
// Tiny Step Kids age-level skill check ('tsk'): one item set per age level, from newborn with
// no upper age limit. Birth to 5 years follows the CDC "Learn the Signs. Act Early." checkpoints
// (2022 revision: items most children, about 75%, can do by that age); 6 years and up uses general
// school-age and teen life-skill expectations. 3 items per skill axis in the shop's order
// FM EF LG LN CR SE, so a result maps straight onto the Worksheet/toy radar (TSKD1.tsk…).
// Same expectations for boys and girls: neither CDC nor DSPM/ASQ-3 use separate cutoffs by sex.
const TSK_AGE = [
 {f:0, l:'แรกเกิด–1 เดือน|Newborn to 1 month', q:{
  FM:['ยกศีรษะขึ้นได้ครู่หนึ่งเมื่อนอนคว่ำ|Lifts head briefly when lying on tummy','ขยับแขนขาทั้งสองข้างได้เท่าๆ กัน|Moves both arms and both legs equally','กำนิ้วผู้ใหญ่เมื่อแตะฝ่ามือ|Grips your finger when you touch the palm'],
  EF:['ดูดนมและกลืนได้ดี|Sucks and swallows well when feeding','สงบลงเมื่อถูกอุ้มหรือโยกเบาๆ|Calms when held or gently rocked','มีช่วงตื่นสงบลืมตามองสั้นๆ ระหว่างวัน|Has short quiet, wide-awake times during the day'],
  LG:['มองหน้าคนในระยะใกล้ได้ครู่หนึ่ง|Looks at a face up close for a moment','มองตามของที่เคลื่อนช้าๆ ได้เล็กน้อย|Follows a slowly moving object a little with the eyes','สนใจแสงหรือลายขาวดำ|Notices light or black-and-white patterns'],
  LN:['สะดุ้งหรือเงียบเมื่อได้ยินเสียงดัง|Startles or goes still at a loud sound','ร้องไห้ต่างกันเมื่อหิวหรือไม่สบายตัว|Cries differently when hungry or uncomfortable','เงียบลงเมื่อได้ยินเสียงพ่อแม่|Settles a little at a parent’s voice'],
  CR:['ตื่นตัวเมื่อได้ยินเพลงหรือเสียงพูดเบาๆ|Becomes alert to soft music or talking','ผ่อนคลายเมื่อได้สัมผัสแบบเนื้อแนบเนื้อ|Relaxes with skin-to-skin contact','หันหรือนิ่งฟังเสียงของเล่นเขย่า|Turns or goes still at a rattle sound'],
  SE:['สบตาผู้เลี้ยงได้ครู่หนึ่ง|Briefly looks into a carer’s eyes','ผ่อนคลายเมื่ออยู่ใกล้ผู้เลี้ยงหลัก|Relaxes close to the main carer','หันหาเต้านมหรือขวดนมเมื่อแตะแก้ม|Turns toward breast or bottle when the cheek is touched']}},
 {f:2, l:'2–3 เดือน|2–3 months', q:{
  FM:['ชันคอได้เมื่อนอนคว่ำ|Holds head up when on tummy','ขยับแขนขาได้ทั้งสองข้าง|Moves both arms and both legs','แบมือได้เป็นครั้งคราว|Opens hands briefly'],
  EF:['สงบลงเมื่อมีคนพูดด้วยหรืออุ้ม|Calms down when spoken to or picked up','ดูดมือหรือนิ้วเพื่อปลอบตัวเอง|Sucks on a hand or fingers to self-soothe','กินและนอนเริ่มเป็นช่วงที่คาดเดาได้|Feeding and sleep start to settle into a pattern'],
  LG:['มองตามคุณเมื่อคุณเดินไปมา|Watches you as you move around','มองของเล่นได้นานหลายวินาที|Looks at a toy for several seconds','จ้องหน้าคนได้นานขึ้น|Studies faces for longer'],
  LN:['ทำเสียงอ้อแอ้ที่ไม่ใช่เสียงร้องไห้|Makes sounds other than crying (cooing)','สะดุ้งหรือหันเมื่อมีเสียงดัง|Reacts to loud sounds','นิ่งฟังเมื่อมีคนคุยด้วย|Goes quiet and listens when talked to'],
  CR:['ชอบให้ร้องเพลงให้ฟัง|Enjoys being sung to','ตื่นตัวเมื่อเห็นของเล่นสีสด|Gets alert at a brightly coloured toy','มองเมื่อคุณทำหน้าตลก|Watches when you make funny faces'],
  SE:['ยิ้มเมื่อมีคนพูดด้วย|Smiles when you talk to them','ดูมีความสุขเมื่อเห็นพ่อแม่|Seems happy to see you','มองหน้าคุณ|Looks at your face']}},
 {f:4, l:'4–5 เดือน|4–5 months', q:{
  FM:['ชันคอได้มั่นคงเมื่ออุ้ม|Holds head steady without support when held','ใช้แขนยันตัวขึ้นเมื่อนอนคว่ำ|Pushes up onto elbows or forearms on tummy','กำของเล่นที่วางในมือได้|Holds a toy when you put it in their hand'],
  EF:['นำมือเข้าปาก|Brings hands to mouth','สงบลงได้เร็วขึ้นเมื่อปลอบ|Settles more quickly when comforted','นอนกลางคืนได้ช่วงยาวขึ้น|Sleeps for longer stretches at night'],
  LG:['มองมือตัวเองอย่างสนใจ|Looks at own hands with interest','อ้าปากเมื่อเห็นนมตอนหิว|Opens mouth at breast or bottle when hungry','ใช้แขนปัดของเล่นที่ห้อยอยู่|Swings an arm at a hanging toy'],
  LN:['ส่งเสียงอ้อแอ้ตอบเมื่อคุยด้วย|Makes sounds back when you talk to them','หันหาเสียงพูดของคุณ|Turns head toward your voice','หัวเราะคิกคัก|Chuckles'],
  CR:['สนใจของเล่นที่มีเสียงหรือสีสัน|Shows interest in noisy or colourful toys','ชอบมองกระจก|Enjoys looking in a mirror','ตื่นเต้นเมื่อเล่นจ๊ะเอ๋|Gets excited during peekaboo'],
  SE:['ยิ้มเองเพื่อเรียกความสนใจ|Smiles on their own to get your attention','ขยับตัวหรือมองเพื่อให้คนเล่นด้วย|Looks at you or moves to get your attention','ร้องงอแงเมื่อคนเล่นด้วยหยุดเล่น|Fusses when play stops']}},
 {f:6, l:'6–8 เดือน|6–8 months', q:{
  FM:['พลิกจากคว่ำเป็นหงายได้|Rolls from tummy to back','นั่งโดยใช้มือยันพื้นได้|Sits leaning on own hands for support','เอื้อมคว้าของเล่นได้|Reaches out to grab a toy'],
  EF:['เม้มปากหรือหันหนีเมื่อไม่อยากกินอีก|Closes lips or turns away to show “no more”','เริ่มกินอาหารบดจากช้อนได้|Starts taking mashed food from a spoon','ปลอบตัวเองได้ครู่หนึ่ง|Can soothe themselves for a short time'],
  LG:['เอาของเข้าปากเพื่อสำรวจ|Puts things in mouth to explore them','มองตามของที่หล่นลงพื้น|Watches a toy as it falls','รู้ว่าขวดนมหรือช้อนหมายถึงเวลากิน|Knows a bottle or spoon means food is coming'],
  LN:['ผลัดกันส่งเสียงโต้ตอบกับคุณ|Takes turns making sounds with you','ทำเสียงพ่นลม “ปรื้ด”|Blows “raspberries”','ส่งเสียงแหลมดีใจ|Squeals'],
  CR:['ชอบมองตัวเองในกระจก|Likes looking at self in a mirror','เขย่าหรือเคาะของเล่นให้เกิดเสียง|Shakes or bangs toys to make noise','สนใจของเล่นใหม่ๆ|Shows interest in new toys'],
  SE:['จำคนคุ้นเคยได้|Knows familiar people','หัวเราะ|Laughs','ชอบเล่นกับพ่อแม่|Enjoys playing with parents']}},
 {f:9, l:'9–11 เดือน|9–11 months', q:{
  FM:['นั่งได้เองโดยไม่ต้องพยุง|Sits without support','ส่งของจากมือหนึ่งไปอีกมือ|Moves things from one hand to the other','ใช้นิ้วกวาดอาหารเข้าหาตัว|Uses fingers to rake food toward themselves'],
  EF:['ถือขนมหรือขวดนมกินเองได้|Holds a bottle or finger food to eat','ร้องเมื่อพ่อแม่ออกไป แต่สงบได้เมื่อกลับมา|Gets upset when you leave but settles when you return','เริ่มนอนกลางวันและเข้านอนเป็นเวลา|Settling into regular naps and bedtime'],
  LG:['มองหาของที่เห็นคุณทำตกหรือซ่อน|Looks for things they see you drop or hide','เอาของสองชิ้นมาเคาะกัน|Bangs two things together','เลียนแบบท่าทางง่ายๆ|Copies a simple action'],
  LN:['ส่งเสียง “มามามา” “บาบาบา”|Makes sounds like “mamama” or “bababa”','ยกแขนขอให้อุ้ม|Lifts arms up to be picked up','หันมองเมื่อเรียกชื่อ|Looks when you call their name'],
  CR:['ยิ้มหรือหัวเราะเมื่อเล่นจ๊ะเอ๋|Smiles or laughs at peekaboo','สำรวจของเล่นหลายแบบ เช่น หมุน เขย่า|Explores toys in different ways (turning, shaking)','ชอบเล่นของใช้ในบ้าน เช่น ถ้วย ช้อน|Enjoys playing with cups and spoons'],
  SE:['อายหรือเกาะติดเมื่อเจอคนแปลกหน้า|Is shy, clingy or fearful with strangers','แสดงสีหน้าได้หลายแบบ|Shows several facial expressions (happy, sad, angry)','มองหน้าพ่อแม่เมื่อเจอเรื่องใหม่|Checks your face in new situations']}},
 {f:12, l:'12–14 เดือน|12–14 months', q:{
  FM:['เกาะยืนขึ้นเองได้|Pulls up to stand','เกาะเครื่องเรือนเดินได้|Walks holding on to furniture','หยิบของชิ้นเล็กด้วยนิ้วโป้งกับนิ้วชี้|Picks up small things between thumb and pointer finger'],
  EF:['ดื่มน้ำจากแก้วที่ผู้ใหญ่ช่วยถือ|Drinks from an open cup while you hold it','ยื่นแขนช่วยเวลาแต่งตัว|Helps by pushing an arm through a sleeve','หยิบอาหารชิ้นเล็กกินเองได้|Feeds self finger foods'],
  LG:['ใส่ของลงในภาชนะได้|Puts something into a container','หาของที่เห็นคุณซ่อนใต้ผ้าได้|Finds a toy you hide under a cloth','ใช้ของถูกวิธีง่ายๆ เช่น เอาโทรศัพท์แนบหู|Uses objects the right way (phone to ear)'],
  LN:['โบกมือบ๊ายบาย|Waves “bye-bye”','เรียก “แม่” หรือ “พ่อ” ได้|Calls a parent “mama”, “dada” or similar','เข้าใจคำว่า “ไม่” (หยุดครู่หนึ่ง)|Understands “no” (pauses briefly)'],
  CR:['เล่นตบแปะ|Plays games like pat-a-cake','เลียนเสียงสัตว์หรือเสียงรถ|Imitates noises such as animals or cars','ชอบดูหนังสือภาพเล่มหนา|Enjoys looking at board books'],
  SE:['ส่งของให้เมื่อขอ|Hands you a toy when you ask','ติดผู้เลี้ยงหลักมากกว่าคนอื่น|Prefers main carers to others','ทำซ้ำสิ่งที่ทำให้คนหัวเราะ|Repeats things that make you laugh']}},
 {f:15, l:'15–17 เดือน|15–17 months', q:{
  FM:['เดินเองได้สองสามก้าว|Takes a few steps on their own','ซ้อนของสองชิ้นได้|Stacks two small objects','ใช้นิ้วหยิบอาหารกินเอง|Uses fingers to feed self some food'],
  EF:['ลองใช้ช้อน (หกได้)|Tries to use a spoon (with spills)','ส่ายหัวหรือทำท่าบอกว่าไม่เอา|Shakes head or gestures “no”','รอได้สั้นๆ เมื่อบอกว่า “เดี๋ยวนะ”|Can wait a moment when told “just a minute”'],
  LG:['พยายามใช้ของให้ถูกวิธี เช่น ช้อน หวี|Tries to use things the right way (spoon, comb)','ชี้ขอของที่อยากได้|Points to ask for something','ค้นหาของในกล่องหรือลิ้นชัก|Searches in boxes or drawers'],
  LN:['พูดคำอื่นนอกจากพ่อแม่ได้ 1–2 คำ|Says 1–2 words besides “mama” or “dada”','มองไปที่ของคุ้นเคยเมื่อคุณพูดชื่อ|Looks at a familiar object when you name it','ทำตามคำสั่งที่มีท่าทางประกอบ เช่น “เอามาให้”|Follows directions given with a gesture (“give me”)'],
  CR:['กอดตุ๊กตาหรือของเล่นนุ่มๆ|Hugs a stuffed toy','ตบมือเมื่อตื่นเต้น|Claps when excited','เลียนแบบงานบ้านง่ายๆ เช่น กวาด|Copies simple chores like sweeping'],
  SE:['เลียนแบบเด็กคนอื่น|Copies other children','ยื่นของที่ชอบให้คุณดู|Shows you an object they like','แสดงความรัก เช่น กอด หอม|Shows affection (hugs, kisses)']}},
 {f:18, l:'18–23 เดือน|18–23 months', q:{
  FM:['เดินได้เองโดยไม่ต้องจับ|Walks without holding on','ขีดเขียนเส้นยุ่งๆ ได้|Scribbles','ปีนขึ้นลงโซฟาหรือเก้าอี้ได้เอง|Climbs on and off a couch or chair alone'],
  EF:['ดื่มจากแก้วไม่มีฝาได้ (หกบ้าง)|Drinks from an open cup (may spill)','ยื่นมือให้ล้าง|Puts hands out for washing','ช่วยแต่งตัวโดยยื่นแขนขา|Helps you dress by pushing arms and legs through'],
  LG:['เล่นของเล่นแบบง่ายๆ เช่น เข็นรถ|Plays with toys in a simple way (pushes a car)','ชี้ให้ดูสิ่งที่น่าสนใจ|Points to show you something interesting','ดูหนังสือกับคุณได้หลายหน้า|Looks at a few pages of a book with you'],
  LN:['พูดได้ 3 คำขึ้นไปนอกจากพ่อแม่|Says 3 or more words besides “mama” or “dada”','ทำตามคำสั่งขั้นตอนเดียวโดยไม่มีท่าทาง|Follows one-step directions without gestures','ชี้ภาพในหนังสือเมื่อถาม เช่น “หมาอยู่ไหน”|Points to a picture when asked (“Where’s the dog?”)'],
  CR:['เลียนแบบเวลาคุณทำงานบ้าน|Copies you doing chores','ป้อนตุ๊กตาหรือให้ตุ๊กตานอน|Feeds a doll or puts it to bed','ชอบเพลงที่มีท่าทาง|Enjoys action songs'],
  SE:['เดินห่างออกไปแต่หันมาดูว่าคุณยังอยู่ใกล้|Moves away but looks back to check you are close','สนใจเด็กคนอื่น|Is interested in other children','มาหาคุณเมื่อตกใจหรือเจ็บ|Comes to you when upset or hurt']}},
 {f:24, l:'2 ปี–2 ปี 5 เดือน|2 years to 2 years 5 months', q:{
  FM:['เตะลูกบอลได้|Kicks a ball','วิ่งได้|Runs','เดินขึ้นบันไดได้สองสามขั้น|Walks up a few stairs, with or without help'],
  EF:['ใช้ช้อนกินเองได้|Eats with a spoon','ร่วมมือเวลาอาบน้ำหรือแปรงฟัน|Cooperates with bath time and tooth brushing','รอได้ครู่หนึ่งเมื่อมีคนอธิบาย|Can wait a short while when you explain'],
  LG:['ถือของมือหนึ่งแล้วใช้อีกมือทำอย่างอื่น|Holds something in one hand while using the other','ลองกดปุ่มหรือหมุนลูกบิดของเล่น|Tries switches, knobs or buttons on a toy','เล่นของเล่นหลายชิ้นพร้อมกัน|Plays with more than one toy at the same time'],
  LN:['พูดสองคำติดกัน เช่น “นมอีก”|Says at least two words together (“more milk”)','ชี้อวัยวะได้อย่างน้อย 2 ส่วนเมื่อถาม|Points to at least two body parts when asked','ใช้ท่าทางมากขึ้น เช่น ส่งจูบ พยักหน้า|Uses more gestures, like blowing a kiss or nodding'],
  CR:['เล่นสมมติง่ายๆ เช่น ป้อนข้าวตุ๊กตา|Simple pretend play (feeding a doll)','ชอบขีดเขียนและระบายสี|Enjoys scribbling and colouring','ร้องหรือทำท่าตามเพลงได้บางส่วน|Joins in parts of songs'],
  SE:['สังเกตเมื่อคนอื่นเจ็บหรือเสียใจ|Notices when others are hurt or upset','มองหน้าคุณเพื่อดูว่าจะทำอย่างไรในเรื่องใหม่|Looks at your face to see how to react to something new','เล่นใกล้ๆ เด็กคนอื่น|Plays near other children']}},
 {f:30, l:'2 ปี 6 เดือน–2 ปี 11 เดือน|2 years 6 months to 2 years 11 months', q:{
  FM:['กระโดดสองเท้าพ้นพื้น|Jumps off the ground with both feet','ใช้มือบิด เช่น เปิดฝาขวด|Twists things, like unscrewing a lid','เปิดหนังสือทีละหน้า|Turns book pages one at a time'],
  EF:['ถอดเสื้อผ้าบางชิ้นเองได้|Takes some clothes off alone','ทำกิจวัตรง่ายๆ เมื่อบอก เช่น เก็บของเล่น|Follows simple routines when told (helps tidy toys)','เริ่มบอกได้เมื่อจะฉี่หรืออึ|Starting to tell you when they need the toilet'],
  LG:['ทำตามคำสั่ง 2 ขั้นตอน|Follows two-step instructions','รู้จักสีอย่างน้อย 1 สี|Knows at least one colour','แก้ปัญหาง่ายๆ เช่น ปีนเก้าอี้เตี้ยหยิบของ|Shows simple problem-solving (uses a stool to reach)'],
  LN:['พูดได้ราว 50 คำ|Says about 50 words','พูดสองคำขึ้นไปที่มีคำกริยา เช่น “หมาวิ่ง”|Says 2 or more words with an action word (“doggie run”)','ใช้คำว่า หนู ฉัน เรา|Uses words like “I”, “me” or “we”'],
  CR:['ใช้ของแทนของอื่นในการเล่นสมมติ|Uses things to pretend (a block as food)','ชอบเคาะจังหวะหรือเล่นเครื่องดนตรี|Enjoys making music or beating a rhythm','ต่อบล็อกเป็นหอหรือรูปทรง|Builds a tower or shape with blocks'],
  SE:['เล่นข้างๆ และบางครั้งเล่นกับเด็กอื่น|Plays next to, and sometimes with, other children','อวดสิ่งที่ทำได้ “ดูหนูสิ”|Shows what they can do (“Look at me!”)','บอกความรู้สึกง่ายๆ เช่น ดีใจ โกรธ|Names simple feelings (happy, angry)']}},
 {f:36, l:'3 ปี|3 years', q:{
  FM:['ร้อยลูกปัดเม็ดใหญ่ได้|Strings large beads or pasta','ปั่นจักรยานสามล้อได้|Pedals a tricycle','เดินขึ้นบันไดสลับเท้า|Walks up stairs with alternating feet'],
  EF:['สงบลงได้ภายใน 10 นาทีหลังพ่อแม่ไปส่ง|Calms within 10 minutes after you leave (e.g. at childcare)','ใส่เสื้อผ้าบางชิ้นเองได้|Puts on some clothes alone','ใช้ส้อมได้|Uses a fork'],
  LG:['วาดวงกลมตามแบบได้|Draws a circle when you show how','บอกได้ว่าคนในภาพกำลังทำอะไร|Says what is happening in a picture','ไม่จับของร้อนเมื่อเตือน|Avoids touching hot things when warned'],
  LN:['คุยโต้ตอบได้อย่างน้อย 2 รอบ|Has a conversation with at least 2 back-and-forth turns','ถามว่า ใคร อะไร ที่ไหน ทำไม|Asks “who”, “what”, “where” or “why”','คนอื่นฟังเข้าใจเกือบทั้งหมด|Speaks clearly enough that others understand most of it'],
  CR:['เล่นสมมติเป็นเรื่อง เช่น ทำกับข้าว เป็นหมอ|Plays make-believe with a story (cooking, doctor)','วาดหรือปั้นแล้วบอกว่าเป็นอะไร|Draws or moulds something and tells you what it is','ชอบฟังนิทานซ้ำๆ และพูดตาม|Likes repeated stories and joins in'],
  SE:['สังเกตและเข้าไปเล่นกับเด็กอื่น|Notices other children and joins them','ผลัดกันเล่นได้บ้างเมื่อผู้ใหญ่ช่วย|Takes turns with some help','แสดงความห่วงใยเพื่อนที่ร้องไห้|Shows concern for a crying friend']}},
 {f:48, l:'4 ปี|4 years', q:{
  FM:['รับลูกบอลใหญ่ได้เกือบทุกครั้ง|Catches a large ball most of the time','ปลดกระดุมได้บางเม็ด|Unbuttons some buttons','จับดินสอสีด้วยนิ้ว ไม่ใช่กำ|Holds a crayon between fingers and thumb, not in a fist'],
  EF:['ตักอาหารหรือรินน้ำเองได้เมื่อผู้ใหญ่ดูอยู่|Serves self food or pours water with an adult watching','หลีกเลี่ยงอันตราย เช่น ไม่กระโดดจากที่สูง|Avoids danger (won’t jump from high places)','ปรับพฤติกรรมตามสถานที่ เช่น เงียบในห้องสมุด|Changes behaviour by place (quiet in a library)'],
  LG:['บอกชื่อสีได้หลายสี|Names a few colours','บอกได้ว่าเกิดอะไรต่อไปในนิทานที่คุ้นเคย|Tells what comes next in a well-known story','วาดคนที่มีส่วนประกอบ 3 ส่วนขึ้นไป|Draws a person with 3 or more body parts'],
  LN:['พูดประโยค 4 คำขึ้นไป|Says sentences with 4 or more words','เล่าสิ่งที่เกิดขึ้นในวันนั้นได้อย่างน้อย 1 เรื่อง|Talks about at least one thing that happened during the day','ตอบคำถามง่ายๆ เช่น “เสื้อกันหนาวไว้ทำอะไร”|Answers simple questions like “What is a coat for?”'],
  CR:['สมมติตัวเองเป็นสิ่งอื่นเวลาเล่น เช่น ครู ซูเปอร์ฮีโร่|Pretends to be something else in play (teacher, superhero, dog)','พูดหรือร้องบางท่อนจากเพลงหรือนิทาน|Says some words from a song or story','ประดิษฐ์ของจากกล่องหรือกระดาษ|Makes things from boxes or paper'],
  SE:['ขอไปเล่นกับเด็กอื่นถ้าไม่มีเพื่อนอยู่|Asks to play with children if none are around','ปลอบคนที่เจ็บหรือเสียใจ|Comforts others who are hurt or sad','ชอบเป็นผู้ช่วย|Likes to be a “helper”']}},
 {f:60, l:'5 ปี|5 years', q:{
  FM:['กระโดดขาเดียวได้|Hops on one foot','ติดกระดุมได้บางเม็ด|Buttons some buttons','ใช้กรรไกรเด็กตัดตามเส้นได้|Cuts along a line with child scissors'],
  EF:['จดจ่อกิจกรรมได้ 5–10 นาที|Pays attention for 5–10 minutes during an activity','ทำงานบ้านง่ายๆ เช่น จับคู่ถุงเท้า เก็บจาน|Does simple chores (matching socks, clearing plates)','ทำตามกติกาในเกมได้|Follows the rules of a game'],
  LG:['นับ 1 ถึง 10 ได้|Counts to 10','บอกตัวเลข 1–5 ได้เมื่อชี้|Names some numbers from 1 to 5 when you point','ใช้คำบอกเวลา เช่น เมื่อวาน พรุ่งนี้ ตอนเช้า|Uses time words (yesterday, tomorrow, morning)'],
  LN:['เล่าเรื่องที่มีอย่างน้อย 2 เหตุการณ์|Tells a story with at least 2 events','คุยต่อเนื่องได้มากกว่า 3 รอบ|Keeps a conversation going for more than 3 turns','ตอบคำถามง่ายๆ เกี่ยวกับนิทานที่เพิ่งฟัง|Answers simple questions about a book you just read'],
  CR:['ร้องเพลง เต้น หรือแสดงให้คุณดู|Sings, dances or acts for you','ใช้หรือรู้จักคำคล้องจองง่ายๆ|Uses or recognises simple rhymes','วาดภาพที่เล่าเรื่องได้|Draws pictures that tell a story'],
  SE:['ผลัดกันเล่นกับเพื่อนได้|Takes turns with friends','มีเพื่อนที่ชอบเล่นด้วย|Has friends they like to play with','บอกความรู้สึกตัวเองเป็นคำพูดได้|Says how they feel in words']}},
 {f:72, l:'6 ปี|6 years', q:{
  FM:['ขี่จักรยาน (มีหรือไม่มีล้อเสริม)|Rides a bike, with or without training wheels','เขียนตัวอักษรและตัวเลขได้อ่านออก|Writes letters and numbers clearly enough to read','ผูกเชือกรองเท้าหรือติดกระดุมได้เอง|Ties shoelaces or does up buttons alone'],
  EF:['ทำการบ้านสั้นๆ ได้โดยเตือนเล็กน้อย|Does short homework with a little reminding','เก็บของใช้ตัวเองเข้าที่|Puts own things away','รอคิวได้โดยไม่ต้องเตือนบ่อย|Waits their turn without frequent reminders'],
  LG:['บวกลบเลขง่ายๆ ภายใน 10|Adds and takes away within 10','จัดกลุ่มของตามรูปร่าง สี หรือขนาด|Sorts things by shape, colour or size','บอกวันในสัปดาห์ตามลำดับ|Says the days of the week in order'],
  LN:['อ่านคำง่ายๆ ได้|Reads simple words','เล่าเรื่องเป็นลำดับ ต้น กลาง จบ|Retells a story in order (beginning, middle, end)','ฟังคำอธิบายในห้องเรียนแล้วทำตามได้|Follows instructions given to the whole class'],
  CR:['แต่งเรื่องหรือคิดเกมเล่นเอง|Makes up own stories or games','สร้างของจากตัวต่อตามจินตนาการ|Builds from imagination with blocks or bricks','วาดภาพที่มีรายละเอียดมากขึ้น|Draws pictures with more detail'],
  SE:['มีเพื่อนสนิทอย่างน้อย 1 คน|Has at least one close friend','รับมือกับการแพ้เกมได้ดีขึ้น|Handles losing a game better than before','ขอโทษหรือแบ่งปันเมื่อผู้ใหญ่ชวน|Says sorry or shares when prompted']}},
 {f:84, l:'7–8 ปี|7–8 years', q:{
  FM:['วิ่ง กระโดด ปีนได้คล่อง เล่นกีฬาง่ายๆ ได้|Runs, jumps and climbs well; plays simple sports','เขียนหนังสือเป็นระเบียบอยู่ในบรรทัด|Writes neatly on the line','ใช้กรรไกร ไม้บรรทัด กาว ทำงานประดิษฐ์ได้เอง|Uses scissors, ruler and glue for crafts alone'],
  EF:['ทำงานอย่างเดียวจนเสร็จได้ 15–20 นาที|Sticks with one task for 15–20 minutes','จำและทำตามคำสั่ง 3 ขั้นตอน|Remembers and follows 3-step instructions','จัดกระเป๋านักเรียนเองตามตาราง|Packs the school bag by the timetable'],
  LG:['บวกลบเลขสองหลักได้|Adds and subtracts two-digit numbers','ดูนาฬิกาบอกเวลาได้|Tells the time on a clock','เข้าใจเงินและทอนเงินง่ายๆ|Understands money and simple change'],
  LN:['อ่านนิทานสั้นๆ ได้เอง|Reads a short storybook alone','เขียนประโยคเล่าเรื่องของตัวเองได้|Writes a few sentences about themselves','อธิบายเหตุผลของตัวเองเป็นคำพูดได้|Explains their reasons in words'],
  CR:['คิดเกมหรือกติกาใหม่ให้เพื่อนเล่น|Invents new games or rules for friends','ชอบศิลปะ ดนตรี หรือการแสดงอย่างน้อย 1 อย่าง|Enjoys at least one of art, music or drama','ถามคำถามแบบ “ถ้า... จะเป็นอย่างไร”|Asks “what if…?” questions'],
  SE:['เล่นเป็นทีมและทำตามกติกากลุ่ม|Plays in a team and follows group rules','เข้าใจความรู้สึกของเพื่อน|Understands how a friend feels','ใช้คำพูดแทนการตีเมื่อโกรธ|Uses words instead of hitting when angry']}},
 {f:108, l:'9–11 ปี|9–11 years', q:{
  FM:['เล่นกีฬาที่ใช้ทักษะ เช่น ว่ายน้ำ แบดมินตัน|Plays skill sports (swimming, badminton)','เขียนหรือพิมพ์งานยาวได้โดยไม่ล้ามือ|Writes or types longer work without tiring','ทำงานฝีมือละเอียด เช่น พับกระดาษ ต่อโมเดล|Does fine crafts (paper folding, models)'],
  EF:['วางแผนการบ้านหรืองานที่ต้องส่งล่วงหน้า|Plans homework and deadlines ahead','ทำงานเองได้ 30 นาทีโดยไม่ต้องเตือน|Works alone for 30 minutes without reminders','จัดการเงินค่าขนมเองได้|Manages own pocket money'],
  LG:['คูณหารได้|Multiplies and divides','แก้โจทย์ปัญหาหลายขั้นตอนได้|Solves multi-step word problems','อธิบายเหตุและผลได้|Explains cause and effect'],
  LN:['อ่านหนังสือเล่มยาวและสรุปใจความได้|Reads chapter books and can sum them up','เขียนเรื่องหรือเรียงความสั้นได้|Writes a short story or essay','นำเสนองานหน้าชั้นได้|Presents work in front of the class'],
  CR:['มีงานอดิเรกที่ทำเองต่อเนื่อง|Keeps up a hobby on their own','ออกแบบหรือประดิษฐ์ของเพื่อแก้ปัญหา|Designs or makes things to solve a problem','เสนอความคิดใหม่ในงานกลุ่ม|Offers new ideas in group work'],
  SE:['รักษามิตรภาพได้ยาวนาน|Keeps friendships going over time','แก้ปัญหาขัดแย้งกับเพื่อนด้วยการคุย|Solves conflicts with friends by talking','เห็นอกเห็นใจและช่วยเหลือคนอื่น|Shows empathy and helps others']}},
 {f:144, l:'12–14 ปี|12–14 years', q:{
  FM:['ออกกำลังกายหรือเล่นกีฬาอย่างน้อย 3 วันต่อสัปดาห์|Is active or plays sport at least 3 days a week','ใช้เครื่องมือได้อย่างปลอดภัย เช่น คอมพิวเตอร์ อุปกรณ์ครัว|Uses tools safely (computer, kitchen tools)','ดูแลร่างกายตัวเองในช่วงวัยรุ่นได้|Handles own body care through puberty'],
  EF:['จัดตารางเรียน การบ้าน และกิจกรรมเอง|Manages own timetable, homework and activities','ควบคุมเวลาหน้าจอได้ตามที่ตกลงกัน|Keeps to agreed screen-time limits','เริ่มงานยากได้โดยไม่ผัดวันมาก|Starts hard tasks without much putting off'],
  LG:['ทำเศษส่วน ร้อยละ หรือสมการง่ายๆ ได้|Works with fractions, percentages or simple equations','คิดแบบนามธรรม เช่น ตั้งสมมติฐาน|Thinks abstractly (makes and tests guesses)','ตรวจได้ว่าข้อมูลออนไลน์น่าเชื่อถือไหม|Checks whether online information is reliable'],
  LN:['อ่านบทความแล้วจับใจความหลักได้|Reads an article and finds the main idea','เขียนแสดงความคิดเห็นพร้อมเหตุผล|Writes an opinion with reasons','ฟังมุมมองคนอื่นแล้วโต้ตอบอย่างสุภาพ|Listens to other views and replies politely'],
  CR:['สร้างผลงานของตัวเอง เช่น วาด แต่งเพลง ทำคลิป เขียนโค้ด|Creates own work (art, music, video, code)','มองปัญหาได้หลายมุม|Sees a problem from several angles','ทดลองสิ่งใหม่ที่สนใจ|Tries out new interests'],
  SE:['มีกลุ่มเพื่อนที่ไว้ใจได้|Has a group of friends they trust','เล่าความรู้สึกหรือความเครียดให้ผู้ใหญ่ที่ไว้ใจฟัง|Talks about feelings or stress with a trusted adult','ปฏิเสธเพื่อนได้เมื่อถูกชวนทำสิ่งไม่ดี|Can say no to peer pressure']}},
 {f:180, l:'15–17 ปี|15–17 years', q:{
  FM:['ดูแลการนอน การกิน และการออกกำลังกายเองได้|Looks after own sleep, food and exercise','ทำอาหารง่ายๆ ได้เอง|Cooks a simple meal alone','ใช้อุปกรณ์เฉพาะทางที่สนใจได้คล่อง|Handles tools or equipment for their interests well'],
  EF:['ตั้งเป้าหมายระยะยาวและทำตาม|Sets long-term goals and works toward them','จัดเวลาเรียนกับกิจกรรมได้สมดุล|Balances study and activities','ฟื้นตัวจากความผิดหวังได้|Bounces back from setbacks'],
  LG:['ชั่งข้อดีข้อเสียก่อนตัดสินใจ|Weighs pros and cons before deciding','แก้โจทย์ซับซ้อนหลายขั้นตอนได้|Solves complex multi-step problems','วางแผนการเงิน เช่น เก็บเงินซื้อของ|Plans money goals (saving up for something)'],
  LN:['เขียนรายงานหรือเรียงความที่มีโครงสร้าง|Writes a structured report or essay','นำเสนอหรือโต้แย้งด้วยเหตุผล|Presents or debates with reasons','สื่อสารกับผู้ใหญ่นอกบ้านได้ เช่น ครู ร้านค้า|Communicates with adults outside the family (teachers, shops)'],
  CR:['มีความสนใจลึกในบางเรื่อง|Has a deep interest in something','คิดโปรเจกต์ของตัวเองแล้วทำจนเสร็จ|Starts and finishes own projects','เสนอทางแก้ปัญหาแบบใหม่|Suggests new ways to solve problems'],
  SE:['รักษาความสัมพันธ์ที่ดีและเคารพขอบเขตกัน|Keeps healthy relationships and respects boundaries','ขอความช่วยเหลือเมื่อต้องการ|Asks for help when needed','รับผิดชอบงานส่วนรวม เช่น งานกลุ่ม งานอาสา|Takes responsibility in group work or volunteering']}},
 {f:216, l:'18 ปีขึ้นไป|18 years and over', q:{
  FM:['ดูแลสุขภาพและนัดหมอเองได้|Manages own health and appointments','ทำงานบ้านพื้นฐานได้ครบ เช่น ซักผ้า ทำอาหาร|Handles basic housework (laundry, cooking)','เดินทางคนเดียวได้อย่างปลอดภัย|Travels alone safely'],
  EF:['ทำงานหรือการเรียนเสร็จตามกำหนด|Meets work or study deadlines','ควบคุมการใช้โทรศัพท์และเวลาได้|Controls phone use and time','จัดการความเครียดด้วยวิธีที่ดี|Copes with stress in healthy ways'],
  LG:['จัดการงบประมาณรายเดือนได้|Manages a monthly budget','หาข้อมูลก่อนตัดสินใจเรื่องสำคัญ|Researches before big decisions','แก้ปัญหาที่ไม่เคยเจอมาก่อนได้|Solves problems they have not met before'],
  LN:['เขียนอีเมลหรือข้อความทางการได้|Writes formal emails or messages','สื่อสารในที่ทำงานหรือที่เรียนได้ชัดเจน|Communicates clearly at work or study','เจรจาต่อรองอย่างสุภาพได้|Negotiates politely'],
  CR:['มีเป้าหมายหรือความฝันที่ชัดเจน|Has clear goals or dreams','สร้างผลงานหรือไอเดียของตัวเอง|Creates own work or ideas','เรียนรู้ทักษะใหม่ด้วยตัวเอง|Teaches themselves new skills'],
  SE:['มีคนที่ไว้ใจได้อย่างน้อย 1 คน|Has at least one person they trust','ทำงานร่วมกับคนต่างวัยได้|Works well with people of different ages','ดูแลความสัมพันธ์ในครอบครัว|Looks after family relationships']}}
];
const TSK_AX = ['FM','EF','LG','LN','CR','SE'];
function tskBandIdx(m){ let i=0; TSK_AGE.forEach((b,j)=>{ if(m>=b.f) i=j; }); return i; }

/* ================= CHILD PROFILE: birthdate → age, gender, age-matched question set =================
   Kept on this device only: localStorage 'tsk-kid' {bm,by,g} (shared with recs.js / Tiny Smart) and
   'tsk-kid-dob' (the full date, only so the form can show it again). Nothing here is sent anywhere. */
const CHILD_TESTS = ['adhd','autism','devmilestone','cogfunction','sdq','attach-child','attach-childgen'];
const TSK_DOM = {th:{FM:'ร่างกายและการใช้มือ',EF:'ควบคุมตัวเองและดูแลตัวเอง',LG:'คิดและแก้ปัญหา',LN:'ภาษาและการสื่อสาร',CR:'การเล่นและจินตนาการ',SE:'อารมณ์และสังคม'},
                 en:{FM:'Body & hands',EF:'Self-control & self-care',LG:'Thinking & problem-solving',LN:'Language',CR:'Play & imagination',SE:'Feelings & social'}};
let KID = {d:'', g:'', m:null};
let tskBand = 0, kidStd = null, kidNote = '';
const L2 = (th,en)=> lang==='th'?th:en;
const TL = s => String(s).split('|')[lang==='th'?0:1];
function kidLoad(){
  try{ const k=JSON.parse(localStorage.getItem('tsk-kid')||'null')||{}; KID.g = k.g==='b'||k.g==='g' ? k.g : '';
    KID.d = localStorage.getItem('tsk-kid-dob') || (k.by ? `${k.by}-${String((k.bm!=null&&k.bm!==''?+k.bm:0)+1).padStart(2,'0')}-01` : ''); }catch(e){}
  KID.m = kidMonths(KID.d);
}
function kidSave(){
  try{ const [y,mo] = KID.d.split('-').map(Number); const k={by:y, bm:mo-1}; if(KID.g) k.g=KID.g;
    localStorage.setItem('tsk-kid', JSON.stringify(k)); localStorage.setItem('tsk-kid-dob', KID.d); }catch(e){}
}
function kidParse(d){ const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(d||''); if(!m) return null; const t=new Date(+m[1],+m[2]-1,+m[3]); return isNaN(t)?null:t; }
/* whole months between the birthdate and today; null if missing or in the future. No upper limit. */
function kidMonths(d){ const b=kidParse(d); if(!b) return null; const n=new Date(); if(b>n) return null;
  let m=(n.getFullYear()-b.getFullYear())*12+(n.getMonth()-b.getMonth()); if(n.getDate()<b.getDate()) m--; return Math.max(0,m); }
function kidDays(d){ const b=kidParse(d); return b? Math.floor((Date.now()-b.getTime())/864e5) : null; }
function kidAgeText(m){
  if(m==null) return '';
  if(m<1){ const d=kidDays(KID.d); return L2(`${d} วัน`, `${d} day${d===1?'':'s'}`); }
  const y=Math.floor(m/12), r=m%12;
  return lang==='th' ? ((y?y+' ปี ':'')+(r?r+' เดือน':'')).trim() : ((y?y+(y>1?' years ':' year '):'')+(r?r+(r>1?' months':' month'):'')).trim();
}
const kidGText = g => g==='b'?L2('ชาย','Boy'):g==='g'?L2('หญิง','Girl'):L2('ไม่ระบุ','Not given');
function kidStdIdx(m){ if(m==null) return null; if(m>=9&&m<18) return 0; if(m>=24&&m<48) return 1; if(m>=48&&m<60) return 2; return null; }

/* what each test does with this age: ok / note / blocked + how to start */
function kidPlan(kind, m){
  const age = kidAgeText(m), P = {ok:true, msg:'', note:'', go:null};
  const quiz = ()=>{ buildQuiz(); showView('quiz'); };
  const inst = ()=>{ renderInstrumentCards(kind); document.getElementById('instrumentTitle').textContent = UI[lang].instrumentTitleFor[kind]; showView('instrument'); };
  const block = (th,en)=>{ P.ok=false; P.msg=L2(th,en); };
  if(kind==='devmilestone'){
    const b=tskBandIdx(m), std=kidStdIdx(m);
    P.msg = L2(`อายุ ${age} ใช้ชุดทักษะตามวัย “${TL(TSK_AGE[b].l)}” 18 ข้อ (6 ด้าน)`, `Age ${age}: uses the “${TL(TSK_AGE[b].l)}” skill set, 18 questions across 6 areas`)
          + (std!=null ? L2(' หรือเลือกแบบ DSPM / ASQ-3 ได้ในขั้นถัดไป',' (DSPM or ASQ-3 can also be picked next)') : '');
    P.go = ()=>{ tskBand=b; kidStd=std; ageIdx=std; if(std!=null){ inst(); } else { instrumentVariant='tsk'; quiz(); } };
  } else if(kind==='adhd'){
    if(m<48) block('แบบคัดกรอง ADHD ใช้ได้ตั้งแต่อายุ 4 ปีขึ้นไป สำหรับน้องวัยนี้แนะนำให้ทำแบบ “พัฒนาการรวม” ก่อน','ADHD screening starts from age 4. For this age, start with the “Overall development” check.');
    else { P.msg=L2(`อายุ ${age}`,`Age ${age}`);
      if(m<72) P.note=L2('แบบนี้ออกแบบสำหรับ 6–12 ปี ในเด็ก 4–5 ปี ให้ดูผลแบบคร่าวๆ','Made for ages 6–12. For ages 4–5, read the result loosely.');
      else if(m>=216) P.note=L2('วัยผู้ใหญ่มีแบบประเมินแยก (เช่น ASRS) ผลนี้ใช้เป็นแนวทางเท่านั้น','Adults have their own tool (such as the ASRS). Use this only as a guide.');
      else if(m>=156) P.note=L2('SNAP-IV ใช้ได้ถึงราว 18 ปี','SNAP-IV is used up to about age 18.');
      P.go=()=>{ ageIdx=0; inst(); }; }
  } else if(kind==='autism'){
    if(m<16) block('แบบคัดกรองออทิสติกเริ่มได้ตั้งแต่ 16 เดือน ตอนนี้แนะนำให้ทำแบบ “พัฒนาการรวม” ก่อน','Autism screening starts at 16 months. For now, start with the “Overall development” check.');
    else { const v = m<48 ? 0 : 1; P.msg=L2(`อายุ ${age} ใช้ ${v?'AQ-10':'M-CHAT-R'}`,`Age ${age}: uses ${v?'AQ-10':'M-CHAT-R'}`);
      if(!v && m>30) P.note=L2('M-CHAT-R ออกแบบสำหรับ 16–30 เดือน วัยนี้ใช้เป็นแนวทาง','M-CHAT-R is made for 16–30 months. At this age, use it as a guide.');
      if(v && m>=144) P.note=L2('AQ-10 มีฉบับวัยรุ่นและผู้ใหญ่แยก ผลนี้ใช้เป็นแนวทาง','AQ-10 has separate teen and adult versions. Use this as a guide.');
      P.go=()=>{ ageIdx=v; instrumentVariant=AGE_INSTRUMENT_MAP.autism[v]; quiz(); }; }
  } else if(kind==='cogfunction'){
    if(m<24) block('แบบประเมิน EF เริ่มได้ตั้งแต่ 2 ปี ตอนนี้แนะนำให้ทำแบบ “พัฒนาการรวม” ก่อน','The EF check starts at age 2. For now, start with the “Overall development” check.');
    else { const v = m<72 ? 0 : 1; P.msg=L2(`อายุ ${age} ใช้ ${v?'BRIEF-2':'MU.EF'}`,`Age ${age}: uses ${v?'BRIEF-2':'MU.EF'}`);
      if(v && m>=228) P.note=L2('BRIEF-2 ใช้ถึง 18 ปี ผลนี้ใช้เป็นแนวทาง','BRIEF-2 covers up to 18. Use this as a guide.');
      P.go=()=>{ ageIdx=v; instrumentVariant=AGE_INSTRUMENT_MAP.cogfunction[v]; quiz(); }; }
  } else if(kind==='sdq'){
    if(m<24) block('SDQ ใช้ได้ตั้งแต่ 2 ปี ตอนนี้แนะนำให้ทำแบบ “พัฒนาการรวม” ก่อน','SDQ starts at age 2. For now, start with the “Overall development” check.');
    else { P.msg=L2(`อายุ ${age}`,`Age ${age}`); if(m>=216) P.note=L2('SDQ ใช้ถึง 17 ปี ผลนี้ใช้เป็นแนวทาง','SDQ covers up to 17. Use this as a guide.');
      P.go=()=>{ instrumentVariant='full'; quiz(); }; }
  } else {
    P.msg=L2(`อายุ ${age}`,`Age ${age}`); P.go=()=>{ instrumentVariant='full'; quiz(); };
  }
  return P;
}
function kidStart(kind){
  if(!CHILD_TESTS.includes(kind)) return false;
  currentTest = kind; kidLoad(); kidDraw(); showView('childinfo'); return true;
}
function kidDraw(){
  const el=document.getElementById('view-childinfo'); if(!el) return;
  const today=new Date(), iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  el.innerHTML = `<div class="section-head"><div class="eyebrow">${L2('ก่อนเริ่ม','Before you start')}</div><h2>${L2('ข้อมูลน้อง','About your child')}</h2></div>
   <p style="font-size:13.5px;color:#5A6C78;margin-bottom:14px;">${L2('ใส่วันเกิดของน้อง ระบบจะคำนวณอายุและเลือกชุดคำถามที่ตรงวัยให้เอง ไม่จำกัดอายุสูงสุด','Enter your child’s birthdate. We work out the age and pick the questions for that age. There is no upper age limit.')}</p>
   <div class="info-block" style="margin-bottom:14px;">
     <label for="kidDob" style="font-weight:700;font-size:14px;display:block;margin-bottom:6px;">${L2('วันเกิดของน้อง','Birthdate')}</label>
     <input type="date" id="kidDob" class="field-input" max="${iso(today)}" value="${KID.d}" style="margin-bottom:8px;">
     <div id="kidAgeOut" style="font-size:15px;font-weight:700;color:#2E8079;min-height:22px;"></div>
     <div style="font-weight:700;font-size:14px;margin:14px 0 6px;">${L2('เพศ (ไม่บังคับ)','Gender (optional)')}</div>
     <div id="kidG" style="display:flex;gap:8px;flex-wrap:wrap;">${[['b','ชาย','Boy'],['g','หญิง','Girl'],['','ไม่ระบุ','Prefer not to say']].map(([v,t,e])=>`<button type="button" class="age-btn" data-g="${v}" aria-pressed="${KID.g===v}" style="flex:1;min-width:90px;padding:10px;${KID.g===v?'border-color:var(--primary);background:var(--sky);':''}">${L2(t,e)}</button>`).join('')}</div>
     <p class="cite" style="margin-top:10px;">${L2('เพศใช้เทียบเกณฑ์ชาย/หญิงเฉพาะแบบที่มีงานวิจัยรองรับ และไม่มีผลกับของเล่นหรือ Worksheet ที่แนะนำ ข้อมูลเก็บในเครื่องนี้เท่านั้น','Gender is only used to compare with boys or girls where the research supports it. It never changes the toy or Worksheet picks. Kept on this device only.')}</p>
   </div>
   <div id="kidFit" class="info-block" style="margin-bottom:14px;display:none;font-size:13.5px;line-height:1.6;"></div>
   <button class="cta-primary" id="btnKidGo" disabled>${L2('เริ่มทำแบบประเมิน','Start the questions')}</button>`;
  const upd=()=>{
    KID.d=document.getElementById('kidDob').value; KID.m=kidMonths(KID.d);
    const out=document.getElementById('kidAgeOut'), fit=document.getElementById('kidFit'), go=document.getElementById('btnKidGo');
    if(KID.d && KID.m==null){ out.textContent=L2('วันเกิดต้องไม่เกินวันนี้','The birthdate can’t be in the future'); fit.style.display='none'; go.disabled=true; return; }
    if(KID.m==null){ out.textContent=''; fit.style.display='none'; go.disabled=true; return; }
    out.textContent = L2('อายุ ','Age ')+kidAgeText(KID.m);
    const P=kidPlan(currentTest, KID.m);
    fit.style.display='block';
    fit.innerHTML = P.ok ? `📋 ${P.msg}${P.note?`<div style="color:#9a6a12;margin-top:6px;">⚠️ ${P.note}</div>`:''}`
      : `⚠️ ${P.msg}<button class="cta-secondary" id="kidToDev" style="margin-top:10px;">${L2('ไปทำแบบพัฒนาการรวม','Go to the overall development check')}</button>`;
    go.disabled = !P.ok;
    const td=document.getElementById('kidToDev'); if(td) td.onclick=()=>{ kidSave(); kidStart('devmilestone'); };
  };
  document.getElementById('kidDob').oninput = upd;
  document.querySelectorAll('#kidG [data-g]').forEach(b=> b.onclick=()=>{ KID.g=b.dataset.g; document.querySelectorAll('#kidG [data-g]').forEach(x=>{const on=x===b;x.setAttribute('aria-pressed',on);x.style.borderColor=on?'var(--primary)':'';x.style.background=on?'var(--sky)':'';}); });
  document.getElementById('btnKidGo').onclick = ()=>{ if(KID.m==null) return; kidSave(); const P=kidPlan(currentTest,KID.m); if(!P.ok) return; kidNote=P.note; P.go(); };
  upd();
}
/* instrument cards: DSPM / ASQ-3 only for the ages their item sets fit; the age-level set always */
function kidInstOk(kind,id){ return kind!=='devmilestone' || id==='tsk' || kidStd!=null; }
function kidAfterInstrument(kind){
  if(KID.m==null) return false;
  if(kind==='devmilestone' && instrumentVariant!=='tsk') ageIdx = kidStd;
  if(kind==='adhd') ageIdx = 0;
  buildQuiz(); showView('quiz'); return true;
}
INSTRUMENTS.th.devmilestone.unshift({id:'tsk', name:'ทักษะตามวัย Tiny Step Kids — 18 ข้อ (แนะนำ)', desc:'ชุดคำถามแยกตามวัยจริงของน้อง ตั้งแต่แรกเกิดจนถึง 18 ปีขึ้นไป 6 ด้านเดียวกับ Worksheet และของเล่นในร้าน ช่วงแรกเกิดถึง 5 ปีอิงพัฒนาการตามวัยของ CDC (ฉบับปรับปรุง 2022)'});
INSTRUMENTS.en.devmilestone.unshift({id:'tsk', name:'Tiny Step Kids age-level skills — 18 items (recommended)', desc:'A question set for your child’s actual age, from newborn to 18 and over, on the same 6 areas as the shop’s Worksheets and toys. Birth to 5 years follows the CDC milestones (2022 revision).'});
CITATION.th.devmilestone.tsk = 'ชุดทักษะตามวัย Tiny Step Kids: แรกเกิดถึง 5 ปีอิงรายการพัฒนาการ CDC “Learn the Signs. Act Early.” (ฉบับปรับปรุง 2022 ซึ่งเลือกทักษะที่เด็กราว 75% ทำได้ในวัยนั้น) อายุ 6 ปีขึ้นไปอิงทักษะเด็กวัยเรียนและทักษะชีวิตวัยรุ่นทั่วไป ไม่ใช่แบบทดสอบมาตรฐานที่มีเกณฑ์ปกติ ใช้เพื่อดูภาพรวมและเลือกกิจกรรมเท่านั้น';
CITATION.en.devmilestone.tsk = 'Tiny Step Kids age-level skills: birth to 5 years follows the CDC “Learn the Signs. Act Early.” milestones (2022 revision, skills about 75% of children have by that age). 6 years and up uses general school-age and teen life skills. Not a standardised test with norms; use it to see the overall picture and choose activities.';
DOMAIN_CONFIG.devmilestone.tsk = {bounds:[3,3,3,3,3,3]};
/* short names so the 6-point radar fits on a phone */
DOMAIN_LABELS.th.devmilestone.tsk = ['ร่างกาย/มือ','ควบคุมตัวเอง','คิด/แก้ปัญหา','ภาษา','จินตนาการ','อารมณ์/สังคม'];
DOMAIN_LABELS.en.devmilestone.tsk = ['Body/hands','Self-control','Thinking','Language','Play','Social'];

/* ================= QUESTION BANKS (editable in #admin, published as assess-data.js) =================
   Every scored child test is a list of items {th,en,dom,w}, an answer-points list, and two cut points
   in percent of the weighted total (0–100%). Defaults below reproduce the original scoring exactly. */
const ASSESS_LEVELS = {concern:['ปกติ / ต่ำ|Low','ควรติดตาม|Watch','ควรปรึกษา|Talk to a professional'], dev:['ควรปรึกษา|Talk to a professional','ควรส่งเสริม|Needs support','ตามวัย|On track']};
function assessKey(){
  const t=currentTest, v=instrumentVariant;
  if(t==='devmilestone') return v==='tsk' ? 'devmilestone.tsk.'+tskBand : 'devmilestone.'+v+'.'+ageIdx;
  if(['adhd','autism','cogfunction','sdq'].includes(t)) return t+'.'+(t==='sdq'?'full':v);
  return null;
}
function assessDefault(key){
  const [t,v,b]=key.split('.'), both=(src,doms)=>src.th.map((th,i)=>({th, en:src.en[i], dom:doms?doms[i]:0, w:1}));
  const domsFrom=bounds=>bounds.flatMap((n,i)=>Array(n).fill(i));
  const cfg={pts:t==='devmilestone'?[0,1,2]:[0,1,2,3], cut: t==='devmilestone'?[60,85]:[33,66], dir: t==='devmilestone'?'dev':'concern'};
  if(t==='devmilestone' && v==='tsk'){ const B=TSK_AGE[+b]; cfg.items=TSK_AX.flatMap((k,i)=>B.q[k].map(s=>({th:s.split('|')[0], en:s.split('|')[1], dom:i, w:1}))); cfg.label=B.l; }
  else if(t==='devmilestone'){ cfg.items=both(DEV_Q[v][+b], domsFrom(DOMAIN_CONFIG.devmilestone[v].bounds)); cfg.label=['0–1 ปี|0–1 yr','1–3 ปี|1–3 yrs','3–5 ปี|3–5 yrs'][+b]; }
  else if(t==='adhd') cfg.items=both(ADHD_Q[v], domsFrom(DOMAIN_CONFIG.adhd[v].bounds));
  else if(t==='autism') cfg.items=both(AUTISM_Q[v], null);
  else if(t==='cogfunction') cfg.items=both(COGF_Q[v], domsFrom(DOMAIN_CONFIG.cogfunction[v].bounds));
  else if(t==='sdq') cfg.items=both(SDQ_Q, domsFrom(DOMAIN_CONFIG.sdq.full.bounds));
  return cfg;
}
function assessAllKeys(){
  return ['adhd.full','adhd.short','autism.mchat','autism.aq10','cogfunction.muef','cogfunction.brief2','sdq.full',
    ...['dspm','asq3'].flatMap(v=>[0,1,2].map(i=>`devmilestone.${v}.${i}`)), ...TSK_AGE.map((_,i)=>'devmilestone.tsk.'+i)];
}
function assessDraft(){ try{ return JSON.parse(localStorage.getItem('tsk-assess-draft')||'null'); }catch(e){ return null; } }
function assessUseDraft(){ try{ return localStorage.getItem('tsk-assess-preview')==='1'; }catch(e){ return false; } }
function assessCfg(key){
  const d = assessUseDraft() && assessDraft(), pub = window.TSK_ASSESS && TSK_ASSESS.tests;
  const o = (d && d.tests && d.tests[key]) || (pub && pub[key]);
  const def = assessDefault(key);
  if(!o) return def;
  return Object.assign({}, def, o, {items: Array.isArray(o.items)&&o.items.length ? o.items : def.items});
}
let CUR_CFG = null;
const _origBuildQuiz = buildQuiz;
buildQuiz = function(){
  const key = assessKey();
  if(!key || (currentTest==='devmilestone' && instrumentVariant!=='tsk' && ageIdx==null)){ CUR_CFG=null; return _origBuildQuiz(); }
  CUR_CFG = assessCfg(key); CUR_CFG.key = key;
  answers = []; qIndex = 0;
  quizItems = CUR_CFG.items.map(it=>({text: lang==='th'?it.th:(it.en||it.th), dom:+it.dom||0, w: it.w==null||isNaN(+it.w)?1:+it.w}));
  renderQuestion();
};
/* weighted share of the maximum (0..1) for items a..b-1, using the answer points from the config */
function wr(a,b){
  const pts = CUR_CFG && CUR_CFG.pts, mx = pts ? Math.max(...pts) : (currentTest==='devmilestone'?2:3);
  let s=0, m=0; for(let i=a;i<b;i++){ const w=(quizItems[i]&&quizItems[i].w!=null)?quizItems[i].w:1, v=answers[i]; s += w*(pts? (pts[v]??0) : v); m += w*mx; }
  return m? s/m : 0;
}
/* cut points (as 0..1). Boy/girl shift only where the original tool keeps separate norms by sex. */
const G_NORMS = {adhd:1, 'cogfunction.brief2':1, sdq:1};
function gNormKey(){ return G_NORMS[currentTest] ? currentTest : G_NORMS[currentTest+'.'+instrumentVariant] ? currentTest+'.'+instrumentVariant : null; }
function lvlCut(){
  const c = (CUR_CFG && CUR_CFG.cut) || (currentTest==='devmilestone'?[60,85]:[33,66]);
  let s = 0; if(gNormKey() && (KID.g==='b'||KID.g==='g')) s = KID.g==='b' ? 3 : -3;
  return {a:(+c[0]+s)/100, b:(+c[1]+s)/100, shift:s};
}
function gNormNote(){
  const g=KID.g, k=gNormKey();
  if(!CHILD_TESTS.includes(currentTest)) return '';
  if(k==='adhd') return g? L2(`เทียบกับเกณฑ์เด็ก${g==='b'?'ชาย':'หญิง'}: งานวิจัย SNAP-IV ในพ่อแม่พบว่าเด็กชายได้คะแนนสูงกว่าเด็กหญิงโดยเฉลี่ย จึงปรับเส้นแบ่ง${g==='b'?'ขึ้น':'ลง'} 3%`,`Compared with ${g==='b'?'boys':'girls'}: parent SNAP-IV studies find boys score higher on average, so the cut-offs move ${g==='b'?'up':'down'} 3%.`) : L2('ไม่ได้ระบุเพศ จึงใช้เกณฑ์รวม','No gender given, so the combined cut-offs are used.');
  if(k==='cogfunction.brief2') return g? L2(`เทียบกับเกณฑ์เด็ก${g==='b'?'ชาย':'หญิง'}: BRIEF-2 ฉบับจริงมีเกณฑ์แยกชายหญิง จึงปรับเส้นแบ่ง${g==='b'?'ขึ้น':'ลง'} 3%`,`Compared with ${g==='b'?'boys':'girls'}: the real BRIEF-2 has separate norms by sex, so the cut-offs move ${g==='b'?'up':'down'} 3%.`) : L2('ไม่ได้ระบุเพศ จึงใช้เกณฑ์รวม','No gender given, so the combined cut-offs are used.');
  if(k==='sdq') return g? L2(`เทียบกับเกณฑ์เด็ก${g==='b'?'ชาย':'หญิง'}: เกณฑ์ SDQ ที่ตีพิมพ์แยกชายหญิง เด็กชายมักได้คะแนนด้านพฤติกรรมและสมาธิสูงกว่า เด็กหญิงด้านอารมณ์สูงกว่า จึงปรับเส้นแบ่งรวม${g==='b'?'ขึ้น':'ลง'} 3%`,`Compared with ${g==='b'?'boys':'girls'}: published SDQ norms are split by sex (boys tend to score higher on conduct and hyperactivity, girls on emotional), so the total cut-offs move ${g==='b'?'up':'down'} 3%.`) : L2('ไม่ได้ระบุเพศ จึงใช้เกณฑ์รวม','No gender given, so the combined cut-offs are used.');
  if(currentTest==='devmilestone') return L2('ใช้เกณฑ์เดียวกันทั้งชายและหญิง: CDC, DSPM และ ASQ-3 ไม่แยกเกณฑ์ตามเพศ งานวิจัยพบว่าเด็กหญิงอาจพูดหรือใช้มือได้เร็วกว่าเล็กน้อย แต่ต่างกันน้อยมาก และถ้าแยกเกณฑ์อาจทำให้มองข้ามเด็กชายที่ช้าจริง','Same expectations for boys and girls: CDC, DSPM and ASQ-3 don’t split by sex. Girls may talk or use their hands slightly earlier, but the gap is small, and separate cut-offs could hide a real delay in boys.');
  if(currentTest==='autism') return L2('ใช้เกณฑ์เดียวกันทั้งชายและหญิง (M-CHAT-R และ AQ-10 ไม่แยกเกณฑ์) แต่เด็กหญิงหลายคนแสดงอาการน้อยกว่าหรือ “กลบ” ได้ ถ้าผลก้ำกึ่งในเด็กหญิงอย่าเพิ่งตัดทิ้ง','Same cut-offs for boys and girls (M-CHAT-R and AQ-10 don’t split by sex). Many girls show fewer outward signs or mask them, so don’t dismiss a borderline result in a girl.');
  if(currentTest==='cogfunction') return L2('MU.EF ใช้เกณฑ์เดียวกันทั้งชายและหญิง','MU.EF uses the same expectations for boys and girls.');
  return '';
}

/* domain chart from the item list (works after admin edits change item counts or weights) */
const _origDomainChart = computeDomainChart;
computeDomainChart = function(){
  if(!CUR_CFG || currentTest==='autism') return _origDomainChart();
  let labels = currentTest==='devmilestone' ? DOMAIN_LABELS[lang].devmilestone[instrumentVariant] : DOMAIN_LABELS[lang][currentTest];
  if(!labels) return _origDomainChart();
  const pts=CUR_CFG.pts, mx=Math.max(...pts), S={}, M={};
  quizItems.forEach((q,i)=>{ const d=q.dom||0; S[d]=(S[d]||0)+q.w*(pts[answers[i]]??0); M[d]=(M[d]||0)+q.w*mx; });
  const domains = labels.map((label,i)=>({label, value: M[i]? S[i]/M[i] : 0}));
  return {type: domains.length>=3?'radar':'bar', domains};
};

/* ages for the shop picks: the birthdate wins over the old age-band guess */
const _origAgeGuess = tskAgeGuess;
tskAgeGuess = function(){ return KID.m!=null && CHILD_TESTS.includes(lastResult&&lastResult.testId) ? KID.m/12 : _origAgeGuess(); };

/* ================= REPORT CARD: every finished test =================
   Shown on the result page with the age, gender, total %, strongest / weakest areas, the boy/girl
   note, and the ways to carry on with Tiny Step Kids (PDF, Tiny Smart, LINE, Messenger, shop picks).
   A short copy goes to localStorage 'tsk-reports' on this device only (screening details never leave).
   lv = concern level of the badge (low / mid / high); the combined result (combo.js) reads it. */
const _origExtras = renderResultExtras;
renderResultExtras = function(){
  const r = lastResult;
  if(r && !r.kidDone && CHILD_TESTS.includes(r.testId) && KID.m!=null){
    r.kid = {m:KID.m, g:KID.g, age:kidAgeText(KID.m), set: instrumentVariant==='tsk'?TL(TSK_AGE[tskBand].l):null};
    r.gNote = gNormNote(); r.ageNote = kidNote; r.kidDone = 1;
  }
  _origExtras();
  kidReport();
};
function kidChip(){
  const r=lastResult; if(!r||!r.kid) return '';
  return `<div style="display:inline-block;background:#EAF6F5;color:#2E8079;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;margin-right:6px;">📅 ${L2('อายุ','Age')} ${r.kid.age}${r.kid.set?' · '+r.kid.set:''}</div>`
   + (r.kid.g?`<div style="display:inline-block;background:#FCEFE3;color:#9a5a2a;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;margin-right:6px;">${kidGText(r.kid.g)}</div>`:'')
   + (r.gNote?`<div style="font-size:11px;color:#6B7B85;margin-top:6px;">⚖️ ${r.gNote}</div>`:'');
}
function kidReport(){
  const r=lastResult; if(!r) return;
  const ctx=document.getElementById('resultAgeContext');
  if(r.kid){ ctx.innerHTML = L2(`📅 น้องอายุ <b>${r.kid.age}</b>${r.kid.set?` · ชุดคำถาม <b>${r.kid.set}</b>`:''} — ผลอยู่ใน<b>${r.tag}</b>`,`📅 Your child is <b>${r.kid.age}</b>${r.kid.set?` · question set <b>${r.kid.set}</b>`:''}. The result falls in <b>${r.tag}</b>`)
      + (r.ageNote?`<div style="margin-top:6px;color:#9a6a12;">⚠️ ${r.ageNote}</div>`:'') + (r.gNote?`<div style="margin-top:6px;">⚖️ ${r.gNote}</div>`:''); ctx.style.display='block'; }
  let box=document.getElementById('kidReport');
  if(!box){ box=document.createElement('div'); box.id='kidReport'; box.className='info-block'; box.style.marginBottom='16px'; const t=document.getElementById('tskDevBlock'); t.parentNode.insertBefore(box,t); }
  const ds=(r.chart&&r.chart.domains)||[], dev=r.testId==='devmilestone', sorted=ds.slice().sort((a,b)=>b.value-a.value);
  const pct = r.pct!=null ? r.pct : (r.gaugeRatio!=null?Math.round(r.gaugeRatio*100):null);
  const row=(k,v)=>`<div style="display:flex;gap:10px;padding:6px 0;border-bottom:1px solid #EEF2F4;font-size:13px;"><span style="color:#6B7B85;min-width:96px;">${k}</span><span style="color:#1F3A52;font-weight:600;">${v}</span></div>`;
  const parts=[row(L2('แบบประเมิน','Test'), r.testName), r.kid?row(L2('อายุน้อง','Age'), r.kid.age+(r.kid.set?` (${r.kid.set})`:'')):'', r.kid?row(L2('เพศ','Gender'), kidGText(r.kid.g)):'',
    row(L2('ผลรวม','Overall'), r.tag+(pct!=null?` · ${pct}%`:''))];
  const flat = ds.length>=2 && sorted[0].value-sorted[sorted.length-1].value < 0.05;
  if(flat) parts.push(row(L2('รายด้าน','By area'), L2('ทุกด้านใกล้เคียงกัน','All areas are about the same')));
  else if(ds.length>=2){ const top=sorted.slice(0,2).map(d=>d.label).join(', '), low=sorted.slice(-2).reverse().map(d=>d.label).join(', ');
    if(dev){ parts.push(row(L2('ด้านที่เด่น','Strongest'),top)); parts.push(row(L2('ควรเสริม','Build up'),low)); }
    else if(!/attach/.test(r.testId)){ parts.push(row(L2('สัญญาณมากสุด','Most signs'),top)); } }
  box.innerHTML = `<h4 style="margin:0 0 8px">📄 ${L2('รายงานผลของน้อง','Your child’s report')} · ${new Date().toLocaleDateString(lang==='th'?'th-TH':'en-GB')}</h4>${parts.join('')}
   ${r.gNote?`<p class="cite" style="margin:8px 0 0">⚖️ ${r.gNote}</p>`:''}
   <div style="display:grid;gap:8px;margin-top:12px;">
    <button class="cta-primary" data-kr="pdf">${L2('ดาวน์โหลดรายงาน PDF','Download the PDF report')}</button>
    <button class="cta-secondary" data-kr="ai">${L2('💬 คุยกับ Tiny Smart ต่อจากผลนี้','💬 Talk to Tiny Smart about this result')}</button>
    <div style="display:flex;gap:8px;"><button class="cta-secondary" data-kr="line" style="flex:1;margin:0;">LINE</button><button class="cta-secondary" data-kr="fb" style="flex:1;margin:0;">Messenger</button></div>
    <button class="cta-secondary" data-kr="shop">${L2('🧩 ดูของเล่นและ Worksheet ที่เหมาะกับน้อง','🧩 See toys and Worksheets for this result')}</button>
   </div>
   <p class="cite" style="margin:8px 0 0">${L2('ส่งต่อให้ Tiny Smart / LINE / Messenger เป็นรหัสที่มีแค่อายุ เพศ และคะแนนทักษะ ไม่มีชื่อน้องและไม่มีผลคัดกรอง รายงานนี้เก็บไว้ในเครื่องนี้เท่านั้น','Tiny Smart, LINE and Messenger only get a code with age, gender and skill scores. No name and no screening results. This report stays on this device.')}</p>`;
  box.onclick=e=>{ const b=e.target.closest('[data-kr]'); if(!b) return; const k=b.dataset.kr, H=window.TSK_AI&&TSK_AI.handoff;
    if(k==='pdf') document.getElementById('btnDownloadReport').click();
    else if(k==='ai'){ if(window.TSK_AI&&TSK_AI.open) TSK_AI.open(); else window.open('https://line.me/ti/p/gGR4BdBC1w','_blank','noopener'); }
    else if(k==='line'){ if(H) H.line(); else window.open('https://line.me/ti/p/gGR4BdBC1w','_blank','noopener'); }
    else if(k==='fb'){ if(H) H.fb(); else window.open('https://m.me/tinystepkidsbykrulukpad','_blank','noopener'); }
    else if(k==='shop'){ const t=document.getElementById('tskDevBlock'); if(t&&t.style.display!=='none') t.scrollIntoView({behavior:'smooth'}); else window.open('https://natchanontitle-cloud.github.io/Tinystepkids-krulukpad/#shop','_blank','noopener'); } };
  if(!r.saved){ r.saved=1; try{ const L=JSON.parse(localStorage.getItem('tsk-reports')||'[]'); const bc=(document.getElementById('resultBadge')||{}).className||'', lv=/\bhigh\b/.test(bc)?'high':/\bmid\b/.test(bc)?'mid':/\blow\b/.test(bc)?'low':''; L.unshift({at:Date.now(), test:r.testId, v:instrumentVariant||'', lv, set:assessKey(), tag:r.tag, pct, ageM:r.kid?r.kid.m:null, g:r.kid?r.kid.g:null}); localStorage.setItem('tsk-reports', JSON.stringify(L.slice(0,30))); }catch(e){} }
}

/* language switch while on the child form */
const _origStatic = applyStaticText;
applyStaticText = function(){ _origStatic(); const v=document.getElementById('view-childinfo'); if(v&&v.classList.contains('active')) kidDraw(); };

/* back office: #admin opens the question editor (assess-admin.js) */
function assessAdminOpen(){
  if(!/^#admin/.test(location.hash)) return;
  if(window.TSK_ASSESS_ADMIN){ TSK_ASSESS_ADMIN.open(); return; }
  const s=document.createElement('script'); s.src='assess-admin.js?v=1'; s.onload=()=>window.TSK_ASSESS_ADMIN&&TSK_ASSESS_ADMIN.open(); document.head.appendChild(s);
}
window.addEventListener('hashchange', assessAdminOpen);
assessAdminOpen();
kidLoad();
