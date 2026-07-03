export const counties = [
  "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo-Marakwet", "Embu", "Garissa",
  "Homa Bay", "Isiolo", "Kajiado", "Kakamega", "Kericho", "Kiambu", "Kilifi",
  "Kirinyaga", "Kisii", "Kisumu", "Kitui", "Kwale", "Laikipia", "Lamu",
  "Machakos", "Makueni", "Mandera", "Marsabit", "Meru", "Migori", "Mombasa",
  "Murang'a", "Nairobi", "Nakuru", "Nandi", "Narok", "Nyamira", "Nyandarua",
  "Nyeri", "Samburu", "Siaya", "Taita-Taveta", "Tana River", "Tharaka-Nithi",
  "Trans Nzoia", "Turkana", "Uasin Gishu", "Vihiga", "Wajir", "West Pokot",
];

export type ServiceType =
  | "Clinic"
  | "Youth-friendly centre"
  | "NGO programme"
  | "Pad donation point"
  | "Counseling"
  | "Community programme";

export interface Service {
  id: number;
  name: string;
  type: ServiceType;
  county: string;
  town: string;
  ageGroup: "Teens" | "All ages" | "Women 18+";
  cost: "Free" | "Paid" | "Free & paid";
  desc: string;
  contact: string;
  lat: number;
  lng: number;
}

// Demo directory — representative sample entries modelled on real categories of
// services available in Kenya. In production these would come from a verified,
// regularly-audited database.
export const services: Service[] = [
  { id: 1, name: "Kenyatta National Hospital — Youth Centre", type: "Youth-friendly centre", county: "Nairobi", town: "Upper Hill", ageGroup: "Teens", cost: "Free", desc: "Confidential adolescent reproductive health services, menstrual health consultations and counselling.", contact: "020 272 6300" , lat: -1.3013, lng: 36.8073 },
  { id: 2, name: "Mathare North Health Centre", type: "Clinic", county: "Nairobi", town: "Mathare", ageGroup: "All ages", cost: "Free", desc: "Public health centre with gynaecological referral and free family planning services.", contact: "Visit facility" , lat: -1.2571, lng: 36.8721 },
  { id: 3, name: "Pad Drive Kenya — CBD Collection Point", type: "Pad donation point", county: "Nairobi", town: "CBD", ageGroup: "All ages", cost: "Free", desc: "Monthly pad distribution for students; donations of sealed products accepted weekdays.", contact: "info@ (demo)" , lat: -1.2864, lng: 36.8172 },
  { id: 4, name: "Coast General Teaching & Referral — Gender Desk", type: "Clinic", county: "Mombasa", town: "Mombasa Island", ageGroup: "All ages", cost: "Free & paid", desc: "Gynaecology clinic, GBV recovery centre, adolescent health desk.", contact: "041 231 4204" , lat: -4.0547, lng: 39.6636 },
  { id: 5, name: "Mvita Youth Empowerment Hub", type: "Youth-friendly centre", county: "Mombasa", town: "Mvita", ageGroup: "Teens", cost: "Free", desc: "Peer-led menstrual education circles and free product bank for school girls.", contact: "Visit facility" , lat: -4.0574, lng: 39.6668 },
  { id: 6, name: "JOOTRH Adolescent Clinic", type: "Youth-friendly centre", county: "Kisumu", town: "Kisumu Central", ageGroup: "Teens", cost: "Free", desc: "Adolescent-friendly reproductive health services at Jaramogi Oginga Odinga Teaching & Referral Hospital.", contact: "057 202 0801" , lat: -0.0917, lng: 34.768 },
  { id: 7, name: "Lake Region Cup Project", type: "NGO programme", county: "Kisumu", town: "Nyalenda", ageGroup: "Teens", cost: "Free", desc: "Menstrual cup distribution and training in schools, modelled on successful lake-region cup programmes.", contact: "Via school heads" , lat: -0.1168, lng: 34.7591 },
  { id: 8, name: "Nakuru PGH — Reproductive Health Unit", type: "Clinic", county: "Nakuru", town: "Nakuru Town", ageGroup: "All ages", cost: "Free & paid", desc: "Full gynaecology unit; endometriosis and heavy-bleeding referrals accepted.", contact: "051 221 5580" , lat: -0.2802, lng: 36.0663 },
  { id: 9, name: "Rift Valley Dada Circles", type: "Community programme", county: "Nakuru", town: "Naivasha", ageGroup: "Teens", cost: "Free", desc: "Weekly girls' mentorship circles covering menstrual health, confidence and staying in school.", contact: "Via chief's office (demo)" , lat: -0.7172, lng: 36.431 },
  { id: 10, name: "Eldoret Youth Wellness Centre", type: "Youth-friendly centre", county: "Uasin Gishu", town: "Eldoret", ageGroup: "Teens", cost: "Free", desc: "Confidential adolescent services including menstrual pain assessment and counselling.", contact: "Visit facility" , lat: 0.5143, lng: 35.2698 },
  { id: 11, name: "Kakamega County Referral — Gender Unit", type: "Clinic", county: "Kakamega", town: "Kakamega", ageGroup: "All ages", cost: "Free", desc: "County referral hospital with gender-based violence recovery and gynaecology services.", contact: "056 30050" , lat: 0.2842, lng: 34.7523 },
  { id: 12, name: "Western Reusable Pads Collective", type: "NGO programme", county: "Kakamega", town: "Mumias", ageGroup: "All ages", cost: "Free & paid", desc: "Trains women's groups to sew and sell reusable pads; free starter kits for schoolgirls.", contact: "Market days (demo)" , lat: 0.335, lng: 34.487 },
  { id: 13, name: "Garissa Girls' Support Network", type: "Community programme", county: "Garissa", town: "Garissa", ageGroup: "Teens", cost: "Free", desc: "Community health volunteers delivering menstrual education and dignity kits in arid-region schools.", contact: "Via CHVs" , lat: -0.4536, lng: 39.6461 },
  { id: 14, name: "Meru Teaching & Referral — Gynaecology", type: "Clinic", county: "Meru", town: "Meru", ageGroup: "Women 18+", cost: "Free & paid", desc: "Specialist clinics including PCOS and fertility support.", contact: "064 31 200" , lat: 0.0463, lng: 37.6559 },
  { id: 15, name: "Kilifi Binti Salama Programme", type: "NGO programme", county: "Kilifi", town: "Kilifi", ageGroup: "Teens", cost: "Free", desc: "School-based menstrual health education plus counselling referral pathway for coastal communities.", contact: "Via school heads" , lat: -3.6305, lng: 39.8499 },
  { id: 16, name: "Machakos Level 5 — Youth Desk", type: "Youth-friendly centre", county: "Machakos", town: "Machakos", ageGroup: "Teens", cost: "Free", desc: "Adolescent health desk with menstrual health consultations every weekday.", contact: "044 21620" , lat: -1.5177, lng: 37.2634 },
  { id: 17, name: "Turkana Dignity Kits Initiative", type: "Pad donation point", county: "Turkana", town: "Lodwar", ageGroup: "All ages", cost: "Free", desc: "Dignity kit distribution (pads, underwear, soap) through community health units.", contact: "Via CHVs" , lat: 3.1191, lng: 35.5973 },
  { id: 18, name: "Nyeri Counselling & Wellness Centre", type: "Counseling", county: "Nyeri", town: "Nyeri", ageGroup: "All ages", cost: "Free & paid", desc: "Counselling for adolescents and women, including menstrual-related anxiety and PMDD support.", contact: "Book by phone (demo)" , lat: -0.4169, lng: 36.951 },
  { id: 19, name: "Kisii Soko Safi Women's Health Point", type: "Community programme", county: "Kisii", town: "Kisii", ageGroup: "Women 18+", cost: "Free", desc: "Market-based women's health information point with monthly nurse visits.", contact: "Market committee" , lat: -0.6773, lng: 34.7796 },
  { id: 20, name: "Bungoma School Health Outreach", type: "NGO programme", county: "Bungoma", town: "Bungoma", ageGroup: "Teens", cost: "Free", desc: "Mobile team delivering puberty education for girls AND boys across primary schools.", contact: "Via sub-county education office" , lat: 0.5635, lng: 34.5606 },
];

export const emergencyContacts = [
  { name: "National Emergency", number: "999 / 112", desc: "Police, ambulance, fire — free from any line" },
  { name: "GBV Toll-Free Hotline (Healthcare Assistance Kenya)", number: "1195", desc: "Gender-based violence support, 24/7, free and confidential" },
  { name: "Childline Kenya", number: "116", desc: "Free 24/7 helpline for anyone under 18" },
  { name: "Kenya Red Cross Counselling", number: "1199", desc: "Free psychological support line" },
  { name: "One2One Youth Hotline (LVCT Health)", number: "1190", desc: "Free youth sexual & reproductive health information" },
  { name: "St John Ambulance Kenya", number: "0721 225 285", desc: "Ambulance services" },
];
