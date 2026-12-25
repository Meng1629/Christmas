/* English / Thai language switch.
   Translates text already on the page, text that scripts add later (games, toasts, greetings),
   and keeps the choice on this device. Anything without a Thai entry stays in English. */
(function(){
  var KEY='snowday-lang',lang='en';
  try{lang=localStorage.getItem(KEY)||''}catch(e){}
  lang='en';
  

  var D={
  /* nav + panel */
  'Scene':'ฉาก','Countdown':'','Greetings':'','Card':'การ์ด','Wishes':'คำอวยพร','Advent':'','Music':'ดนตรี','Games':'เกม','Tree':'ต้นไม้','Globe':'ลูกแก้ว','Santa':'ซานตา',
  'Sections':'หัวข้อ','Menu':'เมนู','Turn music on':'เปิดเพลง','Turn music off':'ปิดเพลง','Effects':'เอฟเฟกต์','Effects panel':'แผงเอฟเฟกต์','Close effects panel':'ปิดแผงเอฟเฟกต์',
  'Turn each effect on or off. Your choices are remembered on this device.':'เปิดหรือปิดแต่ละเอฟเฟกต์ได้ ระบบจะจำค่าที่เลือกไว้ในเครื่องนี้',
  'Falling snow':'หิมะตก','Twinkling sparkles':'ประกายระยิบระยับ','Tree lights':'ไฟบนต้นคริสต์มาส','Confetti and fireworks':'กระดาษสีและพลุ','Camera pan on scroll':'กล้องเลื่อนตามการเลื่อนหน้า','Card tilt on hover':'การ์ดเอียงเมื่อชี้เมาส์',
  'Background that follows you':'พื้นหลังที่ตามเมาส์','Cursor glow and sparkles':'แสงและประกายตามเคอร์เซอร์','Scene follows the pointer':'ฉากขยับตามเมาส์','Surprise shooting stars':'ดาวตกเซอร์ไพรส์','Light garland':'สายไฟประดับ','Bell sound while scrolling':'เสียงกระดิ่งขณะเลื่อนหน้า',
  'Snow amount':'ปริมาณหิมะ','Animation speed':'ความเร็วแอนิเมชัน','Reset to defaults':'คืนค่าเริ่มต้น','Effects reset':'คืนค่าเริ่มต้นแล้ว',
  /* hero */
  'Back to top. This tree lights up as you scroll.':'กลับขึ้นด้านบน ต้นคริสต์มาสนี้จะสว่างขึ้นเมื่อคุณเลื่อนหน้า',
  'A cute snowy night that builds as you scroll: a snowman waves, a Christmas tree lights up, gifts drop in and a sleigh zooms across the sky.':'คืนหิมะตกแสนน่ารักที่ค่อยๆ ปรากฏเมื่อคุณเลื่อนหน้า มนุษย์หิมะโบกมือ ต้นคริสต์มาสสว่างขึ้น ของขวัญหล่นลงมา และเลื่อนของซานตาพุ่งผ่านท้องฟ้า',
  '24 December':'24 ธันวาคม','Snow day!':'วันหิมะตก!','The stars are out and the snow is falling. Keep scrolling, something fun is about to happen.':'ดาวเต็มฟ้าและหิมะกำลังโปรยปราย เลื่อนต่อไปเรื่อยๆ แล้วจะมีเรื่องสนุกเกิดขึ้น',
  'Chapter 2':'ตอนที่ 2','Hello, snowman!':'สวัสดี มนุษย์หิมะ!','He pops up, puts on a hat and waves at you.':'เขาโผล่ขึ้นมา สวมหมวก แล้วโบกมือทักทายคุณ',
  'Chapter 3':'ตอนที่ 3','Light up the tree':'จุดไฟต้นคริสต์มาส','Baubles bounce on and the lights twinkle awake.':'ลูกบอลกระดอนขึ้นไปประดับ และไฟก็กะพริบสว่าง',
  'Chapter 4':'ตอนที่ 4','Surprise!':'เซอร์ไพรส์!','Gifts drop in while a sleigh zooms across the sky.':'ของขวัญหล่นลงมา ขณะที่เลื่อนของซานตาพุ่งผ่านท้องฟ้า',
  'Merry':'สุขสันต์','Christmas':'วันคริสต์มาส','Merry Christmas':'สุขสันต์วันคริสต์มาส','Wishing you cozy nights, big smiles and lots of snow.':'ขอให้คุณมีค่ำคืนอบอุ่น รอยยิ้มกว้าง และหิมะมากมาย',
  'Make your own card':'ทำการ์ดของคุณเอง','Chapters':'ตอน','Scroll':'เลื่อนลง',
  /* countdown */
  'Time until Christmas':'เวลาจนถึงคริสต์มาส','Counting down to December 25.':'นับถอยหลังสู่วันที่ 25 ธันวาคม','Days':'วัน','Hours':'ชั่วโมง','Minutes':'นาที','Seconds':'วินาที',
  'Merry Christmas in other languages':'','Around the world':'ทั่วโลก','Keep scrolling to meet the next language':'เลื่อนต่อเพื่อพบภาษาถัดไป',
  'English':'อังกฤษ','Spanish':'สเปน','French':'ฝรั่งเศส','German':'เยอรมัน','Italian':'อิตาลี','Portuguese':'โปรตุเกส','Swedish':'สวีเดน','Japanese':'ญี่ปุ่น','Thai':'ไทย','Hawaiian':'ฮาวาย','Filipino':'ฟิลิปปินส์',
  /* card */
  'Card maker':'ทำการ์ด','Make a card for someone':'ทำการ์ดให้ใครสักคน','Type a name, pick a message and a color. The card updates as you type, then save it as a picture or copy a link.':'พิมพ์ชื่อ เลือกข้อความและสี การ์ดจะเปลี่ยนตามที่คุณพิมพ์ จากนั้นบันทึกเป็นรูปหรือคัดลอกลิงก์',
  'Who is it for?':'การ์ดนี้ให้ใคร?','Who is it from?':'การ์ดนี้จากใคร?','Your name':'ชื่อของคุณ','Message':'ข้อความ',
  'Snow, soft lights and favorite people':'หิมะ แสงไฟอ่อนๆ และคนที่คุณรัก','Warm cocoa on a cold day':'โกโก้อุ่นๆ ในวันที่อากาศหนาว','Big smiles and a little magic':'รอยยิ้มกว้างกับเวทมนตร์นิดหน่อย','Thank you for this year':'ขอบคุณสำหรับปีนี้','Santa and the leftovers':'ซานตากับของเหลือ','Write my own':'เขียนเอง',
  'Your message':'ข้อความของคุณ','Write up to 150 characters':'เขียนได้ไม่เกิน 150 ตัวอักษร','Color':'สี','Candy':'ชมพูแคนดี้','Mint':'เขียวมิ้นต์','Gold':'ทอง','Save as picture':'บันทึกเป็นรูป','Copy link':'คัดลอกลิงก์','Copy personal link':'คัดลอกลิงก์ส่วนตัว','Live preview of your Christmas card':'ตัวอย่างการ์ดคริสต์มาสของคุณ',
  'Share':'แชร์','Share on LINE':'แชร์ทาง LINE','Share on Facebook':'แชร์ทาง Facebook','The link opens with an animated greeting that has your friend\'s name on it.':'ลิงก์นี้จะเปิดด้วยแอนิเมชันคำอวยพรที่มีชื่อเพื่อนของคุณ',
  'Link copied. Your friend sees an opening greeting with their name.':'คัดลอกลิงก์แล้ว เพื่อนของคุณจะเห็นคำอวยพรเปิดเว็บพร้อมชื่อของเขา','Link copied. Anyone who opens it sees your card.':'คัดลอกลิงก์แล้ว ใครเปิดลิงก์จะเห็นการ์ดของคุณ',
  'Could not save the picture':'บันทึกรูปไม่ได้','Saved as christmas-card.png':'บันทึกเป็น christmas-card.png แล้ว','Copy failed. Select the text and copy it by hand.':'คัดลอกไม่สำเร็จ ลองเลือกข้อความแล้วคัดลอกเอง','Copy is not available here. Select the text and copy it by hand.':'ที่นี่คัดลอกอัตโนมัติไม่ได้ ลองเลือกข้อความแล้วคัดลอกเอง',
  'May your night be full of snow, soft lights and your favorite people.':'ขอให้ค่ำคืนของคุณเต็มไปด้วยหิมะ แสงไฟอ่อนๆ และคนที่คุณรัก','Wishing you a Christmas that feels like warm cocoa on a cold day.':'ขอให้คริสต์มาสของคุณอบอุ่นเหมือนโกโก้ร้อนในวันหนาว','Big smiles, good food and a little bit of magic for you this season.':'ขอให้คุณมีรอยยิ้มกว้าง อาหารอร่อย และเวทมนตร์นิดหน่อยในเทศกาลนี้','Thank you for being one of the best parts of my year. Merry Christmas!':'ขอบคุณที่เป็นหนึ่งในสิ่งที่ดีที่สุดของปีนี้ สุขสันต์วันคริสต์มาส!','Hope Santa is generous and the leftovers last until New Year.':'หวังว่าซานตาจะใจดี และของกินเหลือจะอยู่ได้ถึงปีใหม่',
  /* wishes */
  'Words you can send':'คำอวยพรที่ส่งได้เลย','Copy a wish for a message, or send it to the card maker.':'คัดลอกคำอวยพรไปส่งเป็นข้อความ หรือส่งไปที่ตัวทำการ์ด','Filter wishes':'กรองคำอวยพร','All':'ทั้งหมด','Family':'ครอบครัว','Friends':'เพื่อน','Funny':'ตลก','family':'ครอบครัว','friends':'เพื่อน','funny':'ตลก','Copy':'คัดลอก','Use in card':'ใช้ในการ์ด','Wish copied':'คัดลอกคำอวยพรแล้ว','Wish added to your card':'เพิ่มคำอวยพรลงในการ์ดแล้ว',
  'Merry Christmas to the people who make home feel like home.':'สุขสันต์วันคริสต์มาสถึงคนที่ทำให้บ้านรู้สึกเหมือนบ้าน','Thank you for every dinner, every hug and every ridiculous family photo.':'ขอบคุณสำหรับทุกมื้อเย็น ทุกอ้อมกอด และทุกรูปครอบครัวสุดฮาที่เราถ่ายด้วยกัน','Wishing our family a quiet, cozy and happy Christmas.':'ขอให้ครอบครัวของเรามีคริสต์มาสที่สงบ อบอุ่น และมีความสุข',
  'Merry Christmas, friend. Here is to more laughs next year.':'สุขสันต์วันคริสต์มาสนะเพื่อน ขอให้ปีหน้ามีเสียงหัวเราะมากขึ้นอีก','You made this year brighter. Have a wonderful Christmas!':'เธอทำให้ปีนี้สดใสขึ้น ขอให้มีคริสต์มาสที่แสนวิเศษนะ!','Sending you snowflakes, hugs and a very merry holiday.':'ส่งเกล็ดหิมะ อ้อมกอด และวันหยุดที่แสนสุขไปให้เธอ',
  'I am not saying I am on the nice list, but I did share my fries once.':'ไม่ได้บอกว่าฉันอยู่ในลิสต์เด็กดีนะ แต่ฉันเคยแบ่งเฟรนช์ฟรายส์ให้ด้วยล่ะ','May your tree stay upright and your lights stay untangled.':'ขอให้ต้นคริสต์มาสของคุณตั้งตรง และสายไฟไม่พันกันยุ่ง','Merry Christmas! Calories do not count until January.':'สุขสันต์วันคริสต์มาส! แคลอรีไม่นับจนกว่าจะถึงเดือนมกราคม',
  /* advent */
  'Advent calendar':'ปฏิทินแอดเวนต์','25 little doors':'ประตูเล็กๆ 25 บาน','Open one door a day in December. Each one holds a small, kind thing to do.':'เปิดประตูวันละบานในเดือนธันวาคม แต่ละบานมีสิ่งดีๆ เล็กๆ ให้ทำ','Preview all doors':'ดูตัวอย่างทุกประตู','Close preview':'ปิดตัวอย่าง',
  'Previewing all 25 doors. Press "Close preview" to go back to the real dates.':'กำลังดูตัวอย่างทั้ง 25 ประตู กด "ปิดตัวอย่าง" เพื่อกลับไปใช้วันที่จริง',
  'Send a Christmas text to someone you have not talked to in a while.':'ส่งข้อความคริสต์มาสหาคนที่ไม่ได้คุยกันมานาน','Make a cup of hot chocolate and drink it slowly.':'ชงช็อกโกแลตร้อนสักแก้ว แล้วค่อยๆ จิบ','Write down one thing you are grateful for.':'เขียนสิ่งหนึ่งที่คุณรู้สึกขอบคุณ','Hang one decoration you made yourself.':'แขวนของประดับที่คุณทำเองสักชิ้น','Give away one thing you no longer need.':'ยกสิ่งของที่ไม่ใช้แล้วให้ใครสักคน',
  'Learn the words to one carol you love.':'หัดร้องเพลงคริสต์มาสที่คุณชอบสักเพลง','Bake something, even if it is only cinnamon toast.':'อบอะไรสักอย่าง แม้เป็นแค่ขนมปังอบอบเชยก็ได้','Call a grandparent or an old friend.':'โทรหาปู่ย่าตายายหรือเพื่อนเก่า','Go for a walk and look for Christmas lights.':'ออกไปเดินเล่นและมองหาไฟคริสต์มาส','Wrap one gift extra carefully.':'ห่อของขวัญสักชิ้นให้พิถีพิถันเป็นพิเศษ',
  'Watch a holiday movie with someone.':'ดูหนังคริสต์มาสกับใครสักคน','Leave a kind note for a neighbor.':'เขียนโน้ตใจดีทิ้งไว้ให้เพื่อนบ้าน','Draw a snowman, even a bad one.':'วาดมนุษย์หิมะสักตัว วาดไม่สวยก็ไม่เป็นไร','Play your favorite Christmas song loudly.':'เปิดเพลงคริสต์มาสที่ชอบดังๆ','Compliment three people today.':'ชมคนสามคนในวันนี้',
  'Make a card for someone with the card maker above.':'ทำการ์ดให้ใครสักคนด้วยตัวทำการ์ดด้านบน','Share a favorite holiday memory.':'เล่าความทรงจำวันหยุดที่คุณชอบ','Tidy one corner of your home so it feels cozy.':'จัดมุมหนึ่งของบ้านให้น่าอยู่และอบอุ่น','Try a recipe from another country.':'ลองทำอาหารจากประเทศอื่น','Write a thank-you note to someone who helped you this year.':'เขียนโน้ตขอบคุณคนที่ช่วยเหลือคุณในปีนี้',
  'Turn off screens for an hour and play a game.':'ปิดหน้าจอสักชั่วโมงแล้วเล่นเกมกัน','Check in on someone who may feel lonely.':'ทักไปถามไถ่คนที่อาจรู้สึกเหงา','Pack a small gift for a friend.':'ห่อของขวัญชิ้นเล็กๆ ให้เพื่อน','Take a quiet moment and enjoy the lights.':'หยุดพักเงียบๆ แล้วชื่นชมแสงไฟ','Merry Christmas! Enjoy today with the people you love.':'สุขสันต์วันคริสต์มาส! ขอให้วันนี้เป็นวันดีๆ กับคนที่คุณรัก',
  /* music */
  'Play music':'เล่นดนตรี','Piano and guitar':'เปียโนและกีตาร์','Play with the mouse, your finger or the computer keyboard. Press':'เล่นด้วยเมาส์ นิ้วมือ หรือคีย์บอร์ด กด','Follow the lights':'ตามแสงไฟ','to learn We Wish You a Merry Christmas on the piano.':'เพื่อหัดเล่นเพลง We Wish You a Merry Christmas บนเปียโน',
  'Piano':'เปียโน','Hear the song':'ฟังเพลง','Play with guitar':'เล่นพร้อมกีตาร์','Stop':'หยุด','Press a key to play. The computer keys A to \' play the piano keys from C4 up.':'กดคีย์เพื่อเล่น ปุ่ม A ถึง \' บนคีย์บอร์ดจะเล่นคีย์เปียโนตั้งแต่ C4 ขึ้นไป','Notes of the song':'โน้ตของเพลง','Piano keyboard':'คีย์บอร์ดเปียโน','Guitar':'กีตาร์','Strum along':'ดีดตามเพลง','Choose a chord':'เลือกคอร์ด',
  'Guitar strings. Drag across the strings to strum, press 1 to 6 to pluck a string, or Arrow Down and Arrow Up to strum.':'สายกีตาร์ ลากผ่านสายเพื่อดีด กด 1 ถึง 6 เพื่อดีดทีละสาย หรือใช้ลูกศรลงและลูกศรขึ้นเพื่อรูดสาย','Pick a chord, then drag across the strings to strum. Keys 1 to 6 pluck single strings while the strings are focused. The number at the right shows the fret.':'เลือกคอร์ดแล้วลากผ่านสายเพื่อดีด ปุ่ม 1 ถึง 6 ดีดทีละสายเมื่อโฟกัสที่สาย ตัวเลขทางขวาคือเฟร็ต',
  'You played the whole song. Merry Christmas!':'คุณเล่นจบทั้งเพลงแล้ว สุขสันต์วันคริสต์มาส!','That was We Wish You a Merry Christmas. Press Follow the lights to play it yourself.':'นั่นคือเพลง We Wish You a Merry Christmas กด "ตามแสงไฟ" เพื่อเล่นเอง','Stopped. Press a key to play.':'หยุดแล้ว กดคีย์เพื่อเล่น','Playing the song...':'กำลังเล่นเพลง...','Playing the song with guitar chords...':'กำลังเล่นเพลงพร้อมคอร์ดกีตาร์...','You played We Wish You a Merry Christmas!':'คุณเล่นเพลง We Wish You a Merry Christmas ได้แล้ว!',
  /* games */
  'Play games':'เล่นเกม','Christmas arcade':'อาร์เคดคริสต์มาส','Six quick games. Your best scores are saved on this device.':'เกมสั้นๆ หกเกม คะแนนที่ดีที่สุดของคุณจะถูกบันทึกไว้ในเครื่องนี้','Three quick games. Your best scores are saved on this device.':'เกมสั้นๆ สามเกม คะแนนที่ดีที่สุดของคุณจะถูกบันทึกไว้ในเครื่องนี้','Choose a game':'เลือกเกม','Catch the gifts':'รับของขวัญ','Memory match':'จับคู่ความจำ','Santa flight':'ซานต้าบิน','Snowman pop':'มนุษย์หิมะโผล่','Christmas quiz':'ควิซคริสต์มาส','Tap, click or press Space to flap. Fly through the chimneys without touching them.':'แตะ คลิก หรือกด Space เพื่อบิน ลอดผ่านปล่องไฟโดยไม่ชน','Tap the board, click, or press Space or the up arrow to make Santa\'s sleigh fly up.':'แตะที่กระดาน คลิก หรือกด Space หรือลูกศรขึ้น เพื่อให้เลื่อนของซานต้าบินขึ้น','Crash!':'ชนแล้ว!','Tap the snowmen when they pop up. Do not tap the coal! You have 30 seconds.':'แตะมนุษย์หิมะเมื่อโผล่ขึ้นมา อย่าแตะถ่าน! คุณมีเวลา 30 วินาที','Each snowman is worth 1 point. Coal takes away 2 points.':'มนุษย์หิมะแต่ละตัวได้ 1 คะแนน ถ่านจะหัก 2 คะแนน','Sleigh pilot':'นักบินเลื่อน','Score 5 or more in Santa flight.':'ทำคะแนน 5 ขึ้นไปในซานต้าบิน','Snowman popper':'นักตีมนุษย์หิมะ','Score 15 or more in Snowman pop.':'ทำคะแนน 15 ขึ้นไปในมนุษย์หิมะโผล่','Christmas scholar':'ปราชญ์คริสต์มาส','Get 7 or more right in the Christmas quiz.':'ตอบถูก 7 ข้อขึ้นไปในควิซคริสต์มาส','Light sequence':'จำลำดับไฟ','Score':'คะแนน','Lives':'ชีวิต','Time':'เวลา','Best':'ดีที่สุด',
  'Catch the gifts game board':'กระดานเกมรับของขวัญ','Move the red sack to catch gifts and golden stars. Dodge the coal. You have 3 lives and 45 seconds.':'ขยับถุงแดงเพื่อรับของขวัญและดาวทอง หลบถ่านหิน คุณมี 3 ชีวิตและเวลา 45 วินาที','Start':'เริ่ม','Move the mouse or drag your finger over the board. On a keyboard use the left and right arrow keys.':'ขยับเมาส์หรือลากนิ้วบนกระดาน ถ้าใช้คีย์บอร์ดให้กดลูกศรซ้ายและขวา',
  'Moves':'จำนวนครั้ง','Best moves':'น้อยครั้งที่สุด','Find all six pairs.':'หาให้ครบหกคู่','New game':'เกมใหม่','Round':'รอบ','Best round':'รอบสูงสุด','Four colored lights':'ไฟสีสี่ดวง','Light 1, pink':'ไฟดวงที่ 1 สีชมพู','Light 2, yellow':'ไฟดวงที่ 2 สีเหลือง','Light 3, green':'ไฟดวงที่ 3 สีเขียว','Light 4, blue':'ไฟดวงที่ 4 สีฟ้า',
  'Watch the lights, then repeat them in the same order. Keys 1 to 4 also work.':'ดูไฟกะพริบ แล้วกดซ้ำตามลำดับเดิม ใช้ปุ่ม 1 ถึง 4 ได้เช่นกัน','Too much coal!':'ถ่านหินเยอะเกินไป!','Time is up!':'หมดเวลา!','Play again':'เล่นอีกครั้ง','Watch the lights...':'ดูไฟให้ดี...','Your turn. Repeat the lights.':'ตาคุณแล้ว กดไฟตามลำดับ','Great!':'เยี่ยม!',
  /* tree, globe, santa */
  'Wish tree':'ต้นไม้อธิษฐาน','Hang a wish on the tree':'แขวนคำอธิษฐานบนต้นไม้','Write a wish and it drops onto the tree as a glowing ornament. Tap any ornament to read it. Wishes stay in this browser.':'เขียนคำอธิษฐาน แล้วมันจะหล่นลงมาเป็นลูกบอลเรืองแสงบนต้นไม้ แตะลูกบอลเพื่ออ่านคำอธิษฐาน คำอธิษฐานจะอยู่ในเบราว์เซอร์นี้',
  'Your wish':'คำอธิษฐานของคุณ','I wish for...':'ฉันขออธิษฐานให้...','Ornament colour':'สีลูกบอล','Hang it on the tree':'แขวนบนต้นไม้','Clear tree':'ล้างต้นไม้','Your wish is on the tree':'แขวนคำอธิษฐานบนต้นไม้แล้ว','Pink':'ชมพู','Sky':'ฟ้า','Violet':'ม่วง',
  'Peace and good health for everyone':'ขอให้ทุกคนสงบสุขและสุขภาพแข็งแรง','More time with the people I love':'ขอให้มีเวลากับคนที่รักมากขึ้น','A trip to see snow':'ได้ไปเที่ยวดูหิมะ','Good grades this year':'ได้เกรดดีในปีนี้','Hot chocolate every evening':'ได้ดื่มช็อกโกแลตร้อนทุกเย็น','A quiet, happy new year':'ปีใหม่ที่สงบและมีความสุข',
  'Snow globe':'ลูกแก้วหิมะ','Shake the snow globe':'เขย่าลูกแก้วหิมะ','Move your mouse or finger across the glass to stir the snow, or press the button to shake it. On a phone you can shake the device.':'ขยับเมาส์หรือนิ้วผ่านกระจกเพื่อให้หิมะหมุน หรือกดปุ่มเพื่อเขย่า บนมือถือเขย่าเครื่องได้เลย','A snow globe with a little house and trees':'ลูกแก้วหิมะที่มีบ้านหลังเล็กและต้นไม้','Shake it':'เขย่าเลย',
  'Secret Santa':'ซีเคร็ตซานต้า','Draw names for Secret Santa':'จับสลากชื่อซีเคร็ตซานต้า','Add everyone\'s name, one per line. Each person taps their own card to see who they give a gift to. Nobody gets themselves.':'ใส่ชื่อทุกคน บรรทัดละชื่อ แต่ละคนแตะการ์ดของตัวเองเพื่อดูว่าต้องให้ของขวัญใคร จะไม่มีใครจับได้ชื่อตัวเอง',
  'Names (3 to 20, one per line). Replace these with your own.':'รายชื่อ (3 ถึง 20 ชื่อ บรรทัดละชื่อ) เปลี่ยนเป็นชื่อของคุณเอง','One name per line':'บรรทัดละหนึ่งชื่อ','Draw names':'จับสลาก','Draw again':'จับใหม่','Tap to reveal':'แตะเพื่อดู','You give a gift to':'คุณให้ของขวัญกับ',
  'Add at least 3 different names, one per line.':'ใส่ชื่ออย่างน้อย 3 ชื่อที่ไม่ซ้ำกัน บรรทัดละชื่อ','Add at least 3 names, one per line':'ใส่ชื่ออย่างน้อย 3 ชื่อ บรรทัดละชื่อ','Please keep it to 20 names.':'กรุณาใส่ไม่เกิน 20 ชื่อ','Please keep it to 20 names':'กรุณาใส่ไม่เกิน 20 ชื่อ','Names drawn. Pass the screen around: each person taps their own card, then it hides itself after 6 seconds.':'จับสลากเรียบร้อย ส่งหน้าจอต่อกันได้เลย แต่ละคนแตะการ์ดของตัวเอง แล้วการ์ดจะปิดเองใน 6 วินาที',
  /* facts + footer */
  'Good to know':'น่ารู้','Three Christmas facts':'สามเกร็ดคริสต์มาส','1500s':'ศตวรรษที่ 16','Decorated fir trees became a Christmas custom in Germany.':'ต้นสนที่ตกแต่งสวยงามกลายเป็นประเพณีคริสต์มาสในเยอรมนี','1857':'ปี 1857','Jingle Bells was published under the title One Horse Open Sleigh.':'เพลง Jingle Bells ถูกตีพิมพ์ครั้งแรกในชื่อ One Horse Open Sleigh','300s':'ศตวรรษที่ 4','By then, December 25 was being celebrated as Christmas in Rome.':'ช่วงนั้น กรุงโรมเริ่มฉลองวันที่ 25 ธันวาคมเป็นวันคริสต์มาสแล้ว',
  'Happy Holidays':'สุขสันต์วันหยุด','Joy to the world':'ความสุขสู่โลกใบนี้','Made with snow and sparkles.':'สร้างขึ้นจากหิมะและประกายระยิบระยับ','Replay the opening':'ดูฉากเปิดอีกครั้ง','Back to the scene':'กลับไปที่ฉากแรก',
  /* opening + greetings */
  'Tap anywhere to begin with music':'แตะที่ไหนก็ได้เพื่อเริ่มพร้อมเสียงเพลง','Tap anywhere to start the Christmas music':'แตะที่ไหนก็ได้เพื่อเปิดเพลงคริสต์มาส','Music is not available in this browser':'เบราว์เซอร์นี้เปิดเพลงไม่ได้','Merry Christmas today!':'สุขสันต์วันคริสต์มาสวันนี้!',
  'May your days be merry, your nights be bright, and your heart be full.':'ขอให้วันของคุณเต็มไปด้วยความสุข คืนของคุณสว่างไสว และหัวใจอิ่มเอม','A quiet moment, a warm light, and the people you love. That is the season.':'ช่วงเวลาเงียบสงบ แสงอบอุ่น และคนที่คุณรัก นั่นคือเทศกาลนี้','Wishing you peace, joy and a little bit of magic this Christmas.':'ขอให้คุณพบความสงบ ความสุข และเวทมนตร์เล็กน้อยในคริสต์มาสนี้','Gather close, breathe slowly, and let the season warm you.':'เข้ามาใกล้ๆ หายใจช้าๆ แล้วให้เทศกาลนี้โอบกอดคุณ','Every light on the tree is a small wish made for you.':'ทุกดวงไฟบนต้นคริสต์มาสคือคำอธิษฐานเล็กๆ ที่ขอไว้ให้คุณ','May the year ahead be as beautiful as the snow tonight.':'ขอให้ปีที่จะมาถึงสวยงามเหมือนหิมะในคืนนี้',
  'Wish made. Shooting stars caught: ':'อธิษฐานแล้ว ดาวตกที่จับได้: ',
  /* badges */
  'My badges':'เหรียญของฉัน','Badges':'เหรียญรางวัล','Close':'ปิด','Collect them all by playing with the site.':'เล่นกับเว็บไซต์เพื่อสะสมให้ครบ','Locked':'ยังไม่ได้รับ','You collected every badge. You are a Christmas champion!':'คุณสะสมเหรียญครบทุกเหรียญแล้ว คุณคือแชมป์คริสต์มาส!',
  'Door opener':'ผู้เปิดประตู','Open an advent door.':'เปิดประตูแอดเวนต์หนึ่งบาน','Card maker':'ช่างทำการ์ด','Save a card or copy its link.':'บันทึกการ์ดหรือคัดลอกลิงก์การ์ด','Wish sender':'ผู้ส่งคำอวยพร','Copy a wish from the Wishes section.':'คัดลอกคำอวยพรจากส่วนคำอวยพร',
  'Little pianist':'นักเปียโนตัวน้อย','Play the whole song on the piano.':'เล่นเพลงทั้งเพลงบนเปียโน','Gift catcher':'นักรับของขวัญ','Score 10 or more in Catch the gifts.':'ได้ 10 คะแนนขึ้นไปในเกมรับของขวัญ','Sharp memory':'ความจำเฉียบ','Win the memory match.':'ชนะเกมจับคู่ความจำ','Light master':'เจ้าแห่งแสงไฟ','Reach round 5 in the light sequence.':'ไปให้ถึงรอบ 5 ในเกมจำลำดับไฟ',
  'Wish keeper':'ผู้เก็บคำอธิษฐาน','Hang a wish on the tree.':'แขวนคำอธิษฐานบนต้นไม้','Snow shaker':'นักเขย่าหิมะ','Shake the snow globe.':'เขย่าลูกแก้วหิมะ','Gift planner':'นักวางแผนของขวัญ','Draw names for Secret Santa.':'จับสลากซีเคร็ตซานต้า','Star catcher':'นักจับดาว','Catch a shooting star.':'จับดาวตกหนึ่งดวง','Journey end':'ถึงปลายทาง','Scroll the Christmas tree all the way down.':'เลื่อนต้นคริสต์มาสลงไปจนสุด',
  'You reached the end. Merry Christmas!':'คุณมาถึงตอนจบแล้ว สุขสันต์วันคริสต์มาส!'
  };
  var MON={};
  var PART={night:'ราตรีสวัสดิ์',morning:'สวัสดีตอนเช้า',afternoon:'สวัสดีตอนบ่าย',evening:'สวัสดีตอนเย็น'};
  var R=[
    [/^Good (night|morning|afternoon|evening)(?:, (.+?))?\. (.+)$/,function(m){return PART[m[1]]+(m[2]?' คุณ'+m[2]:'')+' '+T(m[3])}],
    [/^(\d+) days? until Christmas\.$/,function(m){return 'อีก '+m[1]+' วันถึงคริสต์มาส'}],
    [/^Merry Christmas, (.+)!(?: With love from (.+)\.)?$/,function(m){return 'สุขสันต์วันคริสต์มาส คุณ'+m[1]+'!'+(m[2]?' ด้วยรักจาก '+m[2]:'')}],
    [/^Season's Greetings · (\d+)$/,function(m){return 'ขอส่งความสุขในเทศกาล · '+m[1]}],
    [/^A Christmas wish for (.+)$/,function(m){return 'คำอวยพรคริสต์มาสถึงคุณ'+m[1]}],
    [/^Door (\d+) opens on December (\d+)$/,function(m){return 'ประตู '+m[1]+' จะเปิดวันที่ '+m[2]+' ธันวาคม'}],
    [/^Door (\d+), press to open$/,function(m){return 'ประตู '+m[1]+' กดเพื่อเปิด'}],
    [/^Door (\d+), open$/,function(m){return 'ประตู '+m[1]+' เปิดแล้ว'}],
    [/^Door (\d+), locked until December (\d+)$/,function(m){return 'ประตู '+m[1]+' ล็อกจนถึงวันที่ '+m[2]+' ธันวาคม'}],
    [/^December (\d+)$/,function(m){return m[1]+' ธันวาคม'}],
    [/^Doors 1 to (\d+) are ready\. (\d+) of 25 opened\.$/,function(m){return 'เปิดได้ตั้งแต่ประตู 1 ถึง '+m[1]+' · เปิดแล้ว '+m[2]+' จาก 25 บาน'}],
    [/^The calendar starts on December 1\. (\d+) of 25 opened\.$/,function(m){return 'ปฏิทินเริ่มวันที่ 1 ธันวาคม · เปิดแล้ว '+m[1]+' จาก 25 บาน'}],
    [/^(\d+) of (\d+) ornaments on the tree$/,function(m){return 'มี '+m[1]+' จาก '+m[2]+' ดวงบนต้นไม้'}],
    [/^Wish: (.+)$/,function(m){return 'คำอธิษฐาน: '+T(m[1])}],
    [/^For (.+)$/,function(m){return 'ถึง '+m[1]}],
    [/^With love, (.+)$/,function(m){return 'ด้วยรัก '+m[1]}],
    [/^New badge: (.+)$/,function(m){return 'ได้เหรียญใหม่: '+T(m[1])}],
    [/^(\d+) of (\d+) badges$/,function(m){return 'เหรียญ '+m[1]+' จาก '+m[2]}],
    [/^(.+): tap to reveal your Secret Santa$/,function(m){return m[1]+': แตะเพื่อดูว่าคุณเป็นซานต้าลับให้ใคร'}],
    [/^You scored (\d+)(?:\. That is a new best!|\. Best: (\d+)\.)$/,function(m){return 'คุณได้ '+m[1]+' คะแนน'+(m[2]?' สูงสุดคือ '+m[2]:' ทำลายสถิติใหม่!')}],
    [/^You won in (\d+) moves and (\d+) seconds(\. New best!|\.)$/,function(m){return 'คุณชนะใน '+m[1]+' ครั้ง ใช้เวลา '+m[2]+' วินาที'+(m[3].length>1?' สถิติใหม่!':'')}],
    [/^Oops\. You reached round (\d+)\. Press Start to try again\.$/,function(m){return 'อุ๊ย! คุณไปถึงรอบที่ '+m[1]+' กดเริ่มเพื่อลองอีกครั้ง'}],
    [/^Nice\. Next: (.+)$/,function(m){return 'เยี่ยม! ต่อไป: '+m[1]}],
    [/^Look for the glowing key: (.+)$/,function(m){return 'มองหาคีย์ที่เรืองแสง: '+m[1]}],
    [/^Press the glowing key: (.+?)\. Use the mouse, touch or the computer keys\.$/,function(m){return 'กดคีย์ที่เรืองแสง: '+m[1]+' ใช้เมาส์ สัมผัส หรือคีย์บอร์ดก็ได้'}],
    [/^Shooting stars caught: (\d+)$/,function(m){return 'ดาวตกที่จับได้: '+m[1]}],
    [/^(\d+) days? left until December 25, (\d+)\.$/,function(m){return 'เหลืออีก '+m[1]+' วันถึงวันที่ 25 ธันวาคม '+m[2]}],
    [/^It's Christmas Day\. Merry Christmas!$/,function(){return 'วันนี้วันคริสต์มาส สุขสันต์วันคริสต์มาส!'}]
  ];

  function T(s){
    if(lang!=='th'||!s)return s;
    if(Object.prototype.hasOwnProperty.call(D,s))return D[s];
    for(var i=0;i<R.length;i++){var m=s.match(R[i][0]);if(m)return R[i][1](m)}
    return s;
  }
  window.T=T;window.SDLANG={get:function(){return lang},set:setLang};

  /* ---- DOM translation ---- */
  var ORIG=new WeakMap(),ATTR=['aria-label','placeholder','title','alt'];
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1,CANVAS:1};
  function skip(el){return !el||SKIP[el.nodeName]||(el.closest&&el.closest('[data-notr],#worldWord'))}
  function txt(n){
    var p=n.parentNode;if(!p||skip(p))return;
    var v=n.data;if(n.__t===v)return;
    var m=v.match(/^(\s*)([\s\S]*?)(\s*)$/),core=m[2].replace(/\s+/g,' ');if(!core)return;
    var out=T(core);if(out!==core){ORIG.set(n,v);var nv=m[1]+out+m[3];n.__t=nv;n.data=nv}
  }
  function attrs(el){
    if(skip(el))return;
    for(var i=0;i<ATTR.length;i++){var a=ATTR[i];if(!el.hasAttribute||!el.hasAttribute(a))continue;
      var v=el.getAttribute(a);el.__ta=el.__ta||{};if(el.__ta[a]===v)continue;
      var out=T(v);if(out!==v){el.__oa=el.__oa||{};el.__oa[a]=v;el.__ta[a]=out;el.setAttribute(a,out)}}
  }
  function walk(root){
    if(!root)return;
    if(root.nodeType===3){txt(root);return}
    if(root.nodeType!==1)return;
    attrs(root);
    var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,null),n;
    while((n=w.nextNode())){if(n.nodeType===3)txt(n);else attrs(n)}
  }
  function revert(root){
    var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,null),n;
    while((n=w.nextNode())){
      if(n.nodeType===3){if(ORIG.has(n)){n.data=ORIG.get(n);ORIG.delete(n);n.__t=null}}
      else if(n.__oa){for(var a in n.__oa)n.setAttribute(a,n.__oa[a]);n.__oa=null;n.__ta=null}
    }
  }
  var mo=null;
  function start(){
    if(mo)return;
    mo=new MutationObserver(function(list){
      if(lang!=='th')return;
      for(var i=0;i<list.length;i++){var r=list[i];
        if(r.type==='childList'){for(var j=0;j<r.addedNodes.length;j++)walk(r.addedNodes[j])}
        else if(r.type==='characterData')txt(r.target);
        else if(r.type==='attributes')attrs(r.target)}
    });
    mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR});
  }

  var btn=null;
  function ui(){
    document.documentElement.lang=lang;
    if(btn){btn.textContent=lang==='th'?'EN':'ไทย';btn.setAttribute('aria-label',lang==='th'?'Switch to English':'เปลี่ยนเป็นภาษาไทย');btn.title=btn.getAttribute('aria-label')}
    try{document.title=lang==='th'?'สุขสันต์วันคริสต์มาส Snow Day':'Merry Christmas Snow Day'}catch(e){}
  }
  function apply(){if(lang==='th')walk(document.body);else revert(document.body);ui();try{window.dispatchEvent(new Event('snowday-lang'))}catch(e){}}
  function setLang(l){lang=l==='th'?'th':'en';document.documentElement.classList.toggle('th',lang==='th');try{localStorage.setItem(KEY,lang)}catch(e){}apply()}

  function init(){
    var tools=document.querySelector('.tools');
    if(false&&tools){btn=document.createElement('button');btn.type='button';btn.id='langBtn';btn.className='icon langbtn';btn.setAttribute('data-notr','');tools.insertBefore(btn,tools.firstChild);
      btn.addEventListener('click',function(){setLang(lang==='th'?'en':'th')})}
    start();apply();
  }
  document.documentElement.lang=lang;
  if(lang==='th')document.documentElement.classList.add('th');
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();