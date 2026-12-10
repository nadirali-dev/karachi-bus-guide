// ALL BUS DATA LIVES HERE. To add a bus, copy one bus(...) line and edit it.
export const HOURS = "7:00 AM to 10:00 PM";

const bus = (name, stops, extra = {}) => {
  const list = stops.split(", ");
  return {
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name,
    stops: list,
    from: list[0],
    to: list[list.length - 1],
    running: true,
    ...extra,
  };
};
const off = (name) => ({ id: name.toLowerCase(), name, running: false, stops: [] });

const PBS_FARE = "Rs 80 up to 15 km, Rs 120 above 15 km";

const pbs = [
  bus("R1", "Khokhrapar, Saudabad, RCD Ground, Kalaboard, Malir Halt, Colony Gate, Nata Khan Bridge, Drigh Road Station, PAF Base Faisal, Lal Kothi, Karsaz, Nursery, FTC, Regent Plaza, Metropole, Fawara Chowk, Arts Council, Shaheen Complex, I.I. Chundrigar, Tower, Fisheries, Dockyard", { pink: true }),
  bus("R2", "Power House, UP Mor, Nagan Chowrangi, Shafiq Mor, Sohrab Goth, Gulshan Chowrangi, NIPA, Johar Mor, COD, Drigh Road Station, Colony Gate, Shah Faisal Colony, Singer Chowrangi, Khaddi Stop, Indus Hospital", { pink: true }),
  bus("R3", "Power House, UP Mor, Nagan Chowrangi, Sakhi Hasan, Five Star Chowrangi, KDA Chowrangi, Board Office, Nazimabad Eidgah Ground, Liaquatabad 10 Number, Essa Nagri, Civic Centre, National Stadium, Karsaz, Nursery, FTC, Korangi Road, KPT Interchange, Brookes Chowrangi, Korangi Crossing, Nasir Jump", { pink: true }),
  bus("R4", "Power House, UP Mor, Nagan Chowrangi, Shafiq Mor, Sohrab Goth, Water Pump, Ayesha Manzil, Karimabad, Liaquatabad 10, Lalukhet, Teen Hatti, Jehangir Road, Numaish, Mobile Market, Urdu Bazar, Civil Hospital, City Court, Light House, Bolton Market, Tower, Keamari"),
  off("R5"), off("R6"), off("R7"),
  bus("R8", "Yousuf Goth, Naval Colony, Baldia, Sher Shah, Gulbai, Agra Taj Colony, Daryabad, Jinnah Bridge, Tower"),
  bus("R9", "Gulshan-e-Hadeed, Salahuddin Ayubi Road, Allah Wali Chowrangi, National Highway 5, Steel Mill Mor, Port Qasim Mor, Razzakabad, Abdullah Goth, Chowkundi Mor, FAST University, Bhains Colony Mor, Manzil Pump, Quaidabad, Murghi Khana, Prince Aly Boys School, Nadra Center Malir, Malir Session Court, Malir 15, Kalaboard, Malir Halt, Colony Gate, Nata Khan Bridge, Drigh Road Station, PAF Base Faisal, Lal Kothi, Karsaz, Nursery, FTC, Regent Plaza, Metropole, Fawara Chowk, Arts Council, Shaheen Complex, I.I. Chundrigar, Tower", { pink: true, doubleDecker: true }),
  bus("R10", "Numaish Chowrangi, Mobile Market, Metropole, Frere Hall, Teen Talwar, Do Talwar, Abdullah Shah Ghazi, Dolmen Mall, Clock Tower DHA, 26th Street, Masjid-e-Ayesha, Rahat Park, KPT Interchange, Korangi Crossing, CBM University, PARCO, Ibrahim Hyderi", { pink: true }),
  bus("R11", "Miran Nakka, Gulistan Colony, Bihar Colony, Agra Taj, Daryabad, Jinnah Bridge, M.T. Khan Road, PIDC, Submarine Chowk, Bahria Complex 3, Khadda Market, Abdullah Shah Ghazi, Bilawal Chowrangi, Ziauddin Hospital, Shireen Jinnah Colony"),
  bus("R12", "Naddi Kinara, Khokhrapar, Saudabad Chowrangi, RCD Ground, Kalaboard, Malir 15, Malir Mandir, Malir Session Court, Murghi Khana, Quaidabad, Dawood Chowrangi, Babar Market, Landhi Road, Nasir Jump, Indus Hospital, Korangi Crossing, Qayyumabad, Defence Mor, National Medical Center, Gora Qabristan, FTC, Jutt Land, Lines Area, Army Public School, Lucky Star Saddar"),
  bus("R13", "Hawksbay, Mauripur, Gulbai, Agra Taj, Daryabad, Jinnah Bridge, Tower"),
];

const ev = [
  bus("EV1", "CMH Malir Cantt, Tank Chowk, Model Colony Mor, Jinnah Avenue, Airport, Colony Gate, Nata Khan Bridge, Drigh Road Station, PAF Base Faisal, Lal Kothi, Karsaz, Nursery, FTC, Korangi Road, DHA Phase 1, Masjid-e-Ayesha, Clock Tower DHA, Dolmen Mall Clifton"),
  bus("EV2", "Bahria Town, Dumba Goth, Toll Plaza, Baqai University, Malir Cantt Gate 5, Malir Cantt Gate 6, Tank Chowk, Model Mor, Jinnah Avenue, Malir Halt"),
  bus("EV3", "Malir Cantt Check Post 5, Rim Jhim Tower, Safoora Chowrangi, Mausamiyat Chowrangi, Kamran Chowrangi, Darul Sehat Hospital, Johar Chowrangi, Johar Mor, Millennium Mall, Dalmia Road, Bahria University, National Stadium, Aga Khan Hospital, Liaquat National Hospital, PIB Colony, Jail Chowrangi, Dawood Engineering University, Islamia College, People Secretariat Chowrangi, Numaish"),
  bus("EV4", "Bahria Town, Dumba Goth, M9 Toll Plaza, Jamali Pull, New Sabzi Mandi, Al Asif, Sohrab Goth, Water Pump, Ayesha Manzil"),
  bus("EV5", "DHA City, Bahria Town, Dumba Goth, M9 Toll Plaza, Jamali Pull, New Sabzi Mandi, Al Asif, Sohrab Goth"),
];

const green = [bus("Green Line", "Abdullah Chowk, Surjani KDA, Karimi Chowrangi, 4K Chowrangi, 2 Mint Chowrangi, Aisha Complex, Power House, UP Mor, Erum Shopping, Sakhi Hasan Chowrangi, Five Star Chowrangi, Hyderi Market, KDA Chowrangi, Board Office, Nazimabad No. 7, Nazimabad No. 6, Annu Bhai Park, Model Park, Nazimabad No. 1, Lasbela, Guru Mandir, Numaish")];
const orange = [bus("Orange Line", "Nadra Center, Police Station, Abdullah College, Board Office")];

const local = [
  bus("W-11", "New Karachi Allahwala Masjid, Sindhi Hotel, Godhra Camp, F.B. Area, Karimabad, Liaquatabad, Bunder Road, Light House, Taj Hotel, Bolton Market, Tower, Nagina Cinema, Keamari"),
  bus("Ilyas Coach", "Ittehad Town, Saeedabad Sector 4, Dabba Mor, Hub River Road, Shershah, Gulbai, Khoja Jamat Khana, Qamar House, Shaheen Complex, PIDC House, Cantt, Post Office, Khaliq-uz-Zaman Road, Punjab Colony, Sunset Boulevard, Akhter Colony, Qayyumabad, Korangi Crossing, Bhitai Colony, Korangi No. 1, Korangi No. 6, Landhi No. 6"),
  bus("Sheraz Coach", "Picadilly, Cinema Chowk, Malir Cantt, Safoora Goth, University Road, Safari Park, NIPA, Urdu Science College, Hasan Square, Sabzi Mandi, Jail Road, Mazar-e-Quaid, Old Numaish, Bunder Road, Plaza, Jama Cloth, Denso Hall, Bolton Market, Tower, Jamat Khana, G. Allana Road, Gulbai, Hawksbay"),
  bus("New Afridi Coach", "Bhains Colony, PMTF Quaidabad, Mansehra Colony, Murtaza Chowrangi, Godown Chowrangi, Qayyumabad, Defence Mor, Punjab Chowrangi, Saudi Embassy, Abdullah Shah Ghazi, Shirin Jinnah Colony, Mason Road, Keamari, Post Office, Tower, Agra Taj Colony, Gulbai, Shershah, SITE Police Station, Habib Chowrangi, Metroville, Mominabad, Faqir Colony, Gulshan-e-Ghazi"),
  bus("Marwat Coach", "Bhains Colony, Labour Square, PMTF Colony, SESSI Hospital, Landhi Industrial Area, Dawood Chowrangi, Quaidabad, Malir No. 15, Star Gate, Shahrah-e-Faisal, Nursery, Shahrah-e-Quaideen, Mazar-e-Quaid, M.A. Jinnah Road, Tower, Gulbai, Shershah, Moach Goth, Naval Colony"),
  bus("Imran Coach", "Model Colony, Malir Halt, Shahrah-e-Faisal, Shahrah-e-Quaideen, Mazar-e-Quaid, M.A. Jinnah Road, Tower, Crown Cinema, Gulbai, Naval Colony, Madni Goth, Mauripur"),
  bus("N-4", "Islam Nagar, Faqir Colony, Mominabad, Metroville, Frontier Colony, Bhawani Challi, SITE Police Station, Ghani Chowrangi, Shershah, Gulbai, Mauripur, Tower, Keamari, Masan Road, Shirin Jinnah Colony, Shahrah-e-Ghalib Chowrangi, Shahrah-e-Firdousi, Abdullah Shah Ghazi, Khayaban-e-Shamsheer, Saudi Embassy, Khaliquzzaman Road, Punjab Colony, Sunset Boulevard, Korangi Road"),
  bus("N-5", "Naval Colony, Fareed Colony, Urdu Chowk, Orangi No. 10, Orangi No. 5, Metro, Banaras, Habib Bank, Shershah, Gulbai, Mauripur, Tower, M.T. Khan Road, PIDC, Cantt Station, Jinnah Hospital, Kala Pul, Defence Society, Akhter Colony, Qayyumabad Chowk, Biscuit Factory, Chamra Chowrangi"),
  bus("Khan Coach", "Maymarabad, Khuwaja Ajmer Nagri, Disco Mor, UP Mor, Nagan Chowrangi, Sakhi Hasan, Water Pump, Hyderi, Board Office, Nazimabad Petrol Pump, Liaquatabad No. 10, Hasan Square, Sabzi Mandi, Jail Road, Jamshed Road, Mazar-e-Quaid, M.A. Jinnah Road, Tower"),
  bus("G-7", "Mohajir Camp, Gulshan-e-Ghazi, Nai Abadi, Mohajir Camp No. 7, Mohajir Camp No. 8, Shershah, Gulbai, Agra Taj, Tower, Bolton Market, Jama Cloth Market, M.A. Jinnah Road, Numaish, Khudadad Colony, Society Graveyard, Tariq Road, Bahadurabad, New Town, Sabzi Mandi, Gulshan-e-Iqbal, University, Safoora Goth"),
  bus("A-3", "New Sabzi Mandi, Maskan, Gulshan Thana, Gulshan Chowrangi, NIPA, University Road, Hasan Square, Gharibabad, Liaquatabad No. 10, Nazimabad No. 3, Nazimabad No. 4, Petrol Pump, Nazimabad No. 1, Nazimabad No. 2, Habib Bank, Maripur, Scout Colony, Gulshan-e-Maymar, Sohrab Goth, Asif Square, New Sabzi Mandi"),
];

export const categories = [
  { id: "pbs", title: "People's Bus", sub: "Red buses, R1 to R13", icon: "🚌", color: "#D62839", fare: PBS_FARE, routes: pbs },
  { id: "pink", title: "Pink Bus", sub: "Only for women", icon: "🌸", color: "#E0378A", fare: PBS_FARE, routes: pbs.filter((r) => r.pink) },
  { id: "ev", title: "Electric Bus", sub: "EV1 to EV5", icon: "⚡", color: "#0E8F9B", fare: PBS_FARE, routes: ev },
  { id: "green", title: "Green Line", sub: "North Karachi to Numaish", icon: "🟢", color: "#2E9E4F", fare: "Rs 55 per ticket", routes: green },
  { id: "orange", title: "Orange Line", sub: "Orangi Town to Board Office", icon: "🟠", color: "#EE7F12", fare: "Rs 25 per ticket", routes: orange },
  { id: "local", title: "Local Buses", sub: "Minibuses and coaches", icon: "🚐", color: "#2B4C9B", fare: "Ask the conductor", routes: local },
];
