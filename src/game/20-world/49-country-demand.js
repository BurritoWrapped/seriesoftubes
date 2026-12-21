/* Demand per person by country. A city's P is written as the game always had it, about 60G per million people
   (New York 1200 for 19 million, Tokyo 1400 for 37 million). Real use per person differs a lot: an American pulls
   about 300 GB a month over fixed and mobile, a German 185, a Nigerian under 20. So P is multiplied once, at load
   (50-cities.js), by how much more than the game's level the country really uses, anchored on the US at about 150G
   per million. Only up: countries that use less keep today's numbers. Rounded to quarters.
   Factor = 150G/M x (country's GB per person / the US's) / the game's G per million in its biggest cities.
   Sources: ITU end-user fixed and mobile traffic (2024-2025) over World Bank population; US fixed from OpenVault
   (2025, 684 GB a household) with CTIA mobile; Ofcom Connected Nations 2025 (UK); city sizes UN WUP 2018.
   Saudi Arabia and the UAE count 5G home routers as mobile, which is real traffic all the same.
   Map sizes and anything about how many people live somewhere use cPop(): P divided back to people. */
const CC_DEM={
 AD:2.25,AE:1.5,CA:1.25,CL:1.75,GB:1.25,IL:1.25,JP:2,KR:3.75,LI:1.5,LV:1.25,
 MC:1.5,MX:1.5,OM:1.5,PE:1.25,SA:2.25,TW:1.5,US:2.5,
};
const ccDem=cc=>CC_DEM[cc]||1,cPop=C=>(C.P||0)/ccDem(C.cc);
