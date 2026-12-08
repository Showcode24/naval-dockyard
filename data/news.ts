//data structure for the News Page
type Article = {
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  image: string;
  additionalImages?: string[];
  date: string;
  author?: string;
  category: string;
};

// Parses dates such as "September 3, 2025" and ranges such as "November 12–13, 2025"
// (a range sorts by its first day). Unparseable dates sort last instead of breaking the sort.
export const parseArticleDate = (date: string): number => {
  const time = new Date(date.replace(/(\d+)\s*[–-]\s*\d+/, "$1")).getTime();
  return Number.isNaN(time) ? 0 : time;
};

const sortByNewestDate = (a: Article, b: Article): number =>
  parseArticleDate(b.date) - parseArticleDate(a.date);

// All articles in one array
const allArticles: Article[] = [
  {
  "title": "Naval Dockyard Limited Hosts 55th Pakistan Navy Staff Course Delegation",
  "slug": "55th-pakistan-navy-staff-course-visit-ndl-2026",
  "excerpt": "Naval Dockyard Limited hosted the delegation of the 55th Pakistan Navy Staff Course on 5 February 2026, as part of activities aimed at fostering professional engagement and strengthening strategic partnerships in maritime operations and engineering.",
  "content": "Naval Dockyard Limited (NDL) hosted the delegation of the 55th Pakistan Navy Staff Course on Wednesday, 5 February 2026, in what was described as a proud and significant engagement.\n\nThe visit featured structured briefs, guided tours, and detailed insights into the operations and activities of the Dockyard. These engagements provided the delegation with a comprehensive understanding of NDL’s core functions, capabilities, and contributions to maritime engineering and operations.\n\nDuring the interaction, emphasis was placed on the Dockyard’s commitment to excellence, innovation, and operational efficiency in support of naval and maritime requirements. The delegation was taken through key areas of the yard, offering first-hand exposure to ongoing projects and technical processes.\n\nThe visit further served as a platform for professional exchange and mutual understanding, reinforcing strategic partnerships and strengthening ties between Naval Dockyard Limited and the Pakistan Navy.",
  "image": "/images/img/pakistan-navy-staff-course-visit-01.jpeg",
  "additionalImages": [
    "/images/img/pakistan-navy-staff-course-visit-02.jpeg",
    "/images/img/pakistan-navy-staff-course-visit-03.jpeg",
    "/images/img/pakistan-navy-staff-course-visit-04.jpeg",
    "/images/img/pakistan-navy-staff-course-visit-05.jpeg",
    "/images/img/pakistan-navy-staff-course-visit-06.jpeg",
  ],
  "date": "February 5, 2026",
  "author": "Info",
  "category": "Official Visits"
},

  {
  "title": "Commandant, Nigerian Armed Forces Resettlement Centre Pays Courtesy Visit to Naval Dockyard Limited",
  "slug": "nafrc-commandant-courtesy-visit-ndl-2026",
  "excerpt": "The Commandant of the Nigerian Armed Forces Resettlement Centre (NAFRC), Oshodi, Air Vice Marshal Nnaemeke Ignatius Ilo, paid a courtesy visit to Naval Dockyard Limited on January 23, 2026, to strengthen ties and explore areas of institutional collaboration.",
  "content": "The Commandant of the Nigerian Armed Forces Resettlement Centre (NAFRC), Oshodi, Air Vice Marshal Nnaemeke Ignatius Ilo, paid a courtesy visit to Naval Dockyard Limited (NDL) on Friday, January 23, 2026.\n\nThe visit provided an opportunity for familiarization and constructive engagement between both institutions, with discussions centered on identifying potential areas of collaboration. Emphasis was placed on fostering a strong working relationship that would be mutually beneficial.\n\nIn his remarks, Air Vice Marshal Ilo underscored the importance of inter-agency cooperation and expressed NAFRC’s keen interest in partnering with Naval Dockyard Limited. He highlighted the potential of leveraging NDL’s engineering expertise and technical services to support the training and resettlement objectives of the Centre.\n\nThe management of Naval Dockyard Limited welcomed the Commandant and reiterated the Dockyard’s readiness to collaborate in areas aligned with its core competencies, particularly in engineering support and technical capacity development.\n\nThe courtesy visit reinforced the shared commitment of both institutions to collaboration, capacity building, and the effective utilization of technical expertise in support of national defence and resettlement initiatives.",
  "image": "/images/img/nafrc-courtesy-visit-01.JPG",
  "additionalImages": [
    "/images/img/nafrc-courtesy-visit-02.JPG",
    "/images/img/nafrc-courtesy-visit-03.JPG",
    "/images/img/nafrc-courtesy-visit-04.JPG",
    "/images/img/nafrc-courtesy-visit-05.JPG"
  ],
  "date": "January 23, 2026",
  "author": "Info",
  "category": "Official Visits"
},

  {
  "title": "Flag Officer Commanding Western Naval Command Pays Courtesy Visit to Naval Dockyard Limited",
  "slug": "foc-western-naval-command-courtesy-visit-ndl-2026",
  "excerpt": "The Flag Officer Commanding Western Naval Command, Rear Admiral Abubakar Abdulahi Mustapha, paid a courtesy visit to the Admiral Superintendent, Naval Dockyard Limited, on January 8, 2026, aimed at strengthening institutional collaboration and enhancing operational capabilities.",
  "content": "The Flag Officer Commanding Western Naval Command, Rear Admiral Abubakar Abdulahi Mustapha GSS, psc+, MSc, MA, USNI, mni, paid a courtesy visit to the Admiral Superintendent, Naval Dockyard Limited, on Thursday, January 8, 2026.\n\nThe visit was part of ongoing efforts to strengthen the existing professional relationship between the Western Naval Command and Naval Dockyard Limited. During the engagement, discussions focused on fostering closer collaboration to enhance operational efficiency, maintenance support, and overall naval capabilities.\n\nRear Admiral Mustapha emphasized the strategic importance of Naval Dockyard Limited to the Nigerian Navy, particularly in supporting fleet readiness and sustaining maritime operations within the Western Naval Command’s area of responsibility.\n\nThe Admiral Superintendent, Naval Dockyard Limited, expressed appreciation for the visit and reaffirmed the Dockyard’s commitment to providing timely, high-quality technical support and services in line with the Navy’s operational objectives.\n\nThe courtesy call further reinforced the shared commitment of both institutions to deepening cooperation, strengthening capacity, and advancing the Nigerian Navy’s mission readiness.",
  "image": "/images/img/wnc-courtesy-visit-01.JPG",
  "additionalImages": [
    "/images/img/wnc-courtesy-visit-02.JPG",
    "/images/img/wnc-courtesy-visit-03.JPG",
    "/images/img/wnc-courtesy-visit-04.JPG",
    "/images/img/wnc-courtesy-visit-05.JPG",
    "/images/img/wnc-courtesy-visit-06.JPG"
  ],
  "date": "January 8, 2026",
  "author": "Info",
  "category": "Official Visits"
},
  {
  "title": "Naval Dockyard Limited End of Year Celebrations and Award Night 2025 recognizes excellence and outstanding contributions",
  "slug": "ndl-award-night-2025",
  "excerpt": "Naval Dockyard Limited held its annual Dinner and Award Night on December 18, 2025, celebrating a productive year while recognizing and rewarding deserving personnel, staff, and partners for their outstanding contributions to the yard's success.",
  "content": "As part of the end-of-year activities for 2025, Naval Dockyard Limited held a prestigious Dinner and Award Night on December 18, 2025. The occasion served as a social function to unwind from a very busy and productive business year, while recognizing and rewarding excellence among deserving personnel, staff, and partners of the yard.\n\nThe programme aligns with the philosophy of the Chief of the Naval Staff, Vice Admiral Idi Abbas (Admiralty Medal), who sincerely believes in recognizing and rewarding excellence. This commitment to acknowledging outstanding performance has become a cornerstone of the Nigerian Navy's approach to personnel motivation and organizational development.\n\nThe dress theme for the evening was National Traditional wears and outfits, creating a vibrant display of Nigeria's rich cultural heritage. Guests were treated to a diverse menu featuring several local and international cuisines, ensuring a memorable culinary experience for all attendees.\n\nThe highlight of the evening was the award ceremony honoring deserving individuals who have served the yard with distinction. Awards were presented to staff who have distinguished themselves in character and productivity across various departments, celebrating their exceptional contributions to Naval Dockyard Limited's success.\n\nThe occasion was graced by distinguished personalities from both the military and private sectors. The Special Guest of Honour, Air Vice Marshal IN ILO, delivered an inspiring address in which he expressed surprise, happiness, and amazement at the level of work being carried out at NDL. He encouraged everyone to continue giving their best for the growth of the yard, reinforcing the importance of sustained excellence and dedication.\n\nIt was a joyous occasion filled with celebration, camaraderie, and abundant refreshments, as attendees enjoyed the festive atmosphere and reflected on a year of remarkable achievements.",
  "image": "/images/img/award-night-01.JPG",
  "additionalImages": [
    "/images/img/award-night-02.JPG",
    "/images/img/award-night-03.JPG",
    "/images/img/award-night-04.JPG",
    "/images/img/award-night-05.JPG",
    "/images/img/award-night-06.JPG"
  ],
  "date": "December 18, 2025",
  "author": "Info",
  "category": "Events"
},
  {
  "title": "Admiral Superintendent Naval Dockyard Limited Novelty Volleyball Match celebrates sportsmanship and teamwork",
  "slug": "ndl-novelty-volleyball-match-2025",
  "excerpt": "The Naval Dockyard Limited Spikers emerged victorious in an exciting novelty volleyball match against the Dodan Warriors, as part of end-of-year activities aimed at fostering team spirit, mental sharpness, and overall well-being.",
  "content": "As part of the end-of-year activities for 2025, Naval Dockyard Limited hosted a thrilling Novelty Volleyball Match on December 17, 2025, which was played and enjoyed with great enthusiasm, fellowship, and sportsmanship between the Naval Dockyard Limited Spikers Team and the Dodan Warriors.\n\nThe match began with an inspiring opening remark from the Admiral Superintendent Naval Dockyard Limited, Rear Admiral IE Shehu. Following his address, the athletes were warmly greeted with handshakes from the ASNDL and other senior officers present, lifting the team spirit of the athletes and setting an encouraging tone for the competition.\n\nThe competition was designed to foster strong team spirit, enhance mental sharpness and alertness, and promote overall health and well-being among participants. It was also tailored to the vision of the Admiral Superintendent to celebrate sportsmanship and teamwork, thereby strengthening the bonds that unite all participants and athletes.\n\nThe volleyball match delivered an exciting finish, ending in triumph for the NDL Spikers as champions, who secured victory with two straight wins over the Dodan Warriors. The dominant performance showcased the dedication, discipline, and athletic prowess of the winning team.\n\nA vote of thanks was given by Commodore OA Teniola, who served as Chairman of the Planning Committee. The event concluded on a high note, celebrating athleticism, mutual support, team spirit, discipline, and passion. The occasion was commemorated with a group photograph featuring all players, match officials, senior officers, and the ASNDL, capturing the camaraderie and unity that defined this memorable sporting event.",
  "image": "/images/img/admiralty-cup-01.jpeg",
  "additionalImages": [
    "/images/img/admiralty-cup-02.jpeg",
    "/images/img/admiralty-cup-03.jpeg",
    "/images/img/admiralty-cup-04.jpeg",
    "/images/img/admiralty-cup-05.jpeg",
    "/images/img/admiralty-cup-06.jpeg",
    "/images/img/admiralty-cup-07.jpeg"
  ],
  "date": "December 17, 2025",
  "author": "Info",
  "category": "Sports"
},
  {
    "title":
      "Nigeria Society of Engineers annual conference highlights Naval Dockyard’s role in engineering the Blue Economy",
    "slug": "ndl-nse-conference-2025",
    "excerpt":
      "Rear Admiral IE Shehu represented Naval Dockyard Limited at the NSE Annual Conference, joining national engineering leaders to discuss the Blue Economy and its impact on Nigeria’s development.",
    "content":
      "The Nigeria Society of Engineers (NSE) Annual Conference brought together the nation’s foremost engineering professionals, creating a dynamic platform for dialogue, innovation, and collaboration. Among the distinguished participants was the Admiral Superintendent Naval Dockyard Limited, Rear Admiral IE Shehu, who featured as a key panelist during the high-level sessions.\n\nWith more than 10,000 delegates in attendance, the conference focused on the theme of engineering the Blue Economy for sustainable national growth. Rear Admiral Shehu’s contributions underscored the increasingly critical intersection between naval innovation, maritime security, and economic development.\n\nHis participation highlighted the Nigerian Navy’s expanding influence beyond traditional security roles, demonstrating how defense-led engineering capabilities can drive industrial development, maritime infrastructure growth, and broader national prosperity. The engagement reinforced Naval Dockyard Limited’s commitment to advancing Nigeria’s Blue Economy through technical expertise, capacity building, and strategic partnerships.\n\nThe conference not only celebrated engineering excellence but also reaffirmed the essential role of the Navy in shaping the nation’s maritime future.",
    "image": "/images/img/nse-01.jpeg",
    "additionalImages": [
      "/images/img/nse-02.jpeg",
      "/images/img/nse-03.jpeg",
      "/images/img/nse-04.jpeg",
      "/images/img/nse-05.jpeg",
      "/images/img/nse-06.jpeg",
      "/images/img/nse-07.jpeg",
    ],
    "date": "December 2, 2025",
    "author": "Info",
    "category": "Maritime",
  },
  {
    "title":
      "Naval Dockyard Limited Celebrates Shipping of Stripes for Newly Promoted Officers",
    "slug": "ndl-shipping-of-stripes-2025",
    "excerpt":
      "Naval Dockyard Limited hosted a prestigious ceremony to honour the newly promoted officers, Captain OEA Izilein and Captain O Teniola, as they received their stripes and advanced to the rank of Commodore.",
    "content":
      "The Naval Dockyard Limited (NDL) recently staged a remarkable ceremony in honour of two distinguished officers—Captain OEA Izilein and Captain O Teniola—as they were decorated with their new ranks following their promotion to Commodore. The advancement marks a significant milestone in their naval careers, earned through years of dedication, professionalism, and steadfast leadership.\n\nPresiding over the ceremony, the Chief of Naval Staff, Vice Admiral Idi Abbas, applauded the officers for their exemplary service and urged them to continue upholding the high standards that define the Nigerian Navy. He emphasized that their new responsibilities would further strengthen the Service’s leadership capacity and strategic direction.\n\nThe event was graced by the Admiral Superintendent Naval Dockyard Limited, Rear Admiral IE Shehu, senior naval officers, and an enthusiastic gathering of family members, friends, and well-wishers. Their presence heightened the celebratory atmosphere, reflecting pride, unity, and collective achievement.\n\nThe ceremony radiated joy and camaraderie as all in attendance commemorated the officers’ accomplishments. It served not only as a recognition of personal success but also as a testament to NDL’s enduring commitment to excellence, growth, and the continuous development of naval leadership.",
    "image": "/images/img/stripe-07.jpg",
    "additionalImages": [
      "/images/img/stripe-01.jpg",
      "/images/img/stripe-02.jpg",
      "/images/img/stripe-03.jpg",
      "/images/img/stripe-04.jpg",
      "/images/img/stripe-05.jpg",
      "/images/img/stripe-06.jpg",
      "/images/img/stripe-07.jpg",
    ],
    "date": "December 3, 2025",
    "author": "Info",
    "category": "Maritime",
  },
  {
    "title":
      "Naval Dockyard Limited conducts free medical rhapsody as part of the Nigerian Navy 2025 end-of-year activities",
    "slug": "ndl-medical-rhapsody-2025",
    "excerpt":
      "Naval Dockyard Limited delivered a comprehensive free medical outreach at the Oniru Palace, providing essential healthcare services to residents as part of the Nigerian Navy’s 2025 End-of-Year Activities.",
    "content":
      "Naval Dockyard Limited (NDL) extended critical healthcare services to the Oniru community through a free Medical Rhapsody held at the Oniru Palace, Victoria Island. The initiative formed a key part of the Nigerian Navy’s 2025 End-of-Year Activities and aligned with ongoing Civil-Military Cooperation (CIMIC) efforts designed to support host communities.\n\nSpeaking on behalf of the Admiral Superintendent Naval Dockyard Limited, Rear Admiral Ibrahim Ele-ojo Shehu, the General Manager Plans, Commodore IU Agwu, highlighted that the medical outreach was structured to offer free medical services, enhance health awareness, and deepen civil-military relations. He noted that the programme underscores the Nigerian Navy’s commitment to fostering goodwill and delivering meaningful, people-focused interventions.\n\nResidents in attendance benefited from free medical consultations, diagnosis and treatment of common ailments, health education covering hypertension, nutrition, preventive care, and lifestyle-related conditions. The outreach also featured the distribution of essential medications and health items to support continued wellness.\n\nThe strong turnout reflected the community’s confidence in the initiative and reinforced the Navy’s longstanding commitment to improving public welfare. The exercise further strengthened mutual trust and showcased Naval Dockyard Limited’s dedication to impactful and sustainable social support.",
    "image": "/images/img/medical-12.JPG",
    "additionalImages": [
      "/images/img/medical-01.JPG",
      "/images/img/medical-02.JPG",
      "/images/img/medical-03.JPG",
      "/images/img/medical-04.JPG",
      "/images/img/medical-05.JPG",
      "/images/img/medical-06.JPG",
      "/images/img/medical-07.JPG",
      "/images/img/medical-08.JPG",
      "/images/img/medical-09.JPG",
      "/images/img/medical-10.JPG",
      "/images/img/medical-11.JPG",
    ],
    "date": "December 2, 2025",
    "author": "Info",
    "category": "Maritime",
  },

  {
    "title":
      "Handing Over of Benin Navy Ship (BNS) MATELOT BRICE KPOMASSE at Naval Dockyard Limited",
    "slug": "bns-matelot-brice-kpomasse-handover-ndl",
    "excerpt":
      "On November 12–13, 2025, Naval Dockyard Limited successfully handed over BNS MATELOT BRICE KPOMASSE to the Benin Navy after comprehensive maintenance and upgrades, marking another milestone in the long-standing partnership between both Navies.",
    "content":
      '<p>Naval Dockyard Limited (NDL) successfully conducted the formal handover of the Benin Navy Ship (BNS) MATELOT BRICE KPOMASSE (MBK) on Wednesday, November 12, 2025, with the vessel departing the following day, Thursday, November 13, 2025. This momentous event marked a major milestone in the enduring partnership between the Nigerian Navy and the Republic of Benin Navy, celebrating the completion of extensive maintenance efforts that restored BNS MBK to full operational readiness.</p><p>The project, which spanned several months, involved a series of technical upgrades, refits, and collaborative engineering interventions. Present at the ceremony was the Special Guest of Honour, Chief of Naval Staff of the Benin Navy, Commodore Hounkpatin Dossa, who was represented by the Director of Military Organization and Personnel, Captain Idrissou Mohnamed. Also in attendance were the Chief Host, ASNDL Rear Admiral I.E. Shehu, senior officers from both the Dockyard and the Benin Navy, officers, and guests. All attendees were warmly welcomed by Lieutenant J.R. Atim-Ebim, who served as the Master of Ceremony.</p><p>In his welcome address, the ASNDL expressed his delight at the successful completion of the project, noting that it further strengthens the cooperation between the Nigerian Navy and the Benin Navy. He emphasized that such achievements also advance the Nigerian Navy\'s commitment to nurturing strategic partnerships with African Navies, in alignment with the mission, vision, and strategic directives of the Chief of Naval Staff, Vice Admiral I. Abbas (Admiralty Medal).</p><p>Following this, the Project Coordinator, Captain J.O. Orji, delivered a comprehensive brief outlining the various refits, overhauls, and restoration works carried out on BNS MBK. These included sandblasting, cropping and re-plating of the hull, dye penetrant and magnetic particle testing, main deck restoration, engine room interior refurbishment, overhaul of main engines and generators, gearbox overhauls, repairs of navigation and communication systems, restoration of compartments and living spaces, installation of a new air-conditioning system, overhaul of the bridge console, and sea trials, among several other critical repairs.</p><p>After the technical brief, the representative of the Benin Navy Chief of Naval Staff addressed the gathering. He conveyed the Commodore\'s heartfelt appreciation to the Dockyard for its meticulous work and dedication in restoring BNS MBK to optimal operational condition, highlighting the professionalism and commitment demonstrated throughout the project.</p><h2>Media Coverage & References</h2><p>The successful handover of BNS MATELOT BRICE KPOMASSE received extensive media coverage across reputable national platforms. Detailed reports and analyses can be found via the following sources:</p><ul><li><a href="https://www.vanguardngr.com/2025/11/nigerias-naval-dockyard-completes-third-refit-for-benin-navy-ship/" target="_blank" rel="noopener noreferrer">Vanguard: Nigeria\'s Naval Dockyard completes third refit for Benin Navy ship</a></li><li><a href="https://www.thisdaylive.com/2025/11/13/nigerian-naval-dockyard-completes-overhaul-hands-over-benin-navy-ship/" target="_blank" rel="noopener noreferrer">ThisDay Live: Nigerian Naval Dockyard completes overhaul, hands over Benin Navy ship</a></li><li><a href="https://nationalwire.com.ng/nigerian-navy-hands-over-refitted-ship-to-benin-republic/" target="_blank" rel="noopener noreferrer">National Wire: Nigerian Navy hands over refitted ship to Benin Republic</a></li><li><a href="https://hybridnewsng.com/2025/11/13/matelot-brice-kpomasse-nigerian-navy-hands-over-refit-benin-navy-ship-strengthens-regional-maritime-cooperation/" target="_blank" rel="noopener noreferrer">Hybrid News: Strengthening regional maritime cooperation</a></li><li><a href="https://www.vanguardngr.com/2025/11/african-nations-seek-partnership-with-nigerias-naval-dockyard-for-ship-maintenance/" target="_blank" rel="noopener noreferrer">Vanguard (Feature): African nations seek partnership with Nigeria\'s Naval Dockyard</a></li><li><a href="https://reelzznewzz24.blogspot.com/2025/11/international-standard-practices-our.html" target="_blank" rel="noopener noreferrer">Reelzz News: International standard practices and regional cooperation</a></li><li><a href="https://www.thisdaylive.com/2025/11/14/nigerian-navy-formally-hands-over-refitted-benin-vessel-opens-talk-with-gabon-equatorial-guinea-and-congo-navies/" target="_blank" rel="noopener noreferrer">ThisDay Live (Follow-up Report): Nigerian Navy hands over refitted Benin vessel, opens talks with regional navies</a></li><li><a href="https://thenationonlineng.net/revamped-benin-navy-warship-departs-lagos-on-homeward-voyage/" target="_blank" rel="noopener noreferrer">The Nation: Revamped Benin Navy warship departs Lagos</a></li><li><a href="https://youtu.be/2N0x9za5YnA" target="_blank" rel="noopener noreferrer">Video report</a></li></ul>',
    "image": "/images/img/bns-mbk-01.jpg",
    "additionalImages": [
      "/images/img/bns-mbk-01.jpg",
      "/images/img/bns-mbk-02.jpg",
      "/images/img/bns-mbk-03.jpg",
      "/images/img/bns-mbk-04.jpg",
      "/images/img/bns-mbk-05.jpg",
      "/images/img/bns-mbk-06.jpg",
    ],
    "date": "November 12–13, 2025",
    "author": "Info",
    "category": "Maritime",
  },

  {
    title:
      "Naval Dockyard Limited Showcases Engineering Prowess at African Chiefs of Defense Conference",
    slug: "ndl-achod-2025-showcase",
    excerpt:
      "From August 25–27, 2025, Naval Dockyard Limited made a powerful statement at the African Chiefs of Defense Conference in Abuja, showcasing its homegrown shipbuilding capabilities and unveiling future projects.",
    content:
      "From August 25th to 27th, 2025, Abuja became the epicenter of African defense collaboration as it hosted the African Chiefs of Defense Conference (ACHOD). This vital forum brought together the continent’s top military leaders with a dual mission: confronting complex transnational security threats and empowering nations to effectively address their domestic security challenges.\n\nA defining highlight of the event was the impressive exhibition by Nigeria’s Naval Dockyard Limited (NDL). Taking center stage, NDL showcased its formidable engineering prowess and state-of-the-art facilities, making a powerful statement of national capability. The centerpiece of the display featured detailed models of three iconic vessels—NNS ANDONI, NNS KARADUWA, and NNS OJI. These vessels carry profound significance as they were entirely designed, built, and completed in-country by NDL.\n\nThe announcement of the upcoming Seaward Defense Boats IV and V further cemented NDL’s reputation for complete end-to-end naval engineering capability. More than a national milestone, this demonstration signified a major leap toward regional ownership, self-reliance, and enhanced cooperation in maritime security.\n\nBy fostering homegrown expertise, ACHOD 2025 advanced the cause of stability and collective defense across Africa. Naval Dockyard Limited’s participation also underscored its tangible contribution to Nigeria’s Blue Economy project and national security, reaffirming that safeguarding the nation’s maritime domain remains critical to driving growth and prosperity.",
    image: "/images/img/exhibition-01.png",
    additionalImages: [
      "/images/img/exhibition-01.png",
      "/images/img/exhibition-02.png",
      "/images/img/exhibition-03.png",
      "/images/img/exhibition-04.png",
    ],
    date: "August 27, 2025",
    author: "Info",
    category: "Maritime",
  },

  {
    title:
      "Naval Dockyard Limited Successfully Undocks MV Ajemisan and MV United Trader",
    slug: "mv-ajemisan-united-trader-undocking",
    excerpt:
      "On September 3, 2025, Naval Dockyard Limited flawlessly undocked MV Ajemisan and MV United Trader (now renamed Fiyoubo) following extensive repairs and maintenance.",
    content:
      "On Wednesday, September 3, 2025, Naval Dockyard Limited (NDL) carried out the simultaneous undocking of two merchant vessels—the MV Ajemisan and the MV United Trader (now renamed Fiyoubo). This event marked the successful completion of extensive repairs and comprehensive maintenance for both ships.\n\nThe scope of work included a complete interior overhaul, meticulous engine servicing and repairs, and thorough hull cleaning and repainting, among other critical tasks. These transformations restored the vessels to pristine condition, ensuring they returned to service in peak operational state.\n\nThe entire procedure was executed with impeccable precision, expert coordination, and zero errors—demonstrating NDL’s growing expertise and capacity in marine engineering. This achievement underscores Naval Dockyard Limited’s vital role in supporting the maritime industry and reinforces its reputation as a hub for technical excellence and operational reliability.",
    image: "/images/news/undocking-01.jpeg",
    additionalImages: [
      "/images/news/undocking-02.jpeg",
      "/images/news/undocking-03.jpeg",
      "/images/news/undocking-04.jpeg",
      "/images/news/undocking-05.jpeg",
    ],
    date: "September 3, 2025",
    author: "Info",
    category: "Maritime",
  },

  {
    title: "ASNDL and Delegation Visits Republic of Benin Navy",
    slug: "asndl-benin-navy-visit",
    excerpt:
      "Rear Admiral IE Shehu, ASNDL, led a delegation to the Republic of Benin Navy, resulting in a landmark agreement for continuous maintenance of the Benin Navy fleet by Naval Dockyard Limited.",
    content:
      "Admiral Superintendent Naval Dockyard Limited (ASNDL), Rear Admiral IE Shehu, accompanied by a delegation of senior officers, conducted a significant visit to the Republic of Benin Navy in Cotonou. The delegation was warmly received by the Chief of Naval Staff of Benin, and after the observance of formal protocols, both parties engaged in substantive discussions.\n\nThe dialogue centered on the successful refit of Benin Navy Ships (BNS) previously undertaken by Naval Dockyard Limited (NDL), as well as vessels currently undergoing maintenance. The Beninese Chief of Naval Staff expressed profound satisfaction with NDL’s high-quality service, commending the Yard for restoring the operational readiness of his fleet.\n\nDiscussions concluded on a highly positive note with the signing of a landmark agreement for NDL to provide continuous maintenance support for the entire Benin Navy fleet. This milestone not only underscored the Dockyard’s reputation for excellence but also marked a significant step in strengthening bilateral defence cooperation between Nigeria and the Republic of Benin.\n\nThe visit, capped by contract signings, reinforced NDL’s role as a trusted partner in regional maritime security and a hub for naval engineering expertise in West Africa.",
    image: "/images/img/asnd-visit-benin-01.JPG",
    additionalImages: [
      "/images/img/asnd-visit-benin-02.JPG",
      "/images/img/asnd-visit-benin-03.JPG",
      "/images/img/asnd-visit-benin-05.JPG",
      "/images/img/asnd-visit-benin-06.JPG",
      "/images/img/asnd-visit-benin-07.JPG",
      "/images/img/asnd-visit-benin-08.JPG",
      "/images/img/asnd-visit-benin-09.JPG",
    ],
    date: "September 21, 2025",
    author: "Info",
    category: "Maritime",
  },

  {
    title: "Nigerian Navy Route March at Naval Dockyard Limited",
    slug: "nigerian-navy-route-march-ndl",
    excerpt:
      "On September 20, 2025, Naval Dockyard Limited organized a Route March to reinforce fitness, discipline, and teamwork among its personnel.",
    content:
      "On Saturday, September 20, 2025, Naval Dockyard Limited (NDL) conducted a Route March for its personnel. The exercise underscored the Nigerian Navy’s core values of physical fitness, mental alertness, and discipline—all vital to achieving and sustaining operational readiness.\n\nThe Route March also fostered teamwork, camaraderie, and a strong sense of unity among officers and ratings, further strengthening the culture of discipline within the Dockyard. This demonstration of collective resolve reaffirmed NDL’s dedication to national security and its unwavering commitment to carrying out its responsibilities with professionalism and excellence.\n\nThrough such initiatives, Naval Dockyard Limited continues to prepare its workforce for the demands of naval operations, ensuring that both officers and ratings remain mission-ready at all times.",
    image: "/images/img/route-march-03.JPG",
    additionalImages: [
      "/images/img/route-march-01.JPG",
      "/images/img/route-march-02.JPG",
      "/images/img/route-march-03.JPG",
      "/images/img/route-march-04.JPG",
      "/images/img/route-march-05.JPG",
      "/images/img/route-march-06.JPG",
      "/images/img/route-march-07.JPG",
      "/images/img/route-march-08.JPG",
      "/images/img/route-march-09.JPG",
      "/images/img/route-march-10.JPG",
    ],
    date: "September 20, 2025",
    author: "Info",
    category: "Maritime",
  },

  {
    title:
      "Chief of Naval Staff Advanced Inspection Team Visits Naval Dockyard Limited",
    slug: "cns-ait-inspection-ndl",
    excerpt:
      "On September 23, 2025, the Chief of Naval Staff Advanced Inspection Team, led by Rear Admiral PS Anabrabra, conducted a comprehensive inspection of Naval Dockyard Limited.",
    content:
      "On September 23, 2025, the Chief of Naval Staff Advanced Inspection Team (CNS AIT), led by Rear Admiral PS Anabrabra, conducted an official visit to Naval Dockyard Limited (NDL). The delegation was formally received by the Yard’s General Managers and senior officers, followed by a briefing session with the Admiral Superintendent, Rear Admiral IE Shehu.\n\nA comprehensive facility tour was then carried out, covering critical units including the Ship Design Workshop, Heavy Duty Workshop, Arsenal, and the Galvanizing and Electroplating Workshop, before culminating at the Twin Docks. During the tour, the CNS AIT expressed considerable satisfaction with the state of the facilities, affirming that all inspected areas met the required standards and expectations.\n\nThe visit concluded at the NDL Gallery with the traditional signing of the visitor’s book, a souvenir presentation by the ASNDL, and a commemorative group photograph. This successful inspection reaffirmed Naval Dockyard Limited’s operational readiness, technical standards, and commitment to excellence in naval engineering and support services.",
    image: "/images/img/ait-04.jpg",
    additionalImages: [
      "/images/img/ait-01.jpg",
      "/images/img/ait-02.jpg",
      "/images/img/ait-03.jpg",
      "/images/img/ait-04.jpg",
      "/images/img/ait-05.jpg",
      "/images/img/ait-06.jpg",
      "/images/img/ait-07.jpg",
    ],
    date: "September 23, 2025",
    author: "Info",
    category: "Maritime",
  },

  {
    title:
      "Naval Dockyard Limited Completes Dry Docking of BNS ZOU and BNS OUEME",
    slug: "bns-zou-oueme-drydocking",
    excerpt:
      "On September 15, 2025, Naval Dockyard Limited successfully dry docked BNS ZOU and BNS OUEME while simultaneously undocking BNS MBK—all within just two days.",
    content:
      "September 15, 2025, marked another milestone for Naval Dockyard Limited as the facility successfully dry docked the Benin Navy Ships (BNS) ZOU and BNS OUEME, while simultaneously undocking BNS MBK—all accomplished within an impressive two-day period.\n\nThe flawless execution of these synchronized operations showcased Naval Dockyard Limited’s exceptional engineering capacity, meticulous planning, and adherence to the highest global naval standards. This achievement highlighted the dedication, expertise, and teamwork of the Dockyard’s skilled workforce, further reinforcing its reputation for technical precision and operational excellence.\n\nBy delivering efficient and high-quality results within a limited timeframe, the Dockyard once again demonstrated its unwavering commitment to supporting the Benin Navy’s operational readiness in line with its transformation agenda. The trust continually placed in Naval Dockyard Limited by the Benin Navy underscores a strong alliance built on reliability, performance, and shared objectives.\n\nThis accomplishment further cements Naval Dockyard Limited’s standing as a hub of naval engineering, maintenance, and innovation—setting new benchmarks in maritime excellence and pushing the boundaries of what can be achieved in modern naval operations.",
    image: "/images/bns-zou-oueme/bns-01.JPG",
    additionalImages: [
      "/images/bns-zou-oueme/bns-02.JPG",
      "/images/bns-zou-oueme/bns-03.JPG",
      "/images/bns-zou-oueme/bns-04.JPG",
      "/images/bns-zou-oueme/bns-05.JPG",
      "/images/bns-zou-oueme/bns-07.JPG",
    ],
    date: "September 15, 2025",
    author: "Info",
    category: "Maritime",
  },

  {
    title: "Naval Dockyard Limited Successfully Undocks BNS MBK",
    slug: "bns-mbk-undocking",
    excerpt:
      "On September 15, 2025, Naval Dockyard Limited successfully undocked the Benin Navy Ship (BNS) MBK while simultaneously dry docking two other vessels from the Benin Navy.",
    content:
      "On Saturday, 15 September 2025, Naval Dockyard Limited achieved another milestone in naval engineering with the successful undocking of the Benin Navy Ship (BNS) MBK. The operation was executed flawlessly while simultaneously dry docking two additional ships from the Benin Navy.\n\nThis achievement reflects the dedication, expertise, and teamwork of Naval Dockyard Limited’s highly skilled workforce. By delivering efficient and high-quality results, the yard reinforced its unwavering commitment to supporting the Benin Navy’s operational readiness and advancing the transformation agenda of the Navy.\n\nThe seamless execution of the undocking and dry docking operations stands as a testament to the Dockyard’s capacity to deliver complex maritime projects, further strengthening regional naval capabilities and maritime excellence.",
    image: "/images/bns-mbk/bns-mbk-01.jpg",
    additionalImages: [
      "/images/bns-mbk/bns-mbk-02.jpg",
      "/images/bns-mbk/bns-mbk-03.jpg",
      "/images/bns-mbk/bns-mbk-04.jpg",
      "/images/bns-mbk/bns-mbk-05.jpg",
      "/images/bns-mbk/bns-mbk-06.jpg",
      "/images/bns-mbk/bns-mbk-07.jpg",
    ],
    date: "September 15, 2025",
    author: "Info",
    category: "Maritime",
  },
  {
    title:
      "Nigeria Hosts 2025 African Chiefs of Defense Conference Showcasing Naval Dockyard Achievements",
    slug: "2025-african-chiefs-of-defense-conference",
    excerpt:
      "From August 25th to 27th, Abuja became the epicenter of African defense collaboration, with Nigeria's Naval Dockyard Limited making a bold statement by showcasing its homegrown shipbuilding capabilities.",
    content:
      "From August 25th to 27th, 2025, Abuja was the epicenter of African defense collaboration, hosting the crucial African Chiefs of Defense Conference (ACHOD). This vital forum brought together the continent's top military leaders with a dual mission: confronting complex transnational security threats that spill over borders, and empowering nations to address and solve their own domestic security issues.\n\nA defining highlight of the event was the impressive exhibition by Nigeria's Naval Dockyard Limited (NDL). They seized the stage to showcase formidable engineering prowess and state-of-the-art facilities. The centerpiece of their display were detailed models of three iconic vessels: NNS ANDONI, NNS KARADUWA, and NNS ORJI. The significance of this showcase lies in the fact that these ships were entirely designed, built, and finished in-country by NDL. The announcement of upcoming Seaward Defense Boats IV and V further reinforced this achievement, underscoring NDL's complete end-to-end capabilities.\n\nThis demonstration represents more than a national milestone—it signifies a leap toward regional ownership, self-reliance, and meaningful cooperation. By fostering homegrown expertise, ACHOD advances the cause of stability and collective defense across Africa. NDL's participation also highlighted its tangible contribution to the Blue Economy project and overall national security, proving that safeguarding Nigeria's maritime domain is crucial for national growth and prosperity.",
    image: "/images/news/exhibition_01.jpg",
    additionalImages: [
      "/images/news/exhibition_02.jpg",
      "/images/news/exhibition_03.jpg",
      "/images/news/exhibition_04.jpg",
      "/images/news/exhibition_05.jpg",
      "/images/news/exhibition_06.jpg",
      "/images/news/exhibition_07.jpg",
      "/images/news/exhibition_08.jpg",
    ],
    date: "August 25, 2025",
    author: "Info",
    category: "Defense",
  },
  {
    title: "Naval Dockyard Limited Successfully Undocks Two Merchant Vessels",
    slug: "ndl-undocks-two-merchant-vessels",
    excerpt:
      "On September 3, 2025, Naval Dockyard Limited flawlessly undocked the MV Ajemisan and MV United Trader (renamed Fiyobo), marking the successful completion of extensive repairs and maintenance.",
    content:
      "On Wednesday, September 3, 2025, Naval Dockyard Limited carried out a flawless simultaneous undocking operation for two merchant vessels, the MV Ajemisan and the MV United Trader (now renamed Fiyobo). This milestone marked the successful completion of extensive repairs and comprehensive maintenance for both ships.\n\nThe transformations included a complete interior overhaul, meticulous engine servicing and repairs, and thorough hull cleaning and repainting. The entire procedure was executed with impeccable precision and expert coordination, without error.\n\nThis seamless undocking serves as a powerful testament to NDL's growing expertise and capacity in marine engineering. It underscores NDL’s vital role in supporting the maritime industry and ensuring vessels are returned to service in pristine and optimal condition.",
    image: "/images/news/undocking-01.jpeg",
    additionalImages: [
      "/images/news/undocking-02.jpeg",
      "/images/news/undocking-03.jpeg",
      "/images/news/undocking-04.jpeg",
      "/images/news/undocking-05.jpeg",
      "/images/news/undocking-06.jpeg",
      "/images/news/undocking-07.jpeg",
      "/images/news/undocking-08.jpeg",
      "/images/news/undocking-09.jpeg",
      "/images/news/undocking-10.jpeg",
    ],
    date: "September 3, 2025",
    author: "Info",
    category: "Marine Engineering",
  },

  {
    title:
      "Compass Survey Limited Launches Cutting-Edge Remote-Controlled Survey Boat",
    slug: "compass-survey-boat-launch",
    excerpt:
      "Compass Survey, with the support of Naval Dockyard Limited, successfully launched a state-of-the-art remote-controlled survey boat on Friday, 11 July 2025.",
    content:
      "On Friday, 11 July 2025, in a significant stride toward maritime innovation, Compass Survey Limited, with the support of Naval Dockyard Limited, successfully launched a state-of-the-art remote-controlled survey boat. The advanced vessel, equipped with high-precision sensors and autonomous navigation systems, is designed to enhance underwater data collection, hydrographic surveying, and ocean floor mapping.\n\nCapable of operating in challenging marine environments, the vessel will support naval operations, environmental research, and coastal security efforts aimed at boosting maritime activities. Senior naval officials and engineers attended the launch ceremony, praising the project as a leap forward in marine technology.\n\nThe boat’s deployment is expected to revolutionize surveying missions while significantly reducing risks to personnel. This milestone underscores the commitment of Compass Survey, the Nigerian Navy, the National Hydrography Agency, and Naval Dockyard Limited to integrating smart solutions for maritime excellence. The successful launch marks a new era in autonomous marine exploration and data-driven decision-making.",
    image: "/images/news/visit-001.JPG",
    additionalImages: [
      "/images/news/visit-002.JPG",
      "/images/news/visit-003.JPG",
    ],
    date: "July 11, 2025",
    author: "Info",
    category: "Technology",
  },

  {
    title:
      "Unscheduled Visit of The Chief of the Naval Staff to Naval Dockyard Limited",
    slug: "unscheduled-visit-cns-ndl",
    excerpt:
      "Unscheduled Visit of The Chief of the Naval Staff Vice Admiral AZ Gambo to Naval Dockyard Limited on Sunday, 27th Feb 2022.",
    content:
      "On Sunday, February 27, 2022, the Chief of the Naval Staff (CNS), Vice Admiral AZ Gambo, paid an unscheduled but significant visit to Naval Dockyard Limited (NDL) in Lagos. The surprise inspection underscored the CNS's hands-on leadership approach and his commitment to ensuring operational readiness and efficiency within the Navy's critical establishments.\n\nDuring the visit, Vice Admiral Gambo toured key areas of the dockyard, engaged with senior officers and personnel and assessed ongoing operations and infrastructural developments. His presence provided a morale boost to the workforce and reinforced the importance of maintaining high standards in maintenance, logistics and shipbuilding operations.\n\nThe visit also served as an opportunity for the CNS to evaluate the dockyard's capacity to support the Navy's strategic objectives, particularly in indigenizing ship maintenance and enhancing maritime security. In line with his vision for the Nigerian Navy, Vice Admiral Gambo emphasized the need for innovation, professionalism and inter-agency collaboration as NDL continues to play a pivotal role in supporting national maritime defense and development goals.",
    image:
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0035.jpg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0036.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0037.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0038.jpg",
    ],
    date: "February 27, 2022",
    author: "Info",
    category: "Visits",
  },
  {
    title: "Visit of DG NIMASA to Naval Dockyard Limited",
    slug: "dg-nimasa-visit-ndl",
    excerpt:
      "Visit of DG NIMASA, Dr. Bashir Jamoh, to Naval Dockyard Limited on Thursday, 10 February 2022, aimed at strengthening maritime collaboration and exploring strategic synergies.",
    content:
      "On Thursday, February 10, 2022, the Director General of the Nigerian Maritime Administration and Safety Agency (NIMASA), Dr. Bashir Jamoh, paid a strategic visit to Naval Dockyard Limited (NDL) in Lagos. The high-level visit was part of ongoing efforts to strengthen collaboration between NIMASA and the Nigerian Navy, particularly in the areas of maritime safety, security and local capacity development.\n\nDuring the visit, Dr. Jamoh was received by the management team of NDL and given a comprehensive tour of the facility, including the dry dock, fabrication workshops and engineering units. The DG commended the Navy's commitment to maritime defense and emphasized the need for enhanced synergy between NIMASA and NDL in tackling security threats in Nigeria's waters, including piracy, illegal bunkering and maritime pollution.\n\nThe visit highlighted shared objectives between both institutions, especially in leveraging local capabilities for shipbuilding and maintenance, while promoting Nigeria's blue economy agenda. Dr. Jamoh reiterated NIMASA's readiness to partner more closely with NDL in driving maritime innovation, research and the indigenization of critical maritime services.\n\nNaval Dockyard Limited, in its response, reaffirmed its dedication to supporting national maritime infrastructure through professionalism, technological excellence and strategic partnerships that contribute to safer and more prosperous Nigerian waters.",
    image:
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0022.jpg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0023.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0025.jpg",
    ],
    date: "February 10, 2022",
    author: "Info",
    category: "Visits",
  },
  {
    title: "Inspection of Naval Dockyard Limited by the Admiral Superintendent",
    slug: "inspection-ndl-admiral-superintendent",
    excerpt:
      "Inspection of Naval Dockyard Limited by the Admiral Superintendent, Rear Admiral Hamza Ibrahim, to assess operational readiness and ongoing projects.",
    content:
      "On Thursday, February 17, 2022, the Admiral Superintendent of Naval Dockyard Limited (NDL), Rear Admiral Hamza Ibrahim, conducted a comprehensive inspection of the facility to assess its operational efficiency, technical capabilities and project progress. The visit was part of routine leadership oversight and strategic evaluation aimed at reinforcing NDL's commitment to excellence in ship repair, maintenance and support for Nigeria's maritime defense architecture.\n\nRear Admiral Ibrahim, accompanied by senior officers and department heads, toured several key areas within the dockyard including the dry dock complex, fabrication and welding workshops, marine engineering departments and logistics hubs. The inspection focused on the ongoing modernization efforts at the Dockyard and its preparedness to handle both Nigerian Navy and merchant projects.\n\nHe commended the workforce for their dedication and professionalism and reiterated the Navy's resolve to continue enhancing local capacity through innovation, skill development and resource optimization. Rear Admiral Ibrahim also emphasized the importance of adhering to global best practices in shipyard operations, while fostering collaboration with stakeholders in both public and private maritime sectors.\n\nThis inspection reflects the Navy's continuous efforts to ensure that NDL remains a hub of excellence and a strategic asset in Nigeria's maritime domain, supporting national security, economic growth and the blue economy initiative.",
    image:
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0034.jpg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0036.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0037.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0038.jpg",
    ],
    date: "February 17, 2022",
    author: "Info",
    category: "Visits",
  },
  {
    title: "Dearsan Shipyard Staff Turkey's Visit To Naval Dockyard Limited",
    slug: "dearsan-shipyard-visit-ndl",
    excerpt:
      "Dearsan Shipyard staff from Turkey visited Naval Dockyard Limited to explore possibilities of partnership arrangements with mutual benefits.",
    content:
      "On February 17, 2022, a delegation from Dearsan Shipyard, a prominent Turkish shipbuilding company, paid a strategic visit to Naval Dockyard Limited (NDL) in Lagos, Nigeria. The visit was aimed at exploring areas of collaboration, particularly in naval shipbuilding, technology transfer, local capacity development and joint ventures that would benefit both institutions.\n\nThe visiting team from Dearsan was warmly received by the management of NDL, led by the Admiral Superintendent, Rear Admiral Hamza Ibrahim. The engagement featured a facility tour of the Dockyard's core operational areas including the dry dock, marine engineering division and fabrication workshops. These visits offered the Turkish delegation firsthand insights into NDL's technical capabilities, infrastructure and operational excellence.\n\nDiscussions centered on the potential for long-term partnerships in ship construction, maintenance and naval technology, especially in support of the Nigerian Navy's fleet expansion and modernization goals. The interaction also emphasized opportunities for knowledge sharing and strengthening indigenous shipbuilding capacity in Nigeria.\n\nThis high-level engagement aligns with NDL's strategic vision of expanding its international partnerships and enhancing local content in the maritime and defense sectors. Both parties expressed optimism about the prospects of future collaborations that would not only strengthen bilateral defense relations but also contribute to Nigeria's blue economy and technological advancement.",
    image:
      "https://navaldockyard.com/wp-content/uploads/2022/02/navaldockyardlimitednigeria-20022022-0004.jpg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0036.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0037.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0038.jpg",
    ],
    date: "February 17, 2022",
    author: "Info",
    category: "Partnerships",
  },
  {
    title:
      "Commissioning of Third Locally Built Nigerian Navy Ship at Naval Dockyard Limited",
    slug: "commissioning-third-locally-built-ship-ndl",
    excerpt:
      "The third indigenous Nigerian Navy ship was officially commissioned at Naval Dockyard Limited by President Muhammadu Buhari (GCFR), marking a major milestone in Nigeria's shipbuilding capability.",
    content:
      "On Thursday, December 9, 2021, Naval Dockyard Limited (NDL) witnessed a historic moment with the commissioning of the third locally built Nigerian Navy ship, NNS OJI, by the President and Commander-in-Chief of the Armed Forces, Muhammadu Buhari (GCFR). The ceremony, held at the Dockyard's premises in Lagos, marked a significant milestone in Nigeria's quest for maritime self-reliance, local content development and naval fleet modernization.\n\nThe event drew high-profile dignitaries including the Minister of Defence, Chief of Naval Staff (CNS), top military officials, diplomatic representatives and key stakeholders from the maritime and defense sectors. President Buhari, in his address, lauded the Nigerian Navy's sustained commitment to building indigenous platforms and emphasized the importance of homegrown technological solutions in addressing the nation's security and economic challenges.\n\nNNS OJI, the newly commissioned Seaward Defence Boat (SDB III), is a testament to the evolving shipbuilding expertise within Naval Dockyard Limited. The vessel was designed and constructed by Nigerian engineers and technicians, showcasing the Dockyard's growing technical capacity and alignment with the Federal Government's local content and industrialization agenda.\n\nThe commissioning underscores the Nigerian Navy's determination to enhance maritime security, combat piracy and protect national assets in the Gulf of Guinea. It also positions NDL as a strategic player in indigenous ship construction, reinforcing its role in supporting the blue economy and driving technological advancement within Nigeria's maritime domain.\n\nThis achievement adds to the legacy of innovation at Naval Dockyard Limited and reflects the Navy's long-term vision of becoming self-sufficient in naval engineering and defense infrastructure development.",
    image:
      "https://navaldockyard.com/wp-content/uploads/2021/12/IMG-20211210-WA0040.jpg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2021/12/DSC_0566-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/12/IMG-20211210-WA0042.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/12/DSC_0546-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/12/DSC_0522-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/12/DSC_0519-1536x1024.jpg",
    ],
    date: "December 9, 2021",
    author: "Info",
    category: "Commissioning",
  },
  {
    title:
      "Visit of the Vice President Professor Yemi Osinbajo to Naval Dockyard Limited",
    slug: "vp-osinbajo-visit-ndl",
    excerpt:
      "Vice President Professor Yemi Osinbajo visited Naval Dockyard Limited to assess local content development and strategic maritime infrastructure in Lagos.",
    content:
      "On Thursday, December 9, 2021, the Vice President of the Federal Republic of Nigeria, Professor Yemi Osinbajo (SAN, GCON), paid an official visit to Naval Dockyard Limited (NDL) in Victoria Island, Lagos. The high-profile visit was part of the Federal Government's ongoing efforts to encourage innovation, promote local content and assess Nigeria's capacity for indigenous shipbuilding and maritime defense infrastructure.\n\nVice President Osinbajo was received by senior naval officers and the management team of NDL, led by the Admiral Superintendent, Rear Admiral Hamza Ibrahim. He was given a comprehensive tour of the dockyard's operational facilities, including the dry dock, marine engineering workshops and fabrication areas.\n\nDuring his remarks, Professor Osinbajo commended the Nigerian Navy and NDL for their progress in indigenous ship construction and technical self-reliance. He emphasized the Federal Government's commitment to supporting local industrial capacity and noted that such institutions play a pivotal role in Nigeria's economic diversification, security and the advancement of the blue economy.\n\nThe visit also provided an opportunity to discuss public-private partnerships, naval innovation and the strategic role of Naval Dockyard Limited in maintaining maritime safety and supporting the Nigerian Navy's fleet.\n\nProfessor Osinbajo's engagement with NDL underscored the administration's focus on industrialization, job creation and technological advancement through institutions that drive homegrown solutions in defense and maritime development.",
    image:
      "https://navaldockyard.com/wp-content/uploads/2022/02/navaldockyardlimitednigeria-20022022-0004.jpg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_0453-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_0452-Copy-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_0433-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_0432-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_0429-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_0398-Copy-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_0395-Copy-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_0389-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_0386-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_0357-1536x1024.jpg",
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_0351-1536x1024.jpg",
    ],
    date: "December 9, 2021",
    author: "Info",
    category: "Visits",
  },
  {
    title:
      "Members of House of Rep Committee on Nigerian Navy Visit To Naval Dockyard Limited",
    slug: "vp-osinbajo-visit-ndl",
    excerpt:
      "Vice President Professor Yemi Osinbajo visited Naval Dockyard Limited to assess local content development and strategic maritime infrastructure in Lagos.",
    content:
      "On December 9, 2021, Members of the House of Representatives Committee on the Nigerian Navy, led by Chairman Rt. Hon. Yusuf Adamu Gagdi, paid an oversight visit to the Naval Dockyard Limited (NDL) in Lagos. This visit was in accordance with the National Assembly's constitutional mandate to ensure accountability and efficiency in public institutions. The committee inspected various units of the dockyard, commending the significant progress made in revitalizing key departments such as the electroplating, electrical and mechanical workshops, which are now operating at over 90% capacity. The team also assessed the dockyard's contribution to local content development, particularly through the successful construction of indigenously built Seaward Defence Boats like NNS Oji. Rear Admiral Abolaji Orederu, Admiral Superintendent of NDL, attributed this success to the support of the Chief of Naval Staff, Vice Admiral Emmanuel Ikechukwu Ogalla and the sustained funding provided by the National Assembly. The committee also inspected several infrastructure projects supported by the NNPCL and the World Bank, highlighting the dockyard's vital role in strengthening Nigeria's maritime security and self-reliance.",
    image:
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_2173-1536x1024.jpg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0036.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0037.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0038.jpg",
    ],
    date: "December 9, 2021",
    author: "Info",
    category: "Visits",
  },
  {
    title: "The Naval Dockyard Limited Receives The National Award",
    slug: "naval-dockyard-national-award-2021",
    excerpt:
      "Naval Dockyard Limited was honored with the National Award for Excellence as the Most Reliable Nigerian Marine Engineering Company of the Year 2021 during the National Quality Conference.",
    content:
      "On December 9, 2021, the Naval Dockyard Limited (NDL) was honored with the National Award for Excellence as the Most Reliable Nigerian Marine Engineering Company of the Year 2021. This prestigious recognition was conferred during the National Quality Conference, organized by Allied Integrated Promotion & Management Limited. The award underscores NDL's unwavering commitment to quality, innovation and excellence in marine engineering. NDL's achievements include the indigenous construction of naval vessels such as the NNS ANDONI, NNS KARADUWA and NNS Oji, showcasing its capabilities in shipbuilding and maintenance. The dockyard's efforts in revitalizing key facilities, engaging in strategic partnerships and contributing to regional maritime security have solidified its reputation as a strategic national asset.",
    image:
      "https://navaldockyard.com/wp-content/uploads/2021/11/DSC_1591-1536x1024.jpg",
    additionalImages: [
      "https://candordev.com/wp-content/uploads/2021/11/DSC_1591-1536x1024.jpg",
      "https://candordev.com/wp-content/uploads/2021/11/DSC_1600-1536x1024.jpg",
      "https://candordev.com/wp-content/uploads/2021/11/DSC_1625-1536x1024.jpg",
    ],
    date: "December 9, 2021",
    author: "Info",
    category: "Awards",
  },
  {
    title: "Pictures Depicting Current Overall Status Of SDB III",
    slug: "pictures-status-sdb-iii",
    excerpt:
      "Visual documentation showcasing the construction progress of Seaward Defence Boat III (SDB III) at Naval Dockyard Limited, Lagos.",
    content:
      "The Naval Dockyard Limited (NDL) in Lagos has released a series of images illustrating the construction progress of the Seaward Defence Boat III (SDB III), named NNS Oji. These photographs provide a comprehensive view of the vessel's development stages, highlighting the Nigerian Navy's commitment to indigenous shipbuilding. The NNS Oji, a 43-meter steel-hulled vessel, represents the third iteration in the Seaward Defence Boat series, following the successful launches of NNS ANDONI and NNS KARADUWA. The visual documentation underscores the meticulous craftsmanship and engineering expertise involved in assembling the hull and superstructure, reflecting NDL's role in enhancing Nigeria's maritime defense capabilities.",
    image:
      "https://navaldockyard.com/wp-content/uploads/2021/06/IMG-20210609-WA0048.jpg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0036.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0037.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0038.jpg",
    ],
    date: "June 9, 2021",
    author: "Info",
    category: "Projects",
  },
  {
    title: "Steel Fabrication – A Reliable Solution for Shipbuilding",
    slug: "pictures-status-sdb-iii",
    excerpt:
      "Visual documentation showcasing the construction progress of Seaward Defence Boat III (SDB III) at Naval Dockyard Limited, Lagos.",
    content:
      "Steel fabrication involves transforming raw materials into desired shapes used in engineering constructions. At Naval Dockyard Limited, Lagos, steel has become the preferred material in constructing superstructures, particularly for shipbuilding. While other materials such as fiberglass, non-ferrous metals and aluminum are also used, steel—a combination of carbon and iron—remains the most favored due to its versatility, corrosion and heat resistance and cost-effectiveness. The most commonly used types in shipbuilding are mild and plain carbon steel, valued for their marine engineering suitability.<br /><br />Steel fabrication products are essential in manufacturing large machinery parts and structural components of ships. The fundamental fabrication methods include cutting, machining, drilling, welding, grinding and other techniques. However, steel fabrication requires expertise and precision; it is not a task for just any welding company. Choosing the wrong fabricator can lead to catastrophic results, making it vital to work with highly skilled professionals.<br /><br />To meet this demand, Naval Dockyard Limited established a state-of-the-art steel fabrication workshop equipped with cutting-edge technology for tracking operations and maintaining process efficiency. Our capabilities include circular cutting of steel rods up to 30mm in diameter, cold bending and straightening of shafts up to 30mm, plasma flame cutting of steel plates, folding using power formers and forging into various shapes. All steel grades used are certified and classified in line with the standards of relevant regulatory bodies.",
    image: "https://navaldockyard.com/wp-content/uploads/2020/11/dockyard1.jpg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0036.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0037.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0038.jpg",
    ],
    date: "June 9, 2021",
    author: "Info",
    category: "Projects",
  },
  {
    title: "Landmark Naval Vessel Construction",
    slug: "pictures-status-sdb-iii",
    excerpt:
      "Visual documentation showcasing the construction progress of Seaward Defence Boat III (SDB III) at Naval Dockyard Limited, Lagos.",
    content:
      "Naval Dockyard Limited (NDL) has carved a niche in shipbuilding technology, driven by a dedicated community of Naval and civilian engineers using cutting-edge innovations to advance national capabilities. NDL remains the only shipyard in West Africa that specializes in constructing military vessels.<br /><br />Among its notable projects is the Seaward Defence Boat (SDB) series—a high-grade naval vessel capable of traveling up to 40 nautical miles beyond the 350-nautical-mile continental shelf, establishing vital connections with offshore petroleum vessels. These boats also interface with short fast attack crafts for rapid response missions.<br /><br />The journey began in 2007, when NDL made a strategic decision to build vessels locally to reduce procurement costs. The first attempt was not a military vessel but a cruise ship named 'SOKALAFIA,' conceived and constructed at the Naval Shipyard in Port Harcourt. It was designed to transport 90 personnel along the coast from their workplaces to Navy Town. This achievement proved that indigenous vessel construction was viable.<br /><br />Building on that success, NDL launched its first military vessel in 2009—a 30-meter Seaward Defence Boat, named NNS ANDONI (P-100), which was completed and commissioned in 2011. Seeking to expand its shipbuilding capacity, the Nigerian Navy initiated the construction of a larger vessel. This led to the development of NNS KARADUWA (P-102), a 38-meter vessel that marked a significant upgrade from its predecessor. Both vessels remain actively operational at sea.<br /><br />Currently, the Nigerian Navy is on the verge of launching yet another vessel—this time constructed from steel, reflecting continued advancements in the nation's shipbuilding technologies.",
    image:
      "https://navaldockyard.com/wp-content/uploads/2020/09/NNS-ANDONI-AT-SEA.jpg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0036.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0037.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0038.jpg",
    ],
    date: "June 9, 2021",
    author: "Info",
    category: "Projects",
  },
  {
    title: "SDB 3 Building Underway In Naval Dockyard Limited",
    slug: "pictures-status-sdb-iii",
    excerpt:
      "Visual documentation showcasing the construction progress of Seaward Defence Boat III (SDB III) at Naval Dockyard Limited, Lagos.",
    content:
      "The Nigerian Navy over the decade develop expertise and embarked on design/building of ship and craft. With the present class of the Seaward Defence Boat (SDB3) which is a 43m steel vessel, a shift from aluminium to steel, therefore, the need for critical thinking in terms of Naval architectural design unlike what is common in this region of having ships made of Glass Reinforced Plastic and Aluminium. The research of being all steel vessel was particularly critical now because the SDB3 is the largest of the series and meant to be the best judging by what her roles are supposed to be. Most of her resources are steel, generated at NDL. The Hull is already completed and advancing into the outfitting stage with most of the outfitting equipment on ground. SDB3 is going to be quite appealing with sophisticated trappings.",
    image: "https://navaldockyard.com/wp-content/uploads/2020/09/SBD3.jpg",
    date: "June 9, 2021",
    author: "Info",
    category: "Projects",
  },
  {
    title:
      "Naval Dockyard Limited Constructs Two 500 TON SELF-PROPELLED BARGE for the Nigerian Navy",
    slug: "pictures-status-sdb-iii",
    excerpt:
      "Visual documentation showcasing the construction progress of Seaward Defence Boat III (SDB III) at Naval Dockyard Limited, Lagos.",
    content:
      "The Nigerian Navy over the decade develop expertise and embarked on design/building of ship and craft. With the present class of the Seaward Defence Boat (SDB3) which is a 43m steel vessel, a shift from aluminium to steel, therefore, the need for critical thinking in terms of Naval architectural design unlike what is common in this region of having ships made of Glass Reinforced Plastic and Aluminium. The research of being all steel vessel was particularly critical now because the SDB3 is the largest of the series and meant to be the best judging by what her roles are supposed to be. Most of her resources are steel, generated at NDL. The Hull is already completed and advancing into the outfitting stage with most of the outfitting equipment on ground. SDB3 is going to be quite appealing with sophisticated trappings.",
    image: "https://navaldockyard.com/wp-content/uploads/2020/09/SBD3.jpg",
    date: "June 9, 2021",
    author: "Info",
    category: "Projects",
  },
  {
    title: "Naval Dockyard Builds 25 Man House Boat for the Nigeria Navy",
    slug: "house-boat-construction-navy",
    excerpt:
      "Naval Dockyard Limited constructs a 25-man houseboat to support the Nigerian Navy's anti-crude oil theft operations in the Niger Delta.",
    content:
      "In line with the Nigerian Navy's ongoing efforts to combat crude oil theft and enhance maritime security in the Niger Delta, Naval Dockyard Limited (NDL) was commissioned to construct a 25-man houseboat. This floating operational base is intended to support naval personnel stationed at strategic choke points across the creeks, which have proven effective in deterring illegal activities.\n\nConstruction of the houseboat began in December 2018 and as of early 2019, the project had reached Day 72 of development. The vessel has been transferred from the primary construction yard to one of NDL's twin docks to commence the installation of modular cabins. These cabins, engineered to house 25 personnel, are being reinforced with steel to provide protection from potential hostile gunfire.\n\nThe project exemplifies NDL's capacity in indigenous shipbuilding, underlining its vital role in supporting the Nigerian Navy's security operations and reducing reliance on foreign platforms. Completion was scheduled for the end of February 2019, after which the houseboat would be deployed to a location determined by naval command.",
    image:
      "https://navaldockyard.com/wp-content/uploads/2019/10/IMG_3130-1024x768.jpg",
    additionalImages: [
      "https://candordev.com/wp-content/uploads/2019/10/IMG_3139-1024x768-768x576.jpg",
      "https://candordev.com/wp-content/uploads/2019/10/205cb34e-482b-4515-9f00-005ecfea3835-768x576.jpg",
    ],
    date: "February 2019",
    author: "Info",
    category: "Projects",
  },
  {
    title:
      "MV AJEMISAN & MV UNITED TRADERS Successfully Docked at Naval Dockyard Limited",
    slug: "mv-ajemisan-united-traders-docking-ndl",
    excerpt:
      "Naval Dockyard Limited has successfully docked MV Ajemisan and MV United Traders, showcasing its expertise in ship maintenance and reinforcing its reputation in the maritime sector.",
    content:
      "In April 2025, Naval Dockyard Limited (NDL) demonstrated its exceptional capabilities in ship maintenance by successfully docking two significant vessels: MV Ajemisan and MV United Traders. This operation underscores NDL's commitment to excellence in the maritime industry.\n\nMV Ajemisan, an anchor handling vessel and MV United Traders, a bulk carrier, underwent comprehensive maintenance procedures at NDL's state-of-the-art facilities. The docking process involved meticulous planning and execution, ensuring that both vessels received the necessary repairs and upgrades to meet international maritime standards.\n\nNDL's skilled workforce utilized Modern technologies and adhered to stringent safety protocols throughout the docking process. The successful completion of this operation not only highlights NDL's technical proficiency but also its role as a pivotal player in supporting both military and merchant maritime activities.\n\nThis achievement reinforces NDL's position as a trusted partner in the maritime sector, capable of handling diverse docking needs with efficiency and reliability. It also contributes to Nigeria's growing reputation in the global maritime industry, showcasing the nation's capacity for high-quality ship maintenance and repair services.",
    image: "/images/mva/mva-01.PNG",
    additionalImages: [
      "/images/mva/mva-02.PNG",
      "/images/mva/mva-03.PNG",
      "/images/mva/mva-04.PNG",
      "/images/mva/mva-05.PNG",
      "/images/mva/mva-06.PNG",
      "/images/mva/mva-07.PNG",
    ],
    date: "April 15, 2025",
    author: "Info",
    category: "Operations",
  },
  {
    title:
      "Naval Dockyard Limited Strengthens Military Collaboration with 81 Division Nigerian Army",
    slug: "ndl-goc-81-division-courtesy-call",
    excerpt:
      "Rear Admiral IE Shehu paid a courtesy visit to the GOC 81 Division, fostering stronger military collaboration and joint operational synergy.",
    content:
      "On 6 May 2025, Rear Admiral IE Shehu, Admiral Superintendent of Naval Dockyard Limited (NDL), paid a courtesy call to the Division Headquarters of the 81 Division Nigerian Army. He was received by the General Officer Commanding (GOC), Major General Farouk Mijinyawa. The meeting reaffirmed a mutual commitment to collaboration among security agencies in Lagos and Ogun states. Discussions centered on improving synergy in maintenance, logistics and fleet support. Rear Admiral Shehu pledged NDL's support in providing essential engineering services and technical maintenance. He also visited key partners such as NIMASA, NAVDOC, NAFRC and HQWNC to reinforce institutional partnerships.",
    image: "/images/news/division-1.JPG",
    additionalImages: [
      "/images/news/division-2.JPG",
      "/images/news/division-3.JPG",
      "/images/news/division-4.JPG",
      "/images/news/division-5.JPG",
    ],
    date: "May 6, 2025",
    author: "Info",
    category: "Partnerships",
  },
  {
    title:
      "Naval Dockyard Limited Visits Apapa Customs Command to Deepen Maritime Collaboration",
    slug: "ndl-apapa-customs-visit",
    excerpt:
      "Rear Admiral Ibrahim Shehu led a delegation to the Apapa Port Command to enhance cooperation for maritime security and port efficiency.",
    content:
      "On 8 May 2025, Rear Admiral Ibrahim Shehu, Admiral Superintendent of Naval Dockyard Limited (NDL), led a high-level delegation to the Apapa Port Command of the Nigeria Customs Service. Accompanied by senior officers including Cdre. AO Obisesan and Capt. MT Abdullahi, the team sought to reinforce collaboration for enhanced security and efficiency in riverine operations. The Customs Area Controller, Comptroller Babatunde Olomu, welcomed the team and reiterated support for continued partnership. Discussions focused on maintaining patrol boats and improving riverine security and trade facilitation.",
    image: "/images/news/apapa-customs-1.PNG",
    additionalImages: [
      "/images/news/apapa-customs-2.PNG",
      "/images/news/apapa-customs-3.PNG",
    ],
    date: "May 8, 2025",
    author: "Info",
    category: "Operations",
  },
  {
    title: "DPIMED Visits Naval Dockyard Limited for Project Monitoring",
    slug: "dpimed-courtesy-visit-ndl",
    excerpt:
      "Rear Admiral JO Okosun of DPIMED visited NDL to inspect ongoing projects and ensure compliance with Navy standards.",
    content:
      "On 5 May 2025, Rear Admiral JO Okosun, Director of Project Implementation Monitoring & Evaluation (DPIMED), visited Naval Dockyard Limited as part of a project inspection tour. The visit focused on reviewing the progress and quality of ongoing projects under the Nigerian Navy. Admiral Okosun commended the Dockyard's work and urged the team to maintain diligence and adherence to timelines and standards.",
    image: "/images/news/dpimed-visit-1.PNG",
    additionalImages: [
      "/images/news/dpimed-visit-2.PNG",
      "/images/news/dpimed-visit-3.PNG",
      "/images/news/dpimed-visit-4.PNG",
      "/images/news/dpimed-visit-5.PNG",
      "/images/news/dpimed-visit-6.PNG",
    ],
    date: "May 5, 2025",
    author: "Info",
    category: "Project Monitoring",
  },
  {
    title: "Cocktail Meet & Greet Hosted by Naval Dockyard Limited",
    slug: "ndl-cocktail-meet-and-greet",
    excerpt:
      "Naval Dockyard Limited hosted a networking cocktail event to strengthen business relations with stakeholders in the maritime industry.",
    content:
      "On 30 April 2025, Rear Admiral Ibrahim E. Shehu hosted a cocktail meet and greet at Naval Dockyard Limited's Conference Hall. The event brought together senior officers, contractors, captains of industry and stakeholders for an evening of networking, fine dining and strategic discussions. The gathering fostered deeper business ties and opened new opportunities for collaboration in maritime and industrial sectors.",
    image: "/images/news/cocktail-1.JPG",
    additionalImages: [
      "/images/news/cocktail-2.JPG",
      "/images/news/cocktail-3.JPG",
      "/images/news/cocktail-4.JPG",
      "/images/news/cocktail-5.JPG",
      "/images/news/cocktail-6.JPG",
    ],
    date: "April 30, 2025",
    author: "Info",
    category: "Networking",
  },
  {
    title:
      "Naval Dockyard Limited Celebrates Promotion of Outstanding Officers",
    slug: "ndl-stripes-ceremony-2025",
    excerpt:
      "NDL celebrated the promotion of three distinguished officers, highlighting a culture of excellence and meritocracy.",
    content:
      "Naval Dockyard Limited hosted a promotion ceremony honoring three officers: Cdr UL Gurama, Cdr A Ordu and Cdr A Ukwueze, for their exceptional service. The Chief of Naval Staff, Vice Admiral EI Ogalla, approved their elevation, recognizing their professionalism and dedication. The event reaffirmed the Navy's tradition of merit-based advancement and inspired others to strive for excellence in service.",
    image: "/images/news/stripes-ceremony-1.PNG",
    additionalImages: [
      "/images/news/stripes-ceremony-2.PNG",
      "/images/news/stripes-ceremony-3.PNG",
      "/images/news/stripes-ceremony-4.PNG",
      "/images/news/stripes-ceremony-5.PNG",
      "/images/news/stripes-ceremony-6.PNG",
      "/images/news/stripes-ceremony-7.PNG",
      "/images/news/stripes-ceremony-8.PNG",
      "/images/news/stripes-ceremony-9.PNG",
      "/images/news/stripes-ceremony-10.PNG",
    ],
    date: "April 28, 2025",
    author: "Info",
    category: "Personnel",
  },
  {
    title:
      "Oniru of Iruland Visits Naval Dockyard Limited in Commemoration of the 5th Anniversary of his Coronation",
    slug: "oniru-visit-ndl-5th-coronation-anniversary",
    excerpt:
      "His Royal Majesty Oba Abdulwasiu Lawal visited NDL to commemorate his 5th coronation anniversary, reaffirming ties between Iruland and the Nigerian Navy.",
    content:
      "On Tuesday, 13 May 2025, the Oniru of Iruland, His Royal Majesty Oba Abdulwasiu Omogbolahan Lawal, paid a courtesy visit to Naval Dockyard Limited (NDL) as part of activities marking his 5th anniversary on the throne. The revered monarch, accompanied by his royal entourage consisting of Chiefs holding the titles of baale and Olowu, was warmly received by the Admiral Superintendent, Rear Admiral IE Shehu, alongside senior officers of the Dockyard.\n\nRear Admiral Shehu commended His Majesty's commitment to fostering community relations, better life for his subjects and maritime security. The visit highlighted some importance of roles the Yard plays in collaborating with traditional institutions in promoting national development. His royal majesty expressed appreciation for NDL's contributions to the host community, Lagos State and Nigeria's maritime sector, reaffirming his support for the Navy's efforts. The visit further strengthened the existing cordial bond between Iruland, the Nigerian Navy and Naval Dockyard in particular.",
    image: "/images/news/oniru-1.jpg",
    additionalImages: [
      "/images/news/oniru-2.jpg",
      "/images/news/oniru-3.jpg",
      "/images/news/oniru-4.jpg",
      "/images/news/oniru-5.jpg",
    ],
    date: "May 13, 2025",
    author: "Info",
    category: "Community Relations",
  },
  {
    title: "Relaunch of BNS COUFFO at Naval Dockyard Limited",
    slug: "relaunch-bns-couffo-naval-dockyard",
    excerpt:
      "The Republic of Benin Navy Ship (BNS) Couffo was successfully relaunched at Naval Dockyard Limited, marking a milestone in regional maritime collaboration.",
    content:
      "On Tuesday, 27 May 2025, the Republic of Benin Navy Ship (BNS) Couffo was successfully relaunched at Naval Dockyard Limited (NDL) in a grand ceremony. The event was attended by representatives of the Chief of Naval Staff (CNS) of the Republic of Benin Navy and Nigeria's CNS, Vice Admiral EI Ogalla (Admiralty Medal), alongside the Admiral Superintendent of NDL, Rear Admiral IE Shehu, Flag Officer Commanding (FOC) Western Naval Command, FOC Naval Doctrine Command (NAVDOC), General Officer Commanding (GOC) 81 Division, captains of industry, General Managers of NDL, top-ranking officers and invited guests.\n\nThe ceremony marked the re-commissioning of BNS Couffo following an extensive overhaul and repair, restoring the vessel to a sea-worthy and service-ready state—demonstrating NDL's technical expertise and dedication. In his remarks, the CNS expressed deep confidence in the Dockyard's team, stating, \"The relaunch gives me an opportunity to once again reaffirm my confidence in the competence and commitment of the officers, ratings and civilian staffs at Naval Dockyard Limited.\"\n\nThe Chief of Naval Staff of the Republic of Benin also praised NDL for its world-class service delivery, diligence and professionalism, while reaffirming the commitment to a strengthened partnership with the Nigerian Navy and NDL. The ceremony underscored regional cooperation and represented another significant milestone for NDL in its role of advancing and safeguarding the maritime sector.",
    image: "/images/news/Cuoffo-1.JPG",
    additionalImages: [
      "/images/news/Cuoffo-2.JPG",
      "/images/news/Cuoffo-3.JPG",
      "/images/news/Cuoffo-5.JPG",
      "/images/news/Cuoffo-6.JPG",
      "/images/news/Cuoffo-7.JPG",
    ],
    date: "May 27, 2025",
    author: "Info",
    category: "International Relations",
  },
  {
    title: "Successful Undocking of JASCON 3 at Naval Dockyard Limited",
    slug: "jascon3-undocking-ndl",
    excerpt:
      "NDL successfully undocked MV Jascon 3, showcasing precision, technical excellence and safety in marine engineering.",
    content:
      "Naval Dockyard Limited marked another milestone with the successful undocking of MV Jascon 3. The operation demonstrated the Dockyard's precision, professionalism and adherence to safety in vessel handling and marine engineering. This achievement reinforces NDL's reputation for excellence in supporting Nigeria's naval and maritime industry through high-quality maintenance and construction.",
    image: "/images/news/jascon3-1.JPG",
    additionalImages: [
      "/images/news/jascon3-2.JPG",
      "/images/news/jascon3-3.JPG",
      "/images/news/jascon3-4.JPG",
      "/images/news/jascon3-5.JPG",
    ],
    date: "April 17, 2025",
    author: "Info",
    category: "Projects",
  },
  {
    title:
      "FOC Logistics Command Rear Admiral Otitoloju Fadeyi Visits Naval Dockyard Limited",
    slug: "foc-logistics-visit-ndl",
    excerpt:
      "In April 2025, Rear Admiral Otitoloju Fadeyi, the newly appointed Flag Officer Commanding Logistics Command, visited Naval Dockyard Limited to assess operations and strengthen collaborative frameworks.",
    content:
      "In April 2025, Rear Admiral Otitoloju Fadeyi, the newly appointed Flag Officer Commanding (FOC) of the Nigerian Navy Logistics Command, undertook a strategic visit to Naval Dockyard Limited (NDL) in Lagos. This visit was part of his assumption of command activities, aimed at conducting an on-the-spot assessment of units under his jurisdiction and reinforcing existing collaborative frameworks with key maintenance and logistics establishments.\n\nDuring the visit, Rear Admiral Fadeyi expressed appreciation for the warm reception and commended NDL for its transformational strides in providing services to the Nigerian Navy and the broader maritime community. He emphasized the shared goals and interests between the Logistics Command and NDL in supporting the Navy's mandates, particularly in maritime defense, security and diplomacy.\n\nRear Admiral Fadeyi highlighted the importance of synergy between logistics and maintenance units to achieve operational efficiency. He pledged to deepen the focus on staff welfare and the optimal performance of Navy equipment, aligning with his commitment to enhancing the Navy's capabilities.\n\nOn its part, Naval Dockyard Limited, under the new leadership of Rear Admiral Ibrahim Ele-Ojo Shehu, reaffirmed its dedication to charting sustainable paths and opening new frontiers to improve its contributions to maritime security, safety, indigenizing ship construction and maintenance, local content and human capital development. This commitment aims to bolster Nigeria's blue economy and national development.",
    image: "/images/foc/FOC-01.PNG",
    additionalImages: [
      "/images/foc/FOC-02.PNG",
      "/images/foc/FOC-03.PNG",
      "/images/foc/FOC-04.PNG",
      "/images/foc/FOC-05.PNG",
      "/images/foc/FOC-06.PNG",
      "/images/foc/FOC-07.PNG",
      "/images/foc/FOC-08.PNG",
      "/images/foc/FOC-09.PNG",
      "/images/foc/FOC-10.PNG",
    ],
    date: "April 15, 2025",
    author: "Info",
    category: "Visits",
  },
  {
    title:
      "Chief of Air Staff Visits Naval Dockyard Limited En Route to Takwa Bay Commissioning",
    slug: "chief-of-air-staff-visit-ndl-takwa-bay",
    excerpt:
      "On March 1, 2025, Air Marshal Hassan Abubakar, Chief of Air Staff, visited Naval Dockyard Limited in Lagos, utilizing its facilities en route to Takwa Bay for commissioning vital Nigerian Air Force projects.",
    content:
      "On March 1, 2025, Air Marshal Hassan Abubakar, the Chief of Air Staff (CAS), made a strategic visit to Naval Dockyard Limited (NDL) in Lagos. The visit was part of his itinerary to commission key Nigerian Air Force (NAF) projects at Takwa Bay. Upon arrival at NDL, the CAS and his entourage were received by the Dockyard's leadership and provided with logistical support, including transportation via Nigerian Navy boats from the NDL jetty to Takwa Bay.\n\nThis visit underscores the collaborative efforts between the Nigerian Navy and the Nigerian Air Force, reflecting the commitment to inter-agency cooperation in line with the Chief of Naval Staff's strategic directives. The support rendered by NDL exemplifies its role in facilitating joint operations and enhancing the operational readiness of Nigeria's armed forces.",
    image: "/images/cas/cas-01.PNG",
    additionalImages: [
      "/images/cas/cas-02.PNG",
      "/images/cas/cas-03.PNG",
      "/images/cas/cas-04.PNG",
      "/images/cas/cas-05.PNG",
      "/images/cas/cas-06.PNG",
      "/images/cas/cas-07.PNG",
      "/images/cas/cas-08.PNG",
      "/images/cas/cas-09.PNG",
      "/images/cas/cas-10.PNG",
      "/images/cas/cas-11.PNG",
    ],
    date: "March 1, 2025",
    author: "Info",
    category: "Visits",
  },
  {
    title:
      "Naval Dockyard Limited Partners with Dateline Energy Services to Construct LPG Coastal Gas Transportation Barge",
    slug: "ndl-dateline-energy-lpg-barge",
    excerpt:
      "In September 2023, Naval Dockyard Limited entered into a partnership with Dateline Energy Services for the construction of a 4,000 metric ton Liquefied Petroleum Gas (LPG) Coastal Gas Transportation Barge, aiming to enhance Nigeria's maritime and energy sectors.",
    content: "",
    image: "https://cdn.businessday.ng/2023/09/Dateline-energy-1.png",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0036.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0037.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0038.jpg",
    ],
    date: "September 2, 2023",
    author: "Info",
    category: "Projects",
  },
  {
    title: "NDL Successfully Undocks MV STARK and TMC EVOLUTION",
    slug: "ndl-undocks-mv-stark-tmc-evolution",
    excerpt:
      "In October 2024, NDL demonstrated its capabilities by successfully docking and repairing MV Stark and TMC Evolution, vessels with a combined tonnage of about 8,600 tons, restoring them to optimal operational efficiency.",
    content: "",
    image: "/images/commercial/mv-stark/mc-stark-04.jpg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0036.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0037.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0038.jpg",
    ],
    date: "October 19, 2024",
    author: "Ngozi Okafor",
    category: "Projects",
  },
  {
    title:
      "NDL Participates in Defence Research and Development Bureau Seminar/Exhibition 2024",
    slug: "ndl-drdb-seminar-exhibition-2024",
    excerpt:
      "In October 2024, NDL showcased its contributions to ship design and development at the Defence Research and Development Bureau Seminar/Exhibition, highlighting advancements in maritime defense and vessel maintenance.",
    content: "",
    image:
      "https://defence.gov.ng/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-15-at-22.27.56-1024x458.jpeg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0036.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0037.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0038.jpg",
    ],
    date: "October 15, 2024",
    author: "Chinelo Abah",
    category: "Events",
  },
  {
    title:
      "NDL Partners with Caverton Marine Limited to Revitalize GRP Boatbuilding Facilities",
    slug: "ndl-caverton-grp-boatbuilding",
    excerpt:
      "In December 2024, NDL signed a concession agreement with Caverton Marine Limited to manage, overhaul and lease the Glass Reinforced Plastic (GRP) boatbuilding warehouse, aiming to enhance local production capabilities for various vessels.",
    content: "",
    image:
      "https://cdn.businessday.ng/wp-content/uploads/2024/12/ae55ff91-98cb-43e8-8fb4-a8e2cefb16b6-600x400.jpeg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0036.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0037.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0038.jpg",
    ],
    date: "December 10, 2024",
    author: "Adebayo Johnson",
    category: "Facilities",
  },
  {
    title:
      "NDL Hosts 'Protocol Renaissance in Nigeria' Event in Collaboration with ACPPN",
    slug: "ndl-acppn-protocol-renaissance",
    excerpt:
      "In November 2024, NDL partnered with the Association of Certified Protocol Practitioners in Nigeria to host the 'Protocol Renaissance in Nigeria' event, fostering networking and collaboration among industry professionals.",
    content: "",
    image:
      "https://pmexpressng.com/wp-content/uploads/2024/11/IMG-20241130-WA0051.jpg",
    additionalImages: [
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0036.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0037.jpg",
      "https://navaldockyard.com/wp-content/uploads/2022/03/IMG-20220228-WA0038.jpg",
    ],
    date: "November 29, 2024",
    author: "Info",
    category: "Events",
  },
].sort(sortByNewestDate);

// Dynamic functions
const getCategoryCounts = (): {
  name: string;
  count: number;
  slug: string;
}[] => {
  const categoryMap = new Map<string, number>();

  allArticles.forEach((article) => {
    const current = categoryMap.get(article.category) || 0;
    categoryMap.set(article.category, current + 1);
  });

  return Array.from(categoryMap.entries())
    .map(([name, count]) => ({
      name,
      count,
      slug: name.toLowerCase().replace(/\s+/g, "-"),
    }))
    .sort((a, b) => b.count - a.count);
};

const getRecentArticles = (limit = 6): Article[] => {
  return allArticles.slice(0, limit);
};

const getFeaturedArticles = (limit = 10): Article[] => {
  // Get articles from the last 2 years or most important categories
  const importantCategories = [
    "Commissioning",
    "Visits",
    "Operations",
    "Projects",
  ];
  const featured = allArticles.filter(
    (article) =>
      importantCategories.includes(article.category) ||
      parseArticleDate(article.date) >
        Date.now() - 2 * 365 * 24 * 60 * 60 * 1000,
  );
  return featured.slice(0, limit);
};

const getRelatedArticles = (currentArticle: Article, limit = 4): Article[] => {
  return allArticles
    .filter((article) =>
      article.slug !== currentArticle.slug &&
      article.category === currentArticle.category
    )
    .slice(0, limit);
};

const getArticlesByCategory = (categorySlug: string): Article[] => {
  const categoryName = categorySlug.replace(/-/g, " ").replace(
    /\b\w/g,
    (l) => l.toUpperCase(),
  );
  return allArticles.filter((article) =>
    article.category.toLowerCase() === categoryName.toLowerCase()
  );
};

export const newsData = {
  get featuredArticles() {
    return getFeaturedArticles();
  },
  get recentArticles() {
    return getRecentArticles();
  },
  get categories() {
    return getCategoryCounts();
  },
  get allArticles() {
    return allArticles;
  },
  pressReleases: [],
  getRelatedArticles,
  getArticlesByCategory,
  getRecentArticles,
  getFeaturedArticles,
};
