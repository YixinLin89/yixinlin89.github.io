'use strict';

// Each pair gives the source image key and the width-to-height ratio on the home page.
const homeRows = [
  [["1-1",1.25],["1-14",1],["1-16",1.91],["1-9",1]],
  [["1-20",1.44],["1-18",1.22],["1-19",2]],
  [["2-f4",1.77],["2-1",1]],
  [["2-art",1],["2-f13",1.77]],
  [["3-c2",1],["3-1",1.58]],
  [["3-4",1.575],["3-20",1.415],["3-7",1.575]],
  [["4-5",1.77],["4-2",1.77]],
  [["4-1",1.77],["4-9",1.415],["4-7",1.77]],
  [["5-1",1.575],["5-2",1.575]],
  [["5-4",1.575],["5-12",1.415]],
  [["6-1",0.71],["6-2",1.415],["6-3",1.415]],
  [["7-2",1.57],["7-3",1.57],["7-6",1.57]]
];

const projects = [
  {
    "slug": "from-autonomy-to-heteronomy",
    "title": "From Autonomy to Heteronomy",
    "location": "Rotterdam, NL",
    "type": "Computational Urban Design",
    "date": "2026.02 – 2026.09",
    "credit": "Collaborative work with Fengze Yang",
    "en": "“Gedogen”, a special Dutch concept, describes a condition between prohibition and permission, in which certain deviations are tolerated without being formally accepted. Beyond familiar examples such as cannabis policy, it can also be understood as a broader cultural mechanism: not resistance to the system, but an exploration of tolerable deviations and freedoms within the system.\n\nDutch painting maintained its vitality through this condition. Since the Dutch Golden Age, painters didn’t escape commissions, identity or social order; but they explored the boundaries of these constraints, developing painting skills and creating lasting masterpieces.\n\nLooking at the city, the Dutch cadastral system, which originated in the early history of land reclamation, strictly regulates urban possibilities through contemporary surveying and property registration. Painting and cadastral order therefore raise a related question: how can new forms of expression be created within a system without simply abandoning the systems that already define them? This project doesn’t attempt to break the cadastral system, but to reconfigure cadastral relationships through painting, and new forms of urban order might emerge from within the institutionalised city.",
    "zh": "“Gedogen”是荷兰文化中一个独特的概念，描述了一种介于禁止与许可之间的状态。某些偏离规则的行为虽然未被正式认可，却在一定程度上得到默许。除了人们熟知的大麻政策，这一概念也可以被理解为一种更广泛的文化机制，即在既有制度内部探索偏离常规的可能与自由的边界。荷兰绘画也在这样的文化土壤中延续着其生命力。自荷兰黄金时代以来，画家们始终受到委托关系、社会身份与既有秩序的约束，却也在不断试探这些限制的过程中，发展出独特的绘画技法，留下了诸多传世之作。\n\n将目光转向城市，荷兰的地籍制度起源于早期围海造田的历史，并通过现代测绘技术与产权登记严格界定着城市空间的发展可能。绘画与地籍制度看似相距甚远，却指向了同一个问题：如何在既有规则之中创造新的表达形式？在这个项目中，我们尝试将绘画的构图逻辑引入城市设计，在保留地籍制度基本框架的前提下，重新组织地块边界及其空间关系，探索一种从制度内部生长出来的城市新秩序。"
  },
  {
    "slug": "munch-machine",
    "cover": "2-1",
    "title": "Munch Machine",
    "location": "Oslo, NO",
    "type": "Computational Design",
    "date": "2025.10 – 2025.12",
    "en": "A sightseeing bus offers a carefully choreographed view of Oslo, with its routes, stops and even the rhythm of looking determined in advance. For Edvard Munch, who spent many years in the city, Oslo was shaped by changing weather, personal memories and emotional experiences. These two perspectives unfold at very different speeds. What might Oslo look like if we could retrace a tourist route through Munch’s eyes?\n\nI assembled a collection of 1,228 paintings by Munch and over 1,200 street-view images along Oslo’s sightseeing bus route. Using computer vision, I extracted five dominant colours from each image and matched paintings with street views according to their colour proportions. In this way, a public square in front of Oslo City Hall could find its counterpart in a portrait. I then distilled Munch’s paintings into a palette of 24 representative colours and recoloured each street view according to its paired artwork. Within the familiar outlines of the city, reality and memory begin to overlap, lending everyday scenes an unexpected emotional quality.",
    "zh": "乘坐观光巴士游览奥斯陆时，路线、停靠点，甚至观看城市的节奏都已被预先设定。而对于曾在这里生活多年的爱德华·蒙克而言，这座城市还承载着天气、记忆与个人情感。两种截然不同的时间尺度，塑造了两种观看城市的方式。如果借用蒙克的目光重新走过这条观光路线，我们会看到怎样的奥斯陆？\n\n我收集了蒙克的1,228幅绘画作品及沿途超过1,200张街景图像，通过计算机视觉提取每张图像的五种主色及其面积占比，以色彩分布为依据建立画作与街景之间的联系。由此，市政厅前的广场也可能与一幅人物肖像相遇。随后，我从蒙克的作品中提炼出24种代表色，依据匹配画作的色彩比例重绘街景。在熟悉的城市轮廓中，现实与记忆逐渐交叠，日常风景也随之流露出另一种情绪。"
  },
  {
    "slug": "the-mirror-of-life",
    "title": "The Mirror of Life",
    "location": "Dresden, DE",
    "type": "Residence",
    "date": "2024.07 – 2024.09",
    "en": "Caspar David Friedrich (1774-1840) was one of the most significant landscape painters of the German Romantic period. He transcended the conventional boundaries of traditional landscape painting by creating works that fused religious and modern themes, marking a profound shift in the genre. His landscapes were not merely depictions of nature, but powerful expressions of spirituality. Friedrich was the first to elevate landscape painting to a spiritual dimension. However, during his lifetime, he was largely outside the mainstream art world, and his few followers did not fully embrace his style. After his death, his work quickly faded into obscurity. It was not until the late 20th century that Friedrich was recognized as a pivotal figure in the German Romantic movement, gaining significant international recognition.\n\nFriedrich’s unique spiritual quality, as well as the ethos of German Romantic art, is closely linked to the natural environment, family background, social conditions, and cultural traditions of his time. The style, function, and layout of a residence are often influenced by the psychological and behavioral factors of its inhabitants, leading to changes. In this project, based on Friedrich’s life journey and psychological development, I have divided his life into four stages. The changes in his residences across these stages reflect shifts in his artistic style and mental state. Accordingly, I have designed the spaces and functions of his homes to align with his evolving needs and psychological transitions during each phase.\n\nFriedrich’s work reflects a deep contemplation, experience, and connection with nature. In many ways, his house can be seen as a material embodiment of the spiritual essence of his paintings.",
    "zh": "卡斯帕·大卫·弗里德里希（1774—1840）是德国浪漫主义时期最具代表性的风景画家之一。他将宗教情感与对现代精神世界的思考融入自然景观，使风景画获得了超越自然表象的精神维度。在他的画作中，山峦、海洋、迷雾与孤独的人影，往往寄托着个体对信仰、生命与自身存在的思考。然而，这种独特的艺术语言在当时并未得到充分理解。他的作品在去世后一度淡出公众视野，直到20世纪才逐渐被重新认识，并在国际艺术界获得广泛关注。\n\n弗里德里希的精神世界，与他所处的自然环境、家庭经历、社会背景及文化传统密切相关。同样，一个人的居所也会随着生活方式与心理状态的变化而改变。我以弗里德里希的生平与心理历程为线索，将他的一生划分为四个阶段，并为每个阶段设想了相应的居住空间。随着艺术风格、家庭关系与精神状态的转变，住宅的空间布局、功能组织以及人与自然的关系也随之发生变化。\n\n弗里德里希通过绘画表达他对自然的凝视、体验与感悟。而在这个项目中，我试图让这种精神性获得一种可以被身体感知的空间形式。住宅如同一面镜子，映照着画家不断变化的内心世界，也成为他笔下风景的另一种延伸。"
  },
  {
    "slug": "football-connects-lives",
    "title": "Football Connects Lives",
    "location": "Qingdao, CN",
    "type": "School",
    "date": "2024.04 – 2024.07",
    "en": "At present, Chinese football is still facing challenges in many areas, and the distribution of football resources is very uneven. Among them, the overall construction of youth training and youth football is relatively weak, the facilities are not perfect, the methods and systems are not scientific enough, and the growth path and career development opportunities for young players are limited, and other problems are particularly obvious.\n\nIn order to alleviate the problems of uneven distribution of resources and weak youth training, the design of this project focuses on breaking the boundaries between traditional training and daily life, integrating elements of life and promoting the all-round development of young people. Students on campus can not only train on the football field but also improve themselves through a lifestyle-oriented approach. In addition to the traditional flat buildings, teaching and office spaces, this project introduces innovative features such as vertical football pitches accessible to the public, multifunctional stands, and a football honors gallery. The various buildings are interconnected by air corridors, forming a cohesive and functional campus that invites the public to engage with and imagine football, immersing them in the emotional connection that the sport fosters.\n\nThis project provides an ideal training environment for young people, encouraging their passion for and continued participation in football through enjoyable, life-like training experiences. Moreover, it aims to raise public awareness of football and inspire more individuals to engage with the sport.",
    "zh": "长期以来，中国足球的发展面临着资源分布不均、青少年培养体系尚不完善等问题。训练设施的不足、培养方式的局限，以及相对有限的职业发展路径，都在一定程度上制约着年轻球员的成长。在这样的背景下，我开始思考，一所足球学校除了提供专业的训练场地，还可以如何参与青少年的日常生活与身心成长？\n\n设计尝试打破专业训练与日常生活之间的界限，将足球融入学习、休憩与社交的不同场景之中。除了常规的训练场地、教学与办公空间，校园还引入了向公众开放的立体足球场、多功能看台与足球荣誉长廊。不同建筑通过空中连廊彼此连接，学生在前往教室、宿舍或食堂的途中，也能随时观看一场比赛，或参与一次自发的运动。\n\n我希望通过这样一座校园，让足球成为一种自然发生的生活方式。孩子们在日常体验中建立对这项运动的热爱，并将这份热情延续到更长远的人生之中。校园向城市开放的部分，也为更多人提供了接触足球、感受足球文化与分享集体情感的机会。"
  },
  {
    "slug": "the-call-of-times",
    "title": "The Call of Times",
    "location": "Anshan, CN",
    "type": "Museum",
    "date": "2024.01 – 2024.04",
    "en": "The Long Season takes us back to the northeast of China in the 1990s and early 2000s. At that time, northeast China was the real heavy industry base of the new China, and big factories like ‘Hualin’ were everywhere in northeast China. Inside each of these factories was the youth and glory of the people of northeast China.\n\nHowever, all these beautiful scenes were built on the basis of the planned economy. Under the planned system, the state gives instructions to the factories, and the factories then assign the tasks to the heads of the workers, and the whole process is more like an efficiently functioning machine, step by step, and orderly. But the development of the market economy has broken this order. After the reform and opening up, the big factories in Northeast China continued to move forward according to the established inertia. With the adjustment of national policy, the market is dominated by heavy industry-led factories in the market environment of the rapid decline. Enterprises transformed or closed down, workers were laid off, and under great pressure to survive, those with skills went to the south to re-establish their businesses, and most of them could only run small businesses. The decay of this old industrial area and the ups and downs of the fortunes of the little people in the transition of the times have been written into a literary work known as the northeast China scars literature.\n\nThis project is adjacent to a factory in the northeast China heavy industrial base, and serves as a museum of northeast scars literature documenting the process of the northeast's heavy industry's transformation from prosperity to decline, and then to its current economic recovery. The northeast scars literature has been transformed from a text into an architectural space, allowing people to experience the changes in the northeast China heavy industry over the past decades, and to remember the past while moving forward.",
    "zh": "电视剧《漫长的季节》将我们的视线带回了20世纪90年代至21世纪初的中国东北。作为新中国重要的重工业基地，东北曾遍布着如“桦林钢铁厂”一般的大型国有工厂。一座工厂承载着几代人的青春与荣光，也维系着无数家庭的生计、情感与集体记忆。\n\n在计划经济时期，从国家下达生产指标，到工厂分配具体任务，整个生产体系如同一台精密运转的机器，有着清晰而稳定的秩序。随着改革开放与市场经济的发展，这种秩序逐渐被打破。面对产业结构调整与日益激烈的市场竞争，许多企业走向转型或停产，大批工人下岗。有人带着一技之长南下谋生，也有人留在原地，依靠小本生意维持生活。老工业区的衰落与时代变迁中普通人的命运起伏，逐渐成为东北伤痕文学的重要叙事。\n\n我在鞍山一座重工业厂区旁设计了一座东北伤痕文学博物馆，试图将文学中的时间、记忆与情感转译为可以亲身经历的建筑空间。从重工业的兴盛、衰落到逐渐复苏，参观者沿着时间的脉络穿行于不同展厅之间，在文学叙事与眼前的工业景观中，重新感受过去几十年间这片土地的变化。那些曾经属于个体的生活片段，也由此汇聚成一代人的共同记忆。"
  },
  {
    "slug": "a-museum-without-walls",
    "title": "A “Museum” Without Walls",
    "location": "Shaoxing, CN",
    "type": "Historic District Renewal",
    "date": "2022.07 – 2022.09",
    "credit": "Collaborative work with Bingye Chen and Qingyun Zhang",
    "en": "The site of the project is located at the southern foot of Fushan Mountain in Yuecheng District, Shaoxing City, and its history can be traced back to the founding of the city by King Goujian of Yue, making it an important historical neighbourhood in Shaoxing. Its splendid history and urban culture are integrated into the community's texture and characteristic expression, reflecting a very distinct Shaoxing urban personality.\n\nThe design of this project focuses on how to use bamboo, a Chinese material, in the renovation of historic buildings. Firstly, I was inspired by the 24 traditional Chinese seasons, from which I selected four of the four seasons. Then, based on the spatial characteristics of the four different nodes of the site, and taking into account the traditional customs of the four seasons, I designed public spaces that can be used by tourists and residents together, so that these four public spaces can bring out the charms of the traditional customs in the different seasons.\n\nAll renovations adhere to principles of detachability and sustainability, while fully respecting the historical lineage of the site, offering a forward-thinking approach to the preservation and renewal of historic buildings for the future.",
    "zh": "项目位于绍兴市越城区府山南麓，街区的历史可以追溯至越王勾践筑城时期。作为绍兴重要的历史街区之一，漫长的城市发展历程与地方文化逐渐沉淀于这里的街巷肌理、建筑形态与日常生活之中。对这片街区而言，历史既留存在古老的建筑与街道里，也延续在当地人世代相传的生活习俗中。\n\n我们以中国传统建筑材料竹为切入点，探索其在历史街区更新中的当代表达。从二十四节气中选取四个具有代表性的节气，结合场地内四处空间节点的环境特征与地方民俗，设计了四个供居民与游客共同使用的公共空间。春分放风筝、立夏赶集、霜降登高、立春舞狮，随着时节更替，不同的民俗活动在街巷之间依次展开，让人们在参与和体验中感受绍兴的地方文化。\n\n所有新增构筑物均遵循可拆卸与可持续的设计原则，尽可能减少对原有建筑及历史肌理的干预。我们希望将博物馆的边界延伸至整片街区，让街巷成为展厅，让日常生活成为展览的一部分，使历史文化在持续发生的城市生活中得以传承与更新。"
  },
  {
    "slug": "relink-reinvigorate",
    "title": "Relink, Reinvigorate",
    "location": "Shaoxing, CN",
    "type": "Public Building",
    "date": "2022.03 – 2022.06",
    "en": "Due to the gradual relocation of Shaoxing's textile industry to Vietnam, the original function of the textile factory in the center of Huangshan South Village has diminished, leaving over 40% of the factory space unused.\n\nHowever, as a small village with deep cultural heritage and a large population, Huangshan South Village needs a space as a carrier to meet the needs of the population and cultural dissemination, and the unused textile factory is undoubtedly the best object for renovation.\n\nThe design of this project focuses on how to place the villagers' society and life into the original factory structure. My approach is to start from the functional needs of the village users, and then through the platform corridor and linear spatial elements, the connection between the various functions of the space is made closer, which increases the diversified exchanges between different groups of people, and thus rejuvenates the spatial vitality of the unused and abandoned factory building. This will revitalise the unused abandoned factory building and create a diversified architectural space for learning, communication, leisure and office.",
    "zh": "随着绍兴部分纺织产业逐渐向越南转移，位于璜山南村中心的纺织厂也逐渐失去了原有的生产功能，超过四成的厂房空间处于闲置状态。与此同时，这座拥有深厚文化积淀与众多常住人口的村庄，仍然缺少一处能够承载公共生活、邻里交往与地方文化传播的场所。曾经维系村庄生产与经济活动的纺织厂，也因此成为重新组织乡村公共生活的契机。\n\n如何让村民的日常生活自然地融入原有的工业建筑？我从不同年龄与职业群体的实际需求出发，在保留原有厂房结构的基础上，将学习、展览、休闲与办公等功能置入其中。不同高度的平台、廊道与线性空间穿行于建筑之间，重新建立各个功能区域的联系，也让原本相对独立的活动产生更多交集。\n\n在这里，前往图书馆的途中可以经过一间茶室，穿过庭院时也能停下来观看石匠的工作。随着新的生活场景逐渐进入旧厂房，曾经服务于工业生产的空间，也重新成为村民相遇、交流与共同生活的地方。"
  }
];

const film = {
  "slug": "munch-machine",
  "title": "Munch Machine",
  "type": "Experimental Short Film",
  "location": "Oslo, NO",
  "date": "2025.10 – 2025.12",
  "duration": "03:23",
  "cover": "2-f4",
  "poster": "media/film-poster.webp",
  "preview": "media/munch-preview.mp4",
  "file": "media/munch-machine.mp4",
  "stills": [
    "2-f4",
    "2-f6",
    "2-f15",
    "2-f20"
  ],
  "en": "As paintings are gradually broken down into colours, proportions and data, Munch’s palette begins to find its way into the streets of Oslo. Following a section of the sightseeing route near the Oslo Opera House, the film stitches fragmented street views into a continuous virtual journey. Original footage alternates with recoloured cityscapes, while each painting recedes into a corner of the screen and its colours fill the frame. Looking at a painting gradually becomes an experience of travelling through it.",
  "zh": "随着画作被逐一拆解为色块、比例与数据，蒙克笔下的色彩逐渐进入奥斯陆的街道。影片沿着歌剧院附近的一段观光路线，将零散的街景串联成一场连续的虚拟旅行。真实影像与重新着色的城市交替出现，画作渐渐退至屏幕一角，而它的色彩铺满了整个视野。观看一幅画的过程，也由此变成了一次穿行于画中的体验。"
};

const info = {
  "name": "Yixin Lin",
  "phone": "(+86) 18006841907",
  "email": "yixin.lin.25@alumni.ucl.ac.uk",
  "en": "Yixin is a multidisciplinary designer with a background in architecture and urban design. Yixin completed the MArch in Urban Design with Distinction at The Bartlett School of Architecture, University College London, where the graduation project received the Bartlett Bronze Prize. During this time, he also explored computational design and the role of emerging technologies in shaping urban perception.\n\nYixin is drawn to the relationship between spatial design and visual storytelling. With a sensitivity to proportion, rhythm, and composition, he explores how design can guide the eye and shape the way people experience a space. This attention to spatial relationships extends into graphic design, where the interplay of images, typography, and white space brings clarity and character to complex ideas.",
  "zh": "林奕昕是一位跨学科设计师，拥有建筑学与城市设计背景，设计实践涵盖空间设计与视觉传达。他以优异成绩（Distinction）毕业于伦敦大学学院巴特莱特建筑学院城市设计硕士专业，毕业设计取得满分并荣获Bartlett Bronze Prize。硕士期间，他还将研究视野拓展至计算设计领域，关注新兴技术对城市感知方式的影响。\n\n奕昕关注空间设计与视觉叙事之间的内在联系。凭借对比例、节奏与构图的敏锐感知，他探索设计如何引导视线，影响人们感知与体验空间的方式。这份对空间关系的敏感也延伸至平面设计之中，他善于通过图像、文字与留白之间的相互关系，将复杂的内容或理念转化为清晰而富有个性的视觉表达。",
  "entries": [
    [
      "2002",
      "Born in Ningbo, Zhejiang, CN",
      "出生于中国浙江宁波"
    ],
    [
      "2020.10 – 2025.06",
      "BEng in Architecture, Zhijiang College of Zhejiang University of Technology, Shaoxing, CN",
      "浙江工业大学之江学院，建筑学，中国绍兴"
    ],
    [
      "2025.09 – 2026.09",
      "MArch Urban Design (Distinction), The Bartlett School of Architecture, UCL, London, UK",
      "伦敦大学学院巴特莱特建筑学院，城市设计，英国伦敦"
    ]
  ],
  "zhName": "林奕昕"
};
