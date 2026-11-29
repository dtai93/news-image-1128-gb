const REGION = {
  Europe: "#1d4e89", Asia: "#b45309", "Middle East": "#9a3412",
  Americas: "#1b6b43", Africa: "#6b3fa0", Oceania: "#0e7490"
};
const DATA = {
  date: "Saturday 28 November 2026",
  tag: "1,246 drones downed · DPP wins 10 races · Wilson takes Victoria",
  kicker: "42 STORIES · 6 REGIONS",
  figures: [
    ["1,246", "drones Moscow says it downed"],
    ["10", "Taiwan races won by the DPP"],
    ["12 yrs", "of Labor ended in Victoria"],
    ["110", "wounded in the Asadabad blast"],
    ["45-0", "Ohio State blanked Michigan"],
    ["170", "migrants missing off Senegal"]
  ],
  timeline: [
    ["05:30", "Asadabad school blast"],
    ["11:30", "Madurai hill lamp lit"],
    ["13:30", "Macy's parade begins"],
    ["17:30", "Los Angeles quake hits"],
    ["19:41", "Beach piers shut"]
  ],
  leftOut: [
    "United Fidelity Bank closed, ~$5.9bn — 27 Nov",
    "Pacific Archer disabled, Gulf of Oman — 27 Nov",
    "Mackenzie guilty, 123 more deaths — 27 Nov",
    "Zelensky BBC interview on the war — 27 Nov",
    "Mashaba elected Johannesburg mayor — 27 Nov",
    "Gukesh–Sindarov chess game 3 drawn — 26 Nov"
  ],
  stories: [
    {n:1,tier:"lead",status:"CLAIM",region:"Europe",field:"WAR",place:"Moscow",lat:55.75,lon:37.62,h:"Russia claims 1,246 drones downed",d:"Mayor said 123 of 460+ fell near the city.",src:"AFP, The Journal",why:"Huge drone night; talks to end the war stay stuck.",badge:"1,246 DRONES"},
    {n:2,tier:"lead",status:"RESULT",region:"Asia",field:"POLITICS",place:"Taipei",lat:25.03,lon:121.57,h:"DPP wins 10 of 22 local races",d:"China flew 33 aircraft; DPP doubled 2022 seats.",src:"The Guardian, FMT",why:"Beijing lost local ground; the KMT still holds Taipei.",badge:"10 OF 22"},
    {n:3,tier:"lead",status:"RESULT",region:"Oceania",field:"POLITICS",place:"Melbourne",lat:-37.81,lon:144.96,h:"Wilson ends twelve years of Labor",d:"At 36 she is in line to be the first woman premier.",src:"ABC News",why:"A Labor state flipped; a 36-year-old is set to lead.",badge:"12 YEARS"},
    {n:4,tier:"main",status:"CLAIM",region:"Middle East",field:"WAR",place:"Gaza City",lat:31.5,lon:34.47,h:"Strike kills two MSF clinic guards",d:"Marked clinic hit; 2 guards dead.",src:"Guardian, WHO",badge:"2 DEAD"},
    {n:5,tier:"main",status:"REPORTED",region:"Asia",field:"DISASTER",place:"Asadabad",lat:34.87,lon:71.15,h:"Blast kills 10 at Afghan school",d:"110 hurt in a 10 a.m. blast.",src:"AP, BBC",badge:"10 DEAD"},
    {n:6,tier:"main",status:"REPORTED",region:"Europe",field:"POLITICS",place:"Tirana",lat:41.33,lon:19.82,h:"Tirana clashes injure at least 30",d:"Tear gas fired; 3 people held.",src:"AFP, AP",badge:"30 HURT"},
    {n:7,tier:"main",status:"REPORTED",region:"Middle East",field:"WAR",place:"Ramallah",lat:31.9,lon:35.2,h:"Settlers seize 3 homes, Ramallah",d:"Four workers beaten; two shot.",src:"Anadolu, Wafa",badge:"3 HOMES"},
    {n:8,tier:"main",status:"REPORTED",region:"Asia",field:"WAR",place:"Mobye",lat:19.68,lon:97.1,h:"Four strikes kill more than 60",d:"Four strikes fell across 3 days.",src:"AFP",badge:"60+ DEAD"},
    {n:9,tier:"main",status:"CLAIM",region:"Middle East",field:"WAR",place:"Sanaa",lat:15.37,lon:44.19,h:"Houthis say Saudi raid killed 11",d:"Saudis stopped 1 cruise missile.",src:"The Hindu",badge:"11 KILLED"},
    {n:10,tier:"main",status:"REPORTED",region:"Asia",field:"POLITICS",place:"New Delhi",lat:28.61,lon:77.21,h:"Opposition rejects 850-seat plan",d:"850 seats would lock in power.",src:"The Hindu",badge:"850 SEATS"},
    {n:11,tier:"main",status:"RESULT",region:"Americas",field:"SPORT",place:"Sao Paulo",lat:-23.55,lon:-46.63,h:"Palmeiras take a fourth title",d:"Won 1-0; fourth title overall.",src:"FIFA",badge:"1-0"},
    {n:12,tier:"main",status:"OFFICIAL",region:"Americas",field:"TECH",place:"Arlington",lat:38.87,lon:-77.05,h:"Pentagon says its cloud is safe",d:"Reports: a breach one month ago.",src:"Le Monde",badge:"1 MO. AGO"},
    {n:13,tier:"main",status:"REPORTED",region:"Americas",field:"DISASTER",place:"Los Angeles",lat:33.88,lon:-118.41,h:"Magnitude 5.0 rattles Los Angeles",d:"A 4.5 shock broke glass at LAX.",src:"LA Times, USGS",badge:"M5.0"}
  ]
};
DATA.also = [
  [14,"Siguatepeque","Bus plunge kills nine"],
  [15,"Hamburg","Sea court lets Falklands oil proceed"],
  [16,"Christchurch","India slump to 116 for six"],
  [17,"Madurai","Receivers light the hill lamp"],
  [18,"Bhubaneswar","Court clears Hockey India vote"],
  [19,"Mumbai","Tata Sons files caveats in two courts"],
  [20,"Columbus","Ohio State blanks Michigan 45-0"],
  [21,"Athens","Georgia blanks Georgia Tech 63-0"],
  [22,"Syracuse","Notre Dame beats Syracuse 52-17"],
  [23,"Pasadena","USC beats UCLA 45-10"],
  [24,"Dublin","Comedian PJ Gallagher dies at 51"],
  [25,"Cork","Gardai seize gun parts"],
  [26,"London","Prosecutors seek 25 years for seller"],
  [27,"New York","Macy's parade returns, 100 balloons"],
  [28,"Houston","Vaquer pins Cargill in Houston"],
  [29,"Provo","BYU routs Cincinnati 42-10"],
  [30,"Fayetteville","LSU beat Arkansas 25-10"],
  [31,"Chennai","DMK backs the delimitation bills"],
  [32,"Lagos","Senator Idiat Adebule dies at 56"],
  [33,"Dakar","170 migrants missing off Senegal"],
  [34,"Jeddah","Al Ahli come back to win 3-1"],
  [35,"Riyadh","Al Nassr win 1-0 away"],
  [36,"San Jose","Costa Rica holds UN rapporteur"],
  [37,"Lexington","Kentucky edges Louisville 24-21"],
  [38,"Miami","Miami beats Boston College 45-11"],
  [39,"Chapel Hill","North Carolina routs NC State 35-6"],
  [40,"Charlottesville","Virginia beats Virginia Tech 37-13"],
  [41,"Evanston","Northwestern tops Illinois 31-17"],
  [42,"Annapolis","Navy edges Charlotte 28-26"]
];
