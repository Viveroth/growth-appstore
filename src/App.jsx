import React, { useState, useEffect } from 'react';
import { Plus, X, Pencil, Trash2 } from 'lucide-react';
import { supabase } from './supabaseClient';

// DB row (snake_case) -> JS object (camelCase)
const rowToApp = (row) => ({
  id: row.id,
  name: row.name,
  owner: row.owner || '',
  description: row.description || '',
  url: row.url || '',
  bgColor: row.bg_color,
  emoji: row.emoji,
  position: row.position,
});

const EMOJI_CATEGORIES = {
  'Smileys': ['😀','😃','😄','😁','😆','😅','🤣','😂','🙂','🙃','😉','😊','😇','🥰','😍','🤩','😘','😗','☺️','😚','😙','🥲','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','🤐','🤨','😐','😑','😶','😏','😒','🙄','😬','🤥','😌','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🤧','🥵','🥶','🥴','😵','🤯','🤠','🥳','🥸','😎','🤓','🧐','😕','😟','🙁','☹️','😮','😯','😲','😳','🥺','😦','😧','😨','😰','😥','😢','😭','😱','😖','😣','😞','😓','😩','😫','🥱','😤','😡','😠','🤬','😈','👿','💀','☠️','💩','🤡','👹','👺','👻','👽','👾','🤖','😺','😸','😹','😻','😼','😽','🙀','😿','😾','🙈','🙉','🙊','💋','💌','💘','💝','💖','💗','💓','💞','💕','💟','❣️','💔','❤️','🧡','💛','💚','💙','💜','🤎','🖤','🤍'],
  'People': ['👋','🤚','🖐️','✋','🖖','👌','🤌','🤏','✌️','🤞','🫰','🤟','🤘','🤙','🫵','🫱','🫲','🫳','🫴','👈','👉','👆','🖕','👇','☝️','👍','👎','✊','👊','🤛','🤜','👏','🙌','🫶','👐','🤲','🤝','🙏','✍️','💅','🤳','💪','🦾','🦵','🦿','🦶','👂','🦻','👃','🧠','🫀','🫁','🦷','🦴','👀','👁️','👅','👄','🫦','👶','🧒','👦','👧','🧑','👱','👨','🧔','👩','🧓','👴','👵','🙍','🙎','🙅','🙆','💁','🙋','🧏','🙇','🤦','🤷','👮','🕵️','💂','🥷','👷','🫅','🤴','👸','👳','👲','🧕','🤵','👰','🤰','🫃','🫄','🤱','👼','🎅','🤶','🦸','🦹','🧙','🧚','🧛','🧜','🧝','🧞','🧟','🧌','💆','💇','🚶','🧍','🧎','🏃','💃','🕺','🕴️','👯','🧖','🧗','🤺','🏇','⛷️','🏂','🏌️','🏄','🚣','🏊','⛹️','🏋️','🚴','🚵','🤸','🤼','🤽','🤾','🤹','🧘','🛀','🛌','👭','👫','👬','💑','💏','👪'],
  'Animals': ['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐻‍❄️','🐨','🐯','🦁','🐮','🐷','🐽','🐸','🐵','🙈','🙉','🙊','🐒','🐔','🐧','🐦','🐤','🐣','🐥','🦆','🦅','🦉','🦇','🐺','🐗','🐴','🦄','🐝','🪱','🐛','🦋','🐌','🐞','🐜','🪰','🪲','🪳','🦟','🦗','🕷️','🕸️','🦂','🐢','🐍','🦎','🦖','🦕','🐙','🦑','🦐','🦞','🦀','🐡','🐠','🐟','🐬','🐳','🐋','🦈','🦭','🐊','🐅','🐆','🦓','🦍','🦧','🦣','🐘','🦛','🦏','🐪','🐫','🦒','🦘','🦬','🐃','🐂','🐄','🐎','🐖','🐏','🐑','🦙','🐐','🦌','🐕','🐩','🦮','🐕‍🦺','🐈','🐈‍⬛','🪶','🐓','🦃','🦤','🦚','🦜','🦢','🦩','🕊️','🐇','🦝','🦨','🦡','🦫','🦦','🦥','🐁','🐀','🐿️','🦔','🐾','🐉','🐲','🌵','🎄','🌲','🌳','🌴','🪵','🌱','🌿','☘️','🍀','🎍','🪴','🎋','🍃','🍂','🍁','🍄','🐚','🪨','🌾','💐','🌷','🌹','🥀','🌺','🌸','🌼','🌻','🌞','🌝','🌛','🌜','🌚','🌕','🌖','🌗','🌘','🌑','🌒','🌓','🌔','🌙','🌎','🌍','🌏','🪐','💫','⭐','🌟','✨','⚡','☄️','💥','🔥','🌪️','🌈','☀️','🌤️','⛅','🌥️','☁️','🌦️','🌧️','⛈️','🌩️','🌨️','❄️','☃️','⛄','🌬️','💨','💧','💦','🫧','☔','☂️','🌊','🌫️'],
  'Food': ['🍏','🍎','🍐','🍊','🍋','🍌','🍉','🍇','🍓','🫐','🍈','🍒','🍑','🥭','🍍','🥥','🥝','🍅','🍆','🥑','🥦','🥬','🥒','🌶️','🫑','🌽','🥕','🫒','🧄','🧅','🥔','🍠','🥐','🥯','🍞','🥖','🥨','🧀','🥚','🍳','🧈','🥞','🧇','🥓','🥩','🍗','🍖','🦴','🌭','🍔','🍟','🍕','🥪','🥙','🧆','🌮','🌯','🫔','🥗','🥘','🫕','🥫','🍝','🍜','🍲','🍛','🍣','🍱','🥟','🦪','🍤','🍙','🍚','🍘','🍥','🥠','🥮','🍢','🍡','🍧','🍨','🍦','🥧','🧁','🍰','🎂','🍮','🍭','🍬','🍫','🍿','🍩','🍪','🌰','🥜','🫘','🍯','🥛','🫗','🍼','🫖','☕','🍵','🧃','🥤','🧋','🍶','🍺','🍻','🥂','🍷','🥃','🍸','🍹','🧉','🍾','🧊','🥄','🍴','🍽️','🥣','🥡','🥢','🧂'],
  'Activities': ['⚽','🏀','🏈','⚾','🥎','🎾','🏐','🏉','🥏','🎱','🪀','🏓','🏸','🏒','🏑','🥍','🏏','🪃','🥅','⛳','🪁','🏹','🎣','🤿','🥊','🥋','🎽','🛹','🛼','🛷','⛸️','🥌','🎿','⛷️','🏂','🪂','🏋️','🤼','🤸','⛹️','🤺','🤾','🏌️','🏇','🧘','🏄','🏊','🤽','🚣','🧗','🚵','🚴','🏆','🥇','🥈','🥉','🏅','🎖️','🏵️','🎗️','🎫','🎟️','🎪','🤹','🎭','🩰','🎨','🎬','🎤','🎧','🎼','🎹','🥁','🪘','🎷','🎺','🪗','🎸','🪕','🎻','🪈','🎲','♟️','🎯','🎳','🎮','🎰','🧩'],
  'Travel': ['🚗','🚕','🚙','🚌','🚎','🏎️','🚓','🚑','🚒','🚐','🛻','🚚','🚛','🚜','🦯','🦽','🦼','🛴','🚲','🛵','🏍️','🛺','🛞','🚨','🚔','🚍','🚘','🚖','🚡','🚠','🚟','🚃','🚋','🚞','🚝','🚄','🚅','🚈','🚂','🚆','🚇','🚊','🚉','✈️','🛫','🛬','🛩️','💺','🛰️','🚀','🛸','🚁','🛶','⛵','🚤','🛥️','🛳️','⛴️','🚢','⚓','🛟','⛽','🚧','🚦','🚥','🚏','🗺️','🗿','🗽','🗼','🏰','🏯','🏟️','🎡','🎢','🎠','⛲','⛱️','🏖️','🏝️','🏜️','🌋','⛰️','🏔️','🗻','🏕️','⛺','🛖','🏠','🏡','🏘️','🏚️','🏗️','🏭','🏢','🏬','🏣','🏤','🏥','🏦','🏨','🏪','🏫','🏩','💒','🏛️','⛪','🕌','🕍','🛕','🕋','⛩️','🛤️','🛣️','🗾','🎑','🏞️','🌅','🌄','🌠','🎇','🎆','🌇','🌆','🏙️','🌃','🌌','🌉','🌁'],
  'Objects': ['⌚','📱','📲','💻','⌨️','🖥️','🖨️','🖱️','🖲️','🕹️','🗜️','💽','💾','💿','📀','📼','📷','📸','📹','🎥','📽️','🎞️','📞','☎️','📟','📠','📺','📻','🎙️','🎚️','🎛️','🧭','⏱️','⏲️','⏰','🕰️','⌛','⏳','📡','🔋','🪫','🔌','💡','🔦','🕯️','🪔','🧯','🛢️','💸','💵','💴','💶','💷','🪙','💰','💳','🪪','💎','⚖️','🪜','🧰','🔧','🪛','🔨','⚒️','🛠️','⛏️','🪚','🔩','⚙️','🪤','🧱','⛓️','🧲','🔫','💣','🧨','🪓','🔪','🗡️','⚔️','🛡️','🚬','⚰️','🪦','⚱️','🏺','🔮','📿','🧿','🪬','💈','⚗️','🔭','🔬','🕳️','🩹','🩺','🩻','💊','💉','🩸','🧬','🦠','🧫','🧪','🌡️','🧹','🪠','🧺','🧻','🚽','🚰','🚿','🛁','🛀','🪞','🪟','🛏️','🛋️','🪑','🚪','🛌','🧸','🪆','🖼️','📔','📕','📖','📗','📘','📙','📚','📓','📒','📃','📜','📄','📰','🗞️','📑','🔖','🏷️','🧾','✉️','📧','📨','📩','📤','📥','📦','📫','📪','📬','📭','📮','🗳️','✏️','✒️','🖋️','🖊️','🖌️','🖍️','📝','💼','📁','📂','🗂️','📅','📆','🗒️','🗓️','📇','📈','📉','📊','📋','📌','📍','📎','🖇️','📏','📐','✂️','🗃️','🗄️','🗑️','🔒','🔓','🔏','🔐','🔑','🗝️','👗','👕','👖','🧣','🧤','🧥','🧦','👘','🥻','🩱','🩲','🩳','👙','👚','👛','👜','👝','🎒','🩴','👞','👟','🥾','🥿','👠','👡','👢','👑','👒','🎩','🎓','🧢','🪖','⛑️','💄','💍','🌂'],
  'Symbols': ['❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❣️','💕','💞','💓','💗','💖','💘','💝','💟','☮️','✝️','☪️','🕉️','☸️','✡️','🔯','🕎','☯️','☦️','🛐','⛎','♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓','🆔','⚛️','🉑','☢️','☣️','📴','📳','🈶','🈚','🈸','🈺','🈷️','✴️','🆚','💮','🉐','㊙️','㊗️','🈴','🈵','🈹','🈲','🅰️','🅱️','🆎','🆑','🅾️','🆘','❌','⭕','🛑','⛔','📛','🚫','💯','💢','♨️','🚷','🚯','🚳','🚱','🔞','📵','🚭','❗','❕','❓','❔','‼️','⁉️','🔅','🔆','〽️','⚠️','🚸','🔱','⚜️','🔰','♻️','✅','🈯','💹','❇️','✳️','❎','🌐','💠','Ⓜ️','🌀','💤','🏧','🚾','♿','🅿️','🛗','🈳','🈂️','🛂','🛃','🛄','🛅','🚹','🚺','🚼','⚧','🚻','🚮','🎦','📶','🈁','🔣','ℹ️','🔤','🔡','🔠','🆖','🆗','🆙','🆒','🆕','🆓','0️⃣','1️⃣','2️⃣','3️⃣','4️⃣','5️⃣','6️⃣','7️⃣','8️⃣','9️⃣','🔟','🔢','#️⃣','*️⃣','⏏️','▶️','⏸️','⏯️','⏹️','⏺️','⏭️','⏮️','⏩','⏪','⏫','⏬','◀️','🔼','🔽','➡️','⬅️','⬆️','⬇️','↗️','↘️','↙️','↖️','↕️','↔️','↪️','↩️','⤴️','⤵️','🔀','🔁','🔂','🔄','🔃','🎵','🎶','➕','➖','➗','✖️','🟰','♾️','💲','💱','™️','©️','®️','〰️','➰','➿','🔚','🔙','🔛','🔝','🔜','✔️','☑️','🔘','🔴','🟠','🟡','🟢','🔵','🟣','⚫','⚪','🟤','🔺','🔻','🔸','🔹','🔶','🔷','🔳','🔲','▪️','▫️','◾','◽','◼️','◻️','🟥','🟧','🟨','🟩','🟦','🟪','⬛','⬜','🟫','🔈','🔇','🔉','🔊','🔔','🔕','📣','📢','💬','💭','🗯️','♠️','♣️','♥️','♦️','🃏','🎴','🀄'],
  'Flags': ['🏁','🚩','🎌','🏴','🏳️','🏳️‍🌈','🏳️‍⚧️','🏴‍☠️','🇦🇪','🇦🇷','🇦🇹','🇦🇺','🇧🇪','🇧🇬','🇧🇷','🇧🇾','🇨🇦','🇨🇭','🇨🇱','🇨🇳','🇨🇴','🇨🇿','🇩🇪','🇩🇰','🇪🇪','🇪🇬','🇪🇸','🇪🇺','🇫🇮','🇫🇷','🇬🇧','🇬🇷','🇭🇺','🇮🇩','🇮🇪','🇮🇱','🇮🇳','🇮🇸','🇮🇹','🇯🇵','🇰🇪','🇰🇷','🇱🇹','🇱🇻','🇲🇦','🇲🇽','🇲🇾','🇳🇬','🇳🇱','🇳🇴','🇳🇿','🇵🇪','🇵🇭','🇵🇱','🇵🇹','🇶🇦','🇷🇴','🇷🇺','🇸🇦','🇸🇪','🇸🇬','🇸🇰','🇹🇭','🇹🇷','🇺🇦','🇺🇸','🇻🇪','🇻🇳','🇿🇦'],
};

const EMOJI_CAT_LABELS = {
  'Smileys': '😀',
  'People': '👋',
  'Animals': '🐶',
  'Food': '🍎',
  'Activities': '⚽',
  'Travel': '✈️',
  'Objects': '💡',
  'Symbols': '❤️',
  'Flags': '🏁',
};

const SEARCH_KEYWORDS = {
  // Emotions
  'happy': ['😀','😃','😄','😁','😊','🙂','😉','🥰','😍','🤩','😋','😎','🥳'],
  'smile': ['😀','😃','😄','😁','🙂','😊','😇','☺️'],
  'sad': ['😢','😭','😞','😔','☹️','🙁','😣','😖','😟','😿'],
  'cry': ['😢','😭','🥲','😿'],
  'angry': ['😠','😡','🤬','😤','👿','😾'],
  'love': ['❤️','🥰','😍','💕','💖','💝','💗','💘','😘','💋'],
  'kiss': ['😘','💋','😚','😙','💏'],
  'heart': ['❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💕','💖','💝','💗','💘','💓','💞','💟','❣️','💔'],
  'laugh': ['😂','🤣','😆','😄','😅'],
  'cool': ['😎','🤩','🆒'],
  'wink': ['😉'],
  'think': ['🤔','💭','🧠'],
  'shocked': ['😱','😲','😮','🤯'],
  'sleep': ['😴','💤','🛌'],
  'sick': ['🤒','🤕','🤢','🤮','🥵','🥶'],
  // Symbols/concepts
  'fire': ['🔥','🥵'],
  'star': ['⭐','🌟','✨','💫','🌠'],
  'rocket': ['🚀'],
  'idea': ['💡','🧠','💭'],
  'lightbulb': ['💡'],
  'bulb': ['💡'],
  'check': ['✅','✔️','☑️'],
  'tick': ['✅','✔️','☑️'],
  'cross': ['❌','✖️','❎'],
  'warning': ['⚠️','🚨','‼️','❗','📛'],
  'stop': ['🛑','✋','🚫','⛔'],
  'magic': ['✨','🪄','🔮'],
  'sparkle': ['✨','💫'],
  'lightning': ['⚡','🌩️'],
  'zen': ['🧘','☯️','🕉️'],
  // Work/business/money
  'money': ['💰','💸','💵','💴','💶','💷','🪙','💲','💎','🏦','💳','🤑','💹'],
  'cash': ['💵','💴','💶','💷','💸','💰'],
  'dollar': ['💵','💲'],
  'euro': ['💶'],
  'pound': ['💷'],
  'yen': ['💴'],
  'card': ['💳','🪪'],
  'credit': ['💳'],
  'bank': ['🏦','💰','💳','🏧'],
  'chart': ['📊','📈','📉','💹'],
  'graph': ['📊','📈','📉'],
  'growth': ['📈','💹','🌱','🚀'],
  'analytics': ['📊','📈','📉','💹'],
  'data': ['📊','💾','💿'],
  'work': ['💼','💻','🖥️','📁','📋','🧑‍💻'],
  'office': ['💼','🏢','📁'],
  'business': ['💼','🏢','📊','💳'],
  'briefcase': ['💼'],
  'computer': ['💻','🖥️','⌨️','🖱️'],
  'laptop': ['💻'],
  'phone': ['📱','📞','☎️','📲'],
  'mobile': ['📱','📲'],
  'mail': ['📧','✉️','📨','📩','📤','📥','📬','📭'],
  'email': ['📧','✉️'],
  'inbox': ['📥','📬'],
  'document': ['📄','📃','📜','📋','📝'],
  'note': ['📝','📋','🗒️','📓'],
  'calendar': ['📅','📆','🗓️','🗒️'],
  'date': ['📅','📆','🗓️'],
  'pin': ['📌','📍'],
  'lock': ['🔒','🔐','🔏'],
  'key': ['🔑','🗝️'],
  // Tech
  'code': ['💻','⌨️','🧑‍💻'],
  'gear': ['⚙️','🛠️'],
  'tool': ['🔧','🛠️','🪛','🔨','⚙️','🧰'],
  'wrench': ['🔧','🛠️'],
  'hammer': ['🔨','⚒️'],
  'robot': ['🤖'],
  'ai': ['🤖','🧠','💡'],
  'satellite': ['📡','🛰️'],
  'antenna': ['📡'],
  'battery': ['🔋','🪫'],
  'plug': ['🔌'],
  'lab': ['🧪','🧫','🔬','⚗️'],
  'science': ['🧪','🔬','🧬','⚗️','🔭'],
  // Food/drink
  'food': ['🍕','🍔','🍟','🌮','🥗','🍝','🍣','🍜'],
  'pizza': ['🍕'],
  'burger': ['🍔'],
  'coffee': ['☕'],
  'tea': ['🍵','🫖'],
  'beer': ['🍺','🍻'],
  'wine': ['🍷','🍾','🥂'],
  'drink': ['☕','🍵','🍺','🍷','🥃','🧉','🥤','🧋'],
  'cake': ['🎂','🧁','🍰','🥧'],
  'fruit': ['🍎','🍐','🍊','🍌','🍉','🍇','🍓','🫐','🍍'],
  'apple': ['🍎','🍏'],
  // Travel
  'car': ['🚗','🚙','🏎️','🚕'],
  'truck': ['🚚','🚛','🛻'],
  'bike': ['🚲','🚴','🚵'],
  'plane': ['✈️','🛫','🛬','🛩️'],
  'flight': ['✈️','🛫','🛬'],
  'ship': ['🚢','⛵','🛥️','🛳️'],
  'boat': ['🚣','⛵','🛶'],
  'train': ['🚂','🚆','🚇','🚊','🚉'],
  'house': ['🏠','🏡','🏘️'],
  'home': ['🏠','🏡'],
  'building': ['🏢','🏬','🏛️','🏗️'],
  'city': ['🏙️','🌆','🌃'],
  'map': ['🗺️','📍'],
  'travel': ['✈️','🏖️','🗺️','🧳'],
  'beach': ['🏖️','🏝️','⛱️'],
  'mountain': ['⛰️','🏔️','🗻'],
  // Animals
  'cat': ['🐱','🐈','😺','😸','😻','🙀','😿','😾','😼','😽'],
  'dog': ['🐶','🐕','🐩','🦮','🐕‍🦺'],
  'animal': ['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁'],
  'bird': ['🐦','🦅','🦉','🦆','🐔','🐧','🦜','🦢'],
  'fish': ['🐟','🐠','🐡','🦈','🐬','🐳','🐋'],
  'flower': ['🌸','🌹','🌻','🌷','🌼','💐','🥀','🌺'],
  'plant': ['🌱','🌿','🍀','🪴','🌵','🎄'],
  'tree': ['🌳','🌲','🌴','🎄'],
  // Weather
  'sun': ['☀️','🌞','🌅','🌄'],
  'moon': ['🌙','🌛','🌜','🌚','🌝'],
  'rain': ['🌧️','☔','⛈️','💧'],
  'snow': ['❄️','☃️','⛄','🌨️'],
  'cloud': ['☁️','⛅','🌥️','🌤️'],
  'weather': ['☀️','🌧️','⛅','❄️','🌈'],
  'rainbow': ['🌈'],
  // Hand/gestures
  'wave': ['👋','🌊'],
  'hello': ['👋','🙋'],
  'thumbs up': ['👍'],
  'thumbsup': ['👍'],
  'thumb': ['👍','👎'],
  'ok': ['👌','🆗'],
  'point': ['👉','👈','👆','👇','☝️'],
  'clap': ['👏'],
  'pray': ['🙏'],
  'muscle': ['💪'],
  'strong': ['💪','🦾'],
  'handshake': ['🤝'],
  'fist': ['✊','👊','🤛','🤜'],
  // Time
  'clock': ['⏰','⏲️','⏱️','🕐','🕰️'],
  'time': ['⏰','⏲️','⌛','⏳','🕰️'],
  'timer': ['⏲️','⏱️','⏳'],
  // People
  'face': ['😀','😃','😄','🙂','😎','🤓','🧐'],
  'person': ['🧑','👤','👥'],
  'people': ['👥','👨','👩','🧑'],
  'baby': ['👶'],
  'man': ['👨','🧔','👦'],
  'woman': ['👩','👧','👵'],
  // Misc
  'flag': ['🚩','🏁','🎌','🏴','🏳️'],
  'gift': ['🎁','🎀'],
  'party': ['🎉','🎊','🥳','🎈','🪅'],
  'birthday': ['🎂','🎁','🥳','🎉','🎈'],
  'balloon': ['🎈'],
  'win': ['🏆','🥇','🎯','✅'],
  'winner': ['🏆','🥇','🎖️'],
  'trophy': ['🏆'],
  'medal': ['🥇','🥈','🥉','🏅','🎖️'],
  'first': ['🥇','1️⃣'],
  'target': ['🎯'],
  'goal': ['🎯','⚽','🥅'],
  'up': ['📈','⬆️','⤴️','🔺','👆'],
  'down': ['📉','⬇️','⤵️','🔻','👇'],
  'arrow': ['➡️','⬅️','⬆️','⬇️','↗️','↘️','↙️','↖️'],
  'music': ['🎵','🎶','🎼','🎤','🎧'],
  'game': ['🎮','🎲','🎯','🧩','♟️'],
  'sport': ['⚽','🏀','🏈','⚾','🎾','🏐','🏉'],
  'ball': ['⚽','🏀','🏈','⚾','🎾','🏐','🏉'],
  'football': ['⚽','🏈'],
  'soccer': ['⚽'],
  'basketball': ['🏀'],
  // Numbers
  'number': ['🔢','#️⃣','1️⃣','2️⃣','3️⃣'],
  'zero': ['0️⃣'],
  'one': ['1️⃣'],
  'two': ['2️⃣'],
  // Colors
  'red': ['🔴','🟥','❤️','🍎'],
  'green': ['🟢','🟩','💚','🍀'],
  'blue': ['🔵','🟦','💙','🌊'],
  'yellow': ['🟡','🟨','💛','🌟'],
  'black': ['⚫','⬛','🖤'],
  'white': ['⚪','⬜','🤍'],
  // Shapes
  'circle': ['⭕','🔴','🟠','🟡','🟢','🔵','🟣','⚫','⚪','🟤'],
  'square': ['🟥','🟧','🟨','🟩','🟦','🟪','⬛','⬜','🟫','🔳','🔲'],
};

function searchEmojis(query) {
  if (!query || !query.trim()) return null;
  const q = query.toLowerCase().trim();
  const results = new Set();
  // Match category name first
  for (const cat of Object.keys(EMOJI_CATEGORIES)) {
    if (cat.toLowerCase().includes(q)) {
      EMOJI_CATEGORIES[cat].forEach(e => results.add(e));
    }
  }
  // Match keywords
  for (const [keyword, emojis] of Object.entries(SEARCH_KEYWORDS)) {
    if (keyword.includes(q) || q.includes(keyword)) {
      emojis.forEach(e => results.add(e));
    }
  }
  return Array.from(results);
}

const COLOR_PRESETS = [
  '#1A1A1A', '#4A4A4A', '#888888', '#F0EEE7',
  '#22E243', '#10B981', '#14B8A6', '#06B6D4',
  '#2563EB', '#6366F1', '#9333EA', '#EC4899',
  '#EF4444', '#F97316', '#F59E0B', '#84CC16',
];

const ICON_RADIUS = '30%';

const emptyForm = {
  name: '',
  owner: '',
  description: '',
  url: '',
  bgColor: '#1A1A1A',
  hexInput: '#1A1A1A',
  emoji: '😀',
  emojiCategory: 'Smileys',
};

export default function GrowthAppStore() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);

  const [modalMode, setModalMode] = useState('closed');
  const [editingId, setEditingId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [draggedId, setDraggedId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);

  const [form, setForm] = useState(emptyForm);
  const [emojiSearch, setEmojiSearch] = useState('');

  useEffect(() => {
    loadApps();
  }, []);

  async function loadApps() {
    try {
      const { data, error } = await supabase
        .from('apps')
        .select('*')
        .order('position', { ascending: true });
      if (error) throw error;
      if (data) setApps(data.map(rowToApp));
    } catch (e) {
      console.error('Load failed:', e);
    }
    setLoading(false);
  }

  function updateField(key, value) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  function openAddModal() {
    setForm(emptyForm);
    setEditingId(null);
    setConfirmDelete(false);
    setModalMode('add');
  }

  function openEditModal(app) {
    setForm({
      name: app.name || '',
      owner: app.owner || '',
      description: app.description || '',
      url: app.url || '',
      bgColor: app.bgColor || '#1A1A1A',
      hexInput: app.bgColor || '#1A1A1A',
      emoji: app.emoji || '😀',
      emojiCategory: 'Smileys',
    });
    setEditingId(app.id);
    setConfirmDelete(false);
    setModalMode('edit');
  }

  function closeModal() {
    setModalMode('closed');
    setEditingId(null);
    setConfirmDelete(false);
    setForm(emptyForm);
    setEmojiSearch('');
  }

  async function handleReorder(fromId, toId) {
    if (!fromId || !toId || fromId === toId) return;
    const fromIdx = apps.findIndex((a) => a.id === fromId);
    const toIdx = apps.findIndex((a) => a.id === toId);
    if (fromIdx === -1 || toIdx === -1) return;
    const reordered = [...apps];
    const [moved] = reordered.splice(fromIdx, 1);
    reordered.splice(toIdx, 0, moved);
    setApps(reordered);
    // Update position in DB for all affected rows
    try {
      await Promise.all(
        reordered.map((a, i) =>
          supabase.from('apps').update({ position: i }).eq('id', a.id)
        )
      );
    } catch (e) {
      console.error('Reorder failed:', e);
    }
  }

  async function handleSave() {
    if (!form.name.trim()) return;

    if (modalMode === 'add') {
      const newRow = {
        name: form.name.trim(),
        owner: form.owner.trim(),
        description: form.description.trim(),
        url: form.url.trim(),
        bg_color: form.bgColor,
        emoji: form.emoji,
        position: apps.length,
      };
      const { data, error } = await supabase
        .from('apps')
        .insert([newRow])
        .select()
        .single();
      if (error) {
        console.error('Insert failed:', error);
        return;
      }
      setApps([...apps, rowToApp(data)]);
    } else if (modalMode === 'edit' && editingId) {
      const updates = {
        name: form.name.trim(),
        owner: form.owner.trim(),
        description: form.description.trim(),
        url: form.url.trim(),
        bg_color: form.bgColor,
        emoji: form.emoji,
        updated_at: new Date().toISOString(),
      };
      const { error } = await supabase
        .from('apps')
        .update(updates)
        .eq('id', editingId);
      if (error) {
        console.error('Update failed:', error);
        return;
      }
      setApps(apps.map((a) =>
        a.id === editingId
          ? { ...a, name: updates.name, owner: updates.owner, description: updates.description, url: updates.url, bgColor: form.bgColor, emoji: form.emoji }
          : a
      ));
    }
    closeModal();
  }

  async function handleDelete() {
    if (!editingId) return;
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    const { error } = await supabase
      .from('apps')
      .delete()
      .eq('id', editingId);
    if (error) {
      console.error('Delete failed:', error);
      return;
    }
    setApps(apps.filter((a) => a.id !== editingId));
    closeModal();
  }

  function openApp(app) {
    if (app.url) {
      window.open(app.url, '_blank', 'noopener');
    }
  }

  function handleHexChange(value) {
    updateField('hexInput', value);
    if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
      updateField('bgColor', value);
    }
  }

  function selectPreset(color) {
    updateField('bgColor', color);
    updateField('hexInput', color);
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0EEE7' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap');
        * { font-family: 'Nunito', sans-serif; box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.12); border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.24); }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes modalIn { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
        @keyframes overlayIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes badgeIn { from { opacity: 0; transform: scale(0.6); } to { opacity: 1; transform: scale(1); } }
        .tooltip-anim { animation: fadeIn 0.16s ease-out forwards; }
        .modal-anim { animation: modalIn 0.18s ease-out forwards; }
        .overlay-anim { animation: overlayIn 0.15s ease-out forwards; }
        .badge-anim { animation: badgeIn 0.18s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        input[type="color"] { -webkit-appearance: none; appearance: none; }
        input[type="color"]::-webkit-color-swatch-wrapper { padding: 0; }
        input[type="color"]::-webkit-color-swatch { border: none; border-radius: 8px; }
      `}</style>

      {/* Header */}
      <header className="max-w-5xl mx-auto px-6 sm:px-10 pt-12 pb-12 flex items-center justify-between gap-4">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-black leading-none">
          Growth App Store
        </h1>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 text-black px-5 py-3 rounded-full font-semibold text-sm transition-all shrink-0 hover:brightness-95"
          style={{
            backgroundColor: '#22E243',
            boxShadow: '0 1px 2px rgba(0,0,0,0.06), 0 4px 12px -4px rgba(34, 226, 67, 0.4)'
          }}
        >
          <Plus size={18} strokeWidth={2.5} />
          Add app
        </button>
      </header>

      {/* Apps Grid */}
      <main className="max-w-5xl mx-auto px-6 sm:px-10 pb-24">
        {loading ? (
          <div className="text-center py-24 text-gray-400 text-sm font-medium">Loading...</div>
        ) : apps.length === 0 ? (
          <div className="text-center py-24">
            <div
              className="inline-flex items-center justify-center w-20 h-20 mb-6 text-3xl"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: ICON_RADIUS,
                boxShadow: '0 1px 3px rgba(0,0,0,0.06)'
              }}
            >
              <span className="opacity-30">📦</span>
            </div>
            <h3 className="text-lg font-bold text-black mb-2">No apps yet</h3>
            <p className="text-gray-500 max-w-xs mx-auto text-sm font-medium">
              Add the first one. It'll show up here for everyone on the team.
            </p>
          </div>
        ) : (
          <div
            className="grid gap-x-4 gap-y-8"
            style={{ gridTemplateColumns: 'repeat(auto-fill, 112px)', justifyContent: 'center' }}
          >
            {apps.map(app => (
              <AppTile
                key={app.id}
                app={app}
                isHovered={hoveredId === app.id}
                isDragging={draggedId === app.id}
                isDragOver={dragOverId === app.id && draggedId !== app.id}
                onMouseEnter={() => setHoveredId(app.id)}
                onMouseLeave={() => setHoveredId(null)}
                onOpen={() => openApp(app)}
                onEdit={() => openEditModal(app)}
                onDragStart={() => setDraggedId(app.id)}
                onDragEnter={() => { if (draggedId && draggedId !== app.id) setDragOverId(app.id); }}
                onDragLeave={() => { if (dragOverId === app.id) setDragOverId(null); }}
                onDrop={() => { handleReorder(draggedId, app.id); setDraggedId(null); setDragOverId(null); }}
                onDragEnd={() => { setDraggedId(null); setDragOverId(null); }}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {modalMode !== 'closed' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overlay-anim"
          style={{ backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-[480px] max-h-[92vh] flex flex-col overflow-hidden modal-anim"
            onClick={(e) => e.stopPropagation()}
            style={{ boxShadow: '0 24px 48px -12px rgba(0,0,0,0.24)' }}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-4">
              <h2 className="text-xl font-extrabold text-black">
                {modalMode === 'add' ? 'Add app' : 'Edit app'}
              </h2>
              <button
                onClick={closeModal}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition"
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto px-6 pb-4 flex-1">
              {/* Live preview */}
              <div
                className="flex flex-col items-center py-7 rounded-2xl mb-5"
                style={{ backgroundColor: '#F0EEE7' }}
              >
                <div
                  className="w-20 h-20 flex items-center justify-center transition-colors"
                  style={{
                    backgroundColor: form.bgColor,
                    borderRadius: ICON_RADIUS,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 8px 20px -8px rgba(0,0,0,0.12)'
                  }}
                >
                  <span style={{ fontSize: '38px', lineHeight: 1 }}>{form.emoji}</span>
                </div>
                <p
                  className="text-[13px] font-semibold text-black mt-3 text-center overflow-hidden whitespace-nowrap"
                  style={{ textOverflow: 'ellipsis', maxWidth: '160px' }}
                >
                  {form.name || <span className="text-gray-400">App name</span>}
                </p>
              </div>

              {/* Form fields */}
              <div className="space-y-4">
                <Field label="Name">
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Campaign Calculator"
                    maxLength={40}
                    className="w-full px-4 py-3 bg-[#F7F7F3] border border-[#D9D3C2] focus:border-black rounded-xl text-sm font-medium outline-none transition"
                  />
                </Field>

                <Field label="Owner" hint="Who built and maintains this app">
                  <input
                    type="text"
                    value={form.owner}
                    onChange={(e) => updateField('owner', e.target.value)}
                    placeholder="Marek Kowalski"
                    maxLength={50}
                    className="w-full px-4 py-3 bg-[#F7F7F3] border border-[#D9D3C2] focus:border-black rounded-xl text-sm font-medium outline-none transition"
                  />
                </Field>

                <Field label="Short description" hint="Shown in tooltip on hover">
                  <input
                    type="text"
                    value={form.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="Calculates CAC across channels"
                    maxLength={100}
                    className="w-full px-4 py-3 bg-[#F7F7F3] border border-[#D9D3C2] focus:border-black rounded-xl text-sm font-medium outline-none transition"
                  />
                </Field>

                <Field label="URL">
                  <input
                    type="url"
                    value={form.url}
                    onChange={(e) => updateField('url', e.target.value)}
                    placeholder="https://your-app.vercel.app"
                    className="w-full px-4 py-3 bg-[#F7F7F3] border border-[#D9D3C2] focus:border-black rounded-xl text-sm font-medium outline-none transition"
                  />
                </Field>

                {/* Color */}
                <Field label="Background color">
                  <div
                    className="grid gap-3 mb-3"
                    style={{ gridTemplateColumns: 'repeat(auto-fill, 80px)', justifyContent: 'center' }}
                  >
                    {COLOR_PRESETS.map(color => {
                      const isSelected = form.bgColor.toLowerCase() === color.toLowerCase();
                      const needsBorder = color === '#FFFFFF' || color === '#F0EEE7';
                      return (
                        <button
                          key={color}
                          onClick={() => selectPreset(color)}
                          className="w-20 h-20 transition-transform hover:scale-105"
                          style={{
                            backgroundColor: color,
                            borderRadius: ICON_RADIUS,
                            outline: isSelected ? '2.5px solid #000' : 'none',
                            outlineOffset: '3px',
                            border: needsBorder ? '1px solid rgba(0,0,0,0.12)' : 'none',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 8px 20px -8px rgba(0,0,0,0.12)'
                          }}
                        />
                      );
                    })}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={form.bgColor}
                      onChange={(e) => { updateField('bgColor', e.target.value); updateField('hexInput', e.target.value); }}
                      className="w-12 h-11 rounded-xl cursor-pointer"
                      style={{ border: '1px solid #D9D3C2', padding: '2px' }}
                    />
                    <input
                      type="text"
                      value={form.hexInput}
                      onChange={(e) => handleHexChange(e.target.value)}
                      placeholder="#000000"
                      maxLength={7}
                      className="flex-1 px-4 py-3 bg-[#F7F7F3] border border-[#D9D3C2] focus:border-black rounded-xl text-sm outline-none transition"
                      style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, monospace' }}
                    />
                  </div>
                </Field>

                {/* Emoji */}
                <Field label="Symbol">
                  <input
                    type="text"
                    value={emojiSearch}
                    onChange={(e) => setEmojiSearch(e.target.value)}
                    placeholder="Search emoji (e.g. money, fire, rocket)..."
                    className="w-full px-4 py-2.5 bg-[#F7F7F3] border border-[#D9D3C2] focus:border-black rounded-xl text-sm font-medium outline-none transition mb-2"
                  />
                  {!emojiSearch.trim() && (
                    <div className="flex gap-1 mb-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'thin' }}>
                      {Object.keys(EMOJI_CATEGORIES).map(cat => (
                        <button
                          key={cat}
                          onClick={() => updateField('emojiCategory', cat)}
                          className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center text-base transition ${
                            form.emojiCategory === cat
                              ? 'bg-black'
                              : 'bg-[#F7F7F3] hover:bg-gray-200'
                          }`}
                          title={cat}
                        >
                          <span>{EMOJI_CAT_LABELS[cat]}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  <div
                    className="rounded-xl p-2"
                    style={{ backgroundColor: '#F7F7F3', height: '220px', overflowY: 'auto' }}
                  >
                    {(() => {
                      const searchResults = searchEmojis(emojiSearch);
                      const emojiList = searchResults !== null ? searchResults : EMOJI_CATEGORIES[form.emojiCategory];
                      if (searchResults !== null && searchResults.length === 0) {
                        return (
                          <div className="flex items-center justify-center h-full text-gray-400 text-xs font-medium">
                            No emoji match "{emojiSearch}"
                          </div>
                        );
                      }
                      return (
                        <div className="grid grid-cols-10 gap-0.5">
                          {emojiList.map((em, i) => (
                            <button
                              key={`${i}-${em}`}
                              onClick={() => updateField('emoji', em)}
                              className={`aspect-square rounded-lg flex items-center justify-center transition hover:bg-white ${
                                form.emoji === em ? 'bg-white' : ''
                              }`}
                              style={{
                                fontSize: '22px',
                                lineHeight: 1,
                                boxShadow: form.emoji === em ? '0 1px 3px rgba(0,0,0,0.08)' : 'none'
                              }}
                            >
                              {em}
                            </button>
                          ))}
                        </div>
                      );
                    })()}
                  </div>
                </Field>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 flex items-center gap-3" style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}>
              {modalMode === 'edit' && (
                <button
                  onClick={handleDelete}
                  className={`flex items-center gap-1.5 px-3 py-3 rounded-xl font-semibold text-sm transition ${
                    confirmDelete
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'text-red-500 hover:bg-red-50'
                  }`}
                >
                  <Trash2 size={16} strokeWidth={2.5} />
                  {confirmDelete ? 'Confirm' : 'Delete'}
                </button>
              )}
              <div className="flex-1" />
              <button
                onClick={closeModal}
                className="px-5 py-3 rounded-xl font-semibold text-sm text-gray-700 hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!form.name.trim()}
                className="px-5 py-3 bg-black text-white rounded-xl font-semibold text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-900 transition"
              >
                {modalMode === 'add' ? 'Add app' : 'Save changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AppTile({
  app,
  isHovered, isDragging, isDragOver,
  onMouseEnter, onMouseLeave, onOpen, onEdit,
  onDragStart, onDragEnter, onDragLeave, onDrop, onDragEnd
}) {
  const [tooltipVisible, setTooltipVisible] = useState(false);

  useEffect(() => {
    if (isHovered && !isDragging) {
      const timer = setTimeout(() => setTooltipVisible(true), 1000);
      return () => clearTimeout(timer);
    }
    setTooltipVisible(false);
  }, [isHovered, isDragging]);

  function handleDragStart(e) {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', app.id);
    setTooltipVisible(false);
    onDragStart && onDragStart();
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }

  return (
    <div
      className="relative flex flex-col items-center"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      draggable={true}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDrop={(e) => { e.preventDefault(); onDrop && onDrop(); }}
      onDragEnd={onDragEnd}
      style={{
        opacity: isDragging ? 0.35 : 1,
        transition: 'opacity 0.15s ease, transform 0.15s ease',
        transform: isDragOver ? 'scale(1.08)' : 'scale(1)',
        cursor: isDragging ? 'grabbing' : 'grab'
      }}
    >
      <div
        onClick={(e) => { if (!isDragging) onOpen(); }}
        className="relative w-20 h-20 flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95"
        style={{
          backgroundColor: app.bgColor,
          borderRadius: ICON_RADIUS,
          boxShadow: isDragOver
            ? '0 0 0 3px #22E243, 0 1px 3px rgba(0,0,0,0.08), 0 8px 20px -8px rgba(0,0,0,0.12)'
            : '0 1px 3px rgba(0,0,0,0.08), 0 8px 20px -8px rgba(0,0,0,0.12)',
          cursor: 'pointer'
        }}
      >
        <span style={{ fontSize: '38px', lineHeight: 1, pointerEvents: 'none' }}>{app.emoji}</span>

        {/* Edit button on hover (hidden when dragging) */}
        {isHovered && !isDragging && (
          <button
            draggable={false}
            onClick={(e) => { e.stopPropagation(); onEdit(); }}
            onMouseDown={(e) => e.stopPropagation()}
            className="absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full bg-white flex items-center justify-center hover:bg-gray-50 badge-anim"
            style={{
              boxShadow: '0 1px 3px rgba(0,0,0,0.16), 0 2px 6px rgba(0,0,0,0.08)',
              border: '1px solid rgba(0,0,0,0.06)'
            }}
            title="Edit app"
          >
            <Pencil size={12} strokeWidth={2.5} color="#333" />
          </button>
        )}
      </div>

      <div className="mt-3 w-full px-2 pointer-events-none">
        <p
          className="text-[13px] font-semibold text-black text-center overflow-hidden whitespace-nowrap"
          style={{ textOverflow: 'ellipsis' }}
        >
          {app.name}
        </p>
      </div>

      {/* Tooltip */}
      {tooltipVisible && !isDragging && (app.description || app.owner) && (
        <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 z-20 pointer-events-none tooltip-anim">
          <div
            className="text-white rounded-lg px-3 py-2 text-center"
            style={{
              backgroundColor: '#1A1A1A',
              maxWidth: '220px',
              width: 'max-content',
              minWidth: '120px',
              whiteSpace: 'normal',
              boxShadow: '0 4px 12px rgba(0,0,0,0.16)'
            }}
          >
            {app.description && (
              <div className="text-xs font-medium" style={{ lineHeight: 1.4 }}>
                {app.description}
              </div>
            )}
            {app.owner && (
              <div
                className="text-[11px] font-medium mt-1"
                style={{ opacity: 0.55, lineHeight: 1.3 }}
              >
                by {app.owner}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div>
      <label className={`block text-[11px] font-extrabold text-gray-500 uppercase tracking-wider ${hint ? 'mb-1' : 'mb-2'}`}>
        {label}
      </label>
      {hint && <p className="text-xs text-gray-400 mb-2 font-medium">{hint}</p>}
      {children}
    </div>
  );
}
