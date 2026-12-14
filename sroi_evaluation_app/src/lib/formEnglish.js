/**
 * English wording shown beside the Thai in the assessment form, for people who do not read Thai.
 * DISPLAY ONLY: saved values (SDG names, category names, fund types) stay the Thai ones.
 */

export const SDG_EN = {
    1: 'No Poverty',
    2: 'Zero Hunger',
    3: 'Good Health and Well-being',
    4: 'Quality Education',
    5: 'Gender Equality',
    6: 'Clean Water and Sanitation',
    7: 'Affordable and Clean Energy',
    8: 'Decent Work and Economic Growth',
    9: 'Industry, Innovation and Infrastructure',
    10: 'Reduced Inequalities',
    11: 'Sustainable Cities and Communities',
    12: 'Responsible Consumption and Production',
    13: 'Climate Action',
    14: 'Life Below Water',
    15: 'Life on Land',
    16: 'Peace, Justice and Strong Institutions',
    17: 'Partnerships for the Goals'
};

/** One short line per target, keyed by its code. */
const TARGETS = {
    1: 'End extreme poverty|Reduce poverty by national definitions|Social protection systems|Rights to resources and basic services|Resilience to disasters and shocks|Mobilise resources to end poverty|Pro-poor and equality policies',
    2: 'End hunger and ensure access to food|End malnutrition|Raise small-farmer productivity and income|Sustainable food production|Maintain genetic diversity|Invest in agriculture and rural research|Correct agricultural trade distortions|Stable food markets and prices',
    3: 'Reduce maternal deaths|End preventable deaths of newborns and children|End AIDS, TB, malaria and other epidemics|Reduce premature deaths from NCDs; mental health|Prevent and treat substance abuse|Reduce road deaths and injuries|Reproductive health and family planning|Universal health coverage|Reduce illness from pollution and chemicals|Tobacco control|Research and access to essential medicines and vaccines|Increase health workforce and financing|Strengthen health risk management',
    4: 'Quality primary and secondary education|Early childhood development and readiness|Access to vocational, higher and adult education|Job and digital skills|Reduce education inequality|Literacy and numeracy|Sustainability, rights and global citizenship|Safe and accessible schools|Scholarships|Qualified teachers',
    5: 'End discrimination against women and girls|End violence and exploitation|End child marriage and FGM|Value unpaid care work|Women’s participation and leadership|Reproductive health and rights|Equal rights to economic resources and land|Technology to empower women|Gender equality policies and laws',
    6: 'Safe drinking water|Adequate sanitation and hygiene|Water quality and wastewater treatment|Water efficiency and scarcity|Integrated water resource management|Protect water-related ecosystems|Cooperation on water and sanitation|Community participation in water management',
    7: 'Affordable modern energy for all|More renewable energy|Better energy efficiency|Cooperation on clean energy|Energy infrastructure and technology',
    8: 'Per-capita economic growth|Productivity through innovation and added value|Entrepreneurship, decent jobs and small business|Resource efficiency|Full employment and equal pay|Reduce youth not in work or education|End forced labour, child labour and trafficking|Labour rights and safe workplaces|Sustainable tourism that creates jobs|Access to financial services|Aid for trade|Youth employment strategy',
    9: 'Sustainable and accessible infrastructure|Inclusive and sustainable industry|Small firms’ access to finance and value chains|Cleaner, resource-efficient industry|Research, innovation and technology|Infrastructure support for developing countries|Domestic technology and innovation|Access to ICT and the internet',
    10: 'Raise incomes of the bottom group|Social, economic and political inclusion|Equal opportunity, less discrimination|Fiscal, wage and social protection policies|Regulate financial markets and institutions|Voice for developing countries in global institutions|Safe and orderly migration|Special trade treatment|Development aid and investment|Lower remittance costs',
    11: 'Safe housing and basic services|Safe and accessible transport|Inclusive and sustainable urbanisation|Protect cultural and natural heritage|Reduce disaster impacts|Reduce cities’ environmental impact|Safe public and green spaces|Urban–rural and regional links|Urban resilience and disaster policies|Sustainable buildings in least developed countries',
    12: 'Sustainable consumption and production plans|Sustainable management of natural resources|Reduce food waste|Safe management of chemicals and waste|Cut waste: prevent, reduce, reuse, recycle|Corporate sustainability and reporting|Sustainable public procurement|Information and awareness for sustainable living|Science and technology for sustainable consumption|Monitor sustainable tourism impacts|Reduce inefficient fossil-fuel subsidies',
    13: 'Resilience to climate and disasters|Climate measures in policy|Climate education and capacity|Mobilise climate finance|Climate planning capacity in vulnerable countries',
    14: 'Reduce marine pollution|Manage marine and coastal ecosystems|Reduce ocean acidification|Sustainable fishing; end overfishing|Conserve coastal and marine areas|End harmful fishing subsidies|Economic benefit from sustainable marine resources|Marine science and technology|Small-scale fishers’ rights|Law of the sea and conservation',
    15: 'Conserve land and freshwater ecosystems|Sustainable forests and restoration|Combat desertification; restore land|Conserve mountain ecosystems|Halt biodiversity loss|Share benefits of genetic resources|End poaching and wildlife trafficking|Manage invasive alien species|Ecosystem values in planning and accounts|Mobilise resources for biodiversity|Resources for sustainable forestry|Support action against poaching and trafficking',
    16: 'Reduce violence and related deaths|End abuse, exploitation and violence against children|Rule of law and access to justice|Cut illicit finance, arms and organised crime|Reduce corruption and bribery|Effective and transparent institutions|Responsive, participatory decision-making|Developing countries in global governance|Legal identity and birth registration|Access to information and basic freedoms|Institutions to prevent violence|Non-discriminatory laws and policies',
    17: 'Mobilise domestic resources|Development aid commitments|More finance for developing countries|Debt sustainability|Investment in least developed countries|Science, technology and innovation cooperation|Transfer environmentally sound technology|Technology bank and ICT|Capacity building in developing countries|Fair multilateral trading system|Increase developing countries’ exports|Duty- and quota-free market access|Global macroeconomic stability|Policy coherence for sustainable development|Respect national policy space|Global partnership for sustainable development|Public, private and civil-society partnerships|Quality data and statistics|Progress measures beyond GDP'
};

/** The nth line of a goal's list belongs to its nth target (same order as SDG_TARGETS). */
export const targetEn = (sdgId, index) => (TARGETS[sdgId]?.split('|')[index]) ?? '';

/** Project categories, keyed by the stored Thai name. */
export const CATEGORY_EN = {
    'เกษตรกรรม': 'Agriculture',
    'คุณภาพอากาศ': 'Air Quality',
    'ความหลากหลายทางชีวภาพและระบบนิเวศ': 'Biodiversity and Ecosystems',
    'การเปลี่ยนแปลงสภาพภูมิอากาศ': 'Climate Change',
    'ความหลากหลายและการยอมรับความแตกต่าง': 'Diversity and Inclusion',
    'การศึกษา': 'Education',
    'การจ้างงาน': 'Employment',
    'พลังงาน': 'Energy',
    'บริการทางการเงิน': 'Financial Services',
    'สุขภาพ': 'Health',
    'โครงสร้างพื้นฐาน': 'Infrastructure',
    'ทรัพยากรผืนดินและป่าไม้': 'Land and Forests',
    'ทะเลและเขตชายฝั่ง': 'Oceans and Coasts',
    'มลพิษ': 'Pollution',
    'ที่อยู่อาศัย': 'Housing',
    'ขยะและของเสีย': 'Waste',
    'ทรัพยากรน้ำ': 'Water'
};
