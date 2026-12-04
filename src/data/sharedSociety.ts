import type { ContentPack } from './contentPacks';
import { expand } from './contentTags';
import { pts } from './packHelpers';

export const societyPack: ContentPack = {
  topicByExam: {
    'upsc-cse': 'society',
  },

  questions: [
    // Indian society and diversity
    { id: 'so-1', text: 'The word "secular" was added to the Preamble by the:', options: ['42nd Amendment', '44th Amendment', '52nd Amendment', '73rd Amendment'], correctIndex: 0 },
    { id: 'so-2', text: 'Caste data for all communities was last published in the Census of:', options: ['1901', '1931', '1951', '1991'], correctIndex: 1 },
    { id: 'so-3', text: 'The jajmani system refers to:', options: ['An exchange of goods and services between castes in a village', 'A land revenue system', 'A tribal marriage custom', 'A form of local government'], correctIndex: 0 },
    { id: 'so-4', text: 'The term "Sanskritisation" was coined by:', options: ['G. S. Ghurye', 'A. R. Desai', 'M. N. Srinivas', 'Irawati Karve'], correctIndex: 2 },
    { id: 'so-5', text: 'The Fifth Schedule of the Constitution deals with:', options: ['Languages recognised by the Constitution', 'Administration of Scheduled Areas and Scheduled Tribes outside the North-East', 'The anti-defection law', 'Panchayats'], correctIndex: 1 },
    { id: 'so-6', text: 'The Sixth Schedule provides for autonomous district councils in:', options: ['Gujarat and Maharashtra', 'Kerala and Tamil Nadu', 'Punjab and Haryana', 'Assam, Meghalaya, Tripura and Mizoram'], correctIndex: 3 },
    { id: 'so-7', text: 'The Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act was passed in:', options: ['1955', '1989', '2005', '2013'], correctIndex: 1 },
    { id: 'so-8', text: 'How many languages are listed in the Eighth Schedule of the Constitution?', options: ['14', '18', '22', '28'], correctIndex: 2 },
    { id: 'so-9', text: 'The 103rd Amendment (2019) introduced a reservation of 10 per cent for:', options: ['Women', 'Economically weaker sections', 'Senior citizens', 'Persons with disabilities'], correctIndex: 1 },
    { id: 'so-10', text: 'The Mandal Commission on backward classes was set up in:', options: ['1990', '2002', '1979', '1953'], correctIndex: 2 },

    // Women, population and social issues
    { id: 'so-11', text: 'The Protection of Women from Domestic Violence Act was passed in:', options: ['1986', '2001', '2005', '2013'], correctIndex: 2 },
    { id: 'so-12', text: 'The Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act was passed in:', options: ['1997', '2005', '2009', '2013'], correctIndex: 3 },
    { id: 'so-13', text: 'The Vishaka guidelines of 1997 dealt with:', options: ['Dowry', 'Sexual harassment at the workplace', 'Child marriage', 'Maternity benefits'], correctIndex: 1 },
    { id: 'so-14', text: 'The Prohibition of Child Marriage Act was passed in:', options: ['2006', '1929', '1955', '2013'], correctIndex: 0 },
    { id: 'so-15', text: "According to Census 2011, India's sex ratio was:", options: ['914', '933', '943', '972'], correctIndex: 2 },
    { id: 'so-16', text: "According to Census 2011, India's literacy rate was about:", options: ['65%', '74%', '80%', '86%'], correctIndex: 1 },
    { id: 'so-17', text: 'The total fertility rate (TFR) is the:', options: ['Number of births per 1,000 people in a year', 'Average number of children a woman would have in her lifetime at current rates', 'Number of infant deaths per 1,000 births', 'Share of women in the workforce'], correctIndex: 1 },
    { id: 'so-18', text: 'The replacement-level total fertility rate is about:', options: ['1.0', '1.5', '3.0', '2.1'], correctIndex: 3 },
    { id: 'so-19', text: "India became the world's most populous country, according to UN estimates, in:", options: ['2011', '2019', '2023', '2027'], correctIndex: 2 },
    { id: 'so-20', text: 'The Maternity Benefit (Amendment) Act, 2017 raised paid maternity leave to:', options: ['12 weeks', '26 weeks', '18 weeks', '36 weeks'], correctIndex: 1 },
    { id: 'so-21', text: 'The Rights of Persons with Disabilities Act was passed in:', options: ['1995', '2006', '2020', '2016'], correctIndex: 3 },
    { id: 'so-22', text: 'The Maintenance and Welfare of Parents and Senior Citizens Act was passed in:', options: ['2007', '1999', '2012', '2017'], correctIndex: 0 },

    // Globalisation, communalism, regionalism and secularism
    { id: 'so-23', text: 'The economic reforms that opened India to globalisation began in:', options: ['1980', '1991', '2000', '2008'], correctIndex: 1 },
    { id: 'so-24', text: 'Communalism is best described as:', options: ['Respect for all religions', 'Living in a close community', 'Using religious identity as the basis for social or political conflict', 'A system of shared property'], correctIndex: 2 },
    { id: 'so-25', text: 'The Places of Worship (Special Provisions) Act, 1991 freezes the religious character of places of worship as it stood on:', options: ['26 January 1950', '15 August 1947', '1 January 1980', '6 December 1992'], correctIndex: 1 },
    { id: 'so-26', text: 'The States Reorganisation Commission, which led to the creation of linguistic states, was appointed in:', options: ['1947', '1956', '1953', '1966'], correctIndex: 2 },
    { id: 'so-27', text: 'Telangana, the 29th state of India, was formed in:', options: ['2000', '2009', '2019', '2014'], correctIndex: 3 },
    { id: 'so-28', text: 'Secularism in India means:', options: ['The state has an official religion', 'The state treats all religions equally and has no official religion', 'Religion is banned in public life', 'Only the majority religion is protected'], correctIndex: 1 },
    { id: 'so-29', text: 'Which case held secularism to be part of the basic structure of the Constitution?', options: ['S. R. Bommai v. Union of India', 'Golaknath v. State of Punjab', 'A. K. Gopalan v. State of Madras', 'The Shah Bano case'], correctIndex: 0 },
    { id: 'so-30', text: 'Glocalisation means:', options: ['Banning foreign goods', 'Global warming', 'Adapting global products or ideas to local culture', 'A local election'], correctIndex: 2 },
  ],

  flashcards: [
    { id: 'so-fc-1', front: 'Diversity and unity', back: 'Twenty-two languages are in the Eighth Schedule and hundreds more are spoken. Religions include Hinduism, Islam, Christianity, Sikhism, Buddhism, Jainism and tribal faiths. Articles 29 and 30 protect cultural and educational rights, and Article 350A supports mother-tongue teaching at the primary stage.' },
    { id: 'so-fc-2', front: 'Caste and its change', back: 'Varna is the ancient fourfold order; jati is the local birth-based group. Concepts: Sanskritisation (M. N. Srinivas), dominant caste, westernisation, secularisation. Reform movements: Phule (1873), Periyar (1925), Ambedkar (Mahad 1927, Buddhism 1956).' },
    { id: 'so-fc-3', front: 'Reservation basics', back: 'Articles 15, 16 and 46. In central posts: SC 15%, ST 7.5%, OBC 27% (Mandal Commission set up in 1979, implemented from 1990). EWS 10% by the 103rd Amendment (2019). The Supreme Court set a 50% ceiling in Indra Sawhney (1992).' },
    { id: 'so-fc-4', front: 'Tribal policy', back: 'Fifth Schedule: Scheduled Areas outside the North-East. Sixth Schedule: autonomous district councils in Assam, Meghalaya, Tripura and Mizoram. PESA Act 1996. Forest Rights Act 2006. 75 Particularly Vulnerable Tribal Groups (PVTGs). Nehru\'s Tribal Panchsheel.' },
    { id: 'so-fc-5', front: 'Laws for women', back: 'Dowry Prohibition Act 1961, Equal Remuneration Act 1976, PCPNDT Act 1994, Domestic Violence Act 2005, Prohibition of Child Marriage Act 2006, POSH Act 2013, Maternity Benefit (Amendment) Act 2017 (26 weeks), Muslim Women (Protection of Rights on Marriage) Act 2019.' },
    { id: 'so-fc-6', front: 'Women in politics and schemes', back: 'One-third seats in panchayats and municipalities (73rd and 74th Amendments). Nari Shakti Vandan Adhiniyam 2023 (106th Amendment): one-third in the Lok Sabha and state assemblies after delimitation. Beti Bachao Beti Padhao 2015, Sukanya Samriddhi, self-help groups under the National Rural Livelihoods Mission.' },
    { id: 'so-fc-7', front: 'Census 2011 numbers', back: 'Population 121 crore, decadal growth 17.7%, density 382 per sq km, sex ratio 943, child sex ratio 919, literacy 74.04%, urban share about 31%, Scheduled Castes 16.6%, Scheduled Tribes 8.6%.' },
    { id: 'so-fc-8', front: 'Demographic terms', back: 'Birth, death and growth rates are per 1,000 people. IMR: infant deaths per 1,000 live births. MMR: maternal deaths per 100,000 live births. TFR: children per woman; replacement level is 2.1. NFHS-5 (2019-21) gave India a TFR of about 2.0. Demographic dividend: a large working-age share that needs jobs and skills.' },
    { id: 'so-fc-9', front: 'Census 2027', back: 'The 16th Census and the first conducted digitally, in two phases. Phase 1, houselisting, began on 1 April 2026. Phase 2, population enumeration, is scheduled from 25 January 2027 with a reference date of 1 March 2027, and includes caste enumeration. Check the latest official notification.' },
    { id: 'so-fc-10', front: 'Laws for vulnerable groups', back: 'RPwD Act 2016 (21 disabilities; 4% of government posts for benchmark disabilities). Senior Citizens Act 2007. Juvenile Justice Act 2015. POCSO Act 2012. Transgender Persons (Protection of Rights) Act 2019; NALSA v. Union of India (2014) recognised the third gender.' },
    { id: 'so-fc-11', front: 'Globalisation', back: 'Growing flows of trade, capital, technology, people and ideas. In India it followed the 1991 reforms. Gains: growth, IT-BPO jobs, choice, remittances. Costs: inequality, pressure on small producers and crafts, job insecurity, cultural homogenisation, brain drain. Glocalisation: global ideas adapted to local culture.' },
    { id: 'so-fc-12', front: 'Communalism, regionalism and secularism', back: 'Communalism: religious identity used as a basis for conflict. Regionalism: demands based on language, culture or development (States Reorganisation Commission 1953; Act 1956; Punjab 1966; Chhattisgarh, Jharkhand and Uttarakhand 2000; Telangana 2014). Secularism: equal respect for all religions, no state religion; 42nd Amendment (1976); S. R. Bommai (1994).' },
  ],

  notes: [
    {
      id: 'so-note-society',
      title: 'Indian Society: Diversity, Caste, Tribes and Family',
      sections: [
        {
          heading: 'Diversity and Unity',
          body: pts([
            'India is diverse in language (22 languages in the Eighth Schedule and hundreds more spoken), religion, region, caste, tribe, food and dress.',
            'Unity comes from shared history, the freedom movement, pilgrimage and trade links, a common Constitution and Fundamental Rights. The idea is often called unity in diversity.',
            'The Constitution protects diversity: secularism, the cultural and educational rights of minorities (Articles 29 and 30) and instruction in the mother tongue at the primary stage (Article 350A).',
            'Challenges to unity include communalism, casteism, regionalism, language conflict and inequality between regions.',
            'Sociologists describe Indian society as plural: many groups live together, keep their identities and share common institutions.',
          ]),
        },
        {
          heading: 'Caste, Class and Change',
          body: pts([
            'Varna is the ancient fourfold division. Jati is the local, birth-based group, and there are thousands of jatis.',
            'Features of the caste system: membership by birth, marriage within the group (endogamy), hereditary occupations and a hierarchy of purity and pollution.',
            'Urbanisation, education, democracy, reservation and the market economy have weakened many caste rules, but caste is still important in politics, marriage and social life.',
            'Concepts: Sanskritisation (M. N. Srinivas) is the adoption of upper-caste customs by a lower group. A dominant caste is numerically large, owns land and holds local power. Westernisation and secularisation are other processes of change.',
            "Reform and protest: Jyotirao Phule's Satyashodhak Samaj (1873), Periyar's Self-Respect Movement (1925), Ambedkar's Mahad Satyagraha (1927) and his conversion to Buddhism in 1956.",
            'The Constitution: Articles 15, 16 and 46; Article 17 abolishes untouchability. Laws: the Protection of Civil Rights Act 1955 and the SC/ST (Prevention of Atrocities) Act 1989.',
            'Reservation in central posts: SC 15%, ST 7.5% and OBC 27% (Mandal Commission, set up in 1979, implemented from 1990); EWS 10% (103rd Amendment, 2019). In Indra Sawhney (1992) the Supreme Court set a 50% ceiling.',
            'The last Census count of all castes that was published was in 1931. Census 2027 is to include caste enumeration, so check the latest official notification.',
          ]),
        },
        {
          heading: 'Tribes, Religion and Family',
          body: pts([
            'Scheduled Tribes are about 8.6% of the population (Census 2011). The Fifth Schedule covers Scheduled Areas outside the North-East, and the Sixth Schedule creates autonomous district councils in Assam, Meghalaya, Tripura and Mizoram.',
            'The PESA Act 1996 gives gram sabhas power in Scheduled Areas, the Forest Rights Act 2006 recognises the rights of forest dwellers, and 75 Particularly Vulnerable Tribal Groups (PVTGs) receive special attention.',
            "Approaches to tribal development: isolation, assimilation and integration. Nehru's Tribal Panchsheel favoured development without imposing outside values.",
            'Articles 25 to 28 protect freedom of religion. Personal laws differ by community, and Article 44 directs the State to work towards a Uniform Civil Code. Uttarakhand passed a state law on a uniform civil code in 2024.',
            'Families can be joint, nuclear or extended. Trends: more nuclear households, later marriage, smaller families and more women in paid work.',
            'Marriage laws: the Special Marriage Act 1954, the Hindu Marriage Act 1955 and the Muslim Women (Protection of Rights on Marriage) Act 2019, which made instant triple talaq an offence.',
          ]),
        },
      ],
    },
    {
      id: 'so-note-women-population',
      title: 'Women, Population and Vulnerable Groups',
      sections: [
        {
          heading: 'Women: Status, Laws and Empowerment',
          body: pts([
            'Main issues: the gender gap in paid work and pay, violence, dowry, child marriage, sex-selective abortion, safety in public spaces and unpaid care work.',
            'Laws: Dowry Prohibition Act 1961; Equal Remuneration Act 1976; PCPNDT Act 1994; Domestic Violence Act 2005; Prohibition of Child Marriage Act 2006; POSH Act 2013; and the Criminal Law (Amendment) Act 2013, passed after the December 2012 Delhi gang rape.',
            'The Maternity Benefit (Amendment) Act 2017 gives 26 weeks of paid leave for the first two children.',
            'Politics: one-third reservation in panchayats (73rd Amendment) and municipalities (74th). The Nari Shakti Vandan Adhiniyam 2023 (106th Amendment) reserves one-third of seats in the Lok Sabha and state assemblies after the next census and delimitation.',
            'Schemes: Beti Bachao Beti Padhao (2015), Sukanya Samriddhi, PM Ujjwala, and self-help groups under the National Rural Livelihoods Mission, including the Lakhpati Didi initiative.',
            'Census 2011: sex ratio 943, child sex ratio (0 to 6 years) 919 and female literacy about 65%.',
          ]),
        },
        {
          heading: 'Population and Urbanisation',
          body: pts([
            'Census 2011: population 121 crore, decadal growth 17.7%, density 382 per sq km, literacy 74.04% and an urban share of about 31%.',
            'According to UN estimates, India became the most populous country in 2023, overtaking China.',
            'Terms: birth, death and growth rates per 1,000 people; infant mortality rate per 1,000 live births; maternal mortality ratio per 100,000 live births; total fertility rate (TFR); and life expectancy.',
            'Replacement-level TFR is about 2.1. NFHS-5 (2019-21) found India at about 2.0, close to replacement level.',
            'Demographic dividend means a large share of people of working age. It becomes a benefit only if there are jobs, skills and health care.',
            'Ageing: the share of older people is rising. The Maintenance and Welfare of Parents and Senior Citizens Act 2007 protects them.',
            'Urbanisation and migration put pressure on housing, transport and services, which the Smart Cities Mission (2015) and AMRUT try to address.',
            'Census 2027 is the 16th Census and the first conducted digitally, in two phases. Houselisting began on 1 April 2026. Population enumeration is scheduled from 25 January 2027, with a reference date of 1 March 2027, and caste enumeration is included. Check the latest official notification.',
          ]),
        },
        {
          heading: 'Vulnerable Groups and Social Issues',
          body: pts([
            'Children: the Right to Education Act 2009 (ages 6 to 14), the POCSO Act 2012, the Juvenile Justice Act 2015, and the Child Labour (Prohibition and Regulation) Amendment Act 2016, which bans work below 14 and hazardous work below 18.',
            'Persons with disabilities: the Rights of Persons with Disabilities Act 2016 recognises 21 disabilities and reserves 4% of government posts for persons with benchmark disabilities.',
            'Transgender persons: NALSA v. Union of India (2014) recognised a third gender, and the Transgender Persons (Protection of Rights) Act 2019 followed.',
            'Senior citizens: the 2007 Act makes the maintenance of parents a legal duty.',
            'Nutrition: Poshan Abhiyaan (2018) and PM POSHAN (2021) address child malnutrition.',
            'Other issues: malnutrition, illiteracy, unemployment, child labour, substance abuse and mental health.',
          ]),
        },
      ],
    },
    {
      id: 'so-note-globalisation',
      title: 'Globalisation, Communalism, Regionalism and Secularism',
      sections: [
        {
          heading: 'Globalisation',
          body: pts([
            'Globalisation means growing flows of trade, capital, technology, people and ideas across borders. In India it followed the 1991 reforms: liberalisation, privatisation and globalisation.',
            'Gains: faster growth, the IT and BPO boom, jobs, consumer choice, technology, remittances and global exposure.',
            'Costs: inequality, pressure on small producers and traditional crafts, job insecurity, cultural homogenisation, environmental stress and brain drain.',
            'Culture: Westernisation on one side and glocalisation on the other, where global products are adapted to local taste. Yoga, Indian films and food abroad show a flow outwards (soft power).',
            'Social change: migration, urbanisation, more nuclear families, changing roles of women, gig and platform work and a digital divide.',
            'For women, globalisation has opened more jobs in services but also more insecure work, and the care burden at home remains.',
          ]),
        },
        {
          heading: 'Communalism and Secularism',
          body: pts([
            'Communalism means using religious identity as a basis for political mobilisation and conflict. Its roots include colonial divide-and-rule policy (separate electorates, 1909), Partition and political competition.',
            'Effects: riots, social division and a threat to national unity. Responses: laws against promoting enmity between groups (Section 153A of the old IPC, now in the Bharatiya Nyaya Sanhita), education, fast justice, peace committees and a responsible media.',
            'Secularism in India does not mean a wall between state and religion. The state has no religion and treats all alike (Articles 25 to 28). The 42nd Amendment (1976) added the word secular to the Preamble.',
            'In S. R. Bommai v. Union of India (1994) the Supreme Court held that secularism is part of the basic structure of the Constitution.',
            'The Places of Worship (Special Provisions) Act, 1991 keeps the religious character of places of worship as it was on 15 August 1947, with an exception for the Ayodhya dispute.',
            'Debates: the Uniform Civil Code (Article 44), personal laws, conversion laws and the balance between community rights and individual rights.',
          ]),
        },
        {
          heading: 'Regionalism and Linguistic States',
          body: pts([
            'Regionalism is loyalty to a region based on language, culture, tribe or economic grievance. Forms: demands for new states, demands for autonomy and "sons of the soil" politics.',
            'The States Reorganisation Commission (1953) led to the States Reorganisation Act 1956. Andhra was the first linguistic state (1953), after the death of Potti Sriramulu on fast. Later: Punjab and Haryana (1966), Chhattisgarh, Jharkhand and Uttarakhand (2000) and Telangana, the 29th state (2014).',
            'Responses: recognition of languages in the Eighth Schedule, Zonal Councils (1956), the Inter-State Council (1990), Finance Commission transfers and the Sixth Schedule for tribal areas.',
            'Language policy: the three-language formula and the Official Languages Act 1963.',
            'Continuing tensions: inter-state water and border disputes, migration and local-job demands.',
          ]),
        },
      ],
    },
  ],

  tags: {
    questions: expand([
      ['so', 1, 10, 'soc.indian-society'],
      ['so', 11, 22, 'soc.women-population-issues'],
      ['so', 23, 30, 'soc.globalisation-communalism'],
    ]),
    flashcards: expand([
      ['so-fc', 1, 4, 'soc.indian-society'],
      ['so-fc', 5, 10, 'soc.women-population-issues'],
      ['so-fc', 11, 12, 'soc.globalisation-communalism'],
    ]),
    notes: {
      'so-note-society': ['soc.indian-society'],
      'so-note-women-population': ['soc.women-population-issues'],
      'so-note-globalisation': ['soc.globalisation-communalism'],
    },
  },
};
