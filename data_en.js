// 北京地铁站点数据 - 完整版本
const stationDataEn = [
    {
        "id": 1,
        "name": "苹果园 (Pingguoyuan)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Line 6",
            "Line S1"
        ],
        "origin": "This place was first called 'Apple Village' starting in the Ming Dynasty. At that time, 'fruit households' who migrated from Shanxi to western Beijing were responsible for growing fruit trees for the royal family, and this was one of their villages. In the Republic of China period, it was called 'Pingguoyuan Village,' and the subway station was named after it during construction.",
        "history": "After the fall of the Ming Dynasty, the apple trees were all cut down, and this place became a training ground for the Qing Eight Banners soldiers. In the 1950s, Shougang Steel built a dormitory area here."
    },
    {
        "id": 2,
        "name": "古城 (Gucheng)",
        "isTransfer": false,
        "lines": [
            "Line 1"
        ],
        "origin": "This place was once the county seat of Yuhe County during the Five Dynasties period, an earthen city with a history of over 1100 years. The name 'Gucheng Village' was recorded in the Ming Dynasty's 'Miscellaneous Records of Wanping County.' The subway station was initially named 'Gucheng Road Station' and later changed to 'Gucheng Station.'",
        "history": "Legend has it that at the end of the Ming Dynasty, Li Zicheng led his army here. At night, he mistook a forest of white-barked pines for a city. At dawn, he discovered it was just a village and renamed this place from 'Xishan Village' to 'Gucheng Village' (Ancient City Village)."
    },
    {
        "id": 3,
        "name": "八角游乐园 (Bajiao Amusement Park)",
        "isTransfer": false,
        "lines": [
            "Line 1"
        ],
        "origin": "Named after the nearby 'Bajiao Village.' Legend says that during the Yongle era of the Ming Dynasty, eight families moved here from Hongtong County, Shanxi, and it was called 'Bajia Village' (Eight Families Village). Later, due to the Shanxi accent where 'Bajia' sounds similar to 'Bajiao' (Octagon), it became 'Bajiao Village.' In 1986, the 'Bajiao Amusement Park' was built here, and the subway station was renamed from 'Bajiaocun Station' to this.",
        "history": "The Laoshan hill near Bajiao Village was originally named 'Aoshan.' The name was corrupted over time because 'Ao' and 'Lao' sound similar. The excavation of the Laoshan Han Tomb in 2000 caused a great sensation."
    },
    {
        "id": 4,
        "name": "八宝山 (Babaoshan)",
        "isTransfer": false,
        "lines": [
            "Line 1"
        ],
        "origin": "There are several explanations for its origin: one says it was named because the area once produced eight types of building materials (Eight Treasures), such as beryllonite, blue-gray stone, and red clay; another says that legend tells of eight Buddhist treasures (Eight Auspicious Symbols), such as the conch, wheel of dharma, and precious umbrella, being hidden on the mountain, hence the name.",
        "history": "This mountain was originally named Heishan (Black Mountain) and Hanjiashan. During the Ming and Qing dynasties, it became a retirement place for high-ranking eunuchs. In the 1950s, the Babaoshan Revolutionary Cemetery was built on the former site of the Lingfu Temple, making the name 'Babaoshan' widely known."
    },
    {
        "id": 5,
        "name": "玉泉路 (Yuquanlu)",
        "isTransfer": false,
        "lines": [
            "Line 1"
        ],
        "origin": "'Yuquan Road' is named after Yuquan Mountain, which can be seen in the distance at its northern end. Yuquan Mountain gets its name from its spring water, which is as clear as jade. The road itself is only about 80 years old, one of the streets opened up when the Japanese army planned the 'New Urban Area' after 1937.",
        "history": "In the 'New Urban Area' blueprint planned during the Japanese occupation, this road was located in the western part, running from Xizhi Street in the north to Nanzhi Street in the south, one of several crisscrossing streets."
    },
    {
        "id": 6,
        "name": "五棵松 (Wukesong)",
        "isTransfer": false,
        "lines": [
            "Line 1"
        ],
        "origin": "The tomb of Admiral Shao Ying of the Qing Dynasty was once here. There were five tall pine trees around his tomb, which were very prominent and a landmark in the western Beijing area, hence the name 'Wukesong' (Five Pine Trees).",
        "history": "In 1966, the cut-and-cover method was used to build the subway, making it impossible to preserve these five ancient pines, which eventually disappeared. However, 'Wukesong' was kept as a place name, and five new pine trees were planted nearby in commemoration."
    },
    {
        "id": 7,
        "name": "万寿路 (Wanshoulu)",
        "isTransfer": false,
        "lines": [
            "Line 1"
        ],
        "origin": "Named 'Wanshou Road' because at the north end of the road stands the Cishou Temple Pagoda, popularly known as 'Wanshou Temple Pagoda.' The road itself is only about 80 years old, one of the streets opened up when the Japanese army planned the 'New Urban Area' after 1937.",
        "history": "The Cishou Temple Pagoda, also known as the 'Yong'an Wanshou Pagoda,' was built in the fourth year of the Wanli era of the Ming Dynasty (1576) and is a landmark building in western Beijing. In the Japanese occupation plan, Wanshou Road was located in the central part of the 'New Urban Area,' with residential areas planned on both sides."
    },
    {
        "id": 8,
        "name": "公主坟 (Gongzhufen)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Line 10"
        ],
        "origin": "Buried here are two princesses of the Jiaqing Emperor of the Qing Dynasty: the third daughter, Princess Zhuangjing Heshuo, and the fourth daughter, Princess Zhuangjing Gulun. The two princesses passed away in the same year (1811) and were buried together here, which is popularly known as 'Gongzhufen' (Princess's Tomb).",
        "history": "According to the Qing ancestral system, princesses could not be buried in the imperial mausoleums or their husbands' family tombs; separate tombs had to be built. In 1965, the two princess tombs were demolished for the construction of the subway. The station was once named 'Lixin Station,' meaning 'Eradicate the Four Olds,' but its original name was later restored."
    },
    {
        "id": 9,
        "name": "军事博物馆 (Military Museum)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Line 9"
        ],
        "origin": "This station is named after the Military Museum of the Chinese People's Revolution to its south. The museum was built in 1958 and is one of the 'Ten Great Buildings' to celebrate the tenth anniversary of the founding of the PRC.",
        "history": "This place was formerly known as 'Yangfangdian,' which originated from a cattle and sheep trading market during the Liao and Jin dynasties. Because the volume of sheep trading was the largest, the nearby inns were initially called 'Yangfang' (Sheep Houses), which later formed a settlement called 'Yangfangdian' (Sheep House Shops), a homophone of which is 'Yangfangdian.'"
    },
    {
        "id": 10,
        "name": "木樨地 (Muxidi)",
        "isTransfer": false,
        "lines": [
            "Line 1"
        ],
        "origin": "The most credible theory is that this area was a place for growing alfalfa for the royal horses during the Ming Dynasty. After it became a village in the Qing Dynasty, it was called 'Muxudi' (Alfalfa Field), and was later elegantly corrupted to 'Muxidi.' ('Muxi' refers to osmanthus flowers).",
        "history": "The 'Veritable Records of Ming Shizong' states that during the Jiajing era, there were over 110 qing (a unit of area) of alfalfa fields at Beijing's 'Nine Gates,' specially cultivated by the army to supply the royal horses."
    },
    {
        "id": 11,
        "name": "南礼士路 (Nanlishilu)",
        "isTransfer": false,
        "lines": [
            "Line 1"
        ],
        "origin": "Originally called 'Lüshi Road' (Donkey Market Road) because there was a large donkey market near Fuchengmen in the late Qing and early Republic periods. It was also colloquially known as 'Lüshi Road' (Donkey Dung Road) due to the frequent presence of donkey droppings. After 1949, the donkey market disappeared, and the name was changed to 'Lishi Road' using a homophone, with the meaning of 'treating worthy scholars with courtesy.' It was then divided into north and south sections.",
        "history": "During the Ming Dynasty, this road was the main path to the Temple of the Moon and was called 'Lishen Street' (Street of Rituals to the Gods). In the late Qing and early Republic periods, riding a donkey to the White Cloud Temple fair was a popular activity, leading to a booming donkey market."
    },
    {
        "id": 12,
        "name": "复兴门 (Fuxingmen)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Line 2"
        ],
        "origin": "This gate was not an ancient city gate but an opening created in the city wall by the Japanese army in 1939 to connect the city proper with the 'New Urban Area' in the western suburbs. It was initially named 'Chang'anmen.' After the victory in the War of Resistance in 1945, the Nationalist government renamed it 'Fuxingmen,' signifying the 'revival of China.'",
        "history": "An arched gate was added in 1946 but was demolished in 1955 to widen the road. Later, with the complete demolition of the old city wall, the gate disappeared entirely, but the place name has been in use ever since."
    },
    {
        "id": 13,
        "name": "西单 (Xidan)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Line 4"
        ],
        "origin": "Derived from a paifang (memorial archway). In the Ming Dynasty, a single wooden paifang was built at this intersection. Because it was located on the west side of the imperial city, it was commonly known as 'Xidan Pailou' (West Single Archway), or 'Xidan' for short.",
        "history": "The official names of the archway were successively 'Zhanyun Fang' and 'Qingyun Fang.' In 1923, the archway was demolished for the construction of a tram line. In 2008, the Xidan Pailou was rebuilt near its original site using the original components that had been preserved."
    },
    {
        "id": 14,
        "name": "天安门西 (Tian'anmen West)",
        "isTransfer": false,
        "lines": [
            "Line 1"
        ],
        "origin": "Named for its location to the west of Tian'anmen.",
        "history": "This station is roughly located at the historical site of 'Chang'an Right Gate.' During the Ming and Qing dynasties, the 'Autumn Assizes,' where death penalty cases were reviewed, were held inside this gate, hence it was also known as the 'Tiger Gate.' The Chang'an Right Gate was demolished in 1952."
    },
    {
        "id": 15,
        "name": "天安门东 (Tian'anmen East)",
        "isTransfer": false,
        "lines": [
            "Line 1"
        ],
        "origin": "Named for its location to the east of Tian'anmen.",
        "history": "This station is roughly located at the historical site of 'Chang'an Left Gate.' In front of the gate, there was once a stone stele inscribed with 'Officials and others must dismount here.' After the imperial palace examination, the 'Yellow List' with the names of successful candidates would be sent out from this gate for posting, so it was also called the 'Dragon Gate' or 'Azure Dragon Gate.' The Chang'an Left Gate was demolished in 1952."
    },
    {
        "id": 16,
        "name": "王府井 (Wangfujing)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Line 8"
        ],
        "origin": "In the Ming Dynasty, there were more than ten princely mansions (wangfu) here. In front of one of the mansions, there was a well with sweet water, famous far and wide. People called it 'Wangfujing' (Prince's Mansion Well), and the place name originated from this.",
        "history": "In 1915, Yuan Shikai renamed this street 'Morrison Street' in memory of his British advisor. During the Cultural Revolution, it was renamed 'Renmin Road' (People's Road). In 1998, during street renovations, the legendary 'Wangfujing' well was rediscovered."
    },
    {
        "id": 17,
        "name": "东单 (Dongdan)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Line 5"
        ],
        "origin": "Derived from a paifang (memorial archway). In the Ming Dynasty, a single wooden paifang was built at this intersection. Because it was located on the east side of the imperial city, it was commonly known as 'Dongdan Pailou' (East Single Archway), or 'Dongdan' for short.",
        "history": "The official name of the archway was 'Jiuri Fang.' It was burned down by the Eight-Nation Alliance in 1900, rebuilt in 1916, and demolished again in 1926. Dongdan North Street is known as the 'Silver Street,' corresponding to Wangfujing's 'Gold Street.'"
    },
    {
        "id": 18,
        "name": "建国门 (Jianguomen)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Line 2"
        ],
        "origin": "This gate was not an ancient city gate but an opening created in the city wall by the Japanese army in 1939 to connect the city proper with the 'Industrial Zone' in the eastern suburbs. It was initially named 'Qimingmen.' After the victory in the War of Resistance in 1945, the Nationalist government renamed it 'Jianguomen.'",
        "history": "This gate never had a gate tower or archway and was always just an opening. It later disappeared with the demolition of the city wall, but the place name has been in use ever since. The famous Ancient Observatory is located nearby."
    },
    {
        "id": 19,
        "name": "永安里 (Yong'anli)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Line 17"
        ],
        "origin": "In the late 1950s, a batch of simple apartment buildings was constructed here to resettle displaced residents. At that time, the area was relatively desolate, and residents hoped to move back into the city soon. However, the residential area was named 'Yong'anli,' meaning 'live and work in peace and contentment forever.'",
        "history": "The famous 'Xiushui Street' market is near this station. Starting in 1978, some small vendors began selling silk, clothing, and other goods on the street, and it gradually developed into an internationally renowned shopping center."
    },
    {
        "id": 20,
        "name": "国贸 (Guomao)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Line 10"
        ],
        "origin": "'Guomao' is the abbreviation for 'China World Trade Center.' The construction of the China World Trade Center began here in 1987, and 'Guomao Station' was established during the subway construction in 1992.",
        "history": "This place was formerly known as 'Dabeiyao.' During the Jin Dynasty, a kiln was set up here to fire bricks for the construction of the capital, Zhongdu. In 1939, the Japanese army also built a kiln here, the northernmost of which was large and known as 'Dabeiyao' (Great North Kiln)."
    },
    {
        "id": 21,
        "name": "大望路 (Dawanglu)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Line 14"
        ],
        "origin": "Named after its location on the northern section of West Dawang Road. West Dawang Road was likely originally called 'West Dawang Road' (with a different character for Wang) because a family with the surname Wang lived there, and it later evolved into its current name.",
        "history": "A more famous old name for this place is 'Bawangfen' (Tomb of the Eighth Prince), which is the tomb of Ajige, a famous general in the early Qing Dynasty and the twelfth son of Nurhaci. Because he was ranked eighth among the founding princes, his tomb is commonly known as 'Bawangfen.' The subway station was originally planned to be named 'Bawangfen Station,' but the road name was used instead because the character for 'tomb' was considered inauspicious."
    },
    {
        "id": 22,
        "name": "四惠 (Sihui)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Batong Line"
        ],
        "origin": "'Sihui' is a relatively new place name. In 1998, during the construction of the East Fourth Ring Road, an interchange was built at the intersection with the Jingtong Expressway and the Tonghui River. It was named 'Sihui Bridge,' taking the 'Si' (four) from 'Fourth Ring Road' and the 'Hui' from 'Tonghui River,' and the subway station was named accordingly.",
        "history": "The old name for this place was 'Qianbalizhuang,' named because it was eight li (a unit of distance) from Chaoyangmen. The nearby Tonghui River is a canal for grain transport built under the supervision of Guo Shoujing in the Yuan Dynasty and is also the northernmost section of the Grand Canal."
    },
    {
        "id": 23,
        "name": "四惠东 (Sihui East)",
        "isTransfer": true,
        "lines": [
            "Line 1",
            "Batong Line"
        ],
        "origin": "Named for its location to the east of Sihui Station, it is a directional name.",
        "history": "The actual location of this place is 'Kangjiagou.' Regarding its origin, one theory is that a family with the surname Kang settled here in the late Ming and early Qing dynasties; another is that many grain transport and loading workers known as 'kangjiazi' lived here in the Ming Dynasty, so it was called 'Kangjiagou,' which later became a homophone for 'Kangjiagou.'"
    },
    {
        "id": 24,
        "name": "西直门 (Xizhimen)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 4",
            "Line 13"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Heyimen,' with 'yi' (righteousness) signifying the west. In the Ming Dynasty, it was renamed 'Xizhimen.'",
        "history": "There is an old saying, 'water carts pass through Xizhimen,' as it was the dedicated channel for transporting spring water from Yuquan Mountain to the imperial palace during the Ming and Qing dynasties, hence it was also called the 'Water Gate.' In 1969, the gate tower and archery tower were demolished for the construction of the subway."
    },
    {
        "id": 25,
        "name": "积水潭 (Jishuitan)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 19"
        ],
        "origin": "The station's name comes from the ancient lake 'Jishuitan,' which is today's Shichahai. During the Yuan Dynasty, this place was the terminal port for canal transport and was known as 'Jishuitan Port.'",
        "history": "In the Yuan Dynasty, the Mongols called accumulated water 'hai' (sea), so this place was also known as 'Haizi.' After the Ming Dynasty, the function of canal transport ceased, and the lake surface gradually receded. The Jishuitan Hospital next to this station was originally the residence of Prince Gunbei of the Qing Dynasty."
    },
    {
        "id": 26,
        "name": "鼓楼大街 (Gulou Dajie)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 8"
        ],
        "origin": "Named for its proximity to the Beijing Drum Tower. The Drum Tower of the Yuan Dynasty was called 'Qizhenglou' and was destroyed by fire. In the Ming Dynasty, a new Drum Tower was rebuilt to the east of the old site. To distinguish it from the old one, the street in front of the new Drum Tower was called 'Gulou Dajie' (Drum Tower Avenue), while the street under the old Drum Tower was called 'Jiu Gulou Dajie' (Old Drum Tower Avenue).",
        "history": "During the Qing Dynasty, the Drum and Bell Towers jointly kept time. 8 PM (the hour of xu) was the first watch, and 4 AM (the hour of yin) was the fifth watch. At the first and last watches (daybreak), the drums were beaten first, then the bell was struck, totaling 108 times."
    },
    {
        "id": 27,
        "name": "安定门 (Andingmen)",
        "isTransfer": false,
        "lines": [
            "Line 2"
        ],
        "origin": "The location of this gate in the Yuan Dynasty was 'Anzhenmen.' When the city gate was rebuilt in the Ming Dynasty, it was named 'Andingmen,' with the meaning of 'stabilizing the world.'",
        "history": "This gate was the gate through which armies returned in victory from battle, hence it was called the 'Soldier Gate.' The emperor also passed through this gate to go to the Temple of Earth for sacrifices, so it was also called the 'Gate of Life.' A Temple of Zhenwu was built inside the barbican, instead of a Temple of Guan Yu, which was unique among the nine gates. The gate tower was demolished in 1969 for the construction of the subway."
    },
    {
        "id": 28,
        "name": "雍和宫 (Yonghegong Lama Temple)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 5"
        ],
        "origin": "Named after the Yonghegong (Lama Temple). This place was originally the residence of eunuchs in the Ming Dynasty. In the Qing Dynasty, it became the residence of Yinzhen, the fourth son of Emperor Kangxi (later the Yongzheng Emperor), and was called 'Prince Yong's Mansion.' After Yongzheng ascended the throne, it was converted into an imperial palace and called 'Yonghegong.'",
        "history": "In the ninth year of the Qianlong era (1744), Yonghegong was officially converted into a Tibetan Buddhist monastery, becoming one of the most famous monasteries in Beijing. Its Tibetan name is 'Gadan Jingcha Ling.'"
    },
    {
        "id": 29,
        "name": "东直门 (Dongzhimen)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 13",
            "Capital Airport Express"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Chongrenmen.' In the Ming Dynasty, it was renamed 'Dongzhimen,' taking the meaning 'eastern virtue belongs to wood, which is spring.'",
        "history": "In the old days, most of the timber, bricks, and tiles needed by the capital were transported through this gate, hence it was known as the 'Material Gate' and 'Brick and Tile Gate.' The gate tower was demolished in 1969 for the construction of the subway."
    },
    {
        "id": 30,
        "name": "东四十条 (Dongsi Shitiao)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 3"
        ],
        "origin": "'Dongsi' refers to the Dongsi Pailou (archways). To its east, there are ten hutongs arranged from south to north. Dongsi Shitiao is the tenth of these, not the fortieth hutong. 'Tiao' is an old Beijing term for a long, narrow alley.",
        "history": "During the Qing Dynasty, this place was called 'Shitiao Hutong' and belonged to the Plain White Banner. In 1979, the Dongsi Shitiao interchange was built, and the street was widened again, becoming a major road to the eastern part of the city."
    },
    {
        "id": 31,
        "name": "朝阳门 (Chaoyangmen)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 6"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Qihuamen.' In the Ming Dynasty, it was renamed 'Chaoyangmen,' taking the meaning 'welcoming guests and the rising sun,' and was the eastern gate of the capital.",
        "history": "This gate was the channel for grain transport into the capital and was known as the 'Grain Gate.' An ear of grain was once carved inside the gate's arch. In 1900, when the Eight-Nation Alliance attacked Beijing, Chaoyangmen was the first to be breached. The gate tower was demolished in 1956."
    },
    {
        "id": 32,
        "name": "建国门 (Jianguomen)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 1"
        ],
        "origin": "This gate was not an ancient city gate but an opening created in the city wall by the Japanese army in 1939 to connect the city proper with the 'Industrial Zone' in the eastern suburbs. It was initially named 'Qimingmen.' After the victory in the War of Resistance in 1945, the Nationalist government renamed it 'Jianguomen.'",
        "history": "This gate never had a gate tower or archway and was always just an opening. It later disappeared with the demolition of the city wall, but the place name has been in use ever since. China's first interchange separating motor vehicles and non-motor vehicles, the Jianguomen Bridge, was built here."
    },
    {
        "id": 33,
        "name": "北京站 (Beijing Railway Station)",
        "isTransfer": false,
        "lines": [
            "Line 2"
        ],
        "origin": "Named after the Beijing Railway Station. The new Beijing Railway Station was built in 1959 and was one of the 'Ten Great Buildings' to celebrate the tenth anniversary of the founding of the PRC. Chairman Mao Zedong wrote the station's name.",
        "history": "The original site of the station was the area of the Plain Blue Banner in the Qing Dynasty, with dozens of hutongs. The first subway line in Beijing started at the square in front of the Beijing Railway Station and was completed and opened to traffic in 1969."
    },
    {
        "id": 34,
        "name": "崇文门 (Chongwenmen)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 5"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Wenmingmen.' In the Ming Dynasty, it was renamed 'Chongwenmen,' taking the allusion 'advocating for literary virtue' from the 'Zuo Zhuan,' forming a 'left civil, right military' arrangement with Xuanwumen.",
        "history": "This gate was the location of the tax office during the Ming and Qing dynasties, specifically for collecting taxes on goods, hence it was called the 'Tax Gate.' It was also the dedicated channel for transporting wine, so it was also called the 'Wine Gate.' Old Beijingers often called it 'Hademen.' The gate tower was demolished in 1950."
    },
    {
        "id": 35,
        "name": "前门 (Qianmen)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 8"
        ],
        "origin": "'Qianmen' (Front Gate) is a common name; its official name is 'Zhengyangmen.' It was the main gate of the inner city of Beijing during the Ming and Qing dynasties and the first of the 'Nine Gates of the Capital.' Because it is located in front of the imperial city, it is commonly called 'Qianmen.'",
        "history": "In the Yuan Dynasty, this gate was called 'Lizhengmen.' This gate was the mandatory route for the emperor to go to the Temple of Heaven and the Temple of Agriculture for sacrifices, hence it was known as the 'National Gate.' There is a folk saying, 'the Qianmen tower is nine zhang and nine,' but actual measurements show its total height is about 43.65 meters."
    },
    {
        "id": 36,
        "name": "和平门 (Hepingmen)",
        "isTransfer": false,
        "lines": [
            "Line 2"
        ],
        "origin": "This gate was not an ancient city gate but two gate openings cut into the city wall under the direction of Feng Yuxiang in 1924, initially named 'Xinghuamen.' Later, Zhang Zuolin, disliking that 'Xinghua' was a homophone for the name of Li Dazhao's daughter, Li Xinghua, ordered it to be changed to 'Hepingmen' (Peace Gate).",
        "history": "Initially, merchants in the Qianmen area, fearing it would affect their business, spread rumors that 'cutting open the city gate will cause the royal aura to leak,' leading Yuan Shikai to reject the matter of opening the gate. In the 1960s, the gate openings and city wall were demolished for the construction of the subway."
    },
    {
        "id": 37,
        "name": "宣武门 (Xuanwumen)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 4"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Shunchengmen.' In the Ming Dynasty, it was renamed 'Xuanwumen,' taking the meaning 'proclaiming military might.'",
        "history": "In the Qing Dynasty, the execution ground was located at Caishikou outside Xuanwumen. The carts and horses carrying condemned prisoners all passed through this gate, so it was commonly known as the 'Gate of Punishment' or 'Gate of Death.' During the Republic of China, the iron cannons on the gate's barbican would fire at noon to announce the time, known as the 'Xuanwu Noon Cannon.' The gate tower was demolished in 1965 for the construction of the subway."
    },
    {
        "id": 38,
        "name": "长椿街 (Changchunjie)",
        "isTransfer": false,
        "lines": [
            "Line 2"
        ],
        "origin": "Named after the ancient 'Changchun Temple' that was originally on the west side of the middle section of the street.",
        "history": "Changchun Temple was built in the 20th year of the Wanli era of the Ming Dynasty (1592) by order of Empress Dowager Li, the birth mother of the Wanli Emperor. The name 'Changchun' expresses the wish for her mother's longevity. After the revolutionary pioneer Li Dazhao was martyred, his coffin was temporarily placed here. Today, the temple houses the Xuannan Culture Museum."
    },
    {
        "id": 39,
        "name": "复兴门 (Fuxingmen)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 1"
        ],
        "origin": "This gate was not an ancient city gate but an opening created in the city wall by the Japanese army in 1939 to connect the city proper with the 'New Urban Area' in the western suburbs. It was initially named 'Chang'anmen.' After the victory in the War of Resistance in 1945, the Nationalist government renamed it 'Fuxingmen,' signifying the 'revival of China.'",
        "history": "An arched gate was added in 1946 but was demolished in 1955 to widen the road. Later, with the complete demolition of the old city wall, the gate disappeared entirely, but the place name has been in use ever since."
    },
    {
        "id": 40,
        "name": "阜成门 (Fuchengmen)",
        "isTransfer": false,
        "lines": [
            "Line 2"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Pingzemen.' In the Ming Dynasty, it was renamed 'Fuchengmen,' taking the meaning 'abundant goods and peaceful people.'",
        "history": "This gate was the gateway to Mentougou in the western suburbs of Beijing. The coal needed by the imperial palace during the Ming and Qing dynasties was transported through this gate, hence it was known as the 'Coal Gate.' The gate tower was demolished in the 1970s for the construction of the ring subway line."
    },
    {
        "id": 41,
        "name": "车公庄 (Chegongzhuang)",
        "isTransfer": true,
        "lines": [
            "Line 2",
            "Line 6"
        ],
        "origin": "The origin is debated. One theory is that this was a necessary route for horse-drawn carts transporting goods, leaving deep wheel ruts. The village by the road was called 'Cheguluzhuang' (Cart Wheel Village), which later became 'Chegongzhuang' through a homophone. Another theory is that a medicinal herb called 'chegulucai' (plantain) grew here, and the village was named after it.",
        "history": "The location of this station is Guanyuan Bridge, named after the 'Guanyuan' (Official Garden) to its east. Guanyuan was originally named Guayuan (Melon Garden) and was related to the Ming Dynasty Taoist temple 'Chaotiangong.'"
    },
    {
        "id": 42,
        "name": "安河桥北 (Anheqiao North)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "Named for its location north of Anhe Bridge. Anhe Bridge was a stone bridge built in the Qing Dynasty to facilitate passage for the officers and soldiers of the Plain Red Banner who guarded the Old Summer Palace. It was initially named 'Anhe Bridge,' meaning 'peaceful and tranquil,' and later evolved into 'Anheqiao.'",
        "history": "Anhe Bridge is commonly known as 'Luoguoqiao' (Hunchback Bridge). When this station was first planned, it was considered to be named 'Longbeicun Station,' because the river channel in the nearby Longbei Village resembled a dragon's back."
    },
    {
        "id": 43,
        "name": "北宫门 (Beigongmen)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "Named because it is the north gate of the Summer Palace. This gate was first built during the Qianlong era, originally named 'Beiloumen' (North Tower Gate). After being rebuilt during the Guangxu era, it was renamed 'Beigongmen' (North Palace Gate).",
        "history": "It is said that during the Qianlong era, Beigongmen was the main gate of the Garden of Clear Ripples (the predecessor of the Summer Palace). After entering Beigongmen is the Back Lake scenic area of the Summer Palace, where Suzhou Street is a commercial street built in imitation of a southern Chinese water town."
    },
    {
        "id": 44,
        "name": "西苑 (Xiyuan)",
        "isTransfer": true,
        "lines": [
            "Line 4",
            "Line 16"
        ],
        "origin": "'Yuan' refers to a place for raising poultry and beasts. Because this area is in the west of the capital and rich in water and grass, it was called 'Xiyuan' (West Garden) in the Ming Dynasty.",
        "history": "There are several theories about what 'Xiyuan' refers to: one is the street area outside the East Palace Gate of the Summer Palace; another is a general reference to the imperial gardens in the Haidian area; a third is that Emperor Kangxi of the Qing Dynasty called the first imperial garden he built, 'Changchunyuan' (Garden of Joyful Spring), 'Xiyuan.'"
    },
    {
        "id": 45,
        "name": "圆明园 (Yuanmingyuan)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "The station's name comes from Yuanmingyuan (the Old Summer Palace). Yuanmingyuan consists of three gardens: Yuanming, Changchun, and Qichun. Construction began in the 48th year of the Kangxi era (1709), and it was initially a garden bestowed by Emperor Kangxi upon his fourth son, Yinzhen (later the Yongzheng Emperor).",
        "history": "The characters 'Yuanming' were bestowed by Kangxi. Yongzheng's interpretation was: 'Yuan (perfect) and divine, the timeliness of a gentleman; Ming (bright) and universally illuminating, the wisdom of an accomplished person.' The garden was burned down by the Anglo-French allied forces in 1860 and gradually fell into ruins."
    },
    {
        "id": 46,
        "name": "北京大学东门 (Peking University East Gate)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "Named for its location outside the east gate of Peking University.",
        "history": "This place was originally the tomb of Prince Cheng of the Ming Dynasty, commonly known as 'Chenfu.' In the Qing Dynasty, Yongxing, the eleventh son of Qianlong, built a residence here. To distinguish it from the 'yin house' (tomb), 'Chenfu' was changed to 'Chengfu,' forming 'Chengfu Village.' Peking University moved to the former site of Yenching University, 'Yanyuan,' in 1952."
    },
    {
        "id": 47,
        "name": "中关村 (Zhongguancun)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "The origin is debated. The most common theory is that in the Qing Dynasty, this area was mostly cemeteries for eunuchs. As 'zhongguan' was another term for eunuchs, it was called 'Zhongguanfen' (Eunuch's Tombs) or 'Zhongguancun' (Eunuch's Village), which later became 'Zhongguancun' through a homophone.",
        "history": "Other theories include: this place was originally at a bend in a river and was called 'Zhongwancun' (Middle Bend Village), later renamed through a homophone; a customs post was set up here in the Qing Dynasty and was called 'Zhongguan' (Middle Post) because of its central location. In the 1980s, the famous 'Zhongguancun Electronics Street' formed here."
    },
    {
        "id": 48,
        "name": "海淀黄庄 (Haidian Huangzhuang)",
        "isTransfer": true,
        "lines": [
            "Line 4",
            "Line 10"
        ],
        "origin": "This place was originally an estate run by the imperial family in the Ming Dynasty, called 'Huangzhuang' (Imperial Estate). After the Xinhai Revolution, many place names with the character 'Huang' (imperial) were changed to the character 'Huang' (yellow), and 'Huangzhuang' was thus renamed. Because it is near Haidian Town, it is called 'Haidian Huangzhuang.'",
        "history": "During the Ming Dynasty, imperial estates were all over the capital region, occupying the most fertile land. In the early Jiajing era, due to a financial crisis, the imperial estates were converted into official lands, but 'Huangzhuang' was passed down as a place name."
    },
    {
        "id": 49,
        "name": "人民大学 (Renmin University)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "Named for its location to the southeast of Renmin University of China.",
        "history": "This place was formerly known as 'Shuangyushu' (Double Elm Trees). It is said to have originated from a villa built here by the powerful official Nalan Mingzhu of the Qing Dynasty. Because there were many mulberry and elm trees in the garden, it was named 'Sangyushu,' which later became 'Shuangyushu' through a homophone. The site of Renmin University was originally the tomb of the eunuch Wang Cheng'en from the late Ming Dynasty, commonly known as 'Wanggongfen' (Prince Wang's Tomb)."
    },
    {
        "id": 50,
        "name": "魏公村 (Weigongcun)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "This place name is related to the Uyghur people of the Yuan Dynasty. During the Yuan Dynasty, high-ranking Uyghur officials such as Lian Xixian and Alihaiya were posthumously enfeoffed as 'Duke of Wei' and buried here. The village that later formed was called 'Weigongcun' (Duke Wei's Village).",
        "history": "Another theory is that this place was initially a settlement of Uyghur people, so it was called 'Weiwu'ercun' (Uyghur Village), which later evolved through homophones into 'Weigucun,' 'Weiwucun,' and finally 'Weigongcun.'"
    },
    {
        "id": 51,
        "name": "国家图书馆 (National Library)",
        "isTransfer": true,
        "lines": [
            "Line 4",
            "Line 9",
            "Line 16"
        ],
        "origin": "Named for its location to the east of the National Library.",
        "history": "The bridge next to this station is the 'Baishiqiao' (White Stone Bridge), which was first built in the Yuan Dynasty. Nearby was the tomb of Prince Zheng, Jirgalang, of the Qing Dynasty, commonly known as 'Wangyefen' (Prince's Tomb). The National Library, formerly the Beijing Library, built its new building here in 1987."
    },
    {
        "id": 52,
        "name": "动物园 (Zoo)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "Named for its location to the south of the Beijing Zoo.",
        "history": "The history of the Beijing Zoo can be traced back to the 32nd year of the Guangxu era of the Qing Dynasty (1906), when it was called the 'Wanshengyuan' (Garden of Ten Thousand Animals). It is the earliest opened zoo in China with the most species of animals on display."
    },
    {
        "id": 53,
        "name": "西直门 (Xizhimen)",
        "isTransfer": true,
        "lines": [
            "Line 4",
            "Line 2",
            "Line 13"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Heyimen,' with 'yi' (righteousness) signifying the west. In the Ming Dynasty, it was renamed 'Xizhimen.'",
        "history": "There is an old saying, 'water carts pass through Xizhimen,' as it was the dedicated channel for transporting spring water from Yuquan Mountain to the imperial palace during the Ming and Qing dynasties, hence it was also called the 'Water Gate.' In 1969, the gate tower and archery tower were demolished for the construction of the subway."
    },
    {
        "id": 54,
        "name": "新街口 (Xinjiekou)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "After filling in part of the Jishuitan lake in the Ming Dynasty, a new street was built. Compared to the old street, it had the meaning of 'newly opened' and was called 'Xinkaidaojie' (Newly Opened Road Street), which later evolved into 'Xinjiekou,' meaning the intersection of the newly opened street.",
        "history": "Since the late Ming Dynasty, Xinjiekou has gradually developed into a bustling commercial center due to its proximity to Xizhimen and being the main route to the Huguosi Temple fair."
    },
    {
        "id": 55,
        "name": "平安里 (Ping'anli)",
        "isTransfer": true,
        "lines": [
            "Line 4",
            "Line 6"
        ],
        "origin": "This place name is only about 80 years old. It was originally the site of Prince Zhuang's mansion in the Qing Dynasty. After the warlord Li Chun bought the land, he demolished the old buildings and built Chinese-Western hybrid houses. He also widened the unnamed alley in front of the gate and named it 'Ping'anli' for good fortune.",
        "history": "Prince Zhuang's mansion was destroyed by fire in the 'Gengzi Incident' of 1900. It is said that Li Chun, believing rumors that gold was buried under the mansion, did not find any treasure after demolishing it."
    },
    {
        "id": 56,
        "name": "西四 (Xisi)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "It is the abbreviation for 'Xisi Pailou' (West Four Archways). In the Ming Dynasty, an archway was built on each of the four sides of this intersection. Because it was located to the west of the imperial city, it was called 'Xisi Pailou,' in contrast to 'Dongsi Pailou' (East Four Archways).",
        "history": "In the Ming Dynasty, Xisi Pailou was the execution ground for criminals. Famous generals such as Yuan Chonghuan and Yu Qian were unjustly killed here. The archways were demolished in 1955 to widen the road, but the place name has been in use ever since."
    },
    {
        "id": 57,
        "name": "灵境胡同 (Lingjing Hutong)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "In the Qing Dynasty, the western section of this hutong was called 'Lingqinggong' or 'Linqinggong' because of a 'Lingji Palace' there, which later became 'Lingjing Hutong' through a homophone. After 1949, the eastern and western sections were merged and collectively called Lingjing Hutong.",
        "history": "Lingji Palace was a Taoist temple built by order of the Yongle Emperor of the Ming Dynasty to thank two Taoist priests who had cured his illness. This station is the only one in the Beijing subway named after a 'hutong.' The present-day Lingjing Hutong has been widened and is known as the 'widest hutong in Beijing.'"
    },
    {
        "id": 58,
        "name": "西单 (Xidan)",
        "isTransfer": true,
        "lines": [
            "Line 4",
            "Line 1"
        ],
        "origin": "Derived from a paifang (memorial archway). In the Ming Dynasty, a single wooden paifang was built at this intersection. Because it was located on the west side of the imperial city, it was commonly known as 'Xidan Pailou' (West Single Archway), or 'Xidan' for short.",
        "history": "The official names of the archway were successively 'Zhanyun Fang' and 'Qingyun Fang.' In 1923, the archway was demolished for the construction of a tram line. In 2008, the Xidan Pailou was rebuilt near its original site using the original components that had been preserved."
    },
    {
        "id": 59,
        "name": "宣武门 (Xuanwumen)",
        "isTransfer": true,
        "lines": [
            "Line 4",
            "Line 2"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Shunchengmen.' In the Ming Dynasty, it was renamed 'Xuanwumen,' taking the meaning 'proclaiming military might.'",
        "history": "In the Qing Dynasty, the execution ground was located at Caishikou outside Xuanwumen. The carts and horses carrying condemned prisoners all passed through this gate, so it was commonly known as the 'Gate of Punishment' or 'Gate of Death.' During the Republic of China, the iron cannons on the gate's barbican would fire at noon to announce the time, known as the 'Xuanwu Noon Cannon.' The gate tower was demolished in 1965 for the construction of the subway."
    },
    {
        "id": 60,
        "name": "菜市口 (Caishikou)",
        "isTransfer": true,
        "lines": [
            "Line 4",
            "Line 7"
        ],
        "origin": "In the Ming Dynasty, this area was a major vegetable market in the capital, with numerous vegetable stalls and shops, hence it was called 'Caishikou' (Vegetable Market Intersection).",
        "history": "In the Qing Dynasty, it replaced Xisi as the execution ground. The 'Six Gentlemen of the Wuxu Reform' were executed here after the failure of the Hundred Days' Reform. The seat of the supervising executioner was often set up at the entrance of the old-brand pharmacy 'Xihe Nian Tang.'"
    },
    {
        "id": 61,
        "name": "陶然亭 (Taoranting)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "The station's name comes from the Taoran Pavilion. In the 34th year of the Kangxi era of the Qing Dynasty (1695), Jiang Zao, a bureau director of the Ministry of Works, built a pavilion (actually a house) here. He named it 'Taoran Pavilion,' taking inspiration from Bai Juyi's poem, 'Let's get drunk together and be happy.'",
        "history": "Taoran Pavilion was built within the Cibei'an, an ancient temple from the Yuan Dynasty. Since the Qing Dynasty, this place has been a gathering and sightseeing spot for scholars and writers. After 1985, more than ten famous pavilions from all over the country were replicated in the park, making it a park characterized by pavilion culture."
    },
    {
        "id": 62,
        "name": "北京南站 (Beijing South Railway Station)",
        "isTransfer": true,
        "lines": [
            "Line 4",
            "Line 14"
        ],
        "origin": "Named after the Beijing South Railway Station. The history of Beijing South Railway Station can be traced back to the 'Majiabao Station' during the Guangxu era of the late Qing Dynasty, which was the earliest railway station in Beijing. After several changes, it was named Beijing South Railway Station in 1988 and resumed operation after renovation in 2008.",
        "history": "This place was originally the ancient village of Pengzhuang. In 1900, Majiabao Station was burned down by the Boxer Rebellion. When Empress Dowager Cixi 'returned to the palace' from Xi'an, she got off the train at Majiabao Railway Station."
    },
    {
        "id": 63,
        "name": "马家堡 (Majiabao)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "In the late Ming and early Qing dynasties, the Hui Muslim Ma brothers opened a restaurant here, which prospered. It was known as 'Majiapu' (Ma Family Shop). Later, a settlement formed, and through a homophone, it became 'Majiabao.'",
        "history": "In 1897, the terminal of the Luhan Railway built by the Qing government was set up at Majiabao, which was once the earliest main railway station in Beijing. Because Empress Dowager Cixi feared that the railway entering the city would disrupt the 'feng shui,' the railway was built up to this point and was not allowed to go further."
    },
    {
        "id": 64,
        "name": "角门西 (Jiaomen West)",
        "isTransfer": true,
        "lines": [
            "Line 4",
            "Line 10"
        ],
        "origin": "This place name originates from a gate of the Qing Dynasty imperial garden 'Nanhaizi' (South Park). Nanyuan once had thirteen 'jiaomen' (side gates). This place was one of them, the 'Majiabao Jiaomen.' Its old site no longer exists, leaving only 'Jiaomen' as a place name. This station is located to the west of Jiaomen.",
        "history": "In the Qing Dynasty, the 'jiaomen' was a convenient gate specially set up for the 'haihu' (people who worked in Nanyuan) and miscellaneous servants to enter and exit. It had only a small gate and a guardhouse."
    },
    {
        "id": 65,
        "name": "新宫 (Xingong)",
        "isTransfer": true,
        "lines": [
            "Line 4",
            "Line 19"
        ],
        "origin": "'Xingong' is the common name for 'Xinyamen Xinggong' (New Yamen Temporary Palace), one of the four temporary palaces in Nanyuan of the Qing Dynasty. This place was once the residence of the superintendent of Nanhaizi in the Ming Dynasty and was converted into a temporary palace in the early Qing Dynasty.",
        "history": "In 1900, the 'Eight-Nation Alliance' invaded Nanyuan, and the Xinyamen Temporary Palace was damaged. During the Republic of China, the building was further damaged by warlords. Later, a village formed, called 'Xingong Village.'"
    },
    {
        "id": 66,
        "name": "公益西桥 (Gongyi Xiqiao)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "The station's name comes from the nearby interchange 'Gongyi West Bridge.' The bridge's name comes from 'Gongyizhuang.' Gongyizhuang was originally the private estate of an official with the surname Gong in the late Qing Dynasty, commonly known as 'Gongjizhuang,' which later became 'Gongyizhuang' through a homophone.",
        "history": "In 2000, during the construction of the South Fourth Ring Road, an interchange was built at the intersection with Majiabao West Road. It was named 'Gongyi Bridge' because it was near Gongyizhuang, and the bridge to its west is 'Gongyi West Bridge.'"
    },
    {
        "id": 67,
        "name": "西红门 (Xihongmen)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "This place was the west gate of the Ming Dynasty imperial garden 'Nanhaizi.' The gate was red, hence the name 'Xihongmen' (West Red Gate). A village formed in the Qing Dynasty and adopted this name.",
        "history": "Xihongmen was historically famous for producing 'Xinlimei' radishes. It is said that after tasting them, Empress Dowager Cixi praised them greatly and listed them as tribute. The vegetable farmers transporting the radishes could have the city gates opened at any time, hence the saying, 'the radishes of Xihongmen call open the city gates.'"
    },
    {
        "id": 68,
        "name": "高米店北 (Gaomidian North)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "In the early Ming Dynasty, the Qinghe River flowed through here, so it was named 'Qinghedian.' In the early Qing Dynasty, due to floods, the court set up a point here to distribute relief grain, and it was renamed 'Gaomidian.' Later, the settlement expanded and was divided into front and back villages; this was 'Qian Gaomidian.' This station is located to its north.",
        "history": "'Gaomi' is said to be the common name for sorghum rice. Another theory is that this place was the granary of the Yuan Dynasty imperial garden 'Xiamfeifangbo,' and was called 'Gaomidian' (High Rice Hall) because 'planting in lowlands, storing in highlands,' which later became 'Gaomidian' through a homophone."
    },
    {
        "id": 69,
        "name": "高米店南 (Gaomidian South)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "Named for its location to the south of Gaomidian Village, in contrast to Gaomidian North Station.",
        "history": "This place was formerly 'Hou Gaomidian.' By the Republic of China, it was already a large village with an economy based on agriculture, cultivating wheat, corn, peanuts, vegetables, etc."
    },
    {
        "id": 70,
        "name": "枣园 (Zaoyuan)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "This place was originally a sandy ridge. The villagers planted many jujube trees to fix the sand and prevent wind, forming a jujube forest in the Ming and Qing dynasties, hence the name.",
        "history": "The 'Hongcun Dazao' (jujubes) produced here have been royal tribute since the Ming Dynasty. It is said that after Empress Dowager Cixi tasted them while passing through, she praised them endlessly and gave them to foreign envoys and court officials, and the name 'Gongzao' (tribute jujubes) became famous in the capital."
    },
    {
        "id": 71,
        "name": "清源路 (Qingyuanlu)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "Named for its location on 'Qingyuan Road.' Qingyuan Road was named in 1982, with the meaning 'clear spring water flows long, and one thinks of the source when drinking water,' because the first waterworks of Daxing County was located by the road.",
        "history": "The western section of Qingyuan Road was formerly known as 'Huang'e Road,' which was the highway from Huangcun to Efang. It is said that during the Kangxi era, the Yongding River nearly breached its banks. A large goose flew over and sang loudly, and the floodwaters receded. Kangxi named the place 'Efang' (Goose House)."
    },
    {
        "id": 72,
        "name": "黄村西大街 (Huangcun West Street)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "Named for its location on the west street of Huangcun Town.",
        "history": "The name 'Huangcun' began in the Yuan Dynasty and is a homophone for 'Huangcun' (Desolate Village). It is said that when Kublai Khan, the founder of the Yuan Dynasty, visited here, he found the name 'Desolate Village' inelegant and bestowed the name 'Huangcun' (Imperial Village), which was later passed down by the common people as 'Huangcun.' This place was an important post station for southern merchants entering the capital in ancient times and has long been known as the 'first post station of the capital.'"
    },
    {
        "id": 73,
        "name": "黄村火车站 (Huangcun Railway Station)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "Named for its proximity to the Huangcun Railway Station. The railway station was first built in the 19th year of the Guangxu era of the Qing Dynasty (1893) and is one of the older railway stations in Beijing's history.",
        "history": "In the 26th year of the Guangxu era (1900), the Boxer Rebellion arose. The rebels regarded the railway as a 'foreign gadget,' and the Huangcun Railway Station was also burned down during this period. It was later repaired in 1902."
    },
    {
        "id": 74,
        "name": "义和庄 (Yihezhuang)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "It is said that this place name is related to the 'Boxer Rebellion' of the late Qing Dynasty. At that time, the villagers of six nearby villages united to set up altars and practice martial arts in response to the Boxer Rebellion, and they merged the six villages, naming it 'Yihezhuang.'",
        "history": "The characters 'Yihe' come from the 'Zuo Zhuan': 'Profit is the harmony of righteousness,' meaning the sum of morality. The village once cast a large bell to record the merger."
    },
    {
        "id": 75,
        "name": "生物医药基地 (Biomedical Base)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "Named for its location north of the Daxing Biomedical Industry Base of Zhongguancun Science Park.",
        "history": "This place was originally named 'Hanyuanzi.' In the Ming Dynasty, this place was the Han family's vegetable garden of 'Jibaihu Zhuang.' A village formed in the early Qing Dynasty, hence the name. 'Baihu' was a hereditary military position in the Yuan and Ming dynasties, the commander of a hundred men."
    },
    {
        "id": 76,
        "name": "天宫院 (Tiangongyuan)",
        "isTransfer": false,
        "lines": [
            "Line 4"
        ],
        "origin": "This place became a village in the Jin Dynasty and was originally named 'Shijiazhuang.' It is said that when Emperor Zhangzong of Jin was hunting and dining here, to avoid the inauspicious character 'Shi' (which sounds like 'feces'), a quick-witted minister in his entourage called the place 'Tiangongyuan.' Emperor Zhangzong believed it and bestowed the name with his imperial brush, and it has been used ever since.",
        "history": "Legend has it that the minister's reason was that there was a temple in the village dedicated to celestial gods. The emperor, as the Son of Heaven, naturally dined in an extraordinary place, hence it was called 'Tiangongyuan' (Palace of Heaven Courtyard)."
    },
    {
        "id": 77,
        "name": "天通苑北 (Tiantongyuan North)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "This place was formerly known as 'Dongsanqi.' In the Ming Dynasty, to defend against the north, garrisons were stationed in the capital region, and 'qi' (banner) was a grassroots unit. This place was the garrison of the three eastern banner camps, hence the name 'Dongsanqi' (East Three Banners).",
        "history": "In the late 1990s, a large-scale affordable housing project 'Tiantongyuan' was built here. This station is located at its northernmost end, hence the name. The Tiantongyuan community is known as the 'largest community in Asia.'"
    },
    {
        "id": 78,
        "name": "天通苑 (Tiantongyuan)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "This place was formerly known as 'Taipingzhuang.' It is said that when Emperor Kangxi passed through here on his way to Xiaotangshan, he gave an unnamed small village the name 'Taipingzhuang,' signifying 'peace under heaven.' In 1999, a large residential complex was developed here. The developer, inspired by their company name 'Shuntiantong,' named it 'Tiantongyuan.'",
        "history": "The name 'Tiantongyuan' itself has no historical origin; it was created by the developer. However, its location, 'Taipingzhuang,' has a history of several hundred years."
    },
    {
        "id": 79,
        "name": "天通苑南 (Tiantongyuan South)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "Named for its location to the south of the Tiantongyuan residential area.",
        "history": "This station is adjacent to 'Zhongtancun.' In the Yuan Dynasty, the village was called 'Zhongtanying' and was a garrison on the north bank of the Xiaoqing River outside Andingmen. Because the old site was a sandy beach, it was named as such. Later, the village site moved south, but the village name evolved from 'Zhongtanying.'"
    },
    {
        "id": 80,
        "name": "立水桥 (Lishuiqiao)",
        "isTransfer": true,
        "lines": [
            "Line 5",
            "Line 13"
        ],
        "origin": "Named after the ancient 'Lishui Bridge' that once crossed the Qinghe River here. The bridge was first built in the Ming Dynasty and was initially a wooden bridge, later replaced by a stone bridge. It was named for its sturdy piers standing in the water.",
        "history": "Emperor Kangxi of the Qing Dynasty often went to the Xiaotangshan hot spring palace, and Lishui Bridge was a mandatory stop. To facilitate the passage of the emperor's procession, the small stone bridge was once rebuilt into a wide flat stone bridge."
    },
    {
        "id": 81,
        "name": "立水桥南 (Lishuiqiao South)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "Named for its location to the south of Lishuiqiao, it is a directional name.",
        "history": "This place was historically 'Lishuiqiao Village.' Due to its proximity to the Qinghe River and abundant water resources, it was once a famous rice-producing area, and the rice produced was commonly known as 'Qingshui Rice.' Today, the ancient village and rice paddies have all disappeared."
    },
    {
        "id": 82,
        "name": "北苑路北 (Beiyuanlu North)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "Named for its location on the northern section of Beiyuan Road.",
        "history": "This place was formerly known as 'Dayangfang.' From the Yuan Dynasty onwards, sheep from outside the Great Wall were often driven to the area outside Anzhenmen for trade. This place gradually became a temporary holding and processing area for sheep, with many 'yangfang' (sheep houses) forming. Later, it evolved into 'Yangfang,' and after a settlement formed, it was called 'Dayangfang.'"
    },
    {
        "id": 83,
        "name": "大屯路东 (Dajunlu East)",
        "isTransfer": true,
        "lines": [
            "Line 5",
            "Line 15"
        ],
        "origin": "Regarding the name 'Datun,' one theory is that during the Zhengtong era of the Ming Dynasty, this place was where imperial grain was stored, called 'Dadun,' which later became 'Datun.' Another theory suggests it was a grain storage place as early as the Southern Song Dynasty, but this is doubtful. This station is located on the eastern section of Datun Road.",
        "history": "To defend against the northern Mongol forces, the Ming Dynasty stationed a large number of troops in northern Beijing and built many granaries nearby. The 'Huangliangdun' (Imperial Grain Hoard) here was one of them."
    },
    {
        "id": 84,
        "name": "惠新西街北口 (Huixin Xijie Beikou)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "Named for its location at the north end of Huixin West Street.",
        "history": "This place was originally named 'Ganyangshu' (Dry Poplar Trees). During the Guangxu era of the Qing Dynasty, more than a dozen large poplar trees by the road withered and died, but their trunks remained standing, hence the name. Later, a village formed called 'Ganyangshu Village.' In the 1980s, the village was demolished for the construction of the Asian Games Village."
    },
    {
        "id": 85,
        "name": "惠新西街南口 (Huixin Xijie Nankou)",
        "isTransfer": true,
        "lines": [
            "Line 5",
            "Line 10"
        ],
        "origin": "Named for its location at the south end of Huixin West Street. The characters 'Huixin' come from the nearby ancient Huizhong Temple, using a homophone and adding the character 'xin' (new) to name the 'Huixinli' residential area. This street was named because it is on the west side of the residential area.",
        "history": "Huizhong Temple was built to commemorate the Tang Dynasty national preceptor, Zen Master Huizhong. It was dilapidated by the Republic of China and gradually disappeared. This station was initially named 'Beitucheng East Road Station.'"
    },
    {
        "id": 86,
        "name": "和平西桥 (Heping Xiqiao)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "Named for its location to the south of Heping West Bridge. In 1993, when the North Third Ring Road was built, an interchange was constructed here. The western section of the bridge was named 'Heping West Bridge' because Heping West Street runs underneath it.",
        "history": "The 'Hepingli' area was named after the 'Asia and Pacific Rim Peace Conference' held in Beijing in 1952. To express the Chinese people's love for peace, this newly built residential area was named 'Hepingli.'"
    },
    {
        "id": 87,
        "name": "和平里北街 (Hepingli Beijie)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "Named for its location on the northern street of the Hepingli area.",
        "history": "In 1952, to commemorate the 'Asia and Pacific Rim Peace Conference' held in Beijing, the newly established street office in this area was named 'Hepingli Street Office.' Subsequently, the surrounding areas and streets were all named after it."
    },
    {
        "id": 88,
        "name": "雍和宫 (Yonghegong Lama Temple)",
        "isTransfer": true,
        "lines": [
            "Line 5",
            "Line 2"
        ],
        "origin": "Named after the Yonghegong (Lama Temple). This place was originally the residence of eunuchs in the Ming Dynasty. In the Qing Dynasty, it became the residence of Yinzhen, the fourth son of Emperor Kangxi (later the Yongzheng Emperor), and was called 'Prince Yong's Mansion.' After Yongzheng ascended the throne, it was converted into an imperial palace and called 'Yonghegong.'",
        "history": "In the ninth year of the Qianlong era (1744), Yonghegong was officially converted into a Tibetan Buddhist monastery, becoming one of the most famous monasteries in Beijing. Its Tibetan name is 'Gadan Jingcha Ling.'"
    },
    {
        "id": 89,
        "name": "北新桥 (Beixinqiao)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "During the Xuantong era of the Qing Dynasty, the Yuan Dynasty's 'Xingqiao' (Prosperity Bridge) in this area was renamed 'Beixinqiao' (North New Bridge).",
        "history": "According to folk legend, when Beijing was being built in the Ming Dynasty, Yao Guangxiao locked an old dragon in a well and built a bridge over it to suppress it. He told the dragon, 'I will let you out when the bridge gets old,' but named the bridge 'Beixinqiao,' making it forever 'new,' so the dragon could never get out."
    },
    {
        "id": 90,
        "name": "张自忠路 (Zhangzizhonglu)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "Named in memory of the anti-Japanese general Zhang Zizhong. In 1947, the Beiping municipal government renamed 'Tieshizi Hutong' (Iron Lion Hutong) to 'Zhangzizhong Road.'",
        "history": "Zhang Zizhong was the commander-in-chief of the 33rd Group Army of the National Revolutionary Army during the War of Resistance. He died heroically in the Battle of Zaoyang-Yichang in Hubei in 1940. This road holds an important place in modern Chinese history. Sun Yat-sen passed away at his temporary headquarters on this road, and the famous 'March 18 Massacre' also occurred here."
    },
    {
        "id": 91,
        "name": "东四 (Dongsi)",
        "isTransfer": true,
        "lines": [
            "Line 5",
            "Line 6"
        ],
        "origin": "It is the abbreviation for 'Dongsi Pailou' (East Four Archways). In the Ming Dynasty, an archway was built on each of the four sides of this intersection. Because it was located to the east of the imperial city, it was called 'Dongsi Pailou,' in contrast to 'Xisi Pailou' (West Four Archways).",
        "history": "In the Yuan Dynasty, this area was already a bustling commercial district. The four archways were demolished in 1954 to widen the road, but 'Dongsi' has been in use as a place name ever since."
    },
    {
        "id": 92,
        "name": "灯市口 (Dengshikou)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "During the Yongle era of the Ming Dynasty, from the eighth to the eighteenth day of the first lunar month each year, a grand lantern market was held here. Shops and restaurants would hang colorful lanterns, creating a dazzling display. 'Dengshikou' (Lantern Market Intersection) was named for this.",
        "history": "During the Yongzheng era of the Qing Dynasty, the lantern market was moved to the area outside Qianmen, and this place gradually became deserted, but the place name was preserved."
    },
    {
        "id": 93,
        "name": "东单 (Dongdan)",
        "isTransfer": true,
        "lines": [
            "Line 5",
            "Line 1"
        ],
        "origin": "Derived from a paifang (memorial archway). In the Ming Dynasty, a single wooden paifang was built at this intersection. Because it was located on the east side of the imperial city, it was commonly known as 'Dongdan Pailou' (East Single Archway), or 'Dongdan' for short.",
        "history": "The official name of the archway was 'Jiuri Fang.' It was burned down by the Eight-Nation Alliance in 1900, rebuilt in 1916, and demolished again in 1926. Dongdan North Street is known as the 'Silver Street,' corresponding to Wangfujing's 'Gold Street.'"
    },
    {
        "id": 94,
        "name": "崇文门 (Chongwenmen)",
        "isTransfer": true,
        "lines": [
            "Line 5",
            "Line 2"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Wenmingmen.' In the Ming Dynasty, it was renamed 'Chongwenmen,' taking the allusion 'advocating for literary virtue' from the 'Zuo Zhuan,' forming a 'left civil, right military' arrangement with Xuanwumen.",
        "history": "This gate was the location of the tax office during the Ming and Qing dynasties, specifically for collecting taxes on goods, hence it was called the 'Tax Gate.' It was also the dedicated channel for transporting wine, so it was also called the 'Wine Gate.' Old Beijingers often called it 'Hademen.' The gate tower was demolished in 1950."
    },
    {
        "id": 95,
        "name": "磁器口 (Ciqikou)",
        "isTransfer": true,
        "lines": [
            "Line 5",
            "Line 7"
        ],
        "origin": "During the Qianlong era of the Qing Dynasty, many merchants from Jingdezhen, Jiangxi, opened porcelain shops at 'Suanshikou,' gradually forming a 'porcelain street,' commonly known as 'Ciqikou.' Because 'ci' (porcelain) and 'ci' (magnetic) are homophones, it was officially named 'Ciqikou' after 1949.",
        "history": "In the Yuan and Ming dynasties, this place was known as 'Suanshikou' (Garlic Market Intersection) due to the large number of merchants dealing in garlic. The saying 'no magnets at Ciqikou' refers to the fact that magnets were never sold here."
    },
    {
        "id": 96,
        "name": "天坛东门 (Temple of Heaven East Gate)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "Named for its location outside the east gate of the Temple of Heaven Park.",
        "history": "The Temple of Heaven was the place where the emperors of the Ming and Qing dynasties worshipped heaven and prayed for good harvests. The park's east gate was built in 1976 and is a three-bay archway-style structure."
    },
    {
        "id": 97,
        "name": "蒲黄榆 (Puhuangyu)",
        "isTransfer": true,
        "lines": [
            "Line 5",
            "Line 14"
        ],
        "origin": "This place name is only about 50 years old. In 1967, a north-south road was built here. Because it passed through three villages, Puzhuang, Huangtukeng, and Yushucun, the first character of each was taken to name it 'Puhuangyu Road.' Later, the surrounding area also became known as 'Puhuangyu.'",
        "history": "'Puzhuang' was named after the Pu family settled there; 'Huangtukeng' was named after a large pit left by a kiln; 'Yushucun' was named after several old elm trees to the west of the village."
    },
    {
        "id": 98,
        "name": "刘家窑 (Liujiayao)",
        "isTransfer": false,
        "lines": [
            "Line 5"
        ],
        "origin": "The origin is debated. One theory is that when Beijing was being built in the Ming Dynasty, a kiln owner with the surname Liu set up a kiln here to fire bricks and tiles. A village later formed and was named after the kiln. Another theory is that in the Guangxu era of the Qing Dynasty, a eunuch with the surname Liu opened a kiln here to fire clay pots, hence the name.",
        "history": "During the Ming and Qing dynasties, several kilns were opened south of the capital to provide bricks and tiles for the construction of the city. Many were named after the surname of the kiln owner."
    },
    {
        "id": 99,
        "name": "宋家庄 (Songjiazhuang)",
        "isTransfer": true,
        "lines": [
            "Line 5",
            "Line 10",
            "Yizhuang Line"
        ],
        "origin": "In the Qing Dynasty, a farmer with the surname Song opened a vegetable garden here, famous for growing high-quality chives. People called this place 'Songjia Caiyuanzi' (Song Family's Vegetable Garden), and later a village formed called 'Songjiazhuang.'",
        "history": "Beijingers have a tradition of eating chive-filled dumplings during the New Year, symbolizing 'everlasting' (a homophone for chives). The Song family's chives were of good quality and highly favored, so 'Songjiazhuang' also gained some fame."
    },
    {
        "id": 100,
        "name": "金安桥 (Jin'anqiao)",
        "isTransfer": true,
        "lines": [
            "Line 6",
            "Line S1"
        ],
        "origin": "Named by taking one character each from 'Jindingjie' and 'Beixin'an,' as it is located between them.",
        "history": "Jindingjie is named after the nearby Jinding Mountain; Beixin'an originates from the Yuan Dynasty and was named to pray for auspiciousness. The bridge was first built in 1970 and was once called the Beixin'an Interchange."
    },
    {
        "id": 101,
        "name": "苹果园 (Pingguoyuan)",
        "isTransfer": true,
        "lines": [
            "Line 6",
            "Line 1",
            "Line S1"
        ],
        "origin": "This place was first called 'Apple Village' starting in the Ming Dynasty. At that time, 'fruit households' who migrated from Shanxi to western Beijing were responsible for growing fruit trees for the royal family, and this was one of their villages. In the Republic of China period, it was called 'Pingguoyuan Village,' and the subway station was named after it during construction.",
        "history": "After the fall of the Ming Dynasty, the apple trees were all cut down, and this place became a training ground for the Qing Eight Banners soldiers. In the 1950s, Shougang Steel built a dormitory area here."
    },
    {
        "id": 102,
        "name": "杨庄 (Yangzhuang)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "The village name originates from the Yuan dynasty official Yang Duo'erzhi. After he was wrongfully executed and later exonerated, his grandson buried him here in the 15th year of the Zhizheng era (1355). Later, tomb keepers settled here, forming a settlement called 'Yangjiazhuang' (Yang Family Village), which was later changed to 'Yangzhuang'.",
        "history": "This mystery was not solved until 2005 when Yang Duo'erzhi's epitaph was unearthed here. Previously, people were puzzled because there were no old households with the surname Yang in the village."
    },
    {
        "id": 103,
        "name": "西黄村 (Xihuangcun)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "This place was called 'Huangcun' (Yellow Village) before the Jin dynasty and has a history of over 800 years. To distinguish it from other 'Huangcun's, it was named 'Xihuangcun' (West Yellow Village).",
        "history": "The Baoming Temple near the village, commonly known as 'Huanggu Si' (Imperial Aunt Temple), was built in the early Tianshun era of the Ming Dynasty. Legend has it that its founding master, Lü Niu, saved Emperor Yingzong of Ming and was enfeoffed as an 'Imperial Aunt' by the emperor, who then ordered the construction of this temple."
    },
    {
        "id": 104,
        "name": "廖公庄 (Liaogongzhuang)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "According to legend, a eunuch with the surname Liao (laogong) from the Ming Dynasty retired and was buried here. Later, tomb keepers settled here, forming a settlement in the early Qing Dynasty called 'Liaogongzhuang'.",
        "history": "This Eunuch Liao was from the same hometown as Empress Dowager Li, the mother of the Wanli Emperor, and was deeply trusted by her. When he retired, he was rewarded with several thousand taels of silver and purchased property in western Beijing."
    },
    {
        "id": 105,
        "name": "田村 (Tiancun)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "This settlement already existed in the Yuan Dynasty. The name 'Tiancun' was recorded in the Ming Dynasty's 'Miscellaneous Records of Wanping County.'",
        "history": "Historically, Tiancun was an important post station on the ancient coal road in western Beijing. Coal from Mentougou in the Western Hills was mostly transported by camel through here to the capital. During the Republic of China, it was still the first prosperous place west of Fuchengmen."
    },
    {
        "id": 106,
        "name": "海淀五路居 (Haidian Wuluju)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "There are two origins: one says that five small roads once intersected here, and there was a restaurant at the intersection called 'Wuluju' (Five Roads Residence); another says there was a teahouse run by five sworn brothers named 'Wuluju' (Five Fortunes Gather), which was later abbreviated to 'Wuluju'.",
        "history": "When Zhan Tianyou built the Beijing-Mentougou Railway in the late Qing Dynasty, he set up a 'Wuluju Station' here, which was later shortened to 'Wulu Station'."
    },
    {
        "id": 107,
        "name": "慈寿寺 (Cishou Temple)",
        "isTransfer": true,
        "lines": [
            "Line 6",
            "Line 10"
        ],
        "origin": "The station is named after the nearby ancient Cishou Temple. The temple was built in the fourth year of the Wanli era of the Ming Dynasty (1576) under the auspices of Empress Dowager Cisheng, the birth mother of the Wanli Emperor, with the meaning of 'Cisheng celebrating longevity.'",
        "history": "The temple was destroyed by fire during the Guangxu era of the Qing Dynasty, leaving only the 'Yong'an Wanshou Pagoda,' which is today's Linglong Pagoda in Linglong Park, a representative work of existing Ming pagodas in Beijing."
    },
    {
        "id": 108,
        "name": "花园桥 (Huayuanqiao)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "Named after the nearby 'Huayuan Village' (Garden Village). According to research, this place was once a villa garden built by the famous Yuan dynasty official Lian Xixian, commonly known as 'Dahuayuan' (Great Garden) or 'Xihuayuan' (West Garden). Later, a village formed and was named 'Huayuan Village'.",
        "history": "In 1994, when the West Third Ring Road was built, a large interchange was constructed here and named 'Huayuanqiao' (Garden Bridge) due to its proximity to Huayuan Village."
    },
    {
        "id": 109,
        "name": "白石桥南 (Baishiqiao South)",
        "isTransfer": true,
        "lines": [
            "Line 6",
            "Line 9"
        ],
        "origin": "Named for its location to the south of Baishiqiao (White Stone Bridge).",
        "history": "This place was formerly known as 'Sidaokou' (Fourth Crossing). One theory is that it was the intersection of four ancient roads; another is that it was the fourth crossing from east to west of the late Qing Dynasty Beijing-Mentougou Railway. The latter theory is more widely circulated."
    },
    {
        "id": 110,
        "name": "车公庄西 (Chegongzhuang West)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "Named for its location to the west of Chegongzhuang Station.",
        "history": "The historical place name here is 'Putaoyuan' (Grapeyard). After 1901, French monks opened a vineyard here to provide wine for church ceremonies. The ruins of the 'Santa Si' (Three Pagodas Temple) are also nearby."
    },
    {
        "id": 111,
        "name": "车公庄 (Chegongzhuang)",
        "isTransfer": true,
        "lines": [
            "Line 6",
            "Line 2"
        ],
        "origin": "The origin is debated. One theory is that this was a necessary route for horse-drawn carts transporting goods, leaving deep wheel ruts. The village by the road was called 'Cheguluzhuang' (Cart Wheel Village), which later became 'Chegongzhuang' through a homophone. Another theory is that a medicinal herb called 'chegulucai' (plantain) grew here, and the village was named after it.",
        "history": "The location of this station is Guanyuan Bridge, named after the 'Guanyuan' (Official Garden) to its east. Guanyuan was originally named Guayuan (Melon Garden) and was related to the Ming Dynasty Taoist temple 'Chaotiangong.'"
    },
    {
        "id": 112,
        "name": "平安里 (Ping'anli)",
        "isTransfer": true,
        "lines": [
            "Line 6",
            "Line 4"
        ],
        "origin": "This place name is only about 80 years old. It was originally the site of Prince Zhuang's mansion in the Qing Dynasty. After the warlord Li Chun bought the land, he demolished the old buildings and built Chinese-Western hybrid houses. He also widened the unnamed alley in front of the gate and named it 'Ping'anli' for good fortune.",
        "history": "Prince Zhuang's mansion was destroyed by fire in the 'Gengzi Incident' of 1900. It is said that Li Chun, believing rumors that gold was buried under the mansion, did not find any treasure after demolishing it."
    },
    {
        "id": 113,
        "name": "北海北 (Beihai North)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "Named for its location outside the north gate of Beihai Park.",
        "history": "Beihai, along with Zhonghai and Nanhai, is collectively known as the 'Three Seas.' They were built according to the 'one pond, three mountains' model from the ancient myth of the three immortal mountains 'Penglai, Yingzhou, and Fangzhang' in the East China Sea. Beihai Park was opened to the public in 1925."
    },
    {
        "id": 114,
        "name": "南锣鼓巷 (Nanluoguxiang)",
        "isTransfer": true,
        "lines": [
            "Line 6",
            "Line 8"
        ],
        "origin": "This street runs north-south, with eight hutongs neatly arranged on both the east and west sides, resembling a centipede, and was once called 'Wugongxiang' (Centipede Alley). It was also called 'Luoguo'erxiang' (Hunchback Alley) because the terrain is high in the middle and low in the north and south, like a hunchbacked person. In the Qing Dynasty's 'Complete Map of the Capital,' it was mistakenly recorded as 'Luoguxiang' and divided into north and south sections.",
        "history": "Nanluoguxiang is an ancient street area that has existed since the Yuan Dadu period and has a history of over 700 years. It is one of the most completely preserved traditional checkerboard-style residential areas in Beijing."
    },
    {
        "id": 115,
        "name": "东四 (Dongsi)",
        "isTransfer": true,
        "lines": [
            "Line 6",
            "Line 5"
        ],
        "origin": "It is the abbreviation for 'Dongsi Pailou' (East Four Archways). In the Ming Dynasty, an archway was built on each of the four sides of this intersection. Because it was located to the east of the imperial city, it was called 'Dongsi Pailou,' in contrast to 'Xisi Pailou' (West Four Archways).",
        "history": "In the Yuan Dynasty, this area was already a bustling commercial district. The four archways were demolished in 1954 to widen the road, but 'Dongsi' has been in use as a place name ever since."
    },
    {
        "id": 116,
        "name": "朝阳门 (Chaoyangmen)",
        "isTransfer": true,
        "lines": [
            "Line 6",
            "Line 2"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Qihuamen.' In the Ming Dynasty, it was renamed 'Chaoyangmen,' taking the meaning 'welcoming guests and the rising sun,' and was the eastern gate of the capital.",
        "history": "This gate was the channel for grain transport into the capital and was known as the 'Grain Gate.' An ear of grain was once carved inside the gate's arch. In 1900, when the Eight-Nation Alliance attacked Beijing, Chaoyangmen was the first to be breached. The gate tower was demolished in 1956."
    },
    {
        "id": 117,
        "name": "东大桥 (Dongdaqiao)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "Named after a stone bridge that once crossed a drainage ditch here, located to the east of Chaoyangmen, and commonly known as 'Dongdaqiao' (East Great Bridge).",
        "history": "In the Ming Dynasty, it was a wooden bridge, which was changed to a stone bridge in the late Qing Dynasty. It was a necessary route for leaving the capital to the east. In the late 1950s, with the construction of the Workers' Stadium, the foundation of the ancient bridge was buried under the road and disappeared completely."
    },
    {
        "id": 118,
        "name": "呼家楼 (Hujialou)",
        "isTransfer": true,
        "lines": [
            "Line 6",
            "Line 10"
        ],
        "origin": "This place was first called 'Huangufen' (Imperial Aunt's Tomb). In the late Qing and early Republic periods, a family with the surname Hu (or Hu) built a two-story building here to run an inn and grocery store. Because the small building was very prominent at the entrance of the village, it was called 'Hujialou' (Hu Family's Building), and the village name changed accordingly.",
        "history": "Regarding the 'lou' (building) in 'Hujialou,' there is also a theory that it was not a real building but a large house built on a high slope that looked like a building from a distance."
    },
    {
        "id": 119,
        "name": "金台路 (Jintailu)",
        "isTransfer": true,
        "lines": [
            "Line 6",
            "Line 14"
        ],
        "origin": "The road name comes from one of the 'Eight Great Sights of Yanjing,' 'Jintai Xizhao' (Sunset Glow over the Golden Terrace). 'Jintai' is derived from the 'Golden Terrace' built by King Zhao of Yan during the Warring States period to recruit talented people.",
        "history": "The specific location of 'Jintai Xizhao' has always been debated. The Qianlong Emperor once wrote a poem and erected a stele here based on historical records. This stone stele was unearthed in 2002."
    },
    {
        "id": 120,
        "name": "十里堡 (Shilipu)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "Named for its distance of ten li from Chaoyangmen. During the Yongzheng era of the Qing Dynasty, to facilitate land transport of grain, a stone-paved road was built outside Chaoyangmen, and some villages formed along the way. This place was named for its mileage.",
        "history": "In the early years, this was the first major post station to the northeast. People entering the capital would often rest here before entering the city."
    },
    {
        "id": 121,
        "name": "青年路 (Qingnianlu)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "This road was built in 1959. At that time, the Chaoyang District Youth League Committee organized a large number of league members and youths to participate in voluntary labor. To commend the youths' labor achievements, it was named 'Qingnianlu' (Youth Road).",
        "history": "This place name has a distinct mark of the times. Historically, this was farmland and hills more than ten li outside Chaoyangmen."
    },
    {
        "id": 122,
        "name": "褡裢坡 (Dalianpo)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "The terrain here is high in the middle and low on both sides. The houses were mostly built on the high slope, and the resulting settlement resembled a 'dalian,' an old-fashioned cloth bag carried over the shoulder, hence the name.",
        "history": "Naming it 'dalian' carries the auspicious meaning of hoping for wealth to roll in. The earliest villagers here are said to be immigrants from Shanxi in the Ming Dynasty."
    },
    {
        "id": 123,
        "name": "黄渠 (Huangqu)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "During the Wanli era of the Ming Dynasty, disaster victims with the surname Huang from Shandong fled to this area and settled by a water channel. Later, a village formed and was named 'Huangjiaqu' (Huang Family's Channel) after the surname and the channel, which was later shortened to 'Huangqu'.",
        "history": "Due to the dense network of ditches, this area was historically a rich producer of rice and was once known as the 'rice country of eastern Beijing.'"
    },
    {
        "id": 124,
        "name": "常营 (Changying)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "In the early Ming Dynasty, the general Chang Yuchun stationed his troops and set up camp here. A Hui Muslim army under his command was stationed here for a long time, and the resulting village was mostly composed of Chang's descendants, so it was called 'Changjiayingzi' (Chang Family's Camp), later shortened to 'Changying'.",
        "history": "Changying is one of the famous Hui residential areas in Beijing. The mosque in the village was first built during the Zhengde era of the Ming Dynasty and is one of the largest mosques in the suburbs of Beijing."
    },
    {
        "id": 125,
        "name": "草房 (Caofang)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "In the Ming Dynasty, this was a place for storing fodder for the Tongzhou imperial horse farm, commonly known as 'Caofang' (Grass House). After the fodder yard was abandoned, a village formed and adopted this name.",
        "history": "To the north of this place was the tomb of Princess Heshuo Kechun of the Qing Dynasty, commonly known as 'Caofang Gongzhufen' (Caofang Princess's Tomb). This princess was the only one in the Qing Dynasty to marry a Han Chinese (Wu Yingxiong, son of Wu Sangui)."
    },
    {
        "id": 126,
        "name": "物资学院路 (Wuzi Xueyuanlu)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "Named after the Beijing Wuzi University located by the road.",
        "history": "This place formerly belonged to 'Dengjiayao' village, which was named after a person with the surname Deng from Shanxi who built a kiln here to fire bricks and tiles in the Ming Dynasty. Beijing Wuzi University was rebuilt here in 1983."
    },
    {
        "id": 127,
        "name": "通州北关 (Tongzhou Beiguan)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "Named after its location in the northern outer city (guanxiang) of the old city of Tongzhou.",
        "history": "'Beiguan' bordered the Grand Canal to the east and the Tonghui River to the south. It was an important wharf for canal transport during the Ming and Qing dynasties, and the market was once very prosperous. In 1952, the Tongzhou city wall was demolished, leaving only the place name."
    },
    {
        "id": 128,
        "name": "通运门 (Tongyunmen)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "This gate was the east gate of the old city of Tongzhou in the Ming Dynasty and was the main passage to the canal wharf. It was named 'Tongyunmen,' meaning 'smooth and unimpeded transport.'",
        "history": "In 2012, during the subway construction, the ruins of the east gate and barbican of the ancient city of Tongzhou from the Ming and Qing dynasties were discovered, confirming historical records. This station was originally planned to be named 'Xinhua Dajie Station' but was renamed due to this archaeological discovery."
    },
    {
        "id": 129,
        "name": "北运河西 (Beiyunhe West)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "Named for its location on the west bank of the North Grand Canal.",
        "history": "In the old days, the area near this station was a settlement for canal boatmen. Because many of them were from the south, it was commonly known as 'Nanmanziying' (Southern Barbarian Camp). In 1946, the old name was changed to 'Shangying,' meaning 'boatmen coming ashore to live here,' because it was considered discriminatory."
    },
    {
        "id": 130,
        "name": "北运河东 (Beiyunhe East)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "Named for its location on the east bank of the North Grand Canal.",
        "history": "The area near this station was originally 'Yangtuo Village.' When the village was formed in the Ming Dynasty, a family with the surname Zhou built a village on a tuotuo (a long earthen mound) and called it 'Zhoujiatuo.' In the early Qing Dynasty, a family with the surname Yang moved in, and the village grew larger than the former, so it was renamed 'Yangjiatuo,' later shortened to 'Yangtuo.'"
    },
    {
        "id": 131,
        "name": "郝家府 (Haojiafu)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "In the mid-Ming Dynasty, the eunuch Hao Xun owned a large piece of land here, forming a settlement. It was named 'Haojiafu' after his surname.",
        "history": "In the early Qing Dynasty, this place was 'enclosed' and was once renamed 'Haojiapu' ('pu' means strong new seedlings in the field). The original name was restored after the Republic of China."
    },
    {
        "id": 132,
        "name": "东夏园 (Dongxiayuan)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "In the early Qing Dynasty, this was the vegetable garden of Prince Su, Hooge. It was initially contracted by a large household with the surname Wu and was called 'Wujiayuan.' It was later transferred to a large household with the surname Xia and was renamed 'Xiajiayuan.' Because it had the same name as other 'Xiayuan's in the county and was located in the east, it was named 'Dongxiayuan' in 1981.",
        "history": "This station was originally planned to be named 'Tongzhou Xincheng Station.'"
    },
    {
        "id": 133,
        "name": "潞城 (Lucheng)",
        "isTransfer": false,
        "lines": [
            "Line 6"
        ],
        "origin": "This is the old city of 'Lu County' established in the Western Han Dynasty. In the Eastern Han Dynasty, 'Lu' (with one character) was changed to 'Lu' (with another character), and it was called 'Lu County.' The county seat was thus called 'Lucheng.'",
        "history": "The old city of Lu County is the 'birthplace' of the Tongzhou area. During the Hongwu era of the Ming Dynasty, 'Lu County' was merged into Tongzhou and has since become a historical place name."
    },
    {
        "id": 134,
        "name": "北京西站 (Beijing West Railway Station)",
        "isTransfer": true,
        "lines": [
            "Line 7",
            "Line 9"
        ],
        "origin": "Named after the Beijing West Railway Station. Beijing West Railway Station was completed in early 1996 and was the largest modern railway passenger station in Asia at the time.",
        "history": "When building the West Station, there was a plan to occupy the Lotus Pond. The historical geographer Hou Renzhi argued strongly that the Lotus Pond was the source of life and a historical mark of Beijing. In the end, the station was moved over a hundred meters to the east, and the Lotus Pond was preserved."
    },
    {
        "id": 135,
        "name": "湾子 (Wanzi)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "Since the Qing Dynasty, the main road west from Guang'anmen turned significantly to the southwest at this point, forming a 'bend' (wan'er), hence the place was named 'Wanzi'.",
        "history": "According to the 'Research on the Origin of Place Names in Fengtai,' this place was the turning point of the road west from Zhangyimen (the predecessor of Guang'anmen) during the Jin dynasty, and the village was formed no later than the Ming dynasty."
    },
    {
        "id": 136,
        "name": "达官营 (Daguanying)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "The origin is debated. One theory is that during the Ming and Qing dynasties, there were many security escort agencies outside Guang'anmen, and 'daguan' was an old term of respect for the escorts, so this was a settlement for them. Another theory is that 'daguan' is a homophone for 'daguan' (Tartar official), and this was once a military camp for the Mongol army (Tatars) during the Yuan dynasty.",
        "history": "Outside Guang'anmen was the official road from the capital to the southwestern provinces. The transport of official silver and the travel of merchants were frequent, so security escort agencies were concentrated here."
    },
    {
        "id": 137,
        "name": "广安门内 (Guang'anmen Nei)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "Named for its location inside Guang'anmen. Guang'anmen was the western gate of the outer city of Beijing during the Ming and Qing dynasties. It was first built in the 32nd year of the Jiajing era of the Ming Dynasty (1553) and was originally named 'Guangningmen.' During the Daoguang era of the Qing Dynasty, it was changed to 'Guang'anmen' to avoid the naming taboo of Emperor Daoguang's personal name, Minning.",
        "history": "Guang'anmen was the main land route into the capital for all provinces. Guang'anmen Inner Street was very prosperous during the Qing Dynasty, with the saying, 'Once you enter Zhangyimen, silver will knock you over.' The city gate was demolished in 1956."
    },
    {
        "id": 138,
        "name": "菜市口 (Caishikou)",
        "isTransfer": true,
        "lines": [
            "Line 7",
            "Line 4"
        ],
        "origin": "In the Ming Dynasty, this area was a major vegetable market in the capital, with numerous vegetable stalls and shops, hence it was called 'Caishikou' (Vegetable Market Intersection).",
        "history": "In the Qing Dynasty, it replaced Xisi as the execution ground. The 'Six Gentlemen of the Wuxu Reform' were executed here after the failure of the Hundred Days' Reform. The seat of the supervising executioner was often set up at the entrance of the old-brand pharmacy 'Xihe Nian Tang.'"
    },
    {
        "id": 139,
        "name": "虎坊桥 (Hufangqiao)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "In the Ming Dynasty, there was a place for raising tigers for the imperial family here, called 'Hufang' (Tiger House). Later, a bridge was built over a ditch to the east of the 'Hufang' and was called 'Hufangqiao.' In the Qing Dynasty, it became 'Hufangqiao' through a homophone.",
        "history": "The Ming Emperor Wuzong, Zhu Houzhao, enjoyed 'fighting tigers for sport' and built a 'Tiger City' here. In the 1920s, the ditch was filled in, and the stone bridge was demolished, but the place name was preserved."
    },
    {
        "id": 140,
        "name": "珠市口 (Zhushikou)",
        "isTransfer": true,
        "lines": [
            "Line 7",
            "Line 8"
        ],
        "origin": "In the Ming Dynasty, this was a market for trading live pigs, called 'Zhushikou' (Pig Market Intersection). Later, for the sake of elegance, it became 'Zhushikou' (Pearl Market Intersection) through a homophone.",
        "history": "In the old days, the emperor had to pass through here to go to the Temple of Heaven for sacrifices. The pig market stank, so it was ordered to be moved by the Chongzhen Emperor. There was never any jewelry trade here, hence the saying, 'no pearl market at Zhushikou.'"
    },
    {
        "id": 141,
        "name": "桥湾 (Qiaowan)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "In the Yuan Dynasty, there was a 'Wenming River' here, later called the 'Sanli River.' There was a bridge over the river, and the river channel bent here, hence the name. The street is divided into South and North Qiaowan Streets by Zhushikou East Street.",
        "history": "In the Yuan Dynasty, this river was an important waterway for grain transport connecting the Grand Canal and Yuan Dadu. After the Ming Dynasty, the river silted up and lost its transport function, and streets and alleys formed in the Qing Dynasty. In recent years, the Qianmen Sanli River water system has been restored, recreating the scene of 'water flowing through streets and alleys.'"
    },
    {
        "id": 142,
        "name": "磁器口 (Ciqikou)",
        "isTransfer": true,
        "lines": [
            "Line 7",
            "Line 5"
        ],
        "origin": "During the Qianlong era of the Qing Dynasty, many merchants from Jingdezhen, Jiangxi, opened porcelain shops at 'Suanshikou,' gradually forming a 'porcelain street,' commonly known as 'Ciqikou.' Because 'ci' (porcelain) and 'ci' (magnetic) are homophones, it was officially named 'Ciqikou' after 1949.",
        "history": "In the Yuan and Ming dynasties, this place was known as 'Suanshikou' (Garlic Market Intersection) due to the large number of merchants dealing in garlic. The saying 'no magnets at Ciqikou' refers to the fact that magnets were never sold here."
    },
    {
        "id": 143,
        "name": "广渠门内 (Guangqumen Nei)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "Named for its location inside Guangqumen. Guangqumen was the only eastern gate of the outer city of Beijing during the Ming and Qing dynasties, first built in the 32nd year of the Jiajing era of the Ming Dynasty (1553).",
        "history": "The former residence of the Qing dynasty writer Cao Xueqin, the 'Seventeen and a Half Rooms,' was once on this street. In 2000, during the construction of 'Liangguang Road,' the former residence was demolished. Reconstruction work began near the original site in 2019."
    },
    {
        "id": 144,
        "name": "广渠门外 (Guangqumen Wai)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "Named for its location outside Guangqumen.",
        "history": "In the second year of the Chongzhen era of the Ming Dynasty (1629), the Later Jin army attacked Beijing. The famous general Yuan Chonghuan led 9,000 cavalry to fight tens of thousands of Qing troops outside Guangqumen, finally repelling them. However, Emperor Chongzhen later fell for a counter-espionage trick and unjustly executed Yuan Chonghuan. The city gate was demolished in the 1950s."
    },
    {
        "id": 145,
        "name": "双井 (Shuangjing)",
        "isTransfer": true,
        "lines": [
            "Line 7",
            "Line 10"
        ],
        "origin": "The origin is debated. One theory is that there were two wells in the ancient imperial deer park, hence the name. Another theory is that there was originally one well here, which was very large and covered with a stone slab with two holes for drawing water, called 'Shuangkoujing' (Double-Mouth Well), later shortened to 'Shuangjing' (Double Well).",
        "history": "Legend has it that the Jiajing Emperor passed through here incognito and, after drinking the well water, found it so sweet that he ordered the wooden railing by the well to be replaced with white marble and a pavilion to be built. In the 1950s, this area was planned as a mechanical industrial zone."
    },
    {
        "id": 146,
        "name": "九龙山 (Jiulongshan)",
        "isTransfer": true,
        "lines": [
            "Line 7",
            "Line 14"
        ],
        "origin": "There was once a man-made earthen hill here. Because it had nine ridges winding like dragons, it was named 'Jiulongshan' (Nine Dragon Mountain). According to research, this hill was formed from the earth excavated by Guo Shoujing when he dug the Tonghui River in the Yuan Dynasty.",
        "history": "There was once a Guanyin Pavilion on the top of the hill. According to folk legend, Song Xiance, the military advisor of Li Zicheng at the end of the Ming Dynasty, lived here in seclusion after his defeat. After 1949, the hill was leveled for the expansion of the Beijing Internal Combustion Engine General Factory."
    },
    {
        "id": 147,
        "name": "大郊亭 (Dajiaoting)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "During the Liao dynasty, this area was a lake called 'Jiaodian.' A prince came here to hunt, and his attendants, to please him, built two pavilions by the lake. The larger one on the west was called 'Dajiaoting' (Great Suburb Pavilion). The pavilion was later abandoned, but the place name was preserved.",
        "history": "During the Yuan dynasty, Guo Shoujing built the 'Jiaoting Sluice' here to control the water level when he dug the Tonghui River. After 1949, this area was planned as a chemical industrial zone for Beijing."
    },
    {
        "id": 148,
        "name": "百子湾 (Baiziwan)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "There are three origins for the village name: one says that the dirt road from Gaobeidian to Dongbianmen wound here with nearly a hundred bends, hence it was so named; another says it was once named 'Baiziwan' (Prodigal Son's Bay) and was later changed to 'Baiziwan' (Hundred Sons Bay) for a more elegant and auspicious sound; a third says it was originally a low-lying area where only barnyard grass could be grown, hence it was called 'Baiziwan' (Barnyard Grass Bay).",
        "history": "Barnyard grass is a malignant weed, commonly known as 'baizi.' It is said that the term 'baijiazi' (prodigal son) evolved from this."
    },
    {
        "id": 149,
        "name": "化工 (Huagong)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "The station's name comes from the fact that this area was once an important chemical industrial zone in Beijing, especially the site of the former 'Beijing No. 2 Chemical Plant.'",
        "history": "This place was originally 'Tangjiafen Village.' In 1958, the Beijing No. 2 Chemical Plant was built here, which was the first enterprise in Beijing to use piped coal gas. To improve the environment, the plant was closed and relocated in 2006. The site will be converted into an urban relic park."
    },
    {
        "id": 150,
        "name": "南楼梓庄 (Nanlouzizhuang)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "The village was formed during the Yongle era of the Ming Dynasty. Because a small stone building was once built in the village, and catalpa trees brought by southern immigrants were planted in front of it, the village was named after the characters for 'building' and 'catalpa.' To distinguish it from 'Louzizhuang' in the northeast of the region, it was named as it is today in 1982.",
        "history": "Another theory is that the first settlers here were from the Lou family and it was called 'Lougezhuang.' This is because in the southern dialect, 'jia' (family) is pronounced 'ge.'"
    },
    {
        "id": 151,
        "name": "欢乐谷景区 (Happy Valley Scenic Area)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "Named for its proximity to the Beijing Happy Valley scenic area.",
        "history": "This place was formerly known as 'Houfengcun.' Legend has it that the Jinchansi Temple near the village received a generous stipend from the emperor, so the temple was renamed 'Houfengan,' and the village was also called 'Houfengcun.' Beijing Happy Valley was completed and opened in 2006."
    },
    {
        "id": 152,
        "name": "垡头 (Fatou)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "The village was formed in the Ming Dynasty. Because the soil here is heavy and clayey, large clods of earth ('tufa') are easily turned up during cultivation, so it was named 'Fatou' after this agricultural characteristic.",
        "history": "'Fatou' means the first village built by the first group of people who came here to reclaim the land and farm. This place was once one of the five major industrial bases in Beijing, a gathering place for chemical enterprises."
    },
    {
        "id": 153,
        "name": "双合 (Shuanghe)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "To the west of the village, there were two Qing dynasty tombs, hence the name 'Shuangjiafen' (Shuang Family's Tombs). Later, it was merged with Dongyanwo Village and was renamed 'Shuanghecun' (Double-Merge Village), meaning the merger of two villages.",
        "history": "According to local villagers, 'Shuangjiafen' was the tomb of Zengqi, a general of Shengjing in the late Qing Dynasty. His family's Han surname was 'Shuang.'"
    },
    {
        "id": 154,
        "name": "焦化厂 (Jiaohuachang)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "The station's name comes from the 'Beijing Coking and Chemical Plant,' abbreviated as 'Beijiaochang.' The plant was first built in 1959 and was one of the 'Tenth Anniversary of the National Day Gift Projects,' ending Beijing's history of having no coal gas.",
        "history": "The site of the plant was originally a wasteland outside the north wall of Yuan Dadu, with a sparse population. To improve the atmospheric environment of Beijing, the plant was shut down in 2006. The site will be converted into an urban relic park."
    },
    {
        "id": 155,
        "name": "黄厂 (Huangchang)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "This place was originally a saline-alkali wasteland. The villagers extracted saltpeter from the saline-alkali to process gunpowder, forming workshops. Because the gunpowder was yellow, the workshop was named 'Huangchang' (Yellow Factory), and the village name was also adopted.",
        "history": "It is said that there were already workshops producing gunpowder here in the Qing Dynasty. During the Republic of China, the authorities strictly banned private processing of gunpowder, and the workshops were closed, but the place name was preserved."
    },
    {
        "id": 156,
        "name": "郎辛庄 (Langxinzhuang)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "In the late Qing Dynasty, this place belonged to Tongzhou under the jurisdiction of Shuntian Prefecture in Zhili Province. The village name was meant to commemorate the arduous pioneering work of the ancestors, so it was named Xinzhuang. It gradually became Langxinzhuang.",
        "history": "Another theory is that this place was originally part of 'Langgezhuang.' Due to population growth, a new village was separated and named 'Langxinzhuang,' which later became 'Langxinzhuang' through a homophone."
    },
    {
        "id": 157,
        "name": "黑庄户 (Heizhuanghu)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "The village was formed in the Ming Dynasty. Legend has it that the earliest settlers built dwellings that were half above ground and half below, which were very dark inside and commonly known as 'heiwu' (black nests). The resulting settlement was called 'Heizhuangwo,' which later evolved into 'Heizhuanghu'.",
        "history": "During the Cultural Revolution, it was once renamed 'Hongzhuang' (Red Village). This place has had a tradition of raising goldfish since the Qing Dynasty. It is said that the fish used by Empress Dowager Cixi for release in the Summer Palace came from here."
    },
    {
        "id": 158,
        "name": "万盛西 (Wansheng West)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "This station is named for its location on the western section of Wansheng South Street in Tongzhou.",
        "history": "This place was formerly 'Dagaocun.' The village was formed in the Ming Dynasty. Because it was reclaimed on dry grassland (gao), it was once named 'Gaocun.' Later, because the land was fertile and the rice and wheat stalks (gao) were thick and strong, it was renamed 'Gaocun.'"
    },
    {
        "id": 159,
        "name": "万盛东 (Wansheng East)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "This station is named for its location on the eastern section of Wansheng South Street in Tongzhou.",
        "history": "This place was formerly 'Damachuang.' During the Jingtai era of the Ming Dynasty, the government stipulated that farmers raise horses on behalf of officials, and they were called 'mahu' (horse households). Because this was a settlement of horse households, a village formed called 'Majiazhuang,' which was later called 'Damachuang' because it was a large settlement."
    },
    {
        "id": 160,
        "name": "群芳 (Qunfang)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "This station is named for its location in the Qunfangyuan residential area in Tongzhou.",
        "history": "This place was formerly 'Dongxiaomachuang.' Like 'Damachuang,' it was also a settlement of 'mahu' (horse households) who raised horses for the government in the Ming Dynasty. There was once a 'Mashenmiao' (Horse God Temple) in the village, where the horse households would come to worship on the birthday of the Horse King (the 23rd day of the sixth lunar month)."
    },
    {
        "id": 161,
        "name": "高楼金 (Gaoloujin)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "This place name is an abbreviation of four natural villages. When the village office was established in 1946, it administered four villages: Huazhuang, Jinzhuang, Louzizhuang, and Xiao Gaolizhuang. It was abbreviated as 'Gaoloujin' by taking one character from each of the last three villages.",
        "history": "'Xiao Gaolizhuang' was named after captured Goryeo people settled here in the Tang Dynasty; 'Huazhuang' and 'Jinzhuang' were named after the Hua and Jin families who were the first settlers; 'Louzizhuang' was named after the Lou family settled there, initially called 'Loujiazhuang,' and was later renamed."
    },
    {
        "id": 162,
        "name": "花庄 (Huazhuang)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "In the Qing Dynasty, a family with the surname Hua was the first to settle and build a village here. It was named 'Huajiacun' (Hua Family Village) after the surname, and was later shortened to 'Huazhuang'.",
        "history": "To the south of this station is the Xiao Taihou River, which is the earliest artificial canal in Beijing. It was excavated under the supervision of Empress Dowager Xiao of the Liao dynasty, more than 300 years before the Tonghui River of the Yuan dynasty."
    },
    {
        "id": 163,
        "name": "环球度假区 (Universal Resort)",
        "isTransfer": false,
        "lines": [
            "Line 7"
        ],
        "origin": "Named for its proximity to the Beijing Universal Resort.",
        "history": "This place was originally named 'Da Gaolizhuang,' which originated from the Tang Dynasty. After Emperor Taizong of Tang's eastern expedition against Goryeo (present-day Korea), some of the captured Goryeo people were settled here. The resulting village was called 'Gaolizhuang,' which later became 'Gaolizhuang' through a homophone."
    },
    {
        "id": 164,
        "name": "朱辛庄 (Zhuxinzhuang)",
        "isTransfer": true,
        "lines": [
            "Line 8",
            "Changping Line"
        ],
        "origin": "Legend has it that when the Jiajing Emperor of the Ming Dynasty passed through here on his way to visit the imperial tombs, he saw that the villagers had the surname Zhu (in fact, it was Sha, but they lied to avoid a naming taboo) and that the scenery was elegant. He thus bestowed the name 'Zhujia Xinzhuang' (Zhu Family's New Village), which later evolved into 'Zhuxinzhuang.'",
        "history": "This place was once the birthplace of the 'Fifth Generation of Chinese directors,' the cradle of the new wave of Chinese cinema."
    },
    {
        "id": 165,
        "name": "育知路 (Yuzhilu)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "Named for its location on Yuzhi Road. The road was named with the meaning 'integrating action and knowledge, cultivating new knowledge' because it is near Huilongguan Middle School.",
        "history": "This place formerly belonged to 'Sangezhuang.' In the Qing Dynasty, three families with the surnames Wang, Yan, and Yang fled from Shandong and settled here. They named it 'Sanxingzhuang' (Three Prosperities Village) with the hope of prosperity, which later evolved into 'Sanhezhuang' and 'Sangezhuang.'"
    },
    {
        "id": 166,
        "name": "平西府 (Pingxifu)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "This place name evolved from the residence of the deposed crown prince Yinreng of the Qing Dynasty. Yongzheng placed him under house arrest here. His son Hongxi was later enfeoffed as Prince Li, so it was called 'Prince Li's Mansion.' After Hongxi was stripped of his title, the mansion was commonly known as 'Pingxifu,' which later became 'Pingxifu' through a homophone.",
        "history": "The mansion was leveled during the Qianlong era, but the place name has been in use ever since."
    },
    {
        "id": 167,
        "name": "回龙观东大街 (Huilongguan Dongdajie)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "Named for its location on Huilongguan East Street. The street was named because it runs through the Huilongguan residential area.",
        "history": "'Huilongguan' originates from the common name of the Ming dynasty Taoist temple 'Xuanfugong.' This temple was a resting place for the Ming emperors and empresses when they visited the imperial tombs (the Thirteen Tombs)."
    },
    {
        "id": 168,
        "name": "霍营 (Huoying)",
        "isTransfer": true,
        "lines": [
            "Line 8",
            "Line 13"
        ],
        "origin": "The village was formed in the Qing Dynasty and was originally named 'Huoshaoying' (Fire Camp). Later, because most of the villagers had the surname Huo, it was renamed 'Huojiaying' (Huo Family's Camp), and was later shortened to 'Huoying'.",
        "history": "There were once four temples in the village. The Niangniangmiao (Goddess Temple) was very lively during the annual temple fair, with incense burning brightly."
    },
    {
        "id": 169,
        "name": "育新 (Yuxin)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "Named after the nearby 'Yuxin Garden' residential area. The residential area was built to solve the housing problem for teachers in Beijing's universities and was named with the meaning of 'educating and cultivating new people.'",
        "history": "This place was once the site of the 'Beijing Xindu Brick and Tile Factory,' the largest brick and tile production enterprise in Beijing, with 8 huge annular kilns. The factory's name 'Xindu' was taken from the meaning of 'building a new capital.'"
    },
    {
        "id": 170,
        "name": "西小口 (Xixiaokou)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "There are three origins for the place name: one says it was called 'Xiaokou' (Small Opening) in contrast to the ancient strategic pass 'Dakou' (Great Opening) (now Qinghe Town); another says there was once a small river here with a sluice gate, called 'Xizhakou' (West Sluice Gate), which later evolved into 'Xixiaokou'; a third says this was a small village entrance by the side of the main road to the Rehe imperial palace.",
        "history": "The area near this station was once a military barracks on an ancient battlefield. Before 1949, it belonged to Changping County, and in the 1950s it was placed under the jurisdiction of Haidian District."
    },
    {
        "id": 171,
        "name": "永泰庄 (Yongtaizhuang)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "Named with the meaning of 'eternal peace.' This village already existed during the Jiajing era of the Ming Dynasty, and the first settlers were from three families with the surnames Wang, Zhang, and Fu.",
        "history": "Another theory is that this was the location of the 'Yongtai Granary' for storing grain for the army in the Ming Dynasty. To the north of the village was the family tomb of Zu Zerun, the son of the late Ming general Zu Dashou."
    },
    {
        "id": 172,
        "name": "林萃桥 (Lincuiqiao)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "The station's name comes from the nearby interchange 'Lincuiqiao.' When the Fifth Ring Road was built in 2002, the bridge was named with the meaning of 'a gathering of trees and plants' because it is located in the planned Olympic Forest Park.",
        "history": "This place was historically 'Guanxizhuang.' Because there was a Guandi Temple to the east of the village and the village was to the west of the temple, it was so named."
    },
    {
        "id": 173,
        "name": "森林公园南门 (Forest Park South Gate)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "Named for its location outside the south gate of the Olympic Forest Park.",
        "history": "The site of the Forest Park was originally a marshland in the Ming Dynasty. After the Qing Dynasty, a village formed called 'Wali.' It was once famous for producing 'tribute rice.' To build the Olympic venues, Wali Township and all its villages were demolished and relocated."
    },
    {
        "id": 174,
        "name": "奥林匹克公园 (Olympic Park)",
        "isTransfer": true,
        "lines": [
            "Line 8",
            "Line 15"
        ],
        "origin": "Named for its location in the core area of the Olympic Park.",
        "history": "To host the 2008 Olympic Games, the Olympic Park was built here, and all the villages in the former Wali Township within the planned area were demolished and relocated. The highest peak in the park, 'Yangshan,' echoes 'Jingshan' on the central axis, forming the word 'jingyang' (respect and admire)."
    },
    {
        "id": 175,
        "name": "奥体中心 (Olympic Sports Center)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "Named for its location to the west of the National Olympic Sports Center.",
        "history": "In the Yuan Dynasty, this area was the northern part of Dadu City, with a sparse population. To host the 1990 Asian Games, the Olympic Sports Center was built here. For the 2008 Olympic Games, it underwent large-scale renovation and expansion."
    },
    {
        "id": 176,
        "name": "北土城 (Beitucheng)",
        "isTransfer": true,
        "lines": [
            "Line 8",
            "Line 10"
        ],
        "origin": "The station's name comes from the 'ruins of the earthen city wall of Yuan Dadu.' In the Yuan Dynasty, this was the north city wall of Dadu. Because it was built of rammed earth, it was called 'Tucheng' (Earthen City). In the Ming Dynasty, the city wall was moved five li to the south, and this section of the wall was abandoned and became ruins.",
        "history": "Near this station was once the 'Panda Roundabout,' named after the white marble statue of 'Panpan,' the mascot of the 1990 Asian Games, that was located here. In 2005, the statue was moved due to the subway construction."
    },
    {
        "id": 177,
        "name": "安华桥 (Anhuaqiao)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "The station's name comes from the nearby interchange 'Anhuaqiao.' The bridge was named after the nearby 'Anhuaqiao' residential area.",
        "history": "Anhuaqiao was built in the 1980s with the meaning of 'stabilizing China,' and its first character 'An' matches the first character of the names of nearby places like Anhuili and Anxiangli."
    },
    {
        "id": 178,
        "name": "安德里北街 (Andeli Beijie)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "Named for its location on Andeli North Street. The 'Andeli' residential area was named because it is located between 'Andingmen' and 'Deshengmen.'",
        "history": "A more famous historical place name here is 'Huangsi' (Yellow Temple). During the Shunzhi era of the Qing Dynasty, the West Yellow Temple was built here to receive the Fifth Dalai Lama when he came to Beijing. Because the monks of the Gelug school of Tibetan Buddhism wear yellow robes, commonly known as the 'Yellow Sect,' the temple was also commonly known as the 'Yellow Temple.'"
    },
    {
        "id": 179,
        "name": "鼓楼大街 (Gulou Dajie)",
        "isTransfer": true,
        "lines": [
            "Line 8",
            "Line 2"
        ],
        "origin": "Named for its proximity to the Beijing Drum Tower. The Drum Tower of the Yuan Dynasty was called 'Qizhenglou' and was destroyed by fire. In the Ming Dynasty, a new Drum Tower was rebuilt to the east of the old site. To distinguish it from the old one, the street in front of the new Drum Tower was called 'Gulou Dajie' (Drum Tower Avenue), while the street under the old Drum Tower was called 'Jiu Gulou Dajie' (Old Drum Tower Avenue).",
        "history": "During the Qing Dynasty, the Drum and Bell Towers jointly kept time. 8 PM (the hour of xu) was the first watch, and 4 AM (the hour of yin) was the fifth watch. At the first and last watches (daybreak), the drums were beaten first, then the bell was struck, totaling 108 times."
    },
    {
        "id": 180,
        "name": "什刹海 (Shichahai)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "This place was formerly known as 'Jishuitan.' There are two origins for the name: one says that because there were once ten temples here ('shi' is a homophone for 'ten,' and 'cha' refers to temples), it was so named; another says that it was named after a 'Shichahai Temple' that was once on the west bank of Houhai.",
        "history": "Shichahai was once the main wharf for canal transport in the Yuan Dynasty. Since the Qing Dynasty, it has become a place for the people of the capital to relax and enjoy the summer, with famous sights such as 'Yinding Guanshan' (Viewing the Mountains from the Silver Ingot Bridge)."
    },
    {
        "id": 181,
        "name": "南锣鼓巷 (Nanluoguxiang)",
        "isTransfer": true,
        "lines": [
            "Line 8",
            "Line 6"
        ],
        "origin": "This street runs north-south, with eight hutongs neatly arranged on both the east and west sides, resembling a centipede, and was once called 'Wugongxiang' (Centipede Alley). It was also called 'Luoguo'erxiang' (Hunchback Alley) because the terrain is high in the middle and low in the north and south, like a hunchbacked person. In the Qing Dynasty's 'Complete Map of the Capital,' it was mistakenly recorded as 'Luoguxiang' and divided into north and south sections.",
        "history": "Nanluoguxiang is an ancient street area that has existed since the Yuan Dadu period and has a history of over 700 years. It is one of the most completely preserved traditional checkerboard-style residential areas in Beijing."
    },
    {
        "id": 182,
        "name": "中国美术馆 (National Art Museum of China)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "Named for its location next to the National Art Museum of China. The National Art Museum of China was built in 1958 and is one of the 'Ten Great Buildings' to celebrate the tenth anniversary of the founding of the PRC.",
        "history": "The site of the art museum was an old street area during the Ming and Qing dynasties. To build the art museum, hutongs such as Gongxian Hutong and Yanxi Temple Hutong were demolished. 'Wusi Dajie' (May Fourth Avenue) to its south was named because the old site of Peking University (the Red Building) was the birthplace of the May Fourth Movement."
    },
    {
        "id": 183,
        "name": "珠市口 (Zhushikou)",
        "isTransfer": true,
        "lines": [
            "Line 8",
            "Line 7"
        ],
        "origin": "In the Ming Dynasty, this was a market for trading live pigs, called 'Zhushikou' (Pig Market Intersection). Later, for the sake of elegance, it became 'Zhushikou' (Pearl Market Intersection) through a homophone.",
        "history": "In the old days, the emperor had to pass through here to go to the Temple of Heaven for sacrifices. The pig market stank, so it was ordered to be moved by the Chongzhen Emperor. There was never any jewelry trade here, hence the saying, 'no pearl market at Zhushikou.'"
    },
    {
        "id": 184,
        "name": "天桥 (Tianqiao)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "Named after a white marble bridge that once crossed the Longxu Ditch here. This bridge was a necessary route for the Ming and Qing emperors to go to the Temple of Heaven and the Temple of Agriculture for sacrifices. The emperor was called the 'Son of Heaven,' so this bridge was called 'Tianqiao' (Bridge of Heaven).",
        "history": "In 1934, the stone bridge was completely demolished to widen the road, hence the saying, 'no bridge at Tianqiao.' In the late Qing and early Republic periods, the Tianqiao area developed into a place of entertainment for the common people, with all kinds of acrobatics, folk art, and snacks. In 2013, the Tianqiao was rebuilt near its old site."
    },
    {
        "id": 185,
        "name": "永定门外 (Yongdingmen Wai)",
        "isTransfer": true,
        "lines": [
            "Line 8",
            "Line 14"
        ],
        "origin": "Named for its location outside Yongdingmen. Yongdingmen was the main gate of the outer city of Beijing during the Ming and Qing dynasties, with the meaning of 'eternal stability.'",
        "history": "Yongdingmen was demolished in 1957. In 2004, to restore the appearance of the central axis, the Yongdingmen gate tower was rebuilt, becoming the first rebuilt city gate in Beijing."
    },
    {
        "id": 186,
        "name": "木樨园 (Muxiyuan)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "'Muxi' is a near-homophone and different writing of 'muxu' (alfalfa). In the Ming Dynasty, the area outside Yongdingmen was a place for growing alfalfa for the royal horses. The resulting village was first called 'Muxuyuan' (Alfalfa Garden), and was later corrupted to 'Muxiyuan.'",
        "history": "The 'Veritable Records of Ming Xianzong' records that there were once large fields of alfalfa outside the nine gates of the capital to feed the imperial horses."
    },
    {
        "id": 187,
        "name": "海户屯 (Haihutun)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "During the Ming and Qing dynasties, the people who worked in the imperial garden Nanyuan (Nanhaizi) were called 'haihu.' The villages where they lived were called 'Haihutun.'",
        "history": "In the Qing Dynasty, the management of the haihu was strict. They needed a waist pass to enter and exit Nanyuan and worked in designated areas. Their lives were very poor."
    },
    {
        "id": 188,
        "name": "大红门 (Dahongmen)",
        "isTransfer": true,
        "lines": [
            "Line 8",
            "Line 10"
        ],
        "origin": "This place was originally the main gate of the Ming and Qing imperial garden Nanhaizi (Nanyuan). Among the many gates, it had the highest specifications, so it was called 'Dahongmen' (Great Red Gate).",
        "history": "In 1900, the Eight-Nation Alliance looted Nanyuan, and many of the gates were destroyed. Dahongmen was the last gate to be demolished, in 1955, because it obstructed traffic. Since the 1980s, this area has gradually become the largest clothing wholesale market in Beijing."
    },
    {
        "id": 189,
        "name": "大红门南 (Dahongmen South)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "Named for its location to the south of the Dahongmen area.",
        "history": "On July 28, 1937, the anti-Japanese general Zhao Dengyu led his troops to resist the Japanese invaders. He was ambushed by the Japanese army near Dahongmen, was seriously wounded, and died heroically."
    },
    {
        "id": 190,
        "name": "和义 (Heyi)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "According to legend, this place was originally an estate purchased by a Qing palace eunuch in Nanyuan. It was named 'Heyizhuang' with the meaning of 'harmony and righteousness.' It was later acquired by the 'Yanyebank.'",
        "history": "The 'Yanyebank' was founded by Zhang Zhenfang, a relative of Yuan Shikai. He used Yuan Shikai's influence to acquire over a thousand mu of land in Nanyuan, and Heyizhuang was one of them."
    },
    {
        "id": 191,
        "name": "东高地 (Donggaodi)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "This place name is only 60 years old. In 1958, the scientific research institute of the Ministry of National Defense chose this site. Because it is located to the east of 'Sanjiaodi' and the terrain is relatively high, it was named 'Donggaodi' (East High Ground).",
        "history": "This place was once part of the Ming and Qing imperial hunting ground Nanhaizi. Over the past 60 years, it has developed into the 'Aerospace City' of southern Beijing."
    },
    {
        "id": 192,
        "name": "火箭万源 (Huojian Wanyuan)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "This place was formerly known as 'Liuyingmen' and was the site of the barracks of the Sixth Division of the Beiyang Army in the late Qing Dynasty. Nearby was 'Wanyuanzhuang,' built by a late Qing eunuch. The station's name combines the modern landmark 'China Academy of Launch Vehicle Technology' (Rocket Academy) and the historical place name 'Wanyuanzhuang.'",
        "history": "The predecessor of the 'Rocket Academy' was the First Branch of the Fifth Academy of the Ministry of National Defense, established in 1957. It is the birthplace of China's aerospace industry and is known as the 'Aerospace City of Southern Beijing.'"
    },
    {
        "id": 193,
        "name": "五福堂 (Wufutang)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "According to legend, it was an estate built by a family of eunuchs with the surname Liu from the Grand Inner Court in the late Qing Dynasty. For good fortune, it was named 'Wufutang,' meaning 'five blessings descending upon the house.'",
        "history": "'Wufu' comes from the 'Book of Documents - Hong Fan' and refers to 'longevity, wealth, health and peace, love of virtue, and a peaceful death,' which was the highest realm pursued by the ancients."
    },
    {
        "id": 194,
        "name": "德茂 (Demao)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "After Nanyuan was opened for 'recruiting tenants for reclamation' in the late Qing Dynasty, many officials established estates here. This place is said to have been the estate of the high-ranking official Ronglu of the late Qing Dynasty. It was named 'Demaozhuang' with the meaning of 'accumulating virtue and doing good deeds, and wealth and fortune will prosper.'",
        "history": "Because eunuchs and officials often used characters such as 'xing' (prosperous), 'long' (grand), 'mao' (flourishing), 'sheng' (abundant) or 'en' (grace), 'de' (virtue), 'ren' (benevolence), 'yi' (righteousness) to name their estates, Demaozhuang was one of them."
    },
    {
        "id": 195,
        "name": "瀛海 (Yinghai)",
        "isTransfer": false,
        "lines": [
            "Line 8"
        ],
        "origin": "In the late Qing Dynasty, a eunuch from Hejian Prefecture, Zhili (anciently known as Yingzhou), enclosed land and built an estate here, recruiting fellow countrymen to farm. He took the character 'Ying' from his hometown 'Yingzhou' and the character 'Hai' from his new home 'Nanhaizi' and combined them to call it 'Yinghaizhuang.'",
        "history": "This place was once famous for producing 'five-color chives.' This type of chive has five colors from root to tip: white, yellow, green, red, and purple, which is very unique."
    },
    {
        "id": 196,
        "name": "国家图书馆 (National Library)",
        "isTransfer": true,
        "lines": [
            "Line 9",
            "Line 4",
            "Line 16"
        ],
        "origin": "Named for its location to the east of the National Library.",
        "history": "The bridge next to this station is the 'Baishiqiao' (White Stone Bridge), which was first built in the Yuan Dynasty. Nearby was the tomb of Prince Zheng, Jirgalang, of the Qing Dynasty, commonly known as 'Wangyefen' (Prince's Tomb). The National Library, formerly the Beijing Library, built its new building here in 1987."
    },
    {
        "id": 197,
        "name": "白石桥南 (Baishiqiao South)",
        "isTransfer": true,
        "lines": [
            "Line 9",
            "Line 6"
        ],
        "origin": "Named for its location to the south of Baishiqiao (White Stone Bridge).",
        "history": "This place was formerly known as 'Sidaokou' (Fourth Crossing). One theory is that it was the intersection of four ancient roads; another is that it was the fourth crossing from east to west of the late Qing Dynasty Beijing-Mentougou Railway. The latter theory is more widely circulated."
    },
    {
        "id": 198,
        "name": "白堆子 (Baiduizi)",
        "isTransfer": false,
        "lines": [
            "Line 9"
        ],
        "origin": "The origin is debated. The most common theory is that in the old days, there was a pile of white lime several zhang high outside Fuchengmen, resembling a small hill, and it was commonly known as 'Baiduizi' (White Pile).",
        "history": "A Qing dynasty nursery rhyme called 'Ballad of Place Names on the Ancient Coal Transport Road' mentions 'Baiduizi,' which shows that this place name is at least a hundred years old."
    },
    {
        "id": 199,
        "name": "军事博物馆 (Military Museum)",
        "isTransfer": true,
        "lines": [
            "Line 9",
            "Line 1"
        ],
        "origin": "This station is named after the Military Museum of the Chinese People's Revolution to its south. The museum was built in 1958 and is one of the 'Ten Great Buildings' to celebrate the tenth anniversary of the founding of the PRC.",
        "history": "This place was formerly known as 'Yangfangdian,' which originated from a cattle and sheep trading market during the Liao and Jin dynasties. Because the volume of sheep trading was the largest, the nearby inns were initially called 'Yangfang' (Sheep Houses), which later formed a settlement called 'Yangfangdian' (Sheep House Shops), a homophone of which is 'Yangfangdian.'"
    },
    {
        "id": 200,
        "name": "北京西站 (Beijing West Railway Station)",
        "isTransfer": true,
        "lines": [
            "Line 9",
            "Line 7"
        ],
        "origin": "Named after the Beijing West Railway Station. Beijing West Railway Station was completed in early 1996 and was the largest modern railway passenger station in Asia at the time.",
        "history": "When building the West Station, there was a plan to occupy the Lotus Pond. The historical geographer Hou Renzhi argued strongly that the Lotus Pond was the source of life and a historical mark of Beijing. In the end, the station was moved over a hundred meters to the east, and the Lotus Pond was preserved."
    },
    {
        "id": 201,
        "name": "六里桥 (Liuliqiao)",
        "isTransfer": true,
        "lines": [
            "Line 9",
            "Line 10"
        ],
        "origin": "During the Yongzheng era of the Qing Dynasty, on the stone-paved road from Guang'anmen to Xiaojing Village, a stone bridge was built six li from Guang'anmen, hence the name 'Liuliqiao' (Six-Li Bridge).",
        "history": "At the southeast corner of Liuliqiao, there was once a Wuxian Caishenmiao (Temple of the Five Manifestations of the God of Wealth) where incense burned brightly. Legend has it that when the Daoguang Emperor went to the Western Tombs to offer sacrifices, he passed by this temple and burned incense."
    },
    {
        "id": 202,
        "name": "六里桥东 (Liuliqiao East)",
        "isTransfer": false,
        "lines": [
            "Line 9"
        ],
        "origin": "Named for its location to the east of Liuliqiao.",
        "history": "This place was formerly known as 'Taipingqiao' (Peace Bridge). Legend has it that during the Song dynasty, Yang Liulang was besieged by Liao troops. In a desperate situation, he ordered his soldiers to cut down trees to build a bridge to cross the river and escape. Later, four stone bridges were built here, one of which was 'Taipingqiao.'"
    },
    {
        "id": 203,
        "name": "七里庄 (Qilizhuang)",
        "isTransfer": true,
        "lines": [
            "Line 9",
            "Line 14"
        ],
        "origin": "The village was formed in the Jin dynasty. It was named because it was about seven li to the west of the Jin capital, Zhongdu (present-day Fenghuangzui).",
        "history": "When building Jin Zhongdu, many craftsmen were conscripted. After the project was completed, some craftsmen settled here and continued to work in construction, forming the initial village."
    },
    {
        "id": 204,
        "name": "丰台东大街 (Fengtai Dongdajie)",
        "isTransfer": false,
        "lines": [
            "Line 9"
        ],
        "origin": "Named for its location on 'Dongdajie' (East Avenue) in the eastern part of Fengtai Town. This street is the longest and most famous commercial street in Fengtai Town and has long been known as the 'First Street of Fengtai.'",
        "history": "The name 'Fengtai' originates from the Jin dynasty and has a history of over 800 years. This place has been famous for growing flowers since ancient times and has the reputation of being a 'flower town.'"
    },
    {
        "id": 205,
        "name": "丰台南路 (Fengtai Nanlu)",
        "isTransfer": false,
        "lines": [
            "Line 9"
        ],
        "origin": "Named for its location on 'Fengtai South Road.' The road was built in 1965 and was named because it is located to the south of Fengtai Town.",
        "history": "This place was historically 'Zaojiacun.' In the Ming Dynasty, there were several places around the capital for manufacturing weapons and armor, called 'kuijia chang' (helmet and armor factories), and this was one of them. A village formed in the late Ming Dynasty."
    },
    {
        "id": 206,
        "name": "科怡路 (Keyilu)",
        "isTransfer": false,
        "lines": [
            "Line 9"
        ],
        "origin": "Because this road is bordered by the Fengtai Science and Technology Park (Ke) to the west and the Yihai Garden (Yi) to the east, it was named 'Keyilu.'",
        "history": "This place was formerly 'Sunzhuangzi.' During the Yongle era of the Ming Dynasty, a family with the surname Sun migrated from Shanxi and settled here, hence the name. Yihai Garden is one of the earliest large residential areas in Beijing developed by foreign investors."
    },
    {
        "id": 207,
        "name": "丰台科技园 (Fengtai Science Park)",
        "isTransfer": false,
        "lines": [
            "Line 9"
        ],
        "origin": "Named for its close proximity to the Fengtai Park of Zhongguancun Science Park.",
        "history": "The location of Fengtai Park is the core area of the 'flower town.' The history of flower cultivation in Fengtai can be traced back to the Jin dynasty. It flourished even more during the Ming and Qing dynasties and was the main supplier of flowers and trees to the capital."
    },
    {
        "id": 208,
        "name": "郭公庄 (Guogongzhuang)",
        "isTransfer": true,
        "lines": [
            "Line 9",
            "Fangshan Line"
        ],
        "origin": "According to legend, this place was originally the estate of a eunuch (gonggong) with the surname Guo from the Ming Dynasty, so the village was named 'Guogongzhuang.'",
        "history": "Historically, this place was famous for growing peonies. The flowers were large and resembled the peonies of Luoyang, and they were at their peak during the Ming and Qing dynasties."
    },
    {
        "id": 209,
        "name": "巴沟 (Bagou)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Xijiao Line"
        ],
        "origin": "Historically, this area was rich in springs, forming eight large ditches. People built a village by the water and called it 'Bagoucun' (Eight Ditches Village). In the Ming Dynasty, it became 'Bagou' through a homophone.",
        "history": "In the late 1990s, when this area was being developed, the developer considered 'Bagou' to be inelegant and took the names of the nearby 'Wanquanzhuang' and 'Liulangzhuang' and combined them to name the residential area 'Wanliu.' Later, at the suggestion of the public, the subway station was restored to the more historical name 'Bagou.'"
    },
    {
        "id": 210,
        "name": "苏州街 (Suzhoujie)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 16"
        ],
        "origin": "During the Qianlong era of the Qing Dynasty, to celebrate his mother's birthday, the emperor built a Suzhou-style commercial street several li long from Wanshou Temple to Changchun Garden, in imitation of a southern Chinese water town. It was commonly known as 'Suzhoujie' (Suzhou Street).",
        "history": "This street was commonly known as 'Maimaijie' (Shopping Street). It was lined with shops, and merchants were even invited from Suzhou to do business, and the sound of the Wu dialect made one feel as if they were in the Jiangnan region. It was burned down by the Anglo-French allied forces in 1860."
    },
    {
        "id": 211,
        "name": "海淀黄庄 (Haidian Huangzhuang)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 4"
        ],
        "origin": "This place was originally an estate run by the imperial family in the Ming Dynasty, called 'Huangzhuang' (Imperial Estate). After the Xinhai Revolution, many place names with the character 'Huang' (imperial) were changed to the character 'Huang' (yellow), and 'Huangzhuang' was thus renamed. Because it is near Haidian Town, it is called 'Haidian Huangzhuang.'",
        "history": "During the Ming Dynasty, imperial estates were all over the capital region, occupying the most fertile land. In the early Jiajing era, due to a financial crisis, the imperial estates were converted into official lands, but 'Huangzhuang' was passed down as a place name."
    },
    {
        "id": 212,
        "name": "知春里 (Zhichunli)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "This place name is only about 30 years old. In 1980, a residential area was built here. Because it was early spring, someone took inspiration from a Tang poem, 'Birds fly in the forest and know it is dawn, fish play in the water and know it is spring,' and suggested naming it 'Zhichunli.'",
        "history": "This place was originally villages like 'Daniuwa' and 'Xiaoniwa,' named because the terrain was low-lying and water would accumulate after rain."
    },
    {
        "id": 213,
        "name": "知春路 (Zhichunlu)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 13"
        ],
        "origin": "Named after the nearby 'Zhichunli' residential area. This road was built to host the 1990 Asian Games.",
        "history": "This place was originally a chaotic burial ground and farmland in the suburbs of Beijing, with villages such as Daniuwa and Baitaan. Development began in the 1950s with the construction of the 'Eight Great Academies.'"
    },
    {
        "id": 214,
        "name": "西土城 (Xitucheng)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "The station's name comes from the 'ruins of the earthen city wall of Yuan Dadu.' In the Yuan Dynasty, this was the west city wall of Dadu. Because it was built of rammed earth, it was called 'Tucheng' (Earthen City). In the Ming Dynasty, the city wall was moved south, and this section of the wall was abandoned and became ruins.",
        "history": "The stone stele of 'Jimen Yanshu' (Misty Trees at Jimen), one of the 'Eight Great Sights of Yanjing,' stands on Xitucheng. The stele, with an inscription by the Qianlong Emperor, was originally built inside an imperial pavilion. The pavilion was destroyed, but the stele survived."
    },
    {
        "id": 215,
        "name": "牡丹园 (Mudan Yuan)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 19"
        ],
        "origin": "In the late 1980s, a residential area was built to the east of the Beijing Television Factory. Because the 'Mudan' (Peony) brand television sets produced by the factory were a household name at the time, the residential area was named 'Mudan Yuan' (Peony Garden).",
        "history": "There are no historical records of large-scale peony cultivation in this area. It was originally a gap in the Yuan Dadu city wall, commonly known as 'Yanjiahuokou.'"
    },
    {
        "id": 216,
        "name": "健德门 (Jiandemen)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "The station's name comes from the north gate of Yuan Dadu, 'Jiandemen.' The gate was named with the meaning 'heaven's movement is vigorous, and thus the superior man makes himself strong and untiring' from the 'Book of Changes.' It was the mandatory gate for the Yuan army to go on expeditions to the north.",
        "history": "After the Ming Dynasty moved the north city wall of Yuan Dadu five li to the south, Jiandemen was abandoned and renamed 'Deshengmen.' The site of Jiandemen was still a vegetable field in the 1970s."
    },
    {
        "id": 217,
        "name": "北土城 (Beitucheng)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 8"
        ],
        "origin": "The station's name comes from the 'ruins of the earthen city wall of Yuan Dadu.' In the Yuan Dynasty, this was the north city wall of Dadu. Because it was built of rammed earth, it was called 'Tucheng' (Earthen City). In the Ming Dynasty, the city wall was moved five li to the south, and this section of the wall was abandoned and became ruins.",
        "history": "Near this station was once the 'Panda Roundabout,' named after the white marble statue of 'Panpan,' the mascot of the 1990 Asian Games, that was located here. In 2005, the statue was moved due to the subway construction."
    },
    {
        "id": 218,
        "name": "安贞门 (Anzhenmen)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "The station's name comes from the northeast gate of Yuan Dadu, 'Anzhenmen.' The gate was named with the meaning 'the auspiciousness of peace and constancy corresponds to the boundlessness of the earth' from the 'Book of Changes.'",
        "history": "After the Ming Dynasty moved the north city wall of Yuan Dadu five li to the south, Anzhenmen was abandoned. Its original site is in the area of the railway underpass south of the present-day Hepingli Railway Station."
    },
    {
        "id": 219,
        "name": "惠新西街南口 (Huixin Xijie Nankou)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 5"
        ],
        "origin": "Named for its location at the south end of Huixin West Street. The characters 'Huixin' come from the nearby ancient Huizhong Temple, using a homophone and adding the character 'xin' (new) to name the 'Huixinli' residential area. This street was named because it is on the west side of the residential area.",
        "history": "Huizhong Temple was built to commemorate the Tang Dynasty national preceptor, Zen Master Huizhong. It was dilapidated by the Republic of China and gradually disappeared. This station was initially named 'Beitucheng East Road Station.'"
    },
    {
        "id": 220,
        "name": "芍药居 (Shaoyaoju)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 13"
        ],
        "origin": "According to legend, during the Qianlong era of the Qing Dynasty, there was an unnamed small village here. An old man in the village was quite famous for growing peonies. When the Qianlong Emperor passed through here and saw the peonies in full bloom, he bestowed the name 'Shaoyaoju.'",
        "history": "There is no historical evidence for this legend, and there are no records of peony cultivation in the local area. In the 1990s, this place was still a natural village in Taiyanggong Township."
    },
    {
        "id": 221,
        "name": "太阳宫 (Taiyanggong)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 17"
        ],
        "origin": "Because there was once a temple dedicated to the sun god in the village, the temple was named 'Taiyanggong' (Sun Palace), and the village was named after the temple.",
        "history": "Taiyanggong was not a large temple, just an ordinary village temple. In the 1950s, the ancient temple was converted into the seat of the Taiyanggong Township government."
    },
    {
        "id": 222,
        "name": "三元桥 (Sanyuanqiao)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Capital Airport Express"
        ],
        "origin": "There are three origins: one says it was named after the 'Sanyuan'an' (or Sanyuan Temple) that was once here; another says it was named by taking 'san' (three) from 'Third Ring Road,' 'intersection of three main roads,' and the homophone of 'yuan' from 'Shuiyuan Bachang'; a third says it was derived from the nearby residential area 'Sanyuanli.'",
        "history": "When this bridge was first built, it was called 'Niuwangmiaoqiao' because of a nearby Niuwangmiao (Ox King Temple). Legend has it that the villagers built this temple to thank an old yellow ox that had scared away wild beasts."
    },
    {
        "id": 223,
        "name": "亮马桥 (Liangmaqiao)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "Named after the Liangma River. During the Yongle era of the Ming Dynasty, the imperial horse stables were located here. Before being used, the horses needed to be washed and dried in the river, so this river was called 'Liangmahe' (Horse-Drying River), which later became 'Liangmahe' through a homophone.",
        "history": "Liangma Bridge was built during the Kangxi era and was a necessary route for the emperor to go to the Eastern Tombs to offer sacrifices. Sometimes the emperor would stop his carriage here to enjoy the scenery, so it was commonly known as 'Yuguanqiao' (Imperial Viewing Bridge). The ancient bridge no longer exists."
    },
    {
        "id": 224,
        "name": "农业展览馆 (Agricultural Exhibition Center)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "Named after the National Agricultural Exhibition Center. The center was built in 1958 and is one of the 'Ten Great Buildings' to celebrate the tenth anniversary of the founding of the PRC.",
        "history": "In the 1950s, the site of the Agricultural Exhibition Center was still a rural area in the suburbs of Beijing. There were many kiln pits left from firing city bricks nearby, commonly known as 'Weizikeng.' The back lake in the center is said to have been built on the basis of Weizikeng."
    },
    {
        "id": 225,
        "name": "团结湖 (Tuanjiehu)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "In 1958, to improve the living environment of the residents, the government organized the military and civilians to perform voluntary labor and dug an artificial lake from the ditches and kiln pits here. To commemorate and carry forward the spirit of the masses uniting to dig the lake, it was named 'Tuanjiehu' (Unity Lake).",
        "history": "At that time, a total of four artificial lakes named after spirits were dug in Beijing: Qingnianhu (Youth Lake) in Dongcheng, Rendinghu (Man-Made Lake) in Xicheng, Tuanjiehu (Unity Lake) in Chaoyang, and Taipinghu (Peace Lake) in Haidian."
    },
    {
        "id": 226,
        "name": "呼家楼 (Hujialou)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 6"
        ],
        "origin": "This place was first called 'Huangufen' (Imperial Aunt's Tomb). In the late Qing and early Republic periods, a family with the surname Hu (or Hu) built a two-story building here to run an inn and grocery store. Because the small building was very prominent at the entrance of the village, it was called 'Hujialou' (Hu Family's Building), and the village name changed accordingly.",
        "history": "Regarding the 'lou' (building) in 'Hujialou,' there is also a theory that it was not a real building but a large house built on a high slope that looked like a building from a distance."
    },
    {
        "id": 227,
        "name": "金台夕照 (Jintai Xizhao)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "28号线"
        ],
        "origin": "The station's name comes from one of the 'Eight Great Sights of Yanjing,' 'Jintai Xizhao' (Sunset Glow over the Golden Terrace). 'Jintai' is derived from the 'Golden Terrace' built by King Zhao of Yan during the Warring States period to recruit talented people.",
        "history": "The 'Jintai Xizhao' scene began in the Jin dynasty. Near this station is the ancient Xizhao Temple. Legend has it that when the sun sets, the red walls in front of the temple reflect the afterglow, creating this scene. The temple was restored in 2005 and is now the 'Jintai Xizhao Guildhall.'"
    },
    {
        "id": 228,
        "name": "国贸 (Guomao)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 1"
        ],
        "origin": "'Guomao' is the abbreviation for 'China World Trade Center.' The construction of the China World Trade Center began here in 1987, and 'Guomao Station' was established during the subway construction in 1992.",
        "history": "This place was formerly known as 'Dabeiyao.' During the Jin Dynasty, a kiln was set up here to fire bricks for the construction of the capital, Zhongdu. In 1939, the Japanese army also built a kiln here, the northernmost of which was large and known as 'Dabeiyao' (Great North Kiln)."
    },
    {
        "id": 229,
        "name": "双井 (Shuangjing)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 7"
        ],
        "origin": "The origin is debated. One theory is that there were two wells in the ancient imperial deer park, hence the name. Another theory is that there was originally one well here, which was very large and covered with a stone slab with two holes for drawing water, called 'Shuangkoujing' (Double-Mouth Well), later shortened to 'Shuangjing' (Double Well).",
        "history": "Legend has it that the Jiajing Emperor passed through here incognito and, after drinking the well water, found it so sweet that he ordered the wooden railing by the well to be replaced with white marble and a pavilion to be built. In the 1950s, this area was planned as a mechanical industrial zone."
    },
    {
        "id": 230,
        "name": "劲松 (Jinsong)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "This place name evolved from 'Jiasong.' It was originally the tomb of Prince Su, Hooge, of the Qing Dynasty. There were six huge ancient pine trees by the tomb, with winding branches that needed to be supported by wooden poles, commonly known as 'Jiasong' (Propped Pines). In 1966, taking inspiration from Chairman Mao's poem 'Gazing at the sturdy pines in the twilight,' 'Jiasong Village' was changed to 'Jinsong Village.'",
        "history": "Prince Su, Hooge, was the eldest son of Hong Taiji. His tomb originally had buildings such as a white marble archway, which were destroyed during the 'Cultural Revolution.'"
    },
    {
        "id": 231,
        "name": "潘家园 (Panjiayuan)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "There was originally a brick kiln here run by a person with the surname Pan, called 'Panjiayao.' After the kiln was closed, a village formed and adopted this name. In the 1960s, when a residential area was built, the character 'yao' was considered inelegant (in old Beijing, brothels were called 'yaozi'), so it was changed to 'Panjiayuan.'",
        "history": "The kiln owner Pan was from Shandong. The bricks he fired were of high quality and low price, and he also offered free delivery, so his business was very prosperous. After the 1990s, this area gradually became the largest antique and second-hand goods market in the country."
    },
    {
        "id": 232,
        "name": "十里河 (Shilihe)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 14",
            "Line 17"
        ],
        "origin": "This place was named because it is ten li from Zuo'anmen and on the south bank of the ancient canal, the Xiao Taihou River, from the Liao and Jin dynasties.",
        "history": "Historically, the Guandi Temple in Shilihe was known as the 'first in the world.' Legend has it that both the civil and military Guan Gongs were enshrined in the temple."
    },
    {
        "id": 233,
        "name": "分钟寺 (Fenzhongsi)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "This place was originally named 'Fenzhuangzi' (Tomb Village) because of the many tombs nearby. Later generations found it inelegant and changed it to 'Fenzhuangsi' (Powder and Makeup Temple) through a homophone, and concocted the story of 'imperial concubines putting on makeup here when they went to Nanyuan to hunt.' It was later changed to 'Fenzhongsi' (Minute Temple) through another homophone.",
        "history": "There are no historical records of a 'Fenzhuangsi' or 'Fenzhongsi.' Its name should be an evolution through homophones."
    },
    {
        "id": 234,
        "name": "成寿寺 (Chengshousi)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "According to the 'Gazetteer of Place Names in Fengtai District,' there was once a temple here named 'Chengshousi,' and the village was named after the temple.",
        "history": "There are very few historical records about the origin of 'Chengshousi.' There is a rumor that the temple was built during the Kangxi era of the Qing Dynasty, with the meaning of 'the gods achieve longevity and enlightenment, and after enlightenment, their longevity is extremely long.'"
    },
    {
        "id": 235,
        "name": "宋家庄 (Songjiazhuang)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 5",
            "Yizhuang Line"
        ],
        "origin": "In the Qing Dynasty, a farmer with the surname Song opened a vegetable garden here, famous for growing high-quality chives. People called this place 'Songjia Caiyuanzi' (Song Family's Vegetable Garden), and later a village formed called 'Songjiazhuang.'",
        "history": "Beijingers have a tradition of eating chive-filled dumplings during the New Year, symbolizing 'everlasting' (a homophone for chives). The Song family's chives were of good quality and highly favored, so 'Songjiazhuang' also gained some fame."
    },
    {
        "id": 236,
        "name": "石榴庄 (Shiliuzhuang)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "This place was originally an imperial orchard in the Ming Dynasty for growing pomegranates. Pomegranates were introduced as tribute by Persian envoys and were successfully cultivated here. After the pomegranate orchard was abandoned, a village formed and adopted the old name.",
        "history": "In 1949, the epitaph of the Ming dynasty military general Bi Qing was unearthed here, which records that he was buried at 'Shiliuzhuang outside Yongdingmen' in the 40th year of the Jiajing era (1561), proving that this place name already existed in the Ming Dynasty at least."
    },
    {
        "id": 237,
        "name": "大红门 (Dahongmen)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 8"
        ],
        "origin": "This place was originally the main gate of the Ming and Qing imperial garden Nanhaizi (Nanyuan). Among the many gates, it had the highest specifications, so it was called 'Dahongmen' (Great Red Gate).",
        "history": "In 1900, the Eight-Nation Alliance looted Nanyuan, and many of the gates were destroyed. Dahongmen was the last gate to be demolished, in 1955, because it obstructed traffic. Since the 1980s, this area has gradually become the largest clothing wholesale market in Beijing."
    },
    {
        "id": 238,
        "name": "角门东 (Jiaomen East)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "Named for its location to the east of the Jiaomen area.",
        "history": "This place was formerly known as 'Ximachang' and was a horse farm belonging to the court during the Ming and Qing dynasties, providing mounts for the emperor when he went to Nanyuan to hunt. The horse farm was abandoned during the Guangxu era, and a village formed."
    },
    {
        "id": 239,
        "name": "角门西 (Jiaomen West)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 4"
        ],
        "origin": "This place name originates from a gate of the Qing Dynasty imperial garden 'Nanhaizi' (South Park). Nanyuan once had thirteen 'jiaomen' (side gates). This place was one of them, the 'Majiabao Jiaomen.' Its old site no longer exists, leaving only 'Jiaomen' as a place name. This station is located to the west of Jiaomen.",
        "history": "In the Qing Dynasty, the 'jiaomen' was a convenient gate specially set up for the 'haihu' (people who worked in Nanyuan) and miscellaneous servants to enter and exit. It had only a small gate and a guardhouse."
    },
    {
        "id": 240,
        "name": "草桥 (Caoqiao)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 19",
            "大兴机场线"
        ],
        "origin": "In the Ming Dynasty, a bridge was built over the Macao River. Because it crossed the Macao River, it was named 'Caoqiao.' The village to the east of the river was also named after it.",
        "history": "Caoqiao has been a famous flower town in the capital since ancient times, famous for growing peonies and herbaceous peonies. The Qing dynasty writer Zha Silu once wrote the poem 'Ten li of Caoqiao, a hundred flowers in bloom' to describe the magnificent scenery here."
    },
    {
        "id": 241,
        "name": "纪家庙 (Jijiamiao)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "There was once a 'Sanhuangmiao' (Temple of the Three Sovereigns) in the village, which was built with funds raised by a family with the surname Ji. It was commonly known as 'Jijiamiao,' and the village name came from this.",
        "history": "In the old days, there was also a 'Huanshenmiao' (Flower God Temple) here, which was a place for the flower farmers of Fengtai to worship the flower god. Every year on the birthday of the Flower King, the 12th day of the second lunar month, flower farmers would come here to burn incense and offer flowers."
    },
    {
        "id": 242,
        "name": "首经贸 (Shoujingmao)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "Named for its proximity to the Capital University of Economics and Business, it is the abbreviation for 'Shoujingmao.'",
        "history": "This place was formerly 'Fanjia Village,' one of the 'Eighteen Villages of Fengtai.' It was famous for growing flowers and vegetables as early as the Ming and Qing dynasties. The 'Tongzilaohui' (a type of folk flower fair) in the village was the largest in the Fengtai area and was very famous."
    },
    {
        "id": 243,
        "name": "丰台站 (Fengtai Railway Station)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "Named after the Fengtai Railway Station. Fengtai Station was first built in 1895 and is one of the earliest railway stations in China. It was once an important transfer station connecting the three main railway lines of Jinghan, Jingzhang, and Jingfeng.",
        "history": "In 2010, to cooperate with the renovation and expansion, this century-old station suspended passenger services."
    },
    {
        "id": 244,
        "name": "泥洼 (Niwa)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "This place was originally formed by the siltation of the Yongding River alluvial fan. The terrain was low-lying, and the roads were muddy and difficult to walk on after rain, hence the name 'Niwa' (Muddy Hollow). Later, the village expanded and was divided into 'Qianniwa' and 'Houniwu.'",
        "history": "In the old days, the villagers lived scattered, and during the rainy season, the village was full of mud puddles. There was a saying, 'a day of heavy rain, three days of being unable to go out.' Someone once suggested changing this rustic station name, but the public generally believed that this name best reflected the local characteristics."
    },
    {
        "id": 245,
        "name": "西局 (Xiju)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 14"
        ],
        "origin": "According to the 'Collected Fragments of the Annals of Xijin,' during the Yuan dynasty, there were over a hundred households of jade-carving craftsmen living together south of Dadu City, called the 'Moyuju' (Jade-Polishing Bureau). Because this place was to the west of the Moyuju, it was called 'Xiju' (West Bureau).",
        "history": "The Ming dynasty's 'Miscellaneous Records of Wanping County' records that at that time, there was not only a 'Xiju Village' but also a 'Dongju Village,' which shows that this place was an important jade-processing center in the Yuan dynasty."
    },
    {
        "id": 246,
        "name": "六里桥 (Liuliqiao)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 9"
        ],
        "origin": "During the Yongzheng era of the Qing Dynasty, on the stone-paved road from Guang'anmen to Xiaojing Village, a stone bridge was built six li from Guang'anmen, hence the name 'Liuliqiao' (Six-Li Bridge).",
        "history": "At the southeast corner of Liuliqiao, there was once a Wuxian Caishenmiao (Temple of the Five Manifestations of the God of Wealth) where incense burned brightly. Legend has it that when the Daoguang Emperor went to the Western Tombs to offer sacrifices, he passed by this temple and burned incense."
    },
    {
        "id": 247,
        "name": "莲花桥 (Lianhuaqiao)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "Named for its proximity to the 'Lianhuachi' (Lotus Pond).",
        "history": "'First there was the Lotus Pond, then there was Beijing.' The Lotus Pond was the main water source for the capitals of the Liao and Jin dynasties and is the birthplace of Beijing. The Jin dynasty emperor Wanyan Liang once planted a large number of lotus flowers here. In the 1970s, the lake bed dried up, but it was later converted into a park and the water surface was restored."
    },
    {
        "id": 248,
        "name": "公主坟 (Gongzhufen)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 1"
        ],
        "origin": "Buried here are two princesses of the Jiaqing Emperor of the Qing Dynasty: the third daughter, Princess Zhuangjing Heshuo, and the fourth daughter, Princess Zhuangjing Gulun. The two princesses passed away in the same year (1811) and were buried together here, which is popularly known as 'Gongzhufen' (Princess's Tomb).",
        "history": "According to the Qing ancestral system, princesses could not be buried in the imperial mausoleums or their husbands' family tombs; separate tombs had to be built. In 1965, the two princess tombs were demolished for the construction of the subway. The station was once named 'Lixin Station,' meaning 'Eradicate the Four Olds,' but its original name was later restored."
    },
    {
        "id": 249,
        "name": "西钓鱼台 (Xidiaoyutai)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "There were once two villages near the Diaoyutai in Yuyuantan Park, called 'Dongdiaoyutai' and 'Xidiaoyutai' according to their orientation. This station is located near the old site of Xidiaoyutai Village.",
        "history": "Diaoyutai was a place where the Jin dynasty emperors went for pleasure and was also the secluded residence of the Jin dynasty writer Wang Yu. In the Yuan dynasty, this place was the site of the villa 'Wanliutang' of the famous official Lian Xixian."
    },
    {
        "id": 250,
        "name": "慈寿寺 (Cishou Temple)",
        "isTransfer": true,
        "lines": [
            "Line 10",
            "Line 6"
        ],
        "origin": "The station is named after the nearby ancient Cishou Temple. The temple was built in the fourth year of the Wanli era of the Ming Dynasty (1576) under the auspices of Empress Dowager Cisheng, the birth mother of the Wanli Emperor, with the meaning of 'Cisheng celebrating longevity.'",
        "history": "The temple was destroyed by fire during the Guangxu era of the Qing Dynasty, leaving only the 'Yong'an Wanshou Pagoda,' which is today's Linglong Pagoda in Linglong Park, a representative work of existing Ming pagodas in Beijing."
    },
    {
        "id": 251,
        "name": "车道沟 (Chedaogou)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "There are two origins: one says that carriages and horses from the capital to the Western Hills often passed through here, and over time, deep ruts were pressed into the road, hence the name; another says that there was once a dry tributary of the Changhe River here, forming a dirt road for carriages and horses, hence the name.",
        "history": "The tomb of Hong Chengchou, a high-ranking official of the late Ming and early Qing dynasties, was once here. After he surrendered to the Qing, he rose to the rank of Grand Secretary. After his death, the Kangxi Emperor granted him a burial here."
    },
    {
        "id": 252,
        "name": "长春桥 (Changchunqiao)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "Named after the ancient 'Changchunqiao' (Bridge of Eternal Spring) that once crossed the Changhe River here. In the Qing Dynasty, this bridge was a necessary passage for the emperor and empress to go to the Summer Palace by waterway. To facilitate the passage of the dragon boat, it was once built as a movable drawbridge.",
        "history": "The bridge was named for the green willows and red flowers on both banks of the Changhe River, creating a vibrant spring scene. It was also a popular spot for fishing, creating the scene of 'Changchun Chuidiao' (Fishing at Changchun), one of the 'Eight Great Sights of Western Beijing.'"
    },
    {
        "id": 253,
        "name": "火器营 (Huoqiying)",
        "isTransfer": false,
        "lines": [
            "Line 10"
        ],
        "origin": "In the Qing Dynasty, the Eight Banners army that specialized in drilling with firearms was stationed here, hence the name 'Huoqiying' (Firearms Camp). This was the Outer Firearms Camp, established in the 35th year of the Qianlong era (1770) to strengthen the defense of the capital region.",
        "history": "The firearms drilled at Huoqiying included muskets and mother-son cannons. After the Xinhai Revolution, the banner camp was disbanded, and this place gradually became a residential area, with most villagers being of Manchu descent."
    },
    {
        "id": 254,
        "name": "西直门 (Xizhimen)",
        "isTransfer": true,
        "lines": [
            "Line 13",
            "Line 2",
            "Line 4"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Heyimen,' with 'yi' (righteousness) signifying the west. In the Ming Dynasty, it was renamed 'Xizhimen.'",
        "history": "There is an old saying, 'water carts pass through Xizhimen,' as it was the dedicated channel for transporting spring water from Yuquan Mountain to the imperial palace during the Ming and Qing dynasties, hence it was also called the 'Water Gate.' In 1969, the gate tower and archery tower were demolished for the construction of the subway."
    },
    {
        "id": 255,
        "name": "大钟寺 (Dazhongsi)",
        "isTransfer": false,
        "lines": [
            "Line 13"
        ],
        "origin": "Because there is an ancient temple, Jueshengsi, here, and inside the temple hangs a huge bronze bell, the 'Yongle Great Bell,' cast during the Yongle era of the Ming Dynasty, the temple is commonly known as 'Dazhongsi' (Great Bell Temple), and the place name comes from this.",
        "history": "The Yongle Great Bell weighs 46.5 tons and has over 230,000 characters of Buddhist scriptures cast on its inner and outer surfaces. To transport it to the temple, people poured water in winter to create an ice path and slid the great bell to this location."
    },
    {
        "id": 256,
        "name": "知春路 (Zhichunlu)",
        "isTransfer": true,
        "lines": [
            "Line 13",
            "Line 10"
        ],
        "origin": "Named after the nearby 'Zhichunli' residential area. This road was built to host the 1990 Asian Games.",
        "history": "This place was originally a chaotic burial ground and farmland in the suburbs of Beijing, with villages such as Daniuwa and Baitaan. Development began in the 1950s with the construction of the 'Eight Great Academies.'"
    },
    {
        "id": 257,
        "name": "五道口 (Wudaokou)",
        "isTransfer": false,
        "lines": [
            "Line 13"
        ],
        "origin": "There are two origins: one is that it was the fifth crossing from south to north of the Beijing-Zhangjiakou Railway; another is that there was once a 'Wudaomiao' (Temple of the Five Paths) here, dedicated to the 'Five Path General.'",
        "history": "The 'Five Path General' is a deity in Taoism who is in charge of the cycle of life and death. In the old days, when someone in a family passed away, they had to go to the Wudaomiao to 'report to the temple,' informing the Five Path Master and asking for his care."
    },
    {
        "id": 258,
        "name": "上地 (Shangdi)",
        "isTransfer": false,
        "lines": [
            "Line 13"
        ],
        "origin": "The terrain here is higher than the surrounding area. Looking from the village to the south, it looks like a high ground, so it was called 'Shangdi,' meaning 'the place above,' which over time became the village name.",
        "history": "This village was once named 'Yongshunzhuang.' When a temple was built and a bell was cast during the Xianfeng era of the Qing Dynasty, because 'Shangdi' was a common name, the auspicious name 'Yongshunzhuang,' corresponding to 'Yongtaizhuang' to the east, was cast on the bell, but this name did not catch on."
    },
    {
        "id": 259,
        "name": "西二旗 (Xi'erqi)",
        "isTransfer": true,
        "lines": [
            "Line 13",
            "Changping Line"
        ],
        "origin": "In the Ming Dynasty, to defend against the northern Mongol forces, many horse pastures were set up in northern Beijing, and 'qi' (banner) was a grassroots unit of the army. This place was the garrison of two small banners (about 20 people) on the west side, hence the name.",
        "history": "Corresponding to Xi'erqi, there are also place names like Dong'erqi and Xisanqi, all of which are related to the stationing of troops and raising of horses in the Ming Dynasty."
    },
    {
        "id": 260,
        "name": "龙泽 (Longze)",
        "isTransfer": false,
        "lines": [
            "Line 13"
        ],
        "origin": "This place name is only 20 years old and evolved from 'Huilongguan.' In the late 1990s, the Huilongguan cultural residential area was built here. One of the residential areas was named 'Longzeyuan,' with the auspicious meaning of 'dragons are born in water, and water gathers into a marsh,' and the subway station was named accordingly.",
        "history": "This place formerly belonged to the North Suburb Farm, with small villages such as Sanhezhuang and Zhouzhuang, and was mostly surrounded by farmland."
    },
    {
        "id": 261,
        "name": "回龙观 (Huilongguan)",
        "isTransfer": false,
        "lines": [
            "Line 13"
        ],
        "origin": "Originates from the common name of the Ming dynasty Taoist temple 'Xuanfugong.' This temple was a resting place for the Ming emperors and empresses when they visited the imperial tombs (the Thirteen Tombs), hence the name 'Huilongguan.'",
        "history": "Regarding the pronunciation of the character 'guan,' local people pronounce it with the first tone (guān), meaning the emperor 'gazed' at the capital on his way back. It was later pronounced with the fourth tone (guàn)."
    },
    {
        "id": 262,
        "name": "霍营 (Huoying)",
        "isTransfer": true,
        "lines": [
            "Line 13",
            "Line 8"
        ],
        "origin": "The village was formed in the Qing Dynasty and was originally named 'Huoshaoying' (Fire Camp). Later, because most of the villagers had the surname Huo, it was renamed 'Huojiaying' (Huo Family's Camp), and was later shortened to 'Huoying'.",
        "history": "There were once four temples in the village. The Niangniangmiao (Goddess Temple) was very lively during the annual temple fair, with incense burning brightly."
    },
    {
        "id": 263,
        "name": "立水桥 (Lishuiqiao)",
        "isTransfer": true,
        "lines": [
            "Line 13",
            "Line 5"
        ],
        "origin": "Named after the ancient 'Lishui Bridge' that once crossed the Qinghe River here. The bridge was first built in the Ming Dynasty and was initially a wooden bridge, later replaced by a stone bridge. It was named for its sturdy piers standing in the water.",
        "history": "Emperor Kangxi of the Qing Dynasty often went to the Xiaotangshan hot spring palace, and Lishui Bridge was a mandatory stop. To facilitate the passage of the emperor's procession, the small stone bridge was once rebuilt into a wide flat stone bridge."
    },
    {
        "id": 264,
        "name": "北苑 (Beiyuan)",
        "isTransfer": false,
        "lines": [
            "Line 13"
        ],
        "origin": "In the Yuan Dynasty, this was an imperial hunting garden. Because it was located in the northern suburbs of the capital, it was named 'Beiyuan' (North Garden).",
        "history": "During the Ming and Qing dynasties, there was a saying in Beijing of the 'Four Gardens: East, West, South, and North.' Today, only Xiyuan, Nanyuan, and Beiyuan have been preserved as place names."
    },
    {
        "id": 265,
        "name": "望京西 (Wangjing West)",
        "isTransfer": true,
        "lines": [
            "Line 13",
            "Line 15"
        ],
        "origin": "Named for its location on the west side of the Wangjing residential area.",
        "history": "This place is actually 'Beihuqu Village.' The village was formed in the Yuan Dynasty. Because it is located on the north bank of the Beixiao River and the terrain was low-lying in the old days, lakes and ditches often formed during the rainy season, hence the name."
    },
    {
        "id": 266,
        "name": "芍药居 (Shaoyaoju)",
        "isTransfer": true,
        "lines": [
            "Line 13",
            "Line 10"
        ],
        "origin": "According to legend, during the Qianlong era of the Qing Dynasty, there was an unnamed small village here. An old man in the village was quite famous for growing peonies. When the Qianlong Emperor passed through here and saw the peonies in full bloom, he bestowed the name 'Shaoyaoju.'",
        "history": "There is no historical evidence for this legend, and there are no records of peony cultivation in the local area. In the 1990s, this place was still a natural village in Taiyanggong Township."
    },
    {
        "id": 267,
        "name": "光熙门 (Guangximen)",
        "isTransfer": false,
        "lines": [
            "Line 13"
        ],
        "origin": "The station's name comes from the northeast gate of Yuan Dadu, 'Guangximen,' named with the meaning 'when movement and stillness do not lose their proper time, then the path is bright' from the 'Book of Changes.'",
        "history": "Guangximen was the gate through which grain from the Yuan dynasty canal 'Futonghe' (present-day Bahe) entered the city. After the Ming Dynasty moved the north city wall of Yuan Dadu to the south, this gate was abandoned. Its original site is to the south of the present-day Hepingli Railway Station."
    },
    {
        "id": 268,
        "name": "柳芳 (Liufang)",
        "isTransfer": false,
        "lines": [
            "Line 13"
        ],
        "origin": "This place name is a homophone of 'Niufang.' In the Qing Dynasty, five li outside Dongzhimen was the 'Chunchang,' which was the place where the 'beating the spring' ceremony (whipping a spring ox to encourage farming) was held. It was commonly known as 'Chunniufang,' or 'Niufang' for short. In 1988, when a residential area was built, it was changed to 'Liufang' through a homophone.",
        "history": "The 'beating the spring' custom originated from the imperial palace and was presided over by the governor of Shuntian Prefecture. It was meant to pray for a year of favorable weather and abundant harvests."
    },
    {
        "id": 269,
        "name": "东直门 (Dongzhimen)",
        "isTransfer": true,
        "lines": [
            "Line 13",
            "Line 2",
            "Capital Airport Express"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Chongrenmen.' In the Ming Dynasty, it was renamed 'Dongzhimen,' taking the meaning 'eastern virtue belongs to wood, which is spring.'",
        "history": "In the old days, most of the timber, bricks, and tiles needed by the capital were transported through this gate, hence it was known as the 'Material Gate' and 'Brick and Tile Gate.' The gate tower was demolished in 1969 for the construction of the subway."
    },
    {
        "id": 270,
        "name": "张郭庄 (Zhangguozhuang)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "This place was originally two villages. Because the first settlers were from the Zhang and Guo families, they were called 'Zhangzhuangzi' and 'Guozhuangzi.' Later, the two villages gradually merged and were collectively called 'Zhangguozhuang.'",
        "history": "The Fusheng Temple in the village was built in the Ming Dynasty and was a large temple in the Changxindian area. Legend has it that when the Ming and Qing emperors went to Tanzhe Temple and Jietai Temple to burn incense, this was their resting place."
    },
    {
        "id": 271,
        "name": "园博园 (Garden Expo Park)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "Named after the Ninth China (Beijing) International Garden Expo (Garden Expo Park) was held here.",
        "history": "This place was originally part of the Yongding River channel. After the river channel dried up, a large area of sandy beach formed, which was called the 'Yongding River Great Sand Pit.' Since the 1990s, it has become a landfill for construction waste. After ecological treatment, it was built into the Garden Expo Park."
    },
    {
        "id": 272,
        "name": "大瓦窑 (Dawayao)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "According to legend, when Beijing was being built, a kiln was set up here to fire bricks and tiles, hence the name.",
        "history": "This place is in contrast to 'Xiaowayao.' The formation of Xiaowayao village can be traced back to the Ming Dynasty, and the distinction between large and small began in the Republic of China. Because this place is close to the Yongding River, it became a larger village in the late Qing Dynasty."
    },
    {
        "id": 273,
        "name": "郭庄子 (Guozhuangzi)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "During the Hongwu era of the Ming Dynasty, a family with the surname Guo migrated from Shanxi and settled here, forming 'Guojiazhuang.' Later, the settlement expanded and was divided into eastern and southern parts, called 'Dongguozhuang' and 'Nanguozhuang,' which were later collectively called 'Guozhuangzi.'",
        "history": "This place is a transportation hub for entering Beijing from the southwest and was historically relatively prosperous."
    },
    {
        "id": 274,
        "name": "大井 (Dajing)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "There was originally a well here with sweet water. Legend has it that when the Yongle Emperor of the Ming Dynasty passed through and drank from it, he praised it endlessly and bestowed the name 'Mijing' (Honey Well). But the common people were still accustomed to calling it 'Dajing' (Great Well).",
        "history": "The Qianlong Emperor also passed through here and re-inscribed the characters 'Mijing' on a stone archway. The stone tablet of this archway was rediscovered at a construction site in 2007."
    },
    {
        "id": 275,
        "name": "七里庄 (Qilizhuang)",
        "isTransfer": true,
        "lines": [
            "Line 14",
            "Line 9"
        ],
        "origin": "The village was formed in the Jin dynasty. It was named because it was about seven li to the west of the Jin capital, Zhongdu (present-day Fenghuangzui).",
        "history": "When building Jin Zhongdu, many craftsmen were conscripted. After the project was completed, some craftsmen settled here and continued to work in construction, forming the initial village."
    },
    {
        "id": 276,
        "name": "西局 (Xiju)",
        "isTransfer": true,
        "lines": [
            "Line 14",
            "Line 10"
        ],
        "origin": "According to the 'Collected Fragments of the Annals of Xijin,' during the Yuan dynasty, there were over a hundred households of jade-carving craftsmen living together south of Dadu City, called the 'Moyuju' (Jade-Polishing Bureau). Because this place was to the west of the Moyuju, it was called 'Xiju' (West Bureau).",
        "history": "The Ming dynasty's 'Miscellaneous Records of Wanping County' records that at that time, there was not only a 'Xiju Village' but also a 'Dongju Village,' which shows that this place was an important jade-processing center in the Yuan dynasty."
    },
    {
        "id": 277,
        "name": "北京南站 (Beijing South Railway Station)",
        "isTransfer": true,
        "lines": [
            "Line 14",
            "Line 4"
        ],
        "origin": "Named after the Beijing South Railway Station. The history of Beijing South Railway Station can be traced back to the 'Majiabao Station' during the Guangxu era of the late Qing Dynasty, which was the earliest railway station in Beijing. After several changes, it was named Beijing South Railway Station in 1988 and resumed operation after renovation in 2008.",
        "history": "This place was originally the ancient village of Pengzhuang. In 1900, Majiabao Station was burned down by the Boxer Rebellion. When Empress Dowager Cixi 'returned to the palace' from Xi'an, she got off the train at Majiabao Railway Station."
    },
    {
        "id": 278,
        "name": "陶然桥 (Taoranqiao)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "The station's name comes from the nearby interchange 'Taoranqiao.' The bridge was named because it is located in the southeast of Taoranting Park and was completed in 1992.",
        "history": "This place was historically 'Erlangmiao Village.' There was once an Erlangmiao (Temple of Erlang) in the village, which was built in the 25th year of the Republic of China (1936)."
    },
    {
        "id": 279,
        "name": "永定门外 (Yongdingmen Wai)",
        "isTransfer": true,
        "lines": [
            "Line 14",
            "Line 8"
        ],
        "origin": "Named for its location outside Yongdingmen. Yongdingmen was the main gate of the outer city of Beijing during the Ming and Qing dynasties, with the meaning of 'eternal stability.'",
        "history": "Yongdingmen was demolished in 1957. In 2004, to restore the appearance of the central axis, the Yongdingmen gate tower was rebuilt, becoming the first rebuilt city gate in Beijing."
    },
    {
        "id": 280,
        "name": "景泰 (Jingtai)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "Named for its proximity to the 'China Cloisonné Art Museum' to the southeast.",
        "history": "'Jingtailan' (cloisonné) is scientifically known as 'copper-bodied wire-inlaid enamel.' It was named because it flourished during the Jingtai era of the Ming Dynasty. The Beijing Enamel Factory was founded in 1956 and established the first cloisonné museum in China in 2012."
    },
    {
        "id": 281,
        "name": "蒲黄榆 (Puhuangyu)",
        "isTransfer": true,
        "lines": [
            "Line 14",
            "Line 5"
        ],
        "origin": "This place name is only about 50 years old. In 1967, a north-south road was built here. Because it passed through three villages, Puzhuang, Huangtukeng, and Yushucun, the first character of each was taken to name it 'Puhuangyu Road.' Later, the surrounding area also became known as 'Puhuangyu.'",
        "history": "'Puzhuang' was named after the Pu family settled there; 'Huangtukeng' was named after a large pit left by a kiln; 'Yushucun' was named after several old elm trees to the west of the village."
    },
    {
        "id": 282,
        "name": "方庄 (Fangzhuang)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "This place name originates from the tomb of the Ming dynasty Grand Secretary Fang Congzhe. It was first called 'Fangjiafen' (Fang Family's Tombs). Later, a village formed and was called 'Fangjiazhuang,' commonly known as 'Fangzhuang.'",
        "history": "In 1984, this area was developed into the first large-scale modern residential area in Beijing, including four residential areas: Fangguyuan, Fangchengyuan, Fangqunyuan, and Fangxingyuan, collectively known as 'Gucheng Qunxing' (Ancient City's Host of Stars)."
    },
    {
        "id": 283,
        "name": "十里河 (Shilihe)",
        "isTransfer": true,
        "lines": [
            "Line 14",
            "Line 10",
            "Line 17"
        ],
        "origin": "This place was named because it is ten li from Zuo'anmen and on the south bank of the ancient canal, the Xiao Taihou River, from the Liao and Jin dynasties.",
        "history": "Historically, the Guandi Temple in Shilihe was known as the 'first in the world.' Legend has it that both the civil and military Guan Gongs were enshrined in the temple."
    },
    {
        "id": 284,
        "name": "北工大西门 (Beijing University of Technology West Gate)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "Named for its location opposite the west gate of Beijing University of Technology.",
        "history": "This place was originally the 'Songyuli' residential area, built in 1983. Its name was taken from two nearby villages: 'Jiasongcun' (named after ancient pines that needed to be supported by wooden poles) and 'Jiayushucun' (named after elm trees with climbing branches)."
    },
    {
        "id": 285,
        "name": "平乐园 (Pingle yuan)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "This place was originally a private garden built by a descendant of the Qing imperial family. It was named 'Tongleyuan,' meaning 'universal joy.' After the Republic of China, it became 'Pingleyuan' through a homophone.",
        "history": "Another theory is that the owner of the 'Pingleyuan' theater outside Qianmen during the Qianlong era of the Qing Dynasty became wealthy and built a garden here, naming it after the theater."
    },
    {
        "id": 286,
        "name": "九龙山 (Jiulongshan)",
        "isTransfer": true,
        "lines": [
            "Line 14",
            "Line 7"
        ],
        "origin": "There was once a man-made earthen hill here. Because it had nine ridges winding like dragons, it was named 'Jiulongshan' (Nine Dragon Mountain). According to research, this hill was formed from the earth excavated by Guo Shoujing when he dug the Tonghui River in the Yuan Dynasty.",
        "history": "There was once a Guanyin Pavilion on the top of the hill. According to folk legend, Song Xiance, the military advisor of Li Zicheng at the end of the Ming Dynasty, lived here in seclusion after his defeat. After 1949, the hill was leveled for the expansion of the Beijing Internal Combustion Engine General Factory."
    },
    {
        "id": 287,
        "name": "大望路 (Dawanglu)",
        "isTransfer": true,
        "lines": [
            "Line 14",
            "Line 1"
        ],
        "origin": "Named after its location on the northern section of West Dawang Road. West Dawang Road was likely originally called 'West Dawang Road' (with a different character for Wang) because a family with the surname Wang lived there, and it later evolved into its current name.",
        "history": "A more famous old name for this place is 'Bawangfen' (Tomb of the Eighth Prince), which is the tomb of Ajige, a famous general in the early Qing Dynasty and the twelfth son of Nurhaci. Because he was ranked eighth among the founding princes, his tomb is commonly known as 'Bawangfen.' The subway station was originally planned to be named 'Bawangfen Station,' but the road name was used instead because the character for 'tomb' was considered inauspicious."
    },
    {
        "id": 288,
        "name": "金台路 (Jintailu)",
        "isTransfer": true,
        "lines": [
            "Line 14",
            "Line 6"
        ],
        "origin": "The road name comes from one of the 'Eight Great Sights of Yanjing,' 'Jintai Xizhao' (Sunset Glow over the Golden Terrace). 'Jintai' is derived from the 'Golden Terrace' built by King Zhao of Yan during the Warring States period to recruit talented people.",
        "history": "The specific location of 'Jintai Xizhao' has always been debated. The Qianlong Emperor once wrote a poem and erected a stele here based on historical records. This stone stele was unearthed in 2002."
    },
    {
        "id": 289,
        "name": "朝阳公园 (Chaoyang Park)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "Named for its proximity to Chaoyang Park. The park was built in 1984 and was originally named 'Shuiduizi Park.' In 1992, it was renamed 'Beijing Chaoyang Park.'",
        "history": "This place was formerly known as 'Shuiduizi.' Legend has it that in the Qing Dynasty, the imperial family distributed 'Eight Banners stipend rice' here and used the lake water as power to husk the rice with a water-powered trip-hammer (shuidui), hence the name."
    },
    {
        "id": 290,
        "name": "枣营 (Zaoying)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "Named after the old 'Zaoziying Village.' Legend has it that there was once a large jujube forest in the village with excellent quality.",
        "history": "Legend has it that in the Qing Dynasty, an old monk with superb medical skills practiced medicine here. He did not accept money or goods, but only asked those he cured to plant a few jujube trees by the temple. After he passed away, the villagers, in gratitude for his kindness, planted jujube trees extensively, forming a forest."
    },
    {
        "id": 291,
        "name": "东风北桥 (Dongfeng Beiqiao)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "The station's name comes from the nearby interchange 'Dongfeng North Bridge.' The bridge's name, in turn, comes from the 'Dongfeng Farm' that was once here.",
        "history": "During the Ming and Qing dynasties, this place belonged to Daxing County, Shuntian Prefecture. In 1958, the 'Sino-German Friendship People's Commune' was established, which was later changed to the 'Dongfeng People's Commune.' In 1983, 'Dongfeng Township' was established."
    },
    {
        "id": 292,
        "name": "将台 (Jiangtai)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "According to the 'Gazetteer of Place Names in Chaoyang District,' this place was named after the ruins of a 'Baijiangtai' (General-Appointing Platform) built by the Murong family of the Former Yan in the 4th century AD.",
        "history": "The 'Baijiangtai' originated from the story of Liu Bang of the Han dynasty appointing Han Xin as a general. There are also theories that the platform here was the stationing platform of the Tang dynasty general Xue Rengui during his expedition against Liao, or the general-appointing platform of Xu Da and Zhu Di of the Ming dynasty."
    },
    {
        "id": 293,
        "name": "望京东 (Wangjing East)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "Named for its location in the eastern part of the Wangjing residential area.",
        "history": "This place was formerly 'Yejiafen,' which was the tomb of a family with the surname Ye, a Manchu Plain Yellow Banner commander of the Qing Dynasty. Later, a village formed called 'Yejiafen Village.' In the 1960s, this place, along with five other villages with 'fen' (tomb) in their names, such as Baijiafen, was merged and collectively called 'Wuhecun' (Five-Merge Village). In 1982, it was renamed 'Yejiazhuang.'"
    },
    {
        "id": 294,
        "name": "阜通 (Futong)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "The station's name comes from the 'Futonghe' (also known as Bahe) that flowed through here during the Yuan and Ming dynasties. 'Futong' means 'abundant goods and smooth sales.'",
        "history": "The Futonghe was the northern route for grain transport dug by Guo Shoujing in the Yuan Dynasty. It started from Tongzhou in the east and, after being lifted by seven dams, finally reached Guangximen of Dadu City. It was abandoned at the end of the Yuan Dynasty."
    },
    {
        "id": 295,
        "name": "望京 (Wangjing)",
        "isTransfer": true,
        "lines": [
            "Line 14",
            "Line 15"
        ],
        "origin": "There are two origins: one is that there was a 'Wangjingdun' (Wangjing Beacon Tower) built in the Ming Dynasty to watch for enemy movements, and on a clear day, one could see the Dongzhimen gate tower; another is that legend has it that the Qianlong Emperor passed through here and, standing on a high slope, saw the capital, so he bestowed the name 'Wangjing.'",
        "history": "Before the Ming Dynasty, this was only a small village. It later expanded into two villages, north and south, called 'Dawangjing' and 'Xiaowangjing.'"
    },
    {
        "id": 296,
        "name": "东湖渠 (Donghuqu)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "The village was formed in the Ming Dynasty. It was named because it is located to the east of the Yuan dynasty's 'Huqu Village' (present-day Beihuqu).",
        "history": "Historically, this area was crisscrossed with rivers and canals and was once a water-rich region, abounding in fish and shrimp that were sold in the capital."
    },
    {
        "id": 297,
        "name": "来广营 (Laiguangying)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "In the early Qing Dynasty, this was the site of the barracks of the Plain Blue Banner, one of the Eight Banners, so it was called 'Lanqiying' (Blue Banner Camp). Later, 'lan' was corrupted to 'lai,' and it was called 'Laiying.' During the Guangxu era, it evolved into 'Laiguangying.'",
        "history": "From the Ming Dynasty to the Republic of China, this place was a transportation hub and a key military station on the way to the regions beyond the Great Wall."
    },
    {
        "id": 298,
        "name": "善各庄 (Shangezhuang)",
        "isTransfer": false,
        "lines": [
            "Line 14"
        ],
        "origin": "In the early Ming Dynasty, a southern family with the surname Shan migrated and settled here. Because in the southern dialect, 'jia' (family) is pronounced 'ge,' it was called 'Shangezhuang' (Shan Family's Village). Later, 'shan' (single) was corrupted to 'shan' (virtuous), and it became 'Shangezhuang.'",
        "history": "This village was already formed in the Yuan Dynasty. Due to its abundant water resources, it was once an important rice-producing area and was known as the 'Little Jiangnan' of northeastern Beijing."
    },
    {
        "id": 299,
        "name": "清华东路西口 (Qinghua Donglu Xikou)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "Named for its location at the west entrance of Qinghua East Road. Qinghua East Road was named because it is on the east side of Tsinghua University.",
        "history": "The name 'Qinghua Yuan' comes from a line in a poem by Xie Shuyuan of the Jin dynasty, 'The water trees are lush and verdant.' The plaque 'Shui Mu Qing Hua' (Water and Trees, Clear and Flourishing) in the garden is an allusion to this."
    },
    {
        "id": 300,
        "name": "六道口 (Liudaokou)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "Because it is located at the intersection of three roads, forming six road openings, it was so named. Later, a village formed and adopted this name.",
        "history": "Development of this area began in the 1950s with the construction of the 'Eight Great Academies,' and the original villages gradually disappeared."
    },
    {
        "id": 301,
        "name": "北沙滩 (Beishatan)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "This place was originally the old channel of the upper reaches of the Beixiao River, and the soil was mostly sandy. After a village was formed, it was named 'Shatan' (Sandy Beach). It later developed into two villages, north and south; this is the northern one, hence the name.",
        "history": "When Beijing was being built in the Ming Dynasty, sand was dug here, forming many large sand pits. When the wind blew, sand would fly, and the population was sparse."
    },
    {
        "id": 302,
        "name": "奥林匹克公园 (Olympic Park)",
        "isTransfer": true,
        "lines": [
            "Line 15",
            "Line 8"
        ],
        "origin": "Named for its location in the core area of the Olympic Park.",
        "history": "To host the 2008 Olympic Games, the Olympic Park was built here, and all the villages in the former Wali Township within the planned area were demolished and relocated. The highest peak in the park, 'Yangshan,' echoes 'Jingshan' on the central axis, forming the word 'jingyang' (respect and admire)."
    },
    {
        "id": 303,
        "name": "安立路 (Anlilu)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "The station's name comes from the north-south main road 'Anli Road.' The road connects 'Anding Road' to the south and 'Lishuiqiao' to the north, taking the first character of each name.",
        "history": "Anli Road was originally a dirt road in the countryside. It was widened and rebuilt in 1987 to host the Asian Games."
    },
    {
        "id": 304,
        "name": "大屯路东 (Dajunlu East)",
        "isTransfer": true,
        "lines": [
            "Line 15",
            "Line 5"
        ],
        "origin": "Regarding the name 'Datun,' one theory is that during the Zhengtong era of the Ming Dynasty, this place was where imperial grain was stored, called 'Dadun,' which later became 'Datun.' Another theory suggests it was a grain storage place as early as the Southern Song Dynasty, but this is doubtful. This station is located on the eastern section of Datun Road.",
        "history": "To defend against the northern Mongol forces, the Ming Dynasty stationed a large number of troops in northern Beijing and built many granaries nearby. The 'Huangliangdun' (Imperial Grain Hoard) here was one of them."
    },
    {
        "id": 305,
        "name": "关庄 (Guanzhuang)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "When the village was formed, most of the villagers had the surname Guan, and there was a Guandi Temple in the village, hence the name.",
        "history": "This was the family tomb of the Majia clan, a prominent Manchu family of the Qing Dynasty. A settlement formed in the late Qing Dynasty and was divided into eastern and western parts, called 'Guandongzhuang' and 'Guanxizhuang,' which were later merged into 'Guanzhuang.'"
    },
    {
        "id": 306,
        "name": "望京西 (Wangjing West)",
        "isTransfer": true,
        "lines": [
            "Line 15",
            "Line 13"
        ],
        "origin": "Named for its location on the west side of the Wangjing residential area.",
        "history": "This place is actually 'Beihuqu Village.' The village was formed in the Yuan Dynasty. Because it is located on the north bank of the Beixiao River and the terrain was low-lying in the old days, lakes and ditches often formed during the rainy season, hence the name."
    },
    {
        "id": 307,
        "name": "望京 (Wangjing)",
        "isTransfer": true,
        "lines": [
            "Line 15",
            "Line 14"
        ],
        "origin": "There are two origins: one is that there was a 'Wangjingdun' (Wangjing Beacon Tower) built in the Ming Dynasty to watch for enemy movements, and on a clear day, one could see the Dongzhimen gate tower; another is that legend has it that the Qianlong Emperor passed through here and, standing on a high slope, saw the capital, so he bestowed the name 'Wangjing.'",
        "history": "Before the Ming Dynasty, this was only a small village. It later expanded into two villages, north and south, called 'Dawangjing' and 'Xiaowangjing.'"
    },
    {
        "id": 308,
        "name": "崔各庄 (Cuigezhuang)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "In the Ming Dynasty, a southern family with the surname Cui settled here. Because in the southern dialect, 'jia' (family) is pronounced 'ge,' it was called 'Cuigezhuang' (Cui Family's Village).",
        "history": "In the early Ming Dynasty, when Zhu Di, the Prince of Yan, sent troops to the northern desert, many of the settlers here were southern immigrants who had come with the army."
    },
    {
        "id": 309,
        "name": "马泉营 (Maquanying)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "Legend has it that when Zhu Di, the Prince of Yan, was sweeping the north, his warhorse pawed the ground here and a spring gushed out, which was called 'Ma Pao Quan' (Horse Paw Spring). Later, Zhu Di stationed his troops and set up camp here, calling it 'Maquanying' (Horse Spring Camp).",
        "history": "In the Yuan Dynasty, this was a horse enclosure for raising warhorses."
    },
    {
        "id": 310,
        "name": "孙河 (Sunhe)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "This was an ancient ferry crossing on the Wenyu River. In the Liao dynasty, it was called 'Sunhoutun.' This section of the Wenyu River was anciently called the 'Sunhou River,' which was later shortened to 'Sunhe,' and the village was named after the river.",
        "history": "This is the source of Beijing's tap water. In 1908, the Qing government planned to build the Beijing Water Company here. The Sunhe Water Plant, which used the Wenyu River as its water source, was completed in 1910."
    },
    {
        "id": 311,
        "name": "国展 (China International Exhibition Center)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "The station's name comes from the 'China International Exhibition Center (New Venue),' abbreviated as 'New CIEC,' which was completed in 2008.",
        "history": "This place was historically 'Maliandian' village. In ancient times, it was a necessary route from the capital to Chengde. It was named because there was a large inn in the village and the ground was covered with iris flowers."
    },
    {
        "id": 312,
        "name": "花梨坎 (Hualikan)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "In the Liao dynasty, this was a place where the Liao emperor 'enjoyed flowers in spring and cooled off in summer.' Because there was a forest of pear trees on a high ridge nearby, and the pear blossoms were beautiful in spring, it was so named.",
        "history": "Legend has it that when Emperor Daozong of Liao saw the pear blossoms in full bloom and the beautiful scenery here, he bestowed the name 'Hualikan' and built a platform here so that he could come and enjoy the flowers every spring."
    },
    {
        "id": 313,
        "name": "后沙峪 (Houshayu)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "This village was formed in the Yuan Dynasty. Because it is located in a low-lying area and is mostly sandy, it was named 'Shayu.' In the Ming Dynasty, the village expanded and was divided into two villages; this village is in the north, so it was called 'Houshayu.'",
        "history": "There was once the tomb of Yuqian, the governor-general of Liangjiang of the Qing Dynasty, here. He was a representative of the war party during the Opium War. In 1841, he committed suicide by jumping into a pond while fighting the British army in Zhenhai."
    },
    {
        "id": 314,
        "name": "南法信 (Nanfaxin)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "There are two origins: one says that in the Han dynasty, two families with the surnames Fa and Xin migrated and settled here, so it was named 'Faxin Village.' In the Yuan dynasty, it was divided into two villages, north and south; this is the south village. Another says that this place was originally named 'Nancaodi.' Because the Minister of Justice Yang Tingzhang was buried here, the villagers, to break his 'feng shui,' changed the village name to 'Faxin,' with the meaning of 'using the method of arsenic (xinshi) to poison the sheep (Yang).'",
        "history": "This place has a long history, and the name Faxin Village already existed during the Liao and Jin dynasties."
    },
    {
        "id": 315,
        "name": "石门 (Shimen)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "The village was formed in the Ming Dynasty. Because there was once a stone gate (stone archway) to the west of the village, which was a transportation hub for the people of Shunyi city, it was so named.",
        "history": "This stone gate was located on the incense road to the famous Taoist temple Yajishan in eastern Beijing. Some villagers once set up a tea shed under the stone gate to provide convenience for passing pilgrims."
    },
    {
        "id": 316,
        "name": "顺义 (Shunyi)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "The name 'Shunyi' began in the Tang Dynasty, with the meaning of 'submitting to righteousness and obeying unification.' At that time, a jimizhou (a type of autonomous prefecture) was set up to settle the submissive Khitan tribes, which later evolved into 'Shunzhou.' In the Ming Dynasty, the zhou was demoted to a county.",
        "history": "Shunyi has a long history, and a county was already established here in the Western Han Dynasty. It has been the gateway to the capital since ancient times and is known as the 'pillow of the capital.'"
    },
    {
        "id": 317,
        "name": "俸伯 (Fengbo)",
        "isTransfer": false,
        "lines": [
            "Line 15"
        ],
        "origin": "This place was anciently a 'caiyi,' which was a fiefdom granted by the emperor to princes and meritorious officials as a stipend. Legend has it that this was the fiefdom of a certain imperial uncle. In the Liao dynasty, it was called 'Fengbo,' which evolved into 'Fengbo' in the Ming Dynasty.",
        "history": "The village was once divided into two parts, north and south, by the Shunping Highway, called 'Qianfengbo' and 'Houfengbo.'"
    },
    {
        "id": 318,
        "name": "北安河 (Bei'anhe)",
        "isTransfer": false,
        "lines": [
            "Line 16"
        ],
        "origin": "This place was first called 'Bei'anwo,' which later became 'Bei'anhe' through a homophone. In the Ming Dynasty, the settlement here was divided into two villages, north and south, called 'Bei'anhe' and 'Nan'anhe' respectively.",
        "history": "Bei'anhe is a transportation hub from the capital to the north and is historically known for producing 'Yubada apricots,' which were once a court tribute."
    },
    {
        "id": 319,
        "name": "温阳路 (Wenyanglu)",
        "isTransfer": false,
        "lines": [
            "Line 16"
        ],
        "origin": "The station's name comes from the north-south road 'Wenyang Road.' The road connects 'Wenquan Village' and 'Yangfang Town,' taking the first character of each name.",
        "history": "Wenquan Village was named for its hot springs; Yangfang was originally a market for trading cattle and sheep, called 'Yangfang.' Because it is located on the sunny side of the Taihang Mountains, it became 'Yangfang' through a homophone after the Republic of China."
    },
    {
        "id": 320,
        "name": "稻香湖路 (Daoxianghu Road)",
        "isTransfer": false,
        "lines": [
            "Line 16"
        ],
        "origin": "The station's name comes from 'Daoxianghu Road.' The road was named for its proximity to 'Daoxianghu Park.'",
        "history": "In the 1980s, the local area used the rivers, lakes, wetlands, and rice paddies here to build a suburban park with a pastoral landscape. It was named 'Daoxianghu' (Rice-Fragrant Lake) because of the fragrant rice paddies in the surrounding area."
    },
    {
        "id": 321,
        "name": "屯佃 (Tundian)",
        "isTransfer": false,
        "lines": [
            "Line 16"
        ],
        "origin": "This was one of the military colonies established in the early Ming Dynasty. In the Qing Dynasty, it was called 'Tuntian,' and after 1949, it was called 'Tundian Village.'",
        "history": "In the early years, the village was surrounded by water on all four sides, and 'one couldn't enter the village without crossing a bridge.' It was once named 'Yuquantun.' The Zhongfanhui (a type of folk performance with a large flag) in the village was founded during the Qianlong era of the Qing Dynasty and has a history of over two hundred years. It is a district-level intangible cultural heritage."
    },
    {
        "id": 322,
        "name": "永丰 (Yongfeng)",
        "isTransfer": false,
        "lines": [
            "Line 16"
        ],
        "origin": "This place is actually 'Yongfengtun,' with the meaning of 'eternal abundance.' When lishe (a type of administrative division) were established in Changping in the early Ming Dynasty, the name 'Yongfengli' already existed.",
        "history": "Folk legend has it that the name 'Yongfengtun' was bestowed by the Yongle Emperor of the Ming Dynasty. To the south of the village is the ancient Xiangyan Temple, commonly known as Xiangfen Temple, which was once a 'great temple near the Western Hills of Beijing.'"
    },
    {
        "id": 323,
        "name": "永丰南 (Yongfeng South)",
        "isTransfer": false,
        "lines": [
            "Line 16"
        ],
        "origin": "Named for its location to the south of Yongfeng Station.",
        "history": "This place is actually 'Liulitun.' Before the Qing Dynasty, it was six Chinese miles from Tangjialing to here and from Xiaoniufang to here, hence the name."
    },
    {
        "id": 324,
        "name": "西北旺 (Xibeiwang)",
        "isTransfer": false,
        "lines": [
            "Line 16"
        ],
        "origin": "There are two origins: one says that this was the place where She Taijun of the Song dynasty 'looked' in the 'northwest' direction while watching a battle on Baiwang Mountain, so it was named 'Xibeiwang,' which later became 'Xibeiwang' through a homophone; another says that because it is located to the west of 'Baiwang Mountain,' it was first called 'Xibaiwang,' which was later renamed through a homophone.",
        "history": "There is no historical evidence for the legend of the Yang family generals. However, 'Baiwang Mountain' was indeed named because 'its peak can still be seen from a hundred li away.' Xibeiwang has long had the reputation of being a 'hometown of martial arts.'"
    },
    {
        "id": 325,
        "name": "马连洼 (Malianwa)",
        "isTransfer": false,
        "lines": [
            "Line 16"
        ],
        "origin": "During the Ming and Qing dynasties, the terrain here was low-lying and covered with malian grass, hence the name 'Malanwa,' which later evolved into 'Malianwa.'",
        "history": "In the Qing Dynasty, this place was mostly the tombs of beizi (a title of nobility in the Qing Dynasty)."
    },
    {
        "id": 326,
        "name": "农大南路 (Nongda Nanlu)",
        "isTransfer": false,
        "lines": [
            "Line 16"
        ],
        "origin": "Named for its location on 'Nongda South Road,' which is to the south of the west campus of China Agricultural University.",
        "history": "This place was formerly 'Xiaojiahe Village.' The streams from the Western Hills converged to form a river. Because the first settlers of the village by the river had the surname Xiao, it was named 'Xiaojiahe,' which later became 'Xiaojiahe' through a homophone."
    },
    {
        "id": 327,
        "name": "西苑 (Xiyuan)",
        "isTransfer": true,
        "lines": [
            "Line 16",
            "Line 4"
        ],
        "origin": "'Yuan' refers to a place for raising poultry and beasts. Because this area is in the west of the capital and rich in water and grass, it was called 'Xiyuan' (West Garden) in the Ming Dynasty.",
        "history": "There are several theories about what 'Xiyuan' refers to: one is the street area outside the East Palace Gate of the Summer Palace; another is a general reference to the imperial gardens in the Haidian area; a third is that Emperor Kangxi of the Qing Dynasty called the first imperial garden he built, 'Changchunyuan' (Garden of Joyful Spring), 'Xiyuan.'"
    },
    {
        "id": 328,
        "name": "四惠 (Sihui)",
        "isTransfer": true,
        "lines": [
            "Batong Line",
            "Line 1"
        ],
        "origin": "'Sihui' is a relatively new place name. In 1998, during the construction of the East Fourth Ring Road, an interchange was built at the intersection with the Jingtong Expressway and the Tonghui River. It was named 'Sihui Bridge,' taking the 'Si' (four) from 'Fourth Ring Road' and the 'Hui' from 'Tonghui River,' and the subway station was named accordingly.",
        "history": "The old name for this place was 'Qianbalizhuang,' named because it was eight li (a unit of distance) from Chaoyangmen. The nearby Tonghui River is a canal for grain transport built under the supervision of Guo Shoujing in the Yuan Dynasty and is also the northernmost section of the Grand Canal."
    },
    {
        "id": 329,
        "name": "四惠东 (Sihui East)",
        "isTransfer": true,
        "lines": [
            "Batong Line",
            "Line 1"
        ],
        "origin": "Named for its location to the east of Sihui Station, it is a directional name.",
        "history": "The actual location of this place is 'Kangjiagou.' Regarding its origin, one theory is that a family with the surname Kang settled here in the late Ming and early Qing dynasties; another is that many grain transport and loading workers known as 'kangjiazi' lived here in the Ming Dynasty, so it was called 'Kangjiagou,' which later became a homophone for 'Kangjiagou.'"
    },
    {
        "id": 330,
        "name": "高碑店 (Gaobeidian)",
        "isTransfer": false,
        "lines": [
            "Batong Line"
        ],
        "origin": "This place name evolved from 'Jiaoting.' In the Song dynasty, this was a post station on the way from Lu County to Yanjing, called 'Jiaoting,' which later became 'Gaoting' through a homophone, and then evolved into 'Gaomidian' or 'Gaobeidian.'",
        "history": "Gaobeidian is a thousand-year-old ancient village. In the Yuan Dynasty, it was a canal wharf and a distribution center for imperial grain. This place has long been known as the 'first inn of eastern Beijing.'"
    },
    {
        "id": 331,
        "name": "传媒大学 (Communication University)",
        "isTransfer": false,
        "lines": [
            "Batong Line"
        ],
        "origin": "Named for its proximity to the Communication University of China.",
        "history": "This station was originally planned to be named 'Bangzijing Station.' 'Bangzijing' refers to a well where a wooden dipper (commonly known as a bangzi) was provided for passersby to drink water. The Communication University of China was formerly the Beijing Broadcasting Institute and was renamed in 2004."
    },
    {
        "id": 332,
        "name": "双桥 (Shuangqiao)",
        "isTransfer": false,
        "lines": [
            "Batong Line"
        ],
        "origin": "In the Ming Dynasty, to facilitate people's travel between the two banks of the Tonghui River, two bridges were built here. The one on the east was a stone bridge, and the one on the west was a wooden bridge. They were collectively called 'Shuangqiao' (Double Bridge).",
        "history": "This place is known for the Shuangqiao Farm. The farm was first built in 1942 and was a military farm established by the invading Japanese army by forcibly occupying civilian land."
    },
    {
        "id": 333,
        "name": "管庄 (Guanzhuang)",
        "isTransfer": false,
        "lines": [
            "Batong Line"
        ],
        "origin": "This village name already existed during the Wanli era of the Ming Dynasty. One theory is that because most of the villagers made a living by sawing wood for fuel for the imperial palace, it was named 'Guanjuzhuang' (Saw Management Village), which was later shortened to 'Guanzhuang.' Another theory is that there was once a checkpoint (guanzha) here, and the resulting village was called 'Guanzhuang,' which later became 'Guanzhuang' through a homophone.",
        "history": "This was a necessary passage for entering the capital by water and land in the Yuan, Ming, and Qing dynasties and has long been known as the 'East Gate' of Beijing."
    },
    {
        "id": 334,
        "name": "八里桥 (Baliqiao)",
        "isTransfer": false,
        "lines": [
            "Batong Line"
        ],
        "origin": "This bridge was originally named 'Yongtong Bridge' and was built in the 11th year of the Zhengtong era of the Ming Dynasty (1446). Because it is eight li east of Tongzhou city, it is commonly known as 'Baliqiao' (Eight-Li Bridge).",
        "history": "This bridge is the throat for entering the city from the east of Beijing and is as famous as the Lugou Bridge. In 1860, the Qing army fought a bloody battle with the Anglo-French allied forces here, known in history as the 'Battle of Baliqiao.' The bullet marks from that time can still be seen on the bridge."
    },
    {
        "id": 335,
        "name": "通州北苑 (Tongzhou Beiyuan)",
        "isTransfer": false,
        "lines": [
            "Batong Line"
        ],
        "origin": "This place name is a homophone of 'Beiyuan.' In the Qing Dynasty, the princes, nobles, and officials of the Tongzhou area often built private gardens, and this was one of them. To distinguish it from the 'Beiyuan' in the northern part of the capital, it was often called 'Tongzhou Beiyuan.'",
        "history": "Local people often pronounce the character 'yuan' with the second tone, while outsiders often pronounce it with the fourth tone. This preserves the historical trace of its origin from 'garden' (yuanlin)."
    },
    {
        "id": 336,
        "name": "果园 (Guoyuan)",
        "isTransfer": false,
        "lines": [
            "Batong Line"
        ],
        "origin": "In the Qing Dynasty, the Imperial Household Department set up 'official land' here to grow fruit for the palace. Later, this place was bought by a prince with the surname Wang and was commonly known as 'Wangjia Guoyuan' (Wang Family's Orchard), which was later shortened to 'Guoyuan' (Orchard).",
        "history": "At the end of the Guangxu era, the prince's family declined, and the orchard was abandoned, but the place name was preserved."
    },
    {
        "id": 337,
        "name": "九棵树 (Jiukeshu)",
        "isTransfer": false,
        "lines": [
            "Batong Line"
        ],
        "origin": "There are two origins: one says that when the village was formed in the Qing Dynasty, ninety-nine trees were planted along the road from the village entrance to the south gate of Tongzhou city, so it was called 'Jiushijiu Keshu Village' (Ninety-Nine Trees Village), which was later simplified to 'Jiukeshu' (Nine Trees); another says that there were once nine tall poplar trees in front of the village, and the village was named after the trees.",
        "history": "Legend has it that the Qianlong Emperor once rested under the nine large trees here and, because the well water was sweet, named the well 'Qiongchi' (Jade Pool) and enfeoffed the trees as the 'Nine Minister Trees.'"
    },
    {
        "id": 338,
        "name": "梨园 (Liyuan)",
        "isTransfer": false,
        "lines": [
            "Batong Line"
        ],
        "origin": "The origin is debated. One theory is that in the Tang Dynasty, this was an estate of the Li family, called 'Liyuan.' Later, because there were many pear trees in the garden, it became 'Liyuan' (Pear Garden) through a homophone. Another theory is that in the Ming Dynasty, immigrants from Shanxi settled here and planted pear trees for the imperial Shanglinyuan. A third theory is that a Qing official with the surname Li built a private garden here, called 'Liyuan,' which was later changed to 'Liyuan.'",
        "history": "The Tonghui River, dug by Guo Shoujing in the Yuan Dynasty, once flowed through here, and there are still ruins to be found."
    },
    {
        "id": 339,
        "name": "临河里 (Linheli)",
        "isTransfer": false,
        "lines": [
            "Batong Line"
        ],
        "origin": "An epitaph from the Tang Dynasty unearthed in 1983 records that in the Tang Dynasty, this place belonged to 'Linheli' in Lucheng Township. It was named because it was near the Luhe River (present-day Beiyunhe).",
        "history": "This place was formerly known as 'Xiaojie' and was a village in Liyuan Town, Tongzhou. In the 1990s, when a residential area was built, the ancient place name 'Linheli,' which has a history of over a thousand years, was restored."
    },
    {
        "id": 340,
        "name": "土桥 (Tuqiao)",
        "isTransfer": false,
        "lines": [
            "Batong Line"
        ],
        "origin": "This bridge was originally named 'Guangli Bridge' and was built in the Yuan Dynasty. Because the bridge deck was filled and rammed with lime and earth, it was earth on a sunny day and mud on a rainy day, so it was commonly known as 'Tuqiao' (Earth Bridge).",
        "history": "In the Yuan Dynasty, this bridge was an important channel for entering Dadu City from the Zhangjiawan wharf at the northern end of the Grand Canal and was once a prosperous place with an endless stream of merchants."
    },
    {
        "id": 341,
        "name": "花庄 (Huazhuang)",
        "isTransfer": true,
        "lines": [
            "Batong Line",
            "Line 7"
        ],
        "origin": "In the Qing Dynasty, a family with the surname Hua was the first to settle and build a village here. It was named 'Huajiacun' (Hua Family Village) after the surname, and was later shortened to 'Huazhuang'.",
        "history": "To the south of this station is the Xiao Taihou River, which is the earliest artificial canal in Beijing. It was excavated under the supervision of Empress Dowager Xiao of the Liao dynasty, more than 300 years before the Tonghui River of the Yuan dynasty."
    },
    {
        "id": 342,
        "name": "环球度假区 (Universal Resort)",
        "isTransfer": true,
        "lines": [
            "Batong Line",
            "Line 7"
        ],
        "origin": "Named for its proximity to the Beijing Universal Resort.",
        "history": "This place was originally named 'Da Gaolizhuang,' which originated from the Tang Dynasty. After Emperor Taizong of Tang's eastern expedition against Goryeo (present-day Korea), some of the captured Goryeo people were settled here. The resulting village was called 'Gaolizhuang,' which later became 'Gaolizhuang' through a homophone."
    },
    {
        "id": 343,
        "name": "宋家庄 (Songjiazhuang)",
        "isTransfer": true,
        "lines": [
            "Yizhuang Line",
            "Line 5",
            "Line 10"
        ],
        "origin": "In the Qing Dynasty, a farmer with the surname Song opened a vegetable garden here, famous for growing high-quality chives. People called this place 'Songjia Caiyuanzi' (Song Family's Vegetable Garden), and later a village formed called 'Songjiazhuang.'",
        "history": "Beijingers have a tradition of eating chive-filled dumplings during the New Year, symbolizing 'everlasting' (a homophone for chives). The Song family's chives were of good quality and highly favored, so 'Songjiazhuang' also gained some fame."
    },
    {
        "id": 344,
        "name": "肖村 (Xiaocun)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "Named after the Xiao family who were the first to settle here.",
        "history": "Legend has it that the first person to settle here was a hero with the surname Xiao who fled from Shandong to the capital after fighting for justice. To avoid being pursued by the government, he changed 'Xiao' (with one character) to 'Xiao' (with another character)."
    },
    {
        "id": 345,
        "name": "小红门 (Xiaohongmen)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "This place was originally a gate of the Ming and Qing imperial garden 'Nanhaizi.' Because it was in contrast to the main gate of Nanyuan, 'Dahongmen,' and was smaller in scale, it was called 'Xiaohongmen' (Small Red Gate).",
        "history": "Although this gate was small, it was one of the important checkpoints on the north side of Nanyuan to the capital. In 1900, the Eight-Nation Alliance invaded, and the gate was destroyed. Later, a village formed and adopted the old name."
    },
    {
        "id": 346,
        "name": "旧宫 (Jiugong)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "'Jiugong' is the abbreviation for 'Jiuyamen Xinggong' (Old Yamen Temporary Palace), which was one of the temporary palaces of the Qing emperors in Nanhaizi.",
        "history": "This place was originally the residence of the superintendent of Nanhaizi in the Ming Dynasty. Because the building was grand, it was called the 'Yamen.' After it was converted into a temporary palace in the Qing Dynasty, the Qianlong Emperor, to preserve it as a warning, still called it the 'Old Yamen.'"
    },
    {
        "id": 347,
        "name": "亦庄桥 (Yizhuangqiao)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "The station's name comes from the nearby interchange 'Yizhuangqiao.' The bridge's name, in turn, comes from 'Yizhuang.' In the late Qing Dynasty, when Nanyuan was opened for reclamation, eunuchs, officials, and others built private estates here, and 'Yizhuang' was one of them.",
        "history": "Regarding the origin of 'Yizhuang,' one theory is that it is a homophone of 'Yizhuang'; another is that it is a homophone of the character 'Yi' from the Qing dynasty military camp 'Yiziying.'"
    },
    {
        "id": 348,
        "name": "亦庄文化园 (Yizhuang Culture Park)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "Named for its location to the south of Yizhuang Culture Park.",
        "history": "This place was formerly 'Wanghuaizhuang.' In the late Qing Dynasty, a eunuch with the surname Wang built an estate under an ancient locust tree in Nanyuan, which was called 'Wanghuaizhuang,' which later became 'Wanghuaizhuang' through a homophone."
    },
    {
        "id": 349,
        "name": "万源街 (Wanyuanjie)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "This street was a new road opened during the construction of the Yizhuang Development Zone and was named with the auspicious meaning of 'ten thousand sources (yuan) gathering.'",
        "history": "This place was formerly 'Shuangqiao Village,' named after the two stone bridges outside the northeast gate of Nanhaizi, 'Shuangqiaomen.'"
    },
    {
        "id": 350,
        "name": "荣京东街 (Rongjing Dongjie)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "This street was a road opened during the construction of the Yizhuang Development Zone and was named with the meaning of 'prospering Beijing's economy.'",
        "history": "This place was historically 'Daliangtai' and was a place for storing grain and fodder for the officers and soldiers of the 'Shenjiying' in the Qing Dynasty. It was later enclosed by the eunuch Li Sanshun and renamed 'Jundezhuang.'"
    },
    {
        "id": 351,
        "name": "荣昌东街 (Rongchang Dongjie)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "This street was a road opened during the construction of the Yizhuang Development Zone and was named with the meaning of 'prosperity and flourishing.'",
        "history": "This place was historically called 'Erhaocun.' In the late Qing Dynasty, when Nanyuan was opened for reclamation, many eunuchs built estates here and numbered them in order. This was the second estate, hence the name 'Erhao' (Number Two)."
    },
    {
        "id": 352,
        "name": "同济南路 (Tongji Nanlu)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "This road was a road opened during the construction of the Yizhuang Development Zone and was named with the meaning of 'pulling together in times of trouble.' It is divided into north and south sections.",
        "history": "Near this station was once the 'Haihutun' of Tongzhou District, which was one of the settlements of the 'haihu' who worked in Nanhaizi during the Ming and Qing dynasties."
    },
    {
        "id": 353,
        "name": "经海路 (Jinghailu)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "This road was a road opened during the construction of the Yizhuang Development Zone. It runs from Kechuang First Street in the north to Kechuang Seventeenth Street in the south, hence the name.",
        "history": "This place was formerly 'Andingying.' In the Ming Dynasty, it was a military colony and was called 'Tongziying.' Because most of the soldiers stationed here were unmarried, and in the Wu dialect, 'lame' is pronounced 'sao,' it later evolved into 'Saoziying.' In 1981, because the name was inelegant, it was changed to 'Andingying.'"
    },
    {
        "id": 354,
        "name": "次渠南 (Ciqu South)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "Named for its location in the southern part of Ciqu Town and to the southwest of Ciqu Station.",
        "history": "This place is adjacent to the historical 'Cuijiayao.' During the Qianlong era of the Qing Dynasty, a person with the surname Cui from Linqing, Shandong, set up a kiln here to fire bricks and tiles. Later, a village formed, hence the name."
    },
    {
        "id": 355,
        "name": "次渠 (Ciqu)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "The village was formed in the Yuan Dynasty. Because the ditch next to the village was full of caltrops and lotuses (fuqu), it was named 'Ciquzhuang.' After the Republic of China, it was changed to 'Ciqu Village.'",
        "history": "There is an ancient temple, Baoguangsi, in the village. There is a stupa-style brick pagoda in the temple, which is over 30 meters high and looks like a cone from a distance. It is commonly known as the 'Cone Pagoda' and is a local sight. It was destroyed in the Tangshan earthquake of 1976."
    },
    {
        "id": 356,
        "name": "亦庄火车站 (Yizhuang Railway Station)",
        "isTransfer": false,
        "lines": [
            "Yizhuang Line"
        ],
        "origin": "Named for its location to the west of the Yizhuang Station of the Beijing-Tianjin Intercity Railway.",
        "history": "This place was formerly 'Xiaomintun' in Tongzhou. In the Ming Dynasty, it was a military colony and was called 'Yonglongtun.' In the Qing Dynasty, it was renamed 'Xiaomintun,' and in modern times, its original name was restored."
    },
    {
        "id": 357,
        "name": "燕山 (Yanshan)",
        "isTransfer": false,
        "lines": [
            "Yanfang Line"
        ],
        "origin": "This place is named after the ancient 'Yanshan' (i.e., Dafangshan) nearby. Beijing Yanshan Petrochemical Corporation (Yanhua) was also named for this.",
        "history": "The Yanshan mountain range in northern Beijing was named relatively late, while the Dafangshan in Fangshan was called 'Yanshan' in ancient times. The capital of the 'Northern Yan' enfeoffed by King Wu of Zhou was on the plain at the foot of this mountain."
    },
    {
        "id": 358,
        "name": "房山城关 (Fangshan Chengguan)",
        "isTransfer": false,
        "lines": [
            "Yanfang Line"
        ],
        "origin": "Named for its location in the northern outer city (guanxiang) of the historical Fangshan county seat.",
        "history": "Fangshan city was first built in the Jin dynasty and was initially an earthen city. During the Longqing era of the Ming Dynasty, the county magistrate Li Cong presided over the reconstruction of the earthen city into a solid stone city. The city served as the county seat for over 800 years and was gradually demolished after the 1950s."
    },
    {
        "id": 359,
        "name": "饶乐府 (Raolefu)",
        "isTransfer": false,
        "lines": [
            "Yanfang Line"
        ],
        "origin": "This place name originates from the Tang dynasty's 'Raole Dudufu' and has a history of over 1,300 years. To settle the submissive Xi tribes, the Tang dynasty established the Raole Dudufu here, named after their ancestral home, 'Raole Shui.'",
        "history": "The Xi people were a branch of the Xianbei Yuwen tribe. They submitted to the Tang dynasty and were given the surname Li. Their leader was once enfeoffed as the Prince of Raole."
    },
    {
        "id": 360,
        "name": "马各庄 (Magezhuang)",
        "isTransfer": false,
        "lines": [
            "Yanfang Line"
        ],
        "origin": "The village was formed before the Ming Dynasty. Legend has it that during the Yongle era of the Ming Dynasty, three brothers with the surname Ma migrated from Shanxi and settled here, forming a village that was named after their surname.",
        "history": "There was originally one village here. Later, due to the flooding of the Dingjiawa River, some villagers moved to the west of the river, forming 'Xiao Magezhuang.'"
    },
    {
        "id": 361,
        "name": "大石河东 (Dashihe East)",
        "isTransfer": false,
        "lines": [
            "Yanfang Line"
        ],
        "origin": "Named for its location to the east of the Dashihe River.",
        "history": "The Dashihe River is the 'mother river' of Fangshan District and runs through the district from north to south. The Dongjialin area in its lower reaches was the initial fiefdom of the Duke of Shao in the early Western Zhou Dynasty and was also the earliest capital of the State of Yan."
    },
    {
        "id": 362,
        "name": "星城 (Xingcheng)",
        "isTransfer": false,
        "lines": [
            "Yanfang Line"
        ],
        "origin": "Named after the nearby 'Yanhua Xingcheng' residential area. The residential area was built in the 1990s to relocate and resettle residents of the Yanhua Company.",
        "history": "This place was historically villages such as Dadongcun and Kaiguzhuang. Dadongcun was already a village in the Tang Dynasty, and Tang dynasty tombs have been unearthed there."
    },
    {
        "id": 363,
        "name": "阎村 (Yancun)",
        "isTransfer": false,
        "lines": [
            "Yanfang Line"
        ],
        "origin": "Named after the old Qian and Hou Yancun villages. During the Yongle era of the Ming Dynasty, a family with the surname Yan from Zhuozhou settled here, hence the name.",
        "history": "Another theory is that this place was originally named 'Yancun' (Salt Village) or 'Yancun' (Along the Village), because it was near the ancient 'Yangou' (Salt Ditch) (present-day Ciweihe) or because the village was built along the ditch."
    },
    {
        "id": 364,
        "name": "紫草坞 (Zicaowu)",
        "isTransfer": false,
        "lines": [
            "Yanfang Line"
        ],
        "origin": "The village was formed in the Liao dynasty and was named after the local abundance of the Chinese medicinal herb 'zicao' (gromwell root). It was first named 'Zicaocun' (Gromwell Root Village), which later evolved into 'Zicaowu.'",
        "history": "The village later expanded and was divided into two villages, 'Da Zicaowu' and 'Xiao Zicaowu.'"
    },
    {
        "id": 365,
        "name": "阎村东 (Yancun East)",
        "isTransfer": true,
        "lines": [
            "Yanfang Line",
            "Fangshan Line"
        ],
        "origin": "Named for its location to the east of Yancun Town.",
        "history": "Near this station was once the Ming dynasty building Jingyue'an, which was a Buddhist temple where nuns practiced in the early years."
    },
    {
        "id": 366,
        "name": "阎村东 (Yancun East)",
        "isTransfer": true,
        "lines": [
            "Fangshan Line",
            "Yanfang Line"
        ],
        "origin": "Named for its location to the east of Yancun Town.",
        "history": "Near this station was once the Ming dynasty building Jingyue'an, which was a Buddhist temple where nuns practiced in the early years."
    },
    {
        "id": 367,
        "name": "苏庄 (Suzhuang)",
        "isTransfer": false,
        "lines": [
            "Fangshan Line"
        ],
        "origin": "The village was formed in the Ming Dynasty. Because a family with the surname Su settled here, it was first called 'Sujiazhuang,' which was later shortened to 'Suzhuang.'",
        "history": "Another theory is that a merchant with the surname Su from Liangxiang city in the Ming Dynasty became wealthy and built an estate here, called 'Sujiazhuang.' Later, the family declined, and the estate was abandoned, but the place name was preserved."
    },
    {
        "id": 368,
        "name": "良乡南关 (Liangxiang Nanguan)",
        "isTransfer": false,
        "lines": [
            "Fangshan Line"
        ],
        "origin": "Named for its location in the southern outer city (guanxiang) of the old Liangxiang county seat.",
        "history": "The name 'Liangxiang' is said to have been bestowed by Emperor Gaozu of Han, Liu Bang. When he was on a northern expedition against the Xiongnu, he passed through here and, seeing that the 'people and things were both good,' he bestowed the name 'Liangxiang.'"
    },
    {
        "id": 369,
        "name": "良乡大学城西 (Liangxiang University Town West)",
        "isTransfer": false,
        "lines": [
            "Fangshan Line"
        ],
        "origin": "Named for its location to the west of Liangxiang University Town.",
        "history": "This place was formerly 'Dongyangzhuang.' Legend has it that in the Ming Dynasty, two Hui Muslim brothers with the surname Yang set up a sheep pen here to raise 'Beikou sheep' that they had bought from Zhangjiakou. The resulting village was called 'Dongyangzhuang,' which later evolved into 'Dongyangzhuang.'"
    },
    {
        "id": 370,
        "name": "良乡大学城 (Liangxiang University Town)",
        "isTransfer": false,
        "lines": [
            "Fangshan Line"
        ],
        "origin": "Named for its location in the core area of Liangxiang University Town.",
        "history": "This place was historically 'Yuguanying Village.' In the Qing Dynasty, it was a banner estate, and the head of the estate was a fifth-rank Manchu official with the surname Yu, so it was called 'Yuguanying,' which later became 'Yuguanying' through a homophone. In 2001, when the university town was built, the village was demolished."
    },
    {
        "id": 371,
        "name": "良乡大学城北 (Liangxiang University Town North)",
        "isTransfer": false,
        "lines": [
            "Fangshan Line"
        ],
        "origin": "Named for its location in the northeast of Liangxiang University Town.",
        "history": "This place was formerly 'Shuiniantun.' The village was formed before the Ming Dynasty. Because there was once a 'water mill' on the Xiaoqing River to the east of the village that used water power to grind incense, it was so named."
    },
    {
        "id": 372,
        "name": "广阳城 (Guangyangcheng)",
        "isTransfer": false,
        "lines": [
            "Fangshan Line"
        ],
        "origin": "Because this is the site of the old city of 'Guangyang County' from the Western Han Dynasty, and the village that later formed was to its north, it was named 'Nan Guangyangcheng.'",
        "history": "Guangyangcheng has a long history, dating back over 2,000 years. In the Jin dynasty, this was Guangyang Town, and there were official alcohol monopoly and tax agencies."
    },
    {
        "id": 373,
        "name": "篱笆房 (Libafang)",
        "isTransfer": false,
        "lines": [
            "Fangshan Line"
        ],
        "origin": "The village was formed before the Ming Dynasty. Legend has it that the earliest villagers were refugees from Shandong. They built houses and fences by weaving 'liba' (fences) from branches, reeds, and other materials, hence the name.",
        "history": "The garlic produced in the village was once very famous, and there was a saying, 'the garlic of Libafang, the radishes of Xihongmen.'"
    },
    {
        "id": 374,
        "name": "长阳 (Changyang)",
        "isTransfer": false,
        "lines": [
            "Fangshan Line"
        ],
        "origin": "The village was formed before the Ming Dynasty and was first called 'Changyang,' which later evolved into 'Changyang.' In the Western Han Dynasty, 'Guangyang Prefecture' was already established here.",
        "history": "Changyang has been the throat for entering the capital since ancient times and has long been known as the 'throat of the Lu road.' In 1971, it was once renamed the 'Changyang Sino-Cambodian Friendship People's Commune.'"
    },
    {
        "id": 375,
        "name": "稻田 (Daotian)",
        "isTransfer": false,
        "lines": [
            "Fangshan Line"
        ],
        "origin": "The village was formed before the Ming Dynasty. Because it is located on the bank of the Yongding River, the terrain is low-lying, and irrigation is convenient, rice has been grown here since ancient times, hence the name.",
        "history": "Legend has it that in the early Ming Dynasty, a general with the surname Wang, to escape Zhu Yuanzhang's slaughter of meritorious officials, resigned from office and lived in seclusion here, turning the land into rice paddies, which was the beginning of rice cultivation here."
    },
    {
        "id": 376,
        "name": "大葆台 (Dabaotai)",
        "isTransfer": false,
        "lines": [
            "Fangshan Line"
        ],
        "origin": "Named after the 'Dabaotai' village that was once here.",
        "history": "In 1974, a large tomb of a Western Han prince of Guangyang (or Yan) and his wife was excavated here. It used the 'huangchang ticou' burial system, which was reserved for emperors, and caused a sensation at the time. It is now the Dabaotai Western Han Tomb Museum."
    },
    {
        "id": 377,
        "name": "郭公庄 (Guogongzhuang)",
        "isTransfer": true,
        "lines": [
            "Fangshan Line",
            "Line 9"
        ],
        "origin": "According to legend, this place was originally the estate of a eunuch (gonggong) with the surname Guo from the Ming Dynasty, so the village was named 'Guogongzhuang.'",
        "history": "Historically, this place was famous for growing peonies. The flowers were large and resembled the peonies of Luoyang, and they were at their peak during the Ming and Qing dynasties."
    },
    {
        "id": 378,
        "name": "昌平西山口 (Changping Xishankou)",
        "isTransfer": false,
        "lines": [
            "Changping Line"
        ],
        "origin": "This was one of the ten military defense passes of the Ming Tombs. Because it is located on the west side of the mausoleum area, it was named 'Xishankou' (West Mountain Pass).",
        "history": "In the Ming Dynasty, these passes all had city walls and water gates and were heavily guarded, forming a natural barrier to protect the imperial tombs."
    },
    {
        "id": 379,
        "name": "十三陵景区 (Ming Tombs Scenic Area)",
        "isTransfer": false,
        "lines": [
            "Changping Line"
        ],
        "origin": "Named because the Ming Tombs scenic area is not far to the northeast.",
        "history": "This place was formerly 'Jiantoucun.' The 'Taipingzidi Gaoqiaohui' (Taiping Children's Stilt Society) in the village was founded by the Manchu Lu Deyi in the first year of the Guangxu era of the Qing Dynasty and has a history of over 140 years. It is a municipal-level intangible cultural heritage."
    },
    {
        "id": 380,
        "name": "昌平 (Changping)",
        "isTransfer": false,
        "lines": [
            "Changping Line"
        ],
        "origin": "This place name began in the Western Han Dynasty and was named after the 'Marquis of Changping' established in the Han Dynasty, with the meaning of 'prosperous and peaceful.'",
        "history": "Changping county seat was moved several times. In the Ming Dynasty, to guard the Thirteen Tombs, 'Yong'an City' was built on the present old site, and the county seat was moved in. This place has long been known as the 'North Gate of the Capital.'"
    },
    {
        "id": 381,
        "name": "昌平东关 (Changping Dongguan)",
        "isTransfer": false,
        "lines": [
            "Changping Line"
        ],
        "origin": "Named for its location in the eastern outer city (guanxiang) of the old Changping county seat (Yong'an City).",
        "history": "Yong'an City was built during the Jingtai era of the Ming Dynasty and was a city with both military and administrative functions. In the 1950s, the ancient city wall was demolished, leaving only place names like Dongguan and Xiguan."
    },
    {
        "id": 382,
        "name": "北邵洼 (Beishaowa)",
        "isTransfer": false,
        "lines": [
            "Changping Line"
        ],
        "origin": "The village was formed in the Ming Dynasty and was initially a military colony, called 'Beishaotun.' Later, because the terrain was lower than the surrounding area, it evolved into 'Beishaowa.'",
        "history": "'Shao' is a homophone for 'shao' (sentry). This place may have been the site of a sentry post north of a Ming dynasty military camp."
    },
    {
        "id": 383,
        "name": "南邵 (Nanshao)",
        "isTransfer": false,
        "lines": [
            "Changping Line"
        ],
        "origin": "In the Yuan Dynasty, it was named after a surname and was called 'Shaojiazhuang.' In the early Ming Dynasty, a military colony was established here and was called 'Nanshaotun,' which later evolved into 'Nanshao.'",
        "history": "There was once an ancient temple, Huangshan Temple, in the village. It was moved here during the Yongle era of the Ming Dynasty. The halls were magnificent but were demolished in the 1970s."
    },
    {
        "id": 384,
        "name": "沙河高教园 (Shahe Higher Education Park)",
        "isTransfer": false,
        "lines": [
            "Changping Line"
        ],
        "origin": "Named for its location in the Shahe Higher Education Park.",
        "history": "This place was formerly known as 'Xiaozhai.' Legend has it that when Li Zicheng's army went south at the end of the Ming Dynasty, they set up camp here, hence the name."
    },
    {
        "id": 385,
        "name": "沙河 (Shahe)",
        "isTransfer": false,
        "lines": [
            "Changping Line"
        ],
        "origin": "Named after the confluence of the two tributaries of the Wenyu River, the Nanshahe and the Beishahe.",
        "history": "Legend has it that the Yongle Emperor of the Ming Dynasty disliked that the 'sha' in 'Shahe' was a homophone for 'zhu' (pig), which was a homophone for the imperial surname Zhu, and so he bestowed the name 'Jinhe' (Golden River), but this name did not catch on among the common people."
    },
    {
        "id": 386,
        "name": "巩华城 (Gonghuacheng)",
        "isTransfer": false,
        "lines": [
            "Changping Line"
        ],
        "origin": "During the Jiajing era of the Ming Dynasty, a new city was built on the old site of the 'Shahedian Temporary Palace.' The Jiajing Emperor bestowed the city name 'Gonghuacheng,' meaning 'to consolidate the great Ming Chinese empire.'",
        "history": "This city was a resting place for the Ming emperors on their way to offer sacrifices at the imperial tombs and was also a key town in the capital region. It was gradually abandoned after the Qing Dynasty. In 1932, the city was demolished, and now only the ruins of the city gate remain."
    },
    {
        "id": 387,
        "name": "朱辛庄 (Zhuxinzhuang)",
        "isTransfer": true,
        "lines": [
            "Changping Line",
            "Line 8"
        ],
        "origin": "Legend has it that when the Jiajing Emperor of the Ming Dynasty passed through here on his way to visit the imperial tombs, he saw that the villagers had the surname Zhu (in fact, it was Sha, but they lied to avoid a naming taboo) and that the scenery was elegant. He thus bestowed the name 'Zhujia Xinzhuang' (Zhu Family's New Village), which later evolved into 'Zhuxinzhuang.'",
        "history": "This place was once the birthplace of the 'Fifth Generation of Chinese directors,' the cradle of the new wave of Chinese cinema."
    },
    {
        "id": 388,
        "name": "生命科学园 (Life Science Park)",
        "isTransfer": false,
        "lines": [
            "Changping Line"
        ],
        "origin": "Named after the Zhongguancun Life Science Park was established here.",
        "history": "This place was formerly known as 'Dongbanbidian.' 'Banbidian' refers to a shop that is half storefront and half residence. This place was called 'Dongbanbidian' because it is located on the east side of a ditch."
    },
    {
        "id": 389,
        "name": "西二旗 (Xi'erqi)",
        "isTransfer": true,
        "lines": [
            "Changping Line",
            "Line 13"
        ],
        "origin": "In the Ming Dynasty, to defend against the northern Mongol forces, many horse pastures were set up in northern Beijing, and 'qi' (banner) was a grassroots unit of the army. This place was the garrison of two small banners (about 20 people) on the west side, hence the name.",
        "history": "Corresponding to Xi'erqi, there are also place names like Dong'erqi and Xisanqi, all of which are related to the stationing of troops and raising of horses in the Ming Dynasty."
    },
    {
        "id": 390,
        "name": "石厂 (Shichang)",
        "isTransfer": false,
        "lines": [
            "Line S1"
        ],
        "origin": "The village was formed before the Ming Dynasty. Because the nearby mountains abound in high-quality slate and stone materials, it has been a quarrying base for the construction of ancient buildings throughout the dynasties, hence the name.",
        "history": "The bluestone produced here is hard, fine-grained, and resistant to weathering and is hailed as the 'best in the world.' There was once a 'Shichangdongzhalan' in the village, and its gate lintel records that it was rebuilt during the Wanli era, which shows its long history."
    },
    {
        "id": 391,
        "name": "小园 (Xiaoyuan)",
        "isTransfer": false,
        "lines": [
            "Line S1"
        ],
        "origin": "The village was formed in the Ming Dynasty. This was once the vegetable garden of the ancient temple Jietai Temple in western Beijing, providing vegetables for the officials and wealthy people who came to listen to sutras and receive precepts. Later, the vegetable farmers settled here and formed a village called 'Xiaoyuan' (Small Garden).",
        "history": "In the Liao dynasty, Jietai Temple (then called Huiju Temple) became famous for Master Fajun's 'opening the altar to expound the precepts' and was very popular."
    },
    {
        "id": 392,
        "name": "上岸 (Shang'an)",
        "isTransfer": false,
        "lines": [
            "Line S1"
        ],
        "origin": "The village was formed in the Ming Dynasty. This was once an important ferry crossing on the Yongding River. After disembarking, people did not know the name of the place, so they called it 'Shang'an' (Go Ashore).",
        "history": "Another theory is that this place was originally named 'Shang'an Village.' Because the Yongding River often flooded to the edge of the village, it was also called 'Shang'an.' There are ancient ginkgo trees from the Liao and Song dynasties in the village, which bear witness to its long history."
    },
    {
        "id": 393,
        "name": "栗园庄 (Liyuanzhuang)",
        "isTransfer": false,
        "lines": [
            "Line S1"
        ],
        "origin": "The village was formed in the Ming Dynasty. This was originally a tenant estate of Tanzhe Temple. The ancient temple Fengfusi in the village was a subordinate temple of Tanzhe Temple. Because there were many chestnut trees by the temple, it was named 'Liyuanzhuang' (Chestnut Garden Village).",
        "history": "The tomb of Tan Xinpei, a great master of Peking Opera, is in this village. In his later years, he asked the abbot of Jietai Temple for permission to be buried in the temple's incense land so that he could be protected by Zen Buddhism after his death."
    },
    {
        "id": 394,
        "name": "桥户营 (Qiaohuying)",
        "isTransfer": false,
        "lines": [
            "Line S1"
        ],
        "origin": "There are two origins: one says that in ancient times, there was a wooden bridge over the Yongding River, and a family with the surname Shi was responsible for looking after it. Later, this place became a settlement for qiaohu (bridge keepers), hence the name; another says that the village was surrounded by many ditches, and one had to cross a bridge to enter the village, hence the name.",
        "history": "There was once a Yaowangmiao (Medicine King Temple) in the village, and the bronze chime in the temple records the village name as 'Qiaoguying.'"
    },
    {
        "id": 395,
        "name": "四道桥 (Sidaoqiao)",
        "isTransfer": false,
        "lines": [
            "Line S1"
        ],
        "origin": "The village was formed in the Ming Dynasty and was originally rented land of Tanzhe Temple. In the past, a large canal diverted from the Yongding River was divided into four tributaries here, and a small bridge was built over each tributary, hence the name.",
        "history": "This was a grain-producing area on the west bank of the Yongding River and was once known as the 'rice country of the Western Hills.' It was historically relatively prosperous and had the reputation of being the 'first post station of the Western Hills.'"
    },
    {
        "id": 396,
        "name": "金安桥 (Jin'anqiao)",
        "isTransfer": true,
        "lines": [
            "Line S1",
            "Line 6"
        ],
        "origin": "Named by taking one character each from 'Jindingjie' and 'Beixin'an,' as it is located between them.",
        "history": "Jindingjie is named after the nearby Jinding Mountain; Beixin'an originates from the Yuan Dynasty and was named to pray for auspiciousness. The bridge was first built in 1970 and was once called the Beixin'an Interchange."
    },
    {
        "id": 397,
        "name": "苹果园 (Pingguoyuan)",
        "isTransfer": true,
        "lines": [
            "Line S1",
            "Line 1",
            "Line 6"
        ],
        "origin": "This place was first called 'Apple Village' starting in the Ming Dynasty. At that time, 'fruit households' who migrated from Shanxi to western Beijing were responsible for growing fruit trees for the royal family, and this was one of their villages. In the Republic of China period, it was called 'Pingguoyuan Village,' and the subway station was named after it during construction.",
        "history": "After the fall of the Ming Dynasty, the apple trees were all cut down, and this place became a training ground for the Qing Eight Banners soldiers. In the 1950s, Shougang Steel built a dormitory area here."
    },
    {
        "id": 398,
        "name": "香山 (Xiangshan)",
        "isTransfer": false,
        "lines": [
            "Xijiao Line"
        ],
        "origin": "There are three origins: one says that there are two huge rocks on the top of the mountain that look like 'incense burners,' and on cloudy and rainy days, they are shrouded in clouds and mist, hence the name 'Xianglushan' (Incense Burner Mountain), or 'Xiangshan' for short; another says that in ancient times, there were 100,000 apricot trees here, and when they bloomed, their fragrance filled the air for ten li, hence the name; a third says that it is related to the introduction of Buddhism, and many high mountains with Buddhist temples are called 'Xiangshan.'",
        "history": "Since the Jin dynasty, the imperial family has built gardens here. After being expanded in the 10th year of the Qianlong era (1745), it was named 'Jingyiyuan' (Garden of Tranquility and Pleasure), and there were 'Twenty-Eight Sights' in the garden."
    },
    {
        "id": 399,
        "name": "植物园 (Botanical Garden)",
        "isTransfer": false,
        "lines": [
            "Xijiao Line"
        ],
        "origin": "Named for its proximity to the Beijing Botanical Garden.",
        "history": "In the Botanical Garden is the ancient 'Wofosi' (Temple of the Reclining Buddha), which was first built in the Tang Dynasty. In the temple is a bronze statue of the reclining Buddha Sakyamuni, which was cast in the Yuan Dynasty. The Cao Xueqin Memorial Hall is also located in the garden. According to research, Cao Xueqin lived here in his later years and wrote 'Dream of the Red Chamber.'"
    },
    {
        "id": 400,
        "name": "万安 (Wan'an)",
        "isTransfer": false,
        "lines": [
            "Xijiao Line"
        ],
        "origin": "Named for its proximity to Wan'an Cemetery. The cemetery, in turn, was named because it is located in 'Wan'anli.' 'Wan'anli' was named because it has 'Wan'an Mountain' to its west.",
        "history": "Wan'an Cemetery was built in 1928 and is the first modern cemetery in Beijing's history. It was founded by officials of the Beiyang government, such as Jiang Houbin. Many modern and contemporary famous people, such as Li Dazhao and Zhu Ziqing, are buried here."
    },
    {
        "id": 401,
        "name": "茶棚 (Chapeng)",
        "isTransfer": false,
        "lines": [
            "Xijiao Line"
        ],
        "origin": "This was a place on the old incense road to the Niangniangmiao (Goddess Temple) on Miaofeng Mountain, providing tea and rest for pilgrims. It was called 'Shechapeng' (Charity Tea Shed), or 'Chapeng' for short.",
        "history": "'Shechapeng' was fully named 'Wanyuan Shechapeng' and was built during the Guangxu era of the Qing Dynasty. It was a charity run by the Li family. During the Miaofeng Mountain temple fair in April each year, there was an endless stream of pilgrims."
    },
    {
        "id": 402,
        "name": "颐和园西门 (Summer Palace West Gate)",
        "isTransfer": false,
        "lines": [
            "Xijiao Line"
        ],
        "origin": "Named for its location outside the west gate of the Summer Palace.",
        "history": "The predecessor of the Summer Palace was the 'Qingyiyuan' (Garden of Clear Ripples), which was built in the 15th year of the Qianlong era (1750). In 1860, it was burned down by the Anglo-French allied forces. Later, Cixi misappropriated naval funds to rebuild it and renamed it 'Yiheyuan' (Garden of Nurturing Harmony), with the meaning of 'nurturing one's old age and peace under heaven.'"
    },
    {
        "id": 403,
        "name": "巴沟 (Bagou)",
        "isTransfer": true,
        "lines": [
            "Xijiao Line",
            "Line 10"
        ],
        "origin": "Historically, this area was rich in springs, forming eight large ditches. People built a village by the water and called it 'Bagoucun' (Eight Ditches Village). In the Ming Dynasty, it became 'Bagou' through a homophone.",
        "history": "In the late 1990s, when this area was being developed, the developer considered 'Bagou' to be inelegant and took the names of the nearby 'Wanquanzhuang' and 'Liulangzhuang' and combined them to name the residential area 'Wanliu.' Later, at the suggestion of the public, the subway station was restored to the more historical name 'Bagou.'"
    },
    {
        "id": 404,
        "name": "东直门 (Dongzhimen)",
        "isTransfer": true,
        "lines": [
            "Capital Airport Express",
            "Line 2",
            "Line 13"
        ],
        "origin": "In the Yuan Dynasty, it was called 'Chongrenmen.' In the Ming Dynasty, it was renamed 'Dongzhimen,' taking the meaning 'eastern virtue belongs to wood, which is spring.'",
        "history": "In the old days, most of the timber, bricks, and tiles needed by the capital were transported through this gate, hence it was known as the 'Material Gate' and 'Brick and Tile Gate.' The gate tower was demolished in 1969 for the construction of the subway."
    },
    {
        "id": 405,
        "name": "三元桥 (Sanyuanqiao)",
        "isTransfer": true,
        "lines": [
            "Capital Airport Express",
            "Line 10"
        ],
        "origin": "There are three origins: one says it was named after the 'Sanyuan'an' (or Sanyuan Temple) that was once here; another says it was named by taking 'san' (three) from 'Third Ring Road,' 'intersection of three main roads,' and the homophone of 'yuan.'",
        "history": "No relevant information available at the moment."
    }
];

// Subway Line Information
const lineInfoEn = {
    "Line 1": { color: "#c23a3d", name: "Line 1" },
    "Line 2": { color: "#0162ad", name: "Line 2" },
    "Line 3": { color: "#ffc425", name: "Line 3" },
    "Line 4": { color: "#009d3c", name: "Line 4" },
    "Line 5": { color: "#a12830", name: "Line 5" },
    "Line 6": { color: "#d4a825", name: "Line 6" },
    "Line 7": { color: "#f7931e", name: "Line 7" },
    "Line 8": { color: "#009a3a", name: "Line 8" },
    "Line 9": { color: "#93c83b", name: "Line 9" },
    "Line 10": { color: "#009b7c", name: "Line 10" },
    "Line 11": { color: "#7e5229", name: "Line 11" },
    "Line 12": { color: "#1a9431", name: "Line 12" },
    "Line 13": { color: "#f7b500", name: "Line 13" },
    "Line 14": { color: "#d4a825", name: "Line 14" },
    "Line 15": { color: "#612f7b", name: "Line 15" },
    "Line 16": { color: "#4c8737", name: "Line 16" },
    "Line 17": { color: "#ee6618", name: "Line 17" },
    "Line 19": { color: "#f4c430", name: "Line 19" },
    "Batong Line": { color: "#d73c7e", name: "Batong Line" },
    "Changping Line": { color: "#d73c7e", name: "Changping Line" },
    "Daxing Line": { color: "#f7b500", name: "Daxing Line" },
    "Fangshan Line": { color: "#f7b500", name: "Fangshan Line" },
    "Yizhuang Line": { color: "#f7b500", name: "Yizhuang Line" },
    "Yanfang Line": { color: "#dc6016", name: "Yanfang Line" },
    "Line S1": { color: "#888888", name: "Line S1" },
    "Xijiao Line": { color: "#a8c8e1", name: "Xijiao Line" },
    "Capital Airport Express": { color: "#8da2bd", name: "Capital Airport Express" }
};

// Utility Functions
function getAllLines() {
    // Complete list of Beijing subway lines, arranged in order
    const allLines = [
        'Line 1', 'Line 2', 'Line 4', 'Line 5', 'Line 6', 'Line 7', 'Line 8', 'Line 9', 'Line 10',
        'Line 13', 'Line 14', 'Line 15', 'Line 16', 'Line 17', 'Line 19', 'Line S1', 'Changping Line', 'Yizhuang Line',
        'Fangshan Line', 'Yanfang Line', 'Daxing Line', 'Airport Line', 'Xijiao Line', 'Batong Line', 'Shunyi Line', 'Mentougou Line'
    ];
    return allLines;
}

function getStationsByLine(lineName) {
    return stationDataEn.filter(station => station.lines.includes(lineName));
}

function searchStations(query) {
    const lowerQuery = query.toLowerCase();
    return stationDataEn.filter(station =>
        station.name.toLowerCase().includes(lowerQuery)
    );
}

function getRandomStation() {
    const randomIndex = Math.floor(Math.random() * stationDataEn.length);
    return stationDataEn[randomIndex];
}

function getStationById(id) {
    return stationDataEn.find(station => station.id === id);
}

function getStationByName(name) {
    return stationDataEn.find(station => station.name === name);
}

function getNextStation(currentStation, lineName) {
    const lineStations = getStationsByLine(lineName);
    const currentIndex = lineStations.findIndex(station => station.id === currentStation.id);

    if (currentIndex === -1) return null;

    const nextIndex = (currentIndex + 1) % lineStations.length;
    return lineStations[nextIndex];
}

function getPrevStation(currentStation, lineName) {
    const lineStations = getStationsByLine(lineName);
    const currentIndex = lineStations.findIndex(station => station.id === currentStation.id);

    if (currentIndex === -1) return null;

    const prevIndex = currentIndex === 0 ? lineStations.length - 1 : currentIndex - 1;
    return lineStations[prevIndex];
}
