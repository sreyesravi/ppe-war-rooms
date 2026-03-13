import { useState, useMemo, useCallback, useRef, useEffect } from "react";

/*
 ╔══════════════════════════════════════════════════╗
 ║  PPE SNAUCTION 2026 — LIVE AUCTION WAR ROOM     ║
 ║  160 players · 10 lots · 8 dynasties             ║
 ║  All nationalities verified                      ║
 ╚══════════════════════════════════════════════════╝
*/

// ════════════════════════════════════════════════
// PLAYER DATABASE — ALL 160 PLAYERS, LOTS 1-10
// o: 1=overseas, 0=indian
// pv: previous dynasty owner (2025)
// pp: 2025 snauction price
// t: tags [bat, bowl, ar, wk]
// b: base price
// fn: Finn Allen note, em: Eshan Malinga note
// ════════════════════════════════════════════════
const PLAYERS = [
{id:1,n:"Suryakumar Yadav",m:1468.4,l:1,r:"BAT",o:0,pv:"MAR",pp:16,t:["bat"],b:2},
{id:2,n:"Yashasvi Jaiswal",m:1179.54,l:1,r:"BAT",o:0,pv:"GDP",pp:20.5,t:["bat"],b:2},
{id:3,n:"Pat Cummins",m:829.7,l:1,r:"FAST/AR",o:1,pv:"N2K2",pp:4.8,t:["bowl","ar"],b:2},
{id:4,n:"Travis Head",m:628.02,l:1,r:"BAT/AR",o:1,pv:"N2K2",pp:8.25,t:["bat","ar"],b:2},
{id:5,n:"Tushar Deshpande",m:351.11,l:1,r:"FAST",o:0,pv:"MAR",pp:4,t:["bowl"],b:1.5},
{id:6,n:"Venkatesh Iyer",m:283.56,l:1,r:"BAT/AR",o:0,pv:"RR",pp:4.2,t:["bat","ar","bowl"],b:1.5},
{id:7,n:"Yudhvir Singh",m:143.62,l:1,r:"BAT",o:0,pv:null,pp:0,t:["bat"],b:.5},
{id:8,n:"Nuwan Thushara",m:75.36,l:1,r:"FAST",o:1,pv:null,pp:0,t:["bowl"],b:.5},
{id:9,n:"Shahbaz Ahmed",m:35.98,l:1,r:"SPIN/AR",o:0,pv:"GDP",pp:1.3,t:["bowl","ar","bat"],b:.5},
{id:10,n:"Yash Thakur",m:31.42,l:1,r:"FAST",o:0,pv:"LL",pp:.55,t:["bowl"],b:.3},
{id:11,n:"Rasikh Salam",m:31.14,l:1,r:"FAST",o:0,pv:"TPAB",pp:1.5,t:["bowl"],b:.5},
{id:12,n:"Raj Bawa",m:10,l:1,r:"BAT/AR",o:0,pv:null,pp:0,t:["bat","ar"],b:.3},
{id:13,n:"Himmat Singh",m:10,l:1,r:"BAT",o:0,pv:null,pp:0,t:["bat"],b:.3},
{id:14,n:"Ben Dwarshuis",m:0,l:1,r:"FAST",o:1,pv:null,pp:0,t:["bowl"],b:.5},
{id:15,n:"Akeal Hosein",m:0,l:1,r:"SPIN/AR",o:1,pv:null,pp:0,t:["bowl","ar"],b:.5},
{id:16,n:"Prashant Veer",m:0,l:1,r:"BAT/AR",o:0,pv:null,pp:0,t:["bat","ar"],b:.3},
{id:17,n:"Riyan Parag",m:995.01,l:2,r:"BAT/AR",o:0,pv:"PPE",pp:6.5,t:["bat","ar","bowl"],b:2},
{id:18,n:"Marco Jansen",m:923.55,l:2,r:"FAST/AR",o:1,pv:"PPE",pp:.7,t:["bowl","ar","bat"],b:1},
{id:19,n:"Ryan Rickelton",m:903.35,l:2,r:"BAT",o:1,pv:"PPE",pp:2.6,t:["bat"],b:1},
{id:20,n:"Axar Patel",m:883.14,l:2,r:"SPIN/AR",o:0,pv:"LL",pp:10.5,t:["bowl","ar","bat"],b:2},
{id:21,n:"Khaleel Ahmed",m:686.92,l:2,r:"FAST",o:0,pv:"GPO",pp:2.2,t:["bowl"],b:1},
{id:22,n:"Harshal Patel",m:671.78,l:2,r:"FAST/AR",o:0,pv:"GPO",pp:4,t:["bowl","ar","bat"],b:1.5},
{id:23,n:"Sai Kishore",m:662.13,l:2,r:"SPIN",o:0,pv:"LL",pp:1.1,t:["bowl"],b:.75},
{id:24,n:"Wanindu Hasaranga",m:480.88,l:2,r:"SPIN/AR",o:1,pv:"TPAB",pp:2.8,t:["bowl","ar","bat"],b:1.5},
{id:25,n:"Sandeep Sharma",m:341.73,l:2,r:"FAST",o:0,pv:"RR",pp:2,t:["bowl"],b:.75},
{id:26,n:"Washington Sundar",m:231.18,l:2,r:"SPIN/AR",o:0,pv:"TPAB",pp:5,t:["bowl","ar","bat"],b:1},
{id:27,n:"Mustafizur Rahman",m:184.36,l:2,r:"FAST",o:1,pv:"N2K2",pp:12,t:["bowl"],b:1},
{id:28,n:"Manish Pandey",m:146.59,l:2,r:"BAT",o:0,pv:"PPE",pp:.25,t:["bat"],b:.3},
{id:29,n:"Tim Seifert",m:0,l:2,r:"WK",o:1,pv:null,pp:0,t:["wk","bat"],b:.5},
{id:30,n:"Adam Milne",m:0,l:2,r:"FAST",o:1,pv:null,pp:0,t:["bowl"],b:.5},
{id:31,n:"Matt Henry",m:0,l:2,r:"FAST",o:1,pv:null,pp:0,t:["bowl"],b:.5},
{id:32,n:"Cameron Green",m:0,l:2,r:"BAT/AR",o:1,pv:null,pp:0,t:["bat","ar","bowl"],b:1.5},
{id:33,n:"Shreyas Iyer",m:979.24,l:3,r:"BAT",o:0,pv:"GDP",pp:7,t:["bat"],b:2},
{id:34,n:"Mohammed Siraj",m:873.51,l:3,r:"FAST",o:0,pv:"LL",pp:5.25,t:["bowl"],b:1.5},
{id:35,n:"Krunal Pandya",m:834.33,l:3,r:"SPIN/AR",o:0,pv:"TPAB",pp:5.5,t:["bowl","ar","bat"],b:1.5},
{id:36,n:"Deepak Chahar",m:634.82,l:3,r:"FAST/AR",o:0,pv:"GDP",pp:6.5,t:["bowl","ar","bat"],b:1.5},
{id:37,n:"Ashutosh Sharma",m:338.39,l:3,r:"BAT/AR",o:0,pv:"LL",pp:5,t:["bat","ar"],b:1},
{id:38,n:"Rachin Ravindra",m:315.06,l:3,r:"BAT/AR",o:1,pv:"RR",pp:12,t:["bat","ar","bowl"],b:1.5},
{id:39,n:"Azmatullah Omarzai",m:228.63,l:3,r:"BAT/AR",o:1,pv:"MAR",pp:1.4,t:["bat","ar","bowl"],b:.75},
{id:40,n:"Shubham Dubey",m:196.51,l:3,r:"BAT",o:0,pv:"N2K2",pp:.2,t:["bat"],b:.3},
{id:41,n:"Harsh Dubey",m:164.63,l:3,r:"SPIN",o:0,pv:null,pp:0,t:["bowl"],b:.3},
{id:42,n:"Dushmantha Chameera",m:90.48,l:3,r:"FAST",o:1,pv:null,pp:0,t:["bowl"],b:.75},
{id:43,n:"Anukul Roy",m:58.02,l:3,r:"SPIN/AR",o:0,pv:null,pp:0,t:["bowl","ar"],b:.3},
{id:44,n:"Matthew Breetzke",m:7.09,l:3,r:"BAT",o:1,pv:null,pp:0,t:["bat"],b:.3},
{id:45,n:"Rahul Chahar",m:.99,l:3,r:"SPIN",o:0,pv:null,pp:0,t:["bowl"],b:.3},
{id:46,n:"Glenn Phillips",m:0,l:3,r:"WK",o:1,pv:null,pp:0,t:["bat","wk"],b:.75},
{id:47,n:"Robin Minz",m:-20.86,l:3,r:"WK",o:0,pv:"N2K2",pp:.95,t:["wk","bat"],b:.3},
{id:50,n:"Sai Sudharsan",m:1258.18,l:4,r:"BAT",o:0,pv:"N2K2",pp:6.5,t:["bat"],b:2},
{id:51,n:"Varun Chakravarthy",m:866.14,l:4,r:"SPIN",o:0,pv:"PPE",pp:2,t:["bowl"],b:1.5},
{id:52,n:"Dhruv Jurel",m:679.77,l:4,r:"WK",o:0,pv:"N2K2",pp:2.2,t:["wk","bat"],b:1},
{id:53,n:"Bhuvneshwar Kumar",m:619.36,l:4,r:"FAST",o:0,pv:"LL",pp:5.5,t:["bowl"],b:1.5},
{id:54,n:"Vaibhav Arora",m:568.25,l:4,r:"FAST",o:0,pv:"PPE",pp:2.2,t:["bowl"],b:1},
{id:55,n:"Aniket Verma",m:518.97,l:4,r:"BAT",o:0,pv:"GDP",pp:.3,t:["bat"],b:.5},
{id:56,n:"Eshan Malinga",m:505.47,l:4,r:"FAST",o:1,pv:"PPE",pp:.2,t:["bowl"],b:.3},
{id:57,n:"Rishabh Pant",m:471.55,l:4,r:"WK",o:0,pv:"MAR",pp:2.4,t:["wk","bat"],b:1.5},
{id:58,n:"Ashwani Kumar",m:289.48,l:4,r:"FAST",o:0,pv:"TPAB",pp:.45,t:["bowl"],b:.3},
{id:59,n:"Marcus Stoinis",m:240.85,l:4,r:"BAT/AR",o:1,pv:"GDP",pp:7,t:["bat","ar","bowl"],b:1.5},
{id:60,n:"Zeeshan Ansari",m:228.72,l:4,r:"SPIN",o:0,pv:"PPE",pp:.2,t:["bowl"],b:.3},
{id:61,n:"Lungi Ngidi",m:147.74,l:4,r:"FAST",o:1,pv:null,pp:0,t:["bowl"],b:.75},
{id:62,n:"Xavier Bartlett",m:124.17,l:4,r:"FAST",o:1,pv:"LL",pp:1,t:["bowl"],b:.75},
{id:63,n:"Mayank Yadav",m:90.24,l:4,r:"FAST",o:0,pv:"TPAB",pp:2.6,t:["bowl"],b:1},
{id:64,n:"Rahul Tripathi",m:47.51,l:4,r:"BAT",o:0,pv:"GPO",pp:.4,t:["bat"],b:.3},
{id:65,n:"Donovan Ferreira",m:1,l:4,r:"BAT",o:1,pv:null,pp:0,t:["bat"],b:.3},
{id:66,n:"Nandre Burger",m:0,l:4,r:"FAST",o:1,pv:null,pp:0,t:["bowl"],b:.3},
{id:67,n:"Noor Ahmad",m:1102.88,l:5,r:"SPIN",o:1,pv:"PPE",pp:10,t:["bowl"],b:2},
{id:68,n:"KL Rahul",m:1084.31,l:5,r:"BAT/WK",o:0,pv:"TPAB",pp:17,t:["bat","wk"],b:2},
{id:69,n:"Mitchell Santner",m:645.17,l:5,r:"SPIN/AR",o:1,pv:"GPO",pp:5,t:["bowl","ar"],b:1.5},
{id:70,n:"Tristan Stubbs",m:575.38,l:5,r:"BAT",o:1,pv:"GDP",pp:10,t:["bat"],b:1.5},
{id:71,n:"Rashid Khan",m:540.61,l:5,r:"SPIN/AR",o:1,pv:"TPAB",pp:12,t:["bowl","ar"],b:2},
{id:72,n:"Mukesh Kumar",m:483.3,l:5,r:"FAST",o:0,pv:"RR",pp:5,t:["bowl"],b:1},
{id:73,n:"Devdutt Padikkal",m:464.18,l:5,r:"BAT",o:0,pv:"RR",pp:.8,t:["bat"],b:.5},
{id:74,n:"Abdul Samad",m:364.91,l:5,r:"BAT",o:0,pv:"TPAB",pp:.35,t:["bat"],b:.3},
{id:75,n:"Urvil Patel",m:170.7,l:5,r:"BAT",o:0,pv:null,pp:0,t:["bat"],b:.5},
{id:76,n:"Vijaykumar Vyshak",m:78.17,l:5,r:"FAST",o:0,pv:"MAR",pp:1.3,t:["bowl"],b:.5},
{id:77,n:"Praveen Dubey",m:25.11,l:5,r:"SPIN",o:0,pv:null,pp:0,t:["bowl"],b:.3},
{id:78,n:"Mitchell Owen",m:11,l:5,r:"BAT",o:1,pv:"MAR",pp:9.75,t:["bat"],b:1},
{id:79,n:"Matthew Short",m:0,l:5,r:"BAT",o:1,pv:null,pp:0,t:["bat"],b:.75},
{id:80,n:"Auqib Nabi",m:0,l:5,r:"FAST/AR",o:1,pv:null,pp:0,t:["bowl","ar"],b:.5},
{id:81,n:"Jason Holder",m:0,l:5,r:"FAST/AR",o:1,pv:null,pp:0,t:["bowl","ar","bat"],b:1},
{id:82,n:"Prasidh Krishna",m:1196.24,l:6,r:"FAST",o:0,pv:"N2K2",pp:.7,t:["bowl"],b:1},
{id:83,n:"Vipraj Nigam",m:816.69,l:6,r:"SPIN/AR",o:0,pv:"N2K2",pp:8.25,t:["bowl","ar","bat"],b:1.5},
{id:84,n:"Jofra Archer",m:723.44,l:6,r:"FAST",o:1,pv:"N2K2",pp:8,t:["bowl"],b:2},
{id:85,n:"Digvesh Rathi",m:676.22,l:6,r:"SPIN",o:0,pv:"GDP",pp:6,t:["bowl"],b:1},
{id:86,n:"Tim David",m:584.08,l:6,r:"BAT",o:1,pv:"GPO",pp:.85,t:["bat"],b:.75},
{id:87,n:"Shashank Singh",m:579.9,l:6,r:"BAT/AR",o:0,pv:"RR",pp:5,t:["bat","ar"],b:1},
{id:88,n:"Josh Inglis",m:444.3,l:6,r:"WK",o:1,pv:"N2K2",pp:3.8,t:["wk","bat"],b:1},
{id:89,n:"M Shahrukh Khan",m:389.61,l:6,r:"BAT",o:0,pv:"GDP",pp:2.6,t:["bat"],b:.75},
{id:90,n:"Sameer Rizvi",m:271.18,l:6,r:"BAT",o:0,pv:"PPE",pp:.2,t:["bat"],b:.3},
{id:91,n:"Kamindu Mendis",m:246.3,l:6,r:"BAT/AR",o:1,pv:"RR",pp:.2,t:["bat","ar","bowl"],b:.5},
{id:92,n:"Liam Livingstone",m:225.7,l:6,r:"BAT/AR",o:1,pv:"GPO",pp:5,t:["bat","ar","bowl"],b:1.5},
{id:93,n:"Prince Yadav",m:171.57,l:6,r:"SPIN",o:0,pv:null,pp:0,t:["bowl"],b:.3},
{id:94,n:"Ramandeep Singh",m:126.65,l:6,r:"BAT/AR",o:0,pv:"LL",pp:2.4,t:["bat","ar"],b:.5},
{id:95,n:"Ishant Sharma",m:115.69,l:6,r:"FAST",o:0,pv:null,pp:0,t:["bowl"],b:.5},
{id:96,n:"Jamie Overton",m:15.56,l:6,r:"FAST/AR",o:1,pv:null,pp:0,t:["bowl","ar"],b:.75},
{id:97,n:"Rovman Powell",m:6,l:6,r:"BAT",o:1,pv:"LL",pp:.2,t:["bat"],b:.5},
{id:98,n:"Mangesh Yadav",m:0,l:6,r:"FAST",o:0,pv:null,pp:0,t:["bowl"],b:.3},
{id:99,n:"Harshit Rana",m:749.74,l:7,r:"FAST",o:0,pv:"N2K2",pp:2,t:["bowl"],b:1},
{id:100,n:"Nehal Wadhera",m:593.72,l:7,r:"BAT",o:0,pv:"RR",pp:3.2,t:["bat"],b:1},
{id:101,n:"Rohit Sharma",m:580.08,l:7,r:"BAT",o:0,pv:"GPO",pp:9.75,t:["bat"],b:2},
{id:102,n:"Angkrish Raghuvanshi",m:552.06,l:7,r:"BAT",o:0,pv:"TPAB",pp:5,t:["bat"],b:1},
{id:103,n:"Abishek Porel",m:544.08,l:7,r:"WK",o:0,pv:"MAR",pp:5.5,t:["wk","bat"],b:1},
{id:104,n:"Tilak Varma",m:513.63,l:7,r:"BAT",o:0,pv:"MAR",pp:9.75,t:["bat"],b:2},
{id:105,n:"Nitish Rana",m:451.21,l:7,r:"BAT",o:0,pv:"N2K2",pp:5,t:["bat"],b:1},
{id:106,n:"Suyash Sharma",m:312.74,l:7,r:"SPIN",o:0,pv:"GDP",pp:.5,t:["bowl"],b:.3},
{id:107,n:"Arshad Khan",m:295.51,l:7,r:"FAST",o:0,pv:"TPAB",pp:.2,t:["bowl"],b:.3},
{id:108,n:"Quinton de Kock",m:289.59,l:7,r:"WK",o:1,pv:"GPO",pp:1.4,t:["wk","bat"],b:1},
{id:109,n:"Corbin Bosch",m:192.34,l:7,r:"FAST/AR",o:1,pv:"MAR",pp:.2,t:["bowl","ar"],b:.3},
{id:110,n:"Akash Singh",m:161.58,l:7,r:"FAST",o:0,pv:null,pp:0,t:["bowl"],b:.3},
{id:111,n:"Manimaran Siddharth",m:90.02,l:7,r:"SPIN",o:0,pv:"RR",pp:.2,t:["bowl"],b:.3},
{id:112,n:"Finn Allen",m:0,l:7,r:"BAT/WK",o:1,pv:null,pp:0,t:["bat","wk"],b:.5,note:"T20 WC 2026: 298 runs SR 200. 33-ball century. UPGRADE."},
{id:113,n:"Kartik Sharma",m:0,l:7,r:"SPIN",o:0,pv:null,pp:0,t:["bowl"],b:.3},
{id:114,n:"Jos Buttler",m:1145.65,l:8,r:"WK/BAT",o:1,pv:"PPE",pp:9.25,t:["bat","wk"],b:2},
{id:115,n:"Heinrich Klaasen",m:1057.8,l:8,r:"WK/BAT",o:1,pv:"GDP",pp:.95,t:["bat","wk"],b:1.5},
{id:116,n:"Ayush Badoni",m:688.2,l:8,r:"BAT",o:0,pv:"N2K2",pp:2.2,t:["bat"],b:1},
{id:117,n:"Yuzvendra Chahal",m:579.08,l:8,r:"SPIN",o:0,pv:"GDP",pp:10,t:["bowl"],b:1.5},
{id:118,n:"Naman Dhir",m:568.06,l:8,r:"BAT/AR",o:0,pv:"MAR",pp:2.8,t:["bat","ar"],b:.75},
{id:119,n:"Shimron Hetmyer",m:507.67,l:8,r:"BAT",o:1,pv:"LL",pp:4.4,t:["bat"],b:1},
{id:120,n:"Rinku Singh",m:477.27,l:8,r:"BAT",o:0,pv:"MAR",pp:4.2,t:["bat"],b:1},
{id:121,n:"Avesh Khan",m:473.7,l:8,r:"FAST",o:0,pv:"N2K2",pp:1.1,t:["bowl"],b:.75},
{id:122,n:"Rajat Patidar",m:463.7,l:8,r:"BAT",o:0,pv:"PPE",pp:9.25,t:["bat"],b:1.5},
{id:123,n:"Anshul Kamboj",m:369.16,l:8,r:"FAST/AR",o:0,pv:"RR",pp:1.4,t:["bowl","ar"],b:.5},
{id:124,n:"Sam Curran",m:244.28,l:8,r:"FAST/AR",o:1,pv:"TPAB",pp:.2,t:["bowl","ar","bat"],b:.5},
{id:125,n:"David Miller",m:226.91,l:8,r:"BAT",o:1,pv:"LL",pp:1.1,t:["bat"],b:.75},
{id:126,n:"Akash Deep",m:109.11,l:8,r:"FAST",o:0,pv:null,pp:0,t:["bowl"],b:.5},
{id:127,n:"Anrich Nortje",m:37.8,l:8,r:"FAST",o:1,pv:"GDP",pp:.9,t:["bowl"],b:.75},
{id:128,n:"Mukesh Choudhary",m:21.2,l:8,r:"FAST",o:0,pv:"PPE",pp:.2,t:["bowl"],b:.3},
{id:129,n:"Brydon Carse",m:0,l:8,r:"FAST",o:1,pv:null,pp:0,t:["bowl"],b:.75},
{id:130,n:"Sunil Narine",m:1134.37,l:9,r:"SPIN/AR",o:1,pv:"LL",pp:4.2,t:["bowl","ar","bat"],b:2},
{id:131,n:"Ayush Mhatre",m:543.25,l:9,r:"BAT",o:0,pv:null,pp:0,t:["bat"],b:.5},
{id:132,n:"Shardul Thakur",m:535.43,l:9,r:"FAST/AR",o:0,pv:"LL",pp:1.7,t:["bowl","ar","bat"],b:1},
{id:133,n:"MS Dhoni",m:530.23,l:9,r:"WK",o:0,pv:"LL",pp:4,t:["wk","bat"],b:2},
{id:134,n:"Matheesha Pathirana",m:464.01,l:9,r:"FAST",o:1,pv:"PPE",pp:3.4,t:["bowl"],b:1},
{id:135,n:"Jaydev Unadkat",m:432.85,l:9,r:"FAST",o:0,pv:null,pp:0,t:["bowl"],b:.75},
{id:136,n:"Mohammed Shami",m:246.77,l:9,r:"FAST",o:0,pv:"PPE",pp:.2,t:["bowl"],b:.5},
{id:137,n:"Rahul Tewatia",m:159.63,l:9,r:"BAT/AR",o:0,pv:"GPO",pp:.5,t:["bat","ar"],b:.3},
{id:138,n:"Kagiso Rabada",m:80.26,l:9,r:"FAST",o:1,pv:"LL",pp:.2,t:["bowl"],b:.75},
{id:139,n:"Kwena Maphaka",m:77.18,l:9,r:"FAST",o:1,pv:null,pp:0,t:["bowl"],b:.5},
{id:140,n:"Madhav Tiwari",m:13,l:9,r:"BAT",o:0,pv:null,pp:0,t:["bat"],b:.3},
{id:141,n:"Kyle Jamieson",m:8.1,l:9,r:"FAST",o:1,pv:null,pp:0,t:["bowl"],b:.5},
{id:142,n:"Ben Duckett",m:0,l:9,r:"BAT",o:1,pv:null,pp:0,t:["bat"],b:.5},
{id:143,n:"Luke Wood",m:0,l:9,r:"FAST",o:1,pv:null,pp:0,t:["bowl"],b:.3},
{id:144,n:"Pathum Nissanka",m:0,l:9,r:"BAT",o:1,pv:null,pp:0,t:["bat"],b:.5},
{id:145,n:"Ravindra Jadeja",m:937.59,l:10,r:"SPIN/AR",o:0,pv:"MAR",pp:9.5,t:["bowl","ar","bat"],b:2},
{id:146,n:"Kuldeep Yadav",m:838.04,l:10,r:"SPIN",o:0,pv:"LL",pp:9,t:["bowl"],b:2},
{id:147,n:"Will Jacks",m:719.38,l:10,r:"BAT/AR",o:1,pv:"RR",pp:9.5,t:["bat","ar","bowl"],b:2},
{id:148,n:"Jitesh Sharma",m:633.72,l:10,r:"WK",o:0,pv:"LL",pp:1.3,t:["wk","bat"],b:.5},
{id:149,n:"Mitchell Starc",m:622.91,l:10,r:"FAST",o:1,pv:"GDP",pp:2.6,t:["bowl"],b:2},
{id:150,n:"Sherfane Rutherford",m:486.16,l:10,r:"BAT",o:1,pv:"MAR",pp:.25,t:["bat"],b:.5},
{id:151,n:"Karun Nair",m:416.89,l:10,r:"BAT",o:0,pv:"LL",pp:.3,t:["bat"],b:.3},
{id:152,n:"Harpreet Brar",m:383.98,l:10,r:"SPIN/AR",o:0,pv:"RR",pp:4.2,t:["bowl","ar"],b:1},
{id:153,n:"Ravi Bishnoi",m:373.77,l:10,r:"SPIN",o:0,pv:"N2K2",pp:6,t:["bowl"],b:1.5},
{id:154,n:"Yash Dayal",m:341.08,l:10,r:"FAST",o:0,pv:"GPO",pp:4.2,t:["bowl"],b:1},
{id:155,n:"Nitish Kumar Reddy",m:332.04,l:10,r:"BAT/AR",o:0,pv:"PPE",pp:10.25,t:["bat","ar","bowl"],b:1.5},
{id:156,n:"Lockie Ferguson",m:241.18,l:10,r:"FAST",o:1,pv:"RR",pp:.2,t:["bowl"],b:.5},
{id:157,n:"Vignesh Puthur",m:202.47,l:10,r:"SPIN",o:0,pv:"LL",pp:1,t:["bowl"],b:.3},
{id:158,n:"Suryansh Shedge",m:3.44,l:10,r:"BAT/AR",o:0,pv:"N2K2",pp:.2,t:["bat","ar"],b:.3},
{id:159,n:"T Natarajan",m:-11.54,l:10,r:"FAST",o:0,pv:"MAR",pp:1,t:["bowl"],b:.5},
{id:160,n:"Tom Banton",m:0,l:10,r:"WK",o:1,pv:null,pp:0,t:["bat","wk"],b:.5},
];

// Retained players metadata for squad calc
const RET_META = {
  "GDP": {bats:0, bowls:3, wks:0, os:2}, // Arshdeep(bowl,ind), Romario(bowl,os), Ellis(bowl,os)
  "TPAB": {bats:2, bowls:0, wks:0, os:1}, // Ruturaj(bat), Brevis(bat,os), Rahane(bat)
  "N2K2": {bats:1, bowls:0, wks:1, os:1}, // Pandya(ar), Salt(wk,os), Priyansh(bat)
  "MAR": {bats:1, bowls:1, wks:1, os:2}, // Ishan(wk), Hazlewood(bowl,os), Markram(bat,os)
  "LL": {bats:2, bowls:0, wks:1, os:2}, // Dube(bat), Pooran(wk,os), Vaibhav(bat,os-uncapped?)
  "PPE": {bats:3, bowls:0, wks:1, os:1}, // Abhishek(bat), Sanju(wk,bat), Bethell(bat,os)
  "GPO": {bats:2, bowls:0, wks:0, os:1}, // Kohli(bat), Prabhsimran(bat), Marsh(ar,os)
  "RR": {bats:1, bowls:2, wks:0, os:1}, // Boult(bowl,os), Bumrah(bowl), Gill(bat)
};

const D0 = [
  {id:"GDP",bg:78.7,rt:["Arshdeep Singh","Romario Shepherd","Nathan Ellis"],rm:2,ps:[]},
  {id:"TPAB",bg:73.5,rt:["Ruturaj Gaikwad","Dewald Brevis","Ajinkya Rahane"],rm:2,ps:[]},
  {id:"N2K2",bg:72.95,rt:["Hardik Pandya","Phil Salt","Priyansh Arya"],rm:2,ps:[]},
  {id:"MAR",bg:69.95,rt:["Ishan Kishan","Josh Hazlewood","Aiden Markram"],rm:2,ps:[]},
  {id:"LL",bg:67.8,rt:["Shivam Dube","Nicholas Pooran","Vaibhav Suryavanshi"],rm:2,ps:[]},
  {id:"PPE",bg:58.8,rt:["Abhishek Sharma","Sanju Samson","Jacob Bethell"],rm:2,ps:[]},
  {id:"GPO",bg:58.6,rt:["Virat Kohli","Prabhsimran Singh","Mitchell Marsh"],rm:2,ps:[]},
  {id:"RR",bg:51,rt:["Trent Boult","Jasprit Bumrah","Shubman Gill"],rm:2,ps:[]},
];

const DCOL = {GDP:"#4ecdc4",TPAB:"#ff6b6b",N2K2:"#45b7d1",MAR:"#96ceb4",LL:"#dda15e",PPE:"#d4af37",GPO:"#bc6c25",RR:"#7b2cbf"};

// ════ SQUAD NEEDS CALCULATOR (works for ANY dynasty) ════
function getNeeds(d) {
  const rm = RET_META[d.id] || {bats:0,bowls:0,wks:0,os:0};
  const bp = d.ps;
  const bats = rm.bats + bp.filter(p=>p.t.includes("bat")).length;
  const bowls = rm.bowls + bp.filter(p=>p.t.includes("bowl")).length;
  const wks = rm.wks + bp.filter(p=>p.t.includes("wk")).length;
  const os = rm.os + bp.filter(p=>p.o).length;
  const tot = d.rt.length + bp.length;
  return {bats, bowls, wks, os, tot, nb:Math.max(0,5-bats), nw:Math.max(0,5-bowls), nk:Math.max(0,1-wks), ol:8-os, sl:25-tot, ms:Math.max(0,18-tot)};
}

// ════ BID CEILING CALCULATOR ════
function calcMax(p, bud, slotsNeeded, bowlNeed, osLeft) {
  if (bud <= 0) return 0;
  const reserve = Math.max(0, (slotsNeeded-1)) * 0.35;
  const spendable = Math.max(0, bud - reserve);
  let ceiling;
  if (p.m >= 1200) ceiling = Math.min(12, spendable * 0.22);
  else if (p.m >= 900) ceiling = Math.min(9, spendable * 0.16);
  else if (p.m >= 600) ceiling = Math.min(6, spendable * 0.11);
  else if (p.m >= 300) ceiling = Math.min(3.5, spendable * 0.07);
  else if (p.m >= 100) ceiling = Math.min(2, spendable * 0.04);
  else ceiling = Math.min(1, spendable * 0.02);
  // Finn Allen special case: 0 MSE but T20 WC form
  if (p.id === 112) ceiling = Math.min(3, spendable * 0.06);
  if (bowlNeed >= 3 && p.t.includes("bowl")) ceiling *= 1.3;
  if (bowlNeed >= 4 && p.t.includes("bowl")) ceiling *= 1.15;
  ceiling = Math.max(ceiling, p.b);
  ceiling = Math.min(ceiling, spendable);
  if (p.o && osLeft <= 1) ceiling *= 0.5;
  if (p.o && osLeft <= 0) return 0;
  return Math.round(ceiling * 10) / 10;
}

// ════ RANKING ENGINE (for any dynasty) ════
function rankFor(avail, dynasty) {
  const nd = getNeeds(dynasty);
  const sl = Math.max(nd.ms, 12 - dynasty.ps.length);
  return avail.map(p => {
    let s = p.m;
    // Finn Allen adjustment
    if (p.id === 112) s = 750; // projected MSE based on T20 WC form
    const mx = calcMax(p, dynasty.bg, sl, nd.nw, nd.ol);
    if (nd.nw > 0 && p.t.includes("bowl")) s *= (1 + nd.nw * 0.12);
    if (nd.nb > 0 && p.t.includes("bat")) s *= 1.06;
    if (nd.nk > 0 && p.t.includes("wk")) s *= 1.3;
    if (p.t.includes("ar")) s *= 1.15;
    if (!p.o) s *= 1.08;
    if (dynasty.id === "PPE" && p.pv === "PPE") s *= 1.1;
    if (p.o && nd.ol <= 2) s *= 0.6;
    if (p.o && nd.ol <= 0) s = 0;
    if (p.pp > 0 && p.pp < 3 && p.m > 400) s *= 1.1;
    const tier = p.m >= 900 ? "ELITE" : p.m >= 600 ? "CORE" : p.m >= 300 ? "VALUE" : p.m >= 100 ? "DEPTH" : "BENCH";
    const rtm = dynasty.id === "PPE" && p.pv === "PPE" && dynasty.rm > 0;
    const eff = mx > 0 ? Math.round((p.id === 112 ? 750 : p.m) / mx) : 0;
    return {...p, s, mx, tier, rtm, eff};
  }).sort((a, b) => b.s - a.s);
}

// ════ STYLES ════
const G = "#d4af37", BG = "#07070f", C1 = "#0d0d1a", C2 = "#12122a";

const s = {
  root: {fontFamily:"'JetBrains Mono','Fira Code','Courier New',monospace",background:BG,minHeight:"100vh",color:"#e0dcd0",maxWidth:920,margin:"0 auto"},
  hdr: {background:`linear-gradient(180deg,${G}12,transparent)`,borderBottom:`1px solid ${G}30`,padding:"10px 14px 8px"},
  tab: (a) => ({flex:1,padding:"9px 4px",fontSize:10,fontWeight:a?700:400,color:a?G:"#605848",background:"transparent",border:"none",borderBottom:a?`2px solid ${G}`:"2px solid transparent",cursor:"pointer",fontFamily:"inherit",transition:"all .15s"}),
  card: (hl) => ({background:hl?`${G}0a`:C1,border:`1px solid ${hl?`${G}30`:"#ffffff08"}`,borderRadius:6,padding:"10px 12px",marginBottom:4}),
  badge: (c="#d4af37",bg=`${G}20`) => ({fontSize:7,padding:"1px 5px",borderRadius:3,fontWeight:700,color:c,background:bg,marginLeft:3}),
  inp: {width:"100%",padding:"7px 10px",background:"#0a0a14",color:"#e0dcd0",border:"1px solid #2a2a3a",borderRadius:5,fontSize:12,fontFamily:"inherit",outline:"none"},
  btn: (c=G,bg=G,disabled=false) => ({padding:"8px 14px",background:disabled?"#333":bg,color:disabled?"#666":c==="dark"?"#070710":c,border:"none",borderRadius:5,fontWeight:700,fontSize:11,cursor:disabled?"default":"pointer",fontFamily:"inherit",opacity:disabled?.5:1,transition:"all .15s"}),
  sel: {width:"100%",padding:"8px 10px",background:"#0a0a14",color:"#e0dcd0",border:"1px solid #2a2a3a",borderRadius:5,fontSize:11,fontFamily:"inherit",outline:"none"},
};

// ════ MAIN APP ════
export default function App() {
  const [ds, setDs] = useState(D0);
  const [sold, setSold] = useState(new Set());
  const [tab, setTab] = useState("picks");
  const [sp, setSp] = useState(null);
  const [pr, setPr] = useState("");
  const [by, setBy] = useState("");
  const [log, setLog] = useState([]);
  const [lotF, setLotF] = useState(0);
  const [exp, setExp] = useState(null);
  const [viewTeam, setViewTeam] = useState("PPE");
  const [search, setSearch] = useState("");

  const ppe = ds.find(d => d.id === "PPE");
  const avail = useMemo(() => PLAYERS.filter(p => !sold.has(p.id)), [sold]);
  const ppeSugg = useMemo(() => rankFor(avail, ppe), [avail, ppe]);
  const ppeNd = getNeeds(ppe);
  const avg = ppeNd.ms > 0 ? (ppe.bg / ppeNd.ms).toFixed(1) : (ppe.bg / Math.max(1, 19 - ppe.ps.length)).toFixed(1);

  // For team view
  const viewD = ds.find(d => d.id === viewTeam);
  const viewNd = viewD ? getNeeds(viewD) : ppeNd;
  const viewSugg = useMemo(() => viewD ? rankFor(avail, viewD) : [], [avail, viewD]);

  // Filtered suggestions
  const filtered = useMemo(() => {
    let list = tab === "teamview" ? viewSugg : ppeSugg;
    if (lotF > 0) list = list.filter(p => p.l === lotF);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(p => p.n.toLowerCase().includes(q) || p.r.toLowerCase().includes(q));
    }
    return list;
  }, [tab, ppeSugg, viewSugg, lotF, search]);

  const selP = sp ? PLAYERS.find(x => x.id === sp) : null;
  const selS = sp ? ppeSugg.find(x => x.id === sp) : null;

  // ── ACTIONS ──
  const sell = useCallback((pid, did, price, rtm = false) => {
    const p = PLAYERS.find(x => x.id === pid); if (!p) return;
    setSold(s => new Set([...s, pid]));
    setDs(d => d.map(x => x.id === did ? {...x, bg: Math.round((x.bg - price) * 100) / 100, ps: [...x.ps, {...p, bp: price}], rm: rtm ? x.rm - 1 : x.rm} : x));
    setLog(l => [{t: new Date().toLocaleTimeString().slice(0, 5), x: `${p.n} → ${did} @ ${price}Cr${rtm ? " (RTM)" : ""}`, did, m: p.m, pid}, ...l]);
    setSp(null); setPr(""); setBy("");
  }, []);

  const markUnsold = useCallback(pid => {
    const p = PLAYERS.find(x => x.id === pid); if (!p) return;
    setSold(s => new Set([...s, pid]));
    setLog(l => [{t: new Date().toLocaleTimeString().slice(0, 5), x: `${p.n} → UNSOLD`, did: "X", m: p.m, pid}, ...l]);
    setSp(null); setPr(""); setBy("");
  }, []);

  const undo = useCallback(() => {
    if (!log.length) return;
    const e = log[0];
    setSold(s => { const n = new Set(s); n.delete(e.pid); return n; });
    if (e.did !== "X") {
      const price = parseFloat(e.x.match(/@\s*([\d.]+)/)?.[1] || 0);
      const rtm = e.x.includes("RTM");
      setDs(d => d.map(x => x.id === e.did ? {...x, bg: Math.round((x.bg + price) * 100) / 100, ps: x.ps.filter(p => p.id !== e.pid), rm: rtm ? x.rm + 1 : x.rm} : x));
    }
    setLog(l => l.slice(1));
  }, [log]);

  const lots = [0,1,2,3,4,5,6,7,8,9,10];
  const tabs = [["picks","⚡ PPE Picks"],["record","📝 Record"],["pool","🏏 Pool"],["teamview","👥 Team View"],["tracker","📊 All Teams"]];

  return (
    <div style={s.root}>
      {/* ════ HEADER ════ */}
      <div style={s.hdr}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:6}}>
          <div>
            <div style={{fontSize:8,letterSpacing:3,color:G,fontWeight:700}}>SNAUCTION 2026 — LIVE</div>
            <div style={{fontSize:17,fontWeight:700,color:G,fontFamily:"Georgia,serif"}}>PPE War Room</div>
          </div>
          <div style={{display:"flex",gap:12}}>
            {[
              ["💰",`${ppe.bg}Cr`, ppe.bg<10?"#c44":G],
              ["RTM",ppe.rm, ppe.rm>0?"#4a4":"#c44"],
              ["SQ",`${ppeNd.tot}/25`,"#e0dcd0"],
              ["AVG",`${avg}Cr`,"#908878"],
              ["POOL",avail.length,"#605848"],
            ].map(([l,v,c],i) => (
              <div key={i} style={{textAlign:"center"}}>
                <div style={{fontSize:7,color:"#605848",letterSpacing:1}}>{l}</div>
                <div style={{fontSize:12,fontWeight:700,color:c}}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Compliance badges */}
        <div style={{display:"flex",gap:4,marginTop:6,flexWrap:"wrap"}}>
          {[
            ["BAT",ppeNd.bats,5,false],["BWL",ppeNd.bowls,5,false],["WK",ppeNd.wks,1,false],
            ["MIN18",ppeNd.tot,18,false],["OS",ppeNd.os,8,true]
          ].map(([l,h,n,isMax],i) => {
            const ok = isMax ? h <= n : h >= n;
            return <span key={i} style={{fontSize:8,padding:"2px 6px",borderRadius:4,fontWeight:700,
              background:ok?"rgba(60,160,60,.08)":"rgba(200,60,60,.08)",
              color:ok?"#4a4":"#c44",
              border:`1px solid ${ok?"rgba(60,160,60,.2)":"rgba(200,60,60,.2)"}`
            }}>{l} {h}/{n}</span>;
          })}
          <span style={{fontSize:8,padding:"2px 6px",borderRadius:4,color:"#605848",background:"rgba(255,255,255,.03)"}}>
            OS free: {ppeNd.ol} · Need bowl: {ppeNd.nw}
          </span>
        </div>
      </div>

      {/* ════ TABS ════ */}
      <div style={{display:"flex",borderBottom:`1px solid ${G}15`,overflow:"auto"}}>
        {tabs.map(([id,lb]) => (
          <button key={id} onClick={() => {setTab(id);setExp(null);setSearch("")}} style={s.tab(tab===id)}>{lb}</button>
        ))}
      </div>

      <div style={{padding:"10px 14px",paddingBottom:80}}>

        {/* ═══════════════════════════════════════ */}
        {/* ⚡ PPE PICKS — AI SUGGESTIONS           */}
        {/* ═══════════════════════════════════════ */}
        {tab === "picks" && <div>
          {/* Lot filter + search */}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6,gap:8,flexWrap:"wrap"}}>
            <b style={{fontSize:11,color:G}}>PPE Targets ({filtered.length})</b>
            <div style={{display:"flex",gap:2,flexWrap:"wrap"}}>
              {lots.map(l => (
                <button key={l} onClick={() => setLotF(l)} style={{
                  padding:"2px 6px",fontSize:8,borderRadius:3,cursor:"pointer",fontFamily:"inherit",
                  background:lotF===l?G:"transparent",color:lotF===l?BG:"#605848",
                  border:`1px solid ${lotF===l?G:"#333"}`
                }}>{l===0?"All":`L${l}`}</button>
              ))}
            </div>
          </div>
          <input placeholder="Search players..." value={search} onChange={e=>setSearch(e.target.value)}
            style={{...s.inp, marginBottom:8, fontSize:11, padding:"6px 10px"}} />

          {/* TOP 3 HIGHLIGHTED */}
          {filtered.slice(0, 3).map((p, i) => {
            const isPpe = p.pv === "PPE";
            return <div key={p.id} style={{...s.card(true), borderLeft:`3px solid ${G}`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <span style={{fontSize:9,color:G,fontWeight:700}}>#{i+1} </span>
                  <span style={{fontSize:13,fontWeight:700,color:G}}>{p.n}</span>
                  {p.o ? <span style={s.badge(BG,G)}>OS</span> : <span style={s.badge("#4a4","rgba(60,160,60,.1)")}>IND</span>}
                  {p.rtm && <span style={s.badge("#4a4","rgba(60,160,60,.12)")}>RTM</span>}
                  {isPpe && <span style={s.badge(G,`${G}15`)}>EX-PPE</span>}
                  {p.note && <span style={s.badge("#ff8c00","rgba(255,140,0,.12)")}>FORM★</span>}
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:12,fontWeight:700,color:"#4a4"}}>MAX {p.mx}Cr</div>
                  <div style={{fontSize:8,color:"#908878"}}>{p.id===112?"~750":p.m} MSE · {p.eff}/Cr</div>
                </div>
              </div>
              <div style={{fontSize:9,color:"#706858",marginTop:2}}>
                {p.r} · Lot {p.l} · Base {p.b}Cr{p.pp ? ` · 2025: ${p.pp}Cr` : ""}
              </div>
              {p.note && <div style={{fontSize:8,color:"#ff8c00",marginTop:3}}>{p.note}</div>}
              <button onClick={() => {setSp(p.id);setTab("record")}} style={{...s.btn(G,`${G}20`),marginTop:6,padding:"4px 10px",fontSize:9}}>
                Record sale →
              </button>
            </div>;
          })}

          {/* REST OF LIST */}
          {filtered.slice(3, 50).map((p, i) => {
            const isPpe = p.pv === "PPE";
            const isExp = exp === p.id;
            return <div key={p.id} onClick={() => setExp(isExp ? null : p.id)} style={{
              padding:"5px 8px",borderRadius:4,marginBottom:1,cursor:"pointer",
              background:isPpe?`${G}05`:i%2===0?"rgba(255,255,255,.012)":"transparent",
              borderLeft:isPpe?`2px solid ${G}50`:"2px solid transparent",
              transition:"background .1s"
            }}>
              <div style={{display:"grid",gridTemplateColumns:"22px 1fr auto auto",gap:5,alignItems:"center"}}>
                <span style={{fontSize:8,color:"#504838",textAlign:"center"}}>#{i+4}</span>
                <div>
                  <span style={{fontSize:11,fontWeight:500,color:isPpe?G:"#d0ccc0"}}>{p.n}</span>
                  {p.o ? <span style={{...s.badge(BG,G),fontSize:6}}>OS</span> : null}
                  {p.rtm ? <span style={{fontSize:6,color:"#4a4",marginLeft:3}}>RTM</span> : null}
                  {p.note ? <span style={{fontSize:6,color:"#ff8c00",marginLeft:3}}>FORM★</span> : null}
                  <span style={{fontSize:8,color:"#504838",marginLeft:4}}>{p.r} L{p.l}</span>
                </div>
                <span style={{fontSize:10,color:"#a09880"}}>{p.id===112?"~750":p.m}</span>
                <span style={{fontSize:10,color:"#4a4",fontWeight:700}}>≤{p.mx}</span>
              </div>
              {isExp && <div style={{marginTop:4,paddingTop:4,borderTop:`1px solid ${G}0a`,fontSize:9,color:"#a09880",lineHeight:1.6}}>
                <div>Base: {p.b}Cr · 2025: {p.pp||"new"}Cr · Efficiency: {p.eff} MSE/Cr · Tier: <span style={{color:p.tier==="ELITE"?G:p.tier==="CORE"?"#b8941e":"#8c7015"}}>{p.tier}</span></div>
                {p.rtm && <div style={{color:"#4a4"}}>★ RTM eligible — let others bid, match price. Budget +20% for counter-bid.</div>}
                {p.note && <div style={{color:"#ff8c00"}}>{p.note}</div>}
                <div style={{display:"flex",gap:6,marginTop:4}}>
                  <button onClick={e=>{e.stopPropagation();setSp(p.id);setTab("record")}} style={{...s.btn(G,`${G}15`),padding:"3px 8px",fontSize:8,border:`1px solid ${G}30`}}>Record sale →</button>
                </div>
              </div>}
            </div>;
          })}
        </div>}

        {/* ═══════════════════════════════════════ */}
        {/* 📝 RECORD SALE                          */}
        {/* ═══════════════════════════════════════ */}
        {tab === "record" && <div>
          <b style={{fontSize:11,color:G,display:"block",marginBottom:6}}>Record a Sale</b>

          {/* Player select */}
          <select value={sp||""} onChange={e => setSp(Number(e.target.value)||null)} style={{...s.sel,marginBottom:6}}>
            <option value="">Select player...</option>
            {lots.slice(1).map(lot => (
              <optgroup key={lot} label={`Lot ${lot}`}>
                {avail.filter(p=>p.l===lot).sort((a,b)=>b.m-a.m).map(p => (
                  <option key={p.id} value={p.id}>
                    {p.n} ({p.id===112?"~750":p.m} MSE){p.o?" 🌐":""}{p.pv==="PPE"?" ★":""}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>

          {/* Selected player card */}
          {selP && <div style={s.card(true)}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
              <div>
                <span style={{fontSize:14,fontWeight:700,color:G}}>{selP.n}</span>
                <span style={{fontSize:9,color:"#706858",marginLeft:6}}>{selP.r} · Lot {selP.l}</span>
                {selP.o ? <span style={s.badge(BG,G)}>OS</span> : <span style={s.badge("#4a4","rgba(60,160,60,.1)")}>IND</span>}
              </div>
              <span style={{fontSize:13,fontWeight:700,color:G}}>{selP.id===112?"~750":selP.m} MSE</span>
            </div>

            {/* PPE advice */}
            {selS && <div style={{display:"flex",gap:10,flexWrap:"wrap",fontSize:10,marginBottom:8,padding:"6px 8px",background:`${G}08`,borderRadius:4}}>
              <span style={{color:"#4a4"}}>PPE max: <b>{selS.mx}Cr</b></span>
              <span style={{color:"#706858"}}>2025: {selP.pp||"new"}Cr</span>
              <span style={{color:"#706858"}}>Base: {selP.b}Cr</span>
              {selS.rtm && <span style={{color:G,fontWeight:700}}>★ RTM eligible!</span>}
              {selP.note && <span style={{color:"#ff8c00"}}>{selP.note}</span>}
            </div>}

            {/* Price + Buyer */}
            <div style={{display:"flex",gap:8,marginBottom:8}}>
              <div style={{flex:1}}>
                <div style={{fontSize:8,color:"#908878",marginBottom:3}}>Sold Price (Cr)</div>
                <input type="number" step="0.05" min="0" value={pr} onChange={e=>setPr(e.target.value)}
                  placeholder="0.00" style={s.inp} />
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:8,color:"#908878",marginBottom:3}}>Buyer Dynasty</div>
                <select value={by} onChange={e=>setBy(e.target.value)} style={s.sel}>
                  <option value="">Select buyer...</option>
                  {ds.map(d => <option key={d.id} value={d.id}>{d.id} ({d.bg}Cr left)</option>)}
                </select>
              </div>
            </div>

            {/* Smart warnings */}
            {by==="PPE" && parseFloat(pr)>0 && selS && parseFloat(pr)>selS.mx && (
              <div style={{fontSize:9,color:"#c44",padding:"5px 8px",background:"rgba(200,60,60,.06)",borderRadius:4,marginBottom:6}}>
                ⚠ Over your max bid of {selS.mx}Cr! You'll have less for remaining {Math.max(0,18-ppeNd.tot-1)} slots.
              </div>
            )}
            {by && by!=="PPE" && selS?.rtm && parseFloat(pr)>0 && (
              <div style={{fontSize:9,color:"#4a4",padding:"5px 8px",background:"rgba(60,160,60,.05)",borderRadius:4,marginBottom:6}}>
                💡 RTM available! Match at {pr}Cr. Counter-bid may push to ~{(parseFloat(pr)*1.2).toFixed(1)}Cr. RTMs left: {ppe.rm}
              </div>
            )}

            {/* Action buttons */}
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              <button
                disabled={!by || !pr || parseFloat(pr) <= 0}
                onClick={() => { if (by && parseFloat(pr)>0) sell(sp, by, parseFloat(pr)); }}
                style={s.btn("dark",G,!by||!pr||parseFloat(pr)<=0)}>
                CONFIRM SALE
              </button>
              <button onClick={() => markUnsold(sp)}
                style={{...s.btn("#c44","rgba(200,60,60,.08)"),border:"1px solid rgba(200,60,60,.2)"}}>
                UNSOLD
              </button>
              {selP.pv==="PPE" && ppe.rm>0 && by && by!=="PPE" && parseFloat(pr)>0 && (
                <button onClick={() => sell(sp, "PPE", parseFloat(pr), true)}
                  style={{...s.btn("#4a4","rgba(60,160,60,.06)"),border:"1px solid rgba(60,160,60,.2)",flex:1}}>
                  RTM FOR PPE ({ppe.rm} left)
                </button>
              )}
            </div>
          </div>}

          {/* Sale log */}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:14,marginBottom:4}}>
            <b style={{fontSize:10,color:G}}>Sale Log ({log.length})</b>
            {log.length > 0 && (
              <button onClick={undo} style={{...s.btn("#c44","rgba(200,60,60,.05)"),padding:"3px 8px",fontSize:8,border:"1px solid rgba(200,60,60,.15)"}}>
                UNDO LAST
              </button>
            )}
          </div>
          {log.length === 0 && <div style={{fontSize:10,color:"#605848",padding:8}}>No sales recorded yet. Start logging as the auction begins.</div>}
          {log.slice(0, 40).map((e, i) => (
            <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"3px 6px",fontSize:9,
              background:i%2===0?"rgba(255,255,255,.012)":"transparent",borderRadius:3,
              color:e.did==="PPE"?G:e.did==="X"?"#504838":"#908878"
            }}>
              <span>{e.x}</span>
              <span style={{color:"#504838"}}>{e.t}</span>
            </div>
          ))}
        </div>}

        {/* ═══════════════════════════════════════ */}
        {/* 🏏 PLAYER POOL                          */}
        {/* ═══════════════════════════════════════ */}
        {tab === "pool" && <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6,gap:8,flexWrap:"wrap"}}>
            <b style={{fontSize:11,color:G}}>Available Pool ({avail.length} of {PLAYERS.length})</b>
            <div style={{display:"flex",gap:2,flexWrap:"wrap"}}>
              {lots.map(l => (
                <button key={l} onClick={() => setLotF(l)} style={{
                  padding:"2px 6px",fontSize:8,borderRadius:3,cursor:"pointer",fontFamily:"inherit",
                  background:lotF===l?G:"transparent",color:lotF===l?BG:"#605848",
                  border:`1px solid ${lotF===l?G:"#333"}`
                }}>{l===0?"All":`L${l}`}</button>
              ))}
            </div>
          </div>
          <input placeholder="Search by name..." value={search} onChange={e=>setSearch(e.target.value)}
            style={{...s.inp, marginBottom:6, fontSize:11, padding:"6px 10px"}} />
          <div style={{fontSize:8,color:"#605848",marginBottom:6}}>
            Showing available (unsold) players. Sold: {sold.size}. Click to record sale.
          </div>

          {(lotF===0?avail.sort((a,b)=>b.m-a.m):avail.filter(p=>p.l===lotF).sort((a,b)=>b.m-a.m))
            .filter(p => !search || p.n.toLowerCase().includes(search.toLowerCase()))
            .slice(0,60).map((p,i) => (
            <div key={p.id} onClick={() => {setSp(p.id);setTab("record")}} style={{
              display:"grid",gridTemplateColumns:"1fr auto auto auto",gap:8,alignItems:"center",
              padding:"4px 8px",borderRadius:3,cursor:"pointer",marginBottom:1,
              background:p.pv==="PPE"?`${G}06`:i%2===0?"rgba(255,255,255,.01)":"transparent",
              borderLeft:p.pv==="PPE"?`2px solid ${G}40`:"2px solid transparent"
            }}>
              <div>
                <span style={{fontSize:10,color:p.pv==="PPE"?G:"#d0ccc0",fontWeight:p.m>=900?700:400}}>{p.n}</span>
                {p.o ? <span style={{...s.badge(BG,G),fontSize:5}}>OS</span> : null}
                {p.pv==="PPE" ? <span style={{...s.badge(G,`${G}15`),fontSize:5}}>EX</span> : null}
                <span style={{fontSize:7,color:"#504838",marginLeft:3}}>{p.r}</span>
              </div>
              <span style={{fontSize:9,color:G}}>L{p.l}</span>
              <span style={{fontSize:10,color:"#a09880"}}>{p.m>0?p.m:"-"}</span>
              <span style={{fontSize:9,color:"#605848"}}>{p.b}Cr</span>
            </div>
          ))}
        </div>}

        {/* ═══════════════════════════════════════ */}
        {/* 👥 TEAM VIEW — SUGGESTIONS FOR ANY TEAM */}
        {/* ═══════════════════════════════════════ */}
        {tab === "teamview" && <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8,gap:8,flexWrap:"wrap"}}>
            <b style={{fontSize:11,color:G}}>Team Analysis</b>
            <select value={viewTeam} onChange={e => setViewTeam(e.target.value)} style={{...s.sel, width:"auto",fontSize:10}}>
              {ds.map(d => <option key={d.id} value={d.id}>{d.id} ({d.bg}Cr)</option>)}
            </select>
          </div>

          {viewD && <div>
            {/* Team stats */}
            <div style={{...s.card(viewTeam==="PPE"),marginBottom:8}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                <span style={{fontSize:14,fontWeight:700,color:DCOL[viewTeam]||G}}>{viewTeam}{viewTeam==="PPE"?" (YOU)":""}</span>
                <span style={{fontSize:14,fontWeight:700,color:G}}>{viewD.bg}Cr</span>
              </div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap",fontSize:9,marginBottom:6}}>
                {[
                  ["Squad",viewNd.tot,25],["Bat",viewNd.bats,5],["Bowl",viewNd.bowls,5],
                  ["WK",viewNd.wks,1],["OS",viewNd.os,8],["RTMs",viewD.rm,"-"]
                ].map(([l,h,n],i) => (
                  <span key={i} style={{padding:"2px 6px",borderRadius:3,
                    background:n==="-"?"rgba(255,255,255,.03)":((l==="OS"?h<=n:h>=n)?"rgba(60,160,60,.08)":"rgba(200,60,60,.08)"),
                    color:n==="-"?"#908878":((l==="OS"?h<=n:h>=n)?"#4a4":"#c44")
                  }}>{l}: {h}{n!=="-"?`/${n}`:""}</span>
                ))}
              </div>
              <div style={{fontSize:9,color:"#706858"}}>
                <b>Retained:</b> {viewD.rt.join(", ")}
              </div>
              {viewD.ps.length > 0 && <div style={{fontSize:9,color:"#706858",marginTop:3}}>
                <b>Bought:</b> {viewD.ps.map(p => `${p.n}(${p.bp}Cr)`).join(", ")}
              </div>}
              <div style={{fontSize:9,color:viewNd.nw>0?"#c44":"#4a4",marginTop:4}}>
                {viewNd.nw > 0 ? `Need ${viewNd.nw} more bowlers` : "Bowling covered ✓"}
                {viewNd.nb > 0 ? ` · Need ${viewNd.nb} more bats` : ""}
                {viewNd.nk > 0 ? ` · Need WK!` : ""}
              </div>
            </div>

            {/* What this team likely targets */}
            <b style={{fontSize:10,color:G,display:"block",marginBottom:4}}>Likely targets for {viewTeam}</b>
            <div style={{fontSize:8,color:"#706858",marginBottom:6}}>Based on squad gaps and budget. Use this to predict rival bids.</div>
            {filtered.slice(0, 15).map((p, i) => (
              <div key={p.id} style={{display:"grid",gridTemplateColumns:"18px 1fr auto auto",gap:5,alignItems:"center",
                padding:"4px 7px",borderRadius:3,marginBottom:1,
                background:i%2===0?"rgba(255,255,255,.01)":"transparent"
              }}>
                <span style={{fontSize:8,color:"#504838"}}>#{i+1}</span>
                <div>
                  <span style={{fontSize:10,color:"#d0ccc0"}}>{p.n}</span>
                  {p.o ? <span style={{...s.badge(BG,G),fontSize:5}}>OS</span> : null}
                  <span style={{fontSize:7,color:"#504838",marginLeft:3}}>{p.r} L{p.l}</span>
                </div>
                <span style={{fontSize:9,color:"#a09880"}}>{p.m>0?p.m:"-"}</span>
                <span style={{fontSize:9,color:DCOL[viewTeam],fontWeight:700}}>≤{p.mx}</span>
              </div>
            ))}
          </div>}
        </div>}

        {/* ═══════════════════════════════════════ */}
        {/* 📊 ALL TEAMS TRACKER                    */}
        {/* ═══════════════════════════════════════ */}
        {tab === "tracker" && <div>
          <b style={{fontSize:11,color:G,display:"block",marginBottom:6}}>Dynasty Tracker</b>
          {[...ds].sort((a,b) => b.bg - a.bg).map(d => {
            const nd = getNeeds(d);
            const isPpe = d.id === "PPE";
            const col = DCOL[d.id] || "#908878";
            return <div key={d.id} style={{...s.card(isPpe),marginBottom:4}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:12,fontWeight:700,color:isPpe?G:col}}>{d.id}{isPpe?" (YOU)":""}</span>
                <span style={{fontSize:12,fontWeight:700,color:G}}>{d.bg}Cr</span>
              </div>
              {/* Budget bar */}
              <div style={{height:4,background:"rgba(255,255,255,.04)",borderRadius:2,margin:"4px 0",overflow:"hidden"}}>
                <div style={{height:"100%",width:`${(d.bg/85)*100}%`,background:isPpe?G:col,borderRadius:2,opacity:.6}} />
              </div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap",fontSize:8,color:"#908878"}}>
                <span>Sq:{nd.tot}</span>
                <span>Bat:{nd.bats}</span>
                <span>Bowl:{nd.bowls}</span>
                <span>WK:{nd.wks}</span>
                <span>OS:{nd.os}/8</span>
                <span>RTM:{d.rm}</span>
                <span>Bought:{d.ps.length}</span>
              </div>
              {d.ps.length > 0 && (
                <div style={{fontSize:8,color:"#605848",marginTop:3,lineHeight:1.5}}>
                  {d.ps.map(p => `${p.n} (${p.bp}Cr)`).join(" · ")}
                </div>
              )}
              {/* Needs warnings */}
              {(nd.nw > 0 || nd.nb > 0 || nd.nk > 0) && (
                <div style={{fontSize:8,color:"#c44",marginTop:2}}>
                  {nd.nw > 0 ? `Need ${nd.nw} bowlers ` : ""}
                  {nd.nb > 0 ? `Need ${nd.nb} bats ` : ""}
                  {nd.nk > 0 ? "Need WK " : ""}
                </div>
              )}
            </div>;
          })}

          {/* Sold summary */}
          <div style={{marginTop:12,...s.card(false)}}>
            <b style={{fontSize:10,color:G}}>Auction Summary</b>
            <div style={{display:"flex",gap:12,marginTop:6,fontSize:10,color:"#908878"}}>
              <span>Sold: {sold.size}</span>
              <span>Remaining: {avail.length}</span>
              <span>Total spent: {Math.round(ds.reduce((s,d) => s + d.ps.reduce((ss,p) => ss + p.bp, 0), 0) * 10) / 10}Cr</span>
            </div>
          </div>
        </div>}

      </div>
    </div>
  );
}
