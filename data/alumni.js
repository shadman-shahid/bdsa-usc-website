// Alumni directory data. Edit this file to add or change people.
//
// Fields:
//   name         Display name, e.g. "Dr. Jane Doe"
//   photo        Card photo (360x450 portrait). Originals live in images/; run
//                tools/make_thumbs.py to regenerate cards after adding a photo.
//   title        Current job title
//   organization Current employer / institution
//   location     Optional, e.g. "Irvine, California"
//   degree       USC degree, e.g. "Ph.D." or "M.S."
//   field        Degree field, e.g. "Electrical Engineering"
//   year         USC graduation year (number). Used to order by seniority.
//                Leave null if unknown; those people are listed last.
//   year_approx  Optional. true if the year is only an estimate: it is used for
//                ordering but not shown on the page.
//   level        Optional. "phd" or "masters" when degree is blank.
//   extra_degrees Optional. More USC degrees, e.g. ["M.S., Engineering Management (2024)"].
//   sector       "Industry", "Academia" or "Government & Research Labs"
//   profile_url  LinkedIn or other profile link ("" for none)

window.SITE = {
  name: "Bangladeshi Students Association (BDSA) - USC",
  heading: "Meet Our Alumni",
  intro: "BDSA - USC alumni have gone on to lead companies, run research labs and teach at universities around the country. Browse the directory below to see where they are now, and click a name to visit their profile.",
};

window.ALUMNI = [
  {
    "name": "Dr. Ariyan Kabir",
    "photo": "images/cards/ariyan-kabir.jpg",
    "title": "Co-Founder & CEO",
    "organization": "GrayMatter Robotics",
    "location": "",
    "degree": "Ph.D.",
    "field": "Mechanical Engineering",
    "year": 2019,
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/ariyankabir/"
  },
  {
    "name": "Dr. Sarah Al-Hussaini",
    "photo": "images/cards/sarah-al-hussaini.jpg",
    "title": "Robotics and Artificial Intelligence Researcher",
    "organization": "U.S. Army DEVCOM Army Research Laboratory",
    "location": "",
    "degree": "Ph.D.",
    "field": "Computer Science",
    "year": 2022,
    "sector": "Government & Research Labs",
    "profile_url": "https://www.linkedin.com/in/sarah-alhussaini"
  },
  {
    "name": "Dr. Mohammad Islamul Haque",
    "photo": "images/cards/mohammad-islamul-haque.jpg",
    "title": "Postdoctoral Associate",
    "organization": "Yale Research Initiative on Innovation and Scale",
    "location": "",
    "degree": "Ph.D.",
    "field": "Economics",
    "year": 2023,
    "sector": "Academia",
    "profile_url": "https://islamulhaque.com/"
  },
  {
    "name": "Dr. Ragib Ahsan",
    "photo": "images/cards/ragib-ahsan.jpg",
    "title": "Software Research Engineer/Scientist",
    "organization": "Intel Corporation",
    "location": "Santa Clara, California",
    "degree": "Ph.D.",
    "field": "Electrical Engineering",
    "year": 2023,
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/ragib-ahsan-6ababb125"
  },
  {
    "name": "Dr. Rezwan A Rasul",
    "photo": "images/cards/rezwan-a-rasul.jpg",
    "title": "Staff Engineer",
    "organization": "Marvell Technology",
    "location": "Irvine, California",
    "degree": "Ph.D.",
    "field": "Electrical Engineering",
    "year": 2024,
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/rezwan-a-rasul"
  },
  {
    "name": "Dr. ASM Rizvi",
    "photo": "images/cards/asm-rizvi.jpg",
    "title": "Assistant Professor of Computer Science",
    "organization": "California State University, Fullerton",
    "location": "",
    "degree": "Ph.D.",
    "field": "Computer Science",
    "year": 2024,
    "sector": "Academia",
    "profile_url": "https://www.linkedin.com/in/asm-rizvi-77a315bb/"
  },
  {
    "name": "Farhad Kabir",
    "photo": "images/cards/farhad-kabir.jpg",
    "title": "Program Manager",
    "organization": "Logging-In.com Inc",
    "location": "",
    "degree": "MBA",
    "field": "Marshall School of Business",
    "year": 2023,
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/farhadkabir/"
  },
  {
    "name": "Subrata Das",
    "photo": "images/cards/subrata-das.jpg",
    "title": "PhD Candidate",
    "organization": "Penn State",
    "location": "",
    "degree": "M.S.",
    "field": "Electrical and Computer Engineering",
    "year": 2022,
    "sector": "Academia",
    "profile_url": "https://www.linkedin.com/in/subrata-das-psu/",
    "year_approx": true
  },
  {
    "name": "Nayeeb Rafiq",
    "photo": "images/cards/nayeeb-rafiq.jpg",
    "title": "Associate",
    "organization": "Goldman Sachs",
    "location": "Salt Lake City, Utah",
    "degree": "M.S.",
    "field": "Finance (Marshall School of Business)",
    "year": null,
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/nayeebrafiq/"
  },
  {
    "name": "Shafat Rahman",
    "photo": "images/cards/shafat-rahman.jpg",
    "title": "Member of Technical Staff",
    "organization": "Profound",
    "location": "New York",
    "degree": "",
    "field": "",
    "year": 2024,
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/shafatrahman/",
    "level": "masters"
  },
  {
    "name": "Dr. Sushmit Hossain",
    "photo": "images/cards/sushmit-hossain.jpg",
    "title": "HW Engineer",
    "organization": "Apple Inc.",
    "location": "",
    "degree": "Ph.D.",
    "field": "Electrical & Computer Engineering",
    "year": 2025,
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/sushmit-hossain-4a2a3a179/"
  },
  {
    "name": "Dr. Tamim Ahmed",
    "photo": "images/cards/tamim-ahmed.jpg",
    "title": "Postdoctoral Research Associate",
    "organization": "Human Technology Interaction (HTI) Lab, University of Southern California",
    "location": "",
    "degree": "Ph.D.",
    "field": "Biomedical Engineering",
    "year": 2026,
    "sector": "Academia",
    "profile_url": "https://www.linkedin.com/in/-tamim-ahmed"
  },
  {
    "name": "Dr. Tanvir Kaisar",
    "photo": "images/cards/tanvir-kaisar.jpg",
    "title": "Decision Scientist",
    "organization": "Delta Air Lines",
    "location": "Los Angeles Metropolitan Area",
    "degree": "Ph.D.",
    "field": "Industrial & Systems Engineering",
    "year": 2026,
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/tanvir-kaisar-50389abb/"
  },
  {
    "name": "Roksana Karim, MD, PhD",
    "photo": "images/cards/roksana-karim.jpg",
    "title": "Professor of Clinical Population and Public Health Sciences",
    "organization": "Keck School of Medicine of USC",
    "location": "",
    "degree": "Ph.D.",
    "field": "Epidemiology",
    "year": 2007,
    "sector": "Academia",
    "profile_url": "https://keck.usc.edu/faculty-search/roksana-karim/",
    "year_approx": true
  },
  {
    "name": "Dr. Jasim Uddin",
    "photo": "images/cards/jasim-uddin.jpg",
    "title": "Senior Director of Research & Development",
    "organization": "LiNova Energy",
    "location": "California",
    "degree": "Ph.D.",
    "field": "Organic Chemistry",
    "year": 2007,
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/jasim-uddin-phd-08b936106"
  },
  {
    "name": "Faiz Ali Zaman",
    "photo": "images/cards/faiz-ali-zaman.jpg",
    "title": "Barrister-at-Law; Media, IP & Corporate Lawyer",
    "organization": "",
    "location": "Los Angeles, California",
    "degree": "LL.M.",
    "field": "Media and Entertainment Law (Gould School of Law)",
    "year": 2026,
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/faizzaman/"
  },
  {
    "name": "Priyanka Rani",
    "photo": "images/cards/priyanka-rani.jpg",
    "title": "Software Engineer",
    "organization": "Tata Consultancy Services",
    "location": "Irving, Texas",
    "degree": "M.S.",
    "field": "Computer Science",
    "year": 2026,
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/priyanka-rani/"
  },
  {
    "name": "Samiha Tasnim",
    "photo": "images/cards/samiha-tasnim.jpg",
    "title": "Product Quality Analyst",
    "organization": "Abbott",
    "location": "Los Angeles, California",
    "degree": "M.S.",
    "field": "Biomedical Engineering",
    "year": 2024,
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/samiha-tasnim-8aa27020b/"
  },
  {
    "name": "Sarah Uddin, EIT",
    "photo": "images/cards/sarah-uddin.jpg",
    "title": "Aerospace Engineer",
    "organization": "Federal Aviation Administration",
    "location": "Washington DC-Baltimore Area",
    "degree": "M.S.",
    "field": "Aerospace Engineering",
    "year": 2024,
    "extra_degrees": [
      "M.S., Engineering Management (2024)"
    ],
    "sector": "Government & Research Labs",
    "profile_url": "https://www.linkedin.com/in/sarah-uddin-eit-14932b176/"
  },
  {
    "name": "Dr. Zuhayer Mahtab",
    "photo": "images/cards/zuhayer-mahtab.jpg",
    "title": "Senior Operations Research Analyst",
    "organization": "XPO",
    "location": "Waltham, Massachusetts",
    "degree": "Ph.D.",
    "field": "Industrial & Systems Engineering",
    "year": 2025,
    "extra_degrees": [
      "M.S., Operations Research (2024)"
    ],
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/zuhayermahtab/"
  },
  {
    "name": "Dr. Baishakhi Rani Biswas",
    "photo": "images/cards/baishakhi-rani-biswas.jpg",
    "title": "Senior Memory Circuit Design Engineer",
    "organization": "Broadcom",
    "location": "Minneapolis, Minnesota",
    "degree": "Ph.D.",
    "field": "Electrical Engineering",
    "year": 2025,
    "extra_degrees": [
      "M.S., Computer Engineering (2024)"
    ],
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/baishakhi-rani-biswas-530a06143/"
  },
  {
    "name": "Mashnoon Alam Sakib",
    "photo": "images/cards/mashnoon-alam-sakib.jpg",
    "title": "DOE Research Fellow",
    "organization": "Lawrence Berkeley National Laboratory / University of California, Irvine",
    "location": "Irvine, California",
    "degree": "M.S.",
    "field": "Electrical Engineering",
    "year": 2021,
    "sector": "Government & Research Labs",
    "profile_url": "https://www.linkedin.com/in/mashnoon-alam-sakib-431507169/"
  },
  {
    "name": "Onyx S. Ahmad",
    "photo": "images/cards/onyx-s-ahmad.jpg",
    "title": "Vice President of Business Development",
    "organization": "International Filter Products",
    "location": "Alhambra, California",
    "degree": "MBA",
    "field": "Marshall School of Business",
    "year": 2025,
    "extra_degrees": [
      "M.S., Industrial & Systems Engineering (2025)"
    ],
    "sector": "Industry",
    "profile_url": "https://www.linkedin.com/in/onyx-s-ahmad7/"
  }
];
