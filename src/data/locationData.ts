export interface LocationPage {
  slug: string;
  name: string;
  country: string;
  region: string;
  description: string;
}

const loc = (slug: string, name: string, country: string, region: string): LocationPage => ({
  slug, name, country, region,
  description: `SEO Masala provides expert SEO services in ${name}. Our ${name} SEO team helps local businesses dominate search rankings, drive organic traffic, and generate qualified leads in the ${name} market.`,
});

export const locations: LocationPage[] = [
  // 🇮🇳 India
  loc("mumbai", "Mumbai", "India", "Asia"),
  loc("navi-mumbai", "Navi Mumbai", "India", "Asia"),
  loc("thane", "Thane", "India", "Asia"),
  loc("delhi", "Delhi", "India", "Asia"),
  loc("south-delhi", "South Delhi", "India", "Asia"),
  loc("delhi-ncr", "Delhi NCR", "India", "Asia"),
  loc("noida", "Noida", "India", "Asia"),
  loc("gurgaon", "Gurgaon", "India", "Asia"),
  loc("faridabad", "Faridabad", "India", "Asia"),
  loc("bangalore", "Bangalore", "India", "Asia"),
  loc("chennai", "Chennai", "India", "Asia"),
  loc("hyderabad", "Hyderabad", "India", "Asia"),
  loc("kolkata", "Kolkata", "India", "Asia"),
  loc("pune", "Pune", "India", "Asia"),
  loc("ahmedabad", "Ahmedabad", "India", "Asia"),
  loc("vadodara", "Vadodara", "India", "Asia"),
  loc("jaipur", "Jaipur", "India", "Asia"),
  loc("lucknow", "Lucknow", "India", "Asia"),
  loc("calicut", "Calicut", "India", "Asia"),
  loc("kochi", "Kochi", "India", "Asia"),
  loc("trivandrum", "Trivandrum", "India", "Asia"),
  loc("coimbatore", "Coimbatore", "India", "Asia"),
  loc("kerala", "Kerala", "India", "Asia"),
  // 🇦🇪 UAE
  loc("dubai", "Dubai", "UAE", "Middle East"),
  loc("abu-dhabi", "Abu Dhabi", "UAE", "Middle East"),
  loc("uae", "UAE", "UAE", "Middle East"),
  // 🇬🇧 United Kingdom
  loc("london", "London", "United Kingdom", "Europe"),
  loc("birmingham", "Birmingham", "United Kingdom", "Europe"),
  loc("manchester", "Manchester", "United Kingdom", "Europe"),
  loc("leeds", "Leeds", "United Kingdom", "Europe"),
  loc("sheffield", "Sheffield", "United Kingdom", "Europe"),
  loc("bristol", "Bristol", "United Kingdom", "Europe"),
  loc("brighton", "Brighton", "United Kingdom", "Europe"),
  loc("oxford", "Oxford", "United Kingdom", "Europe"),
  loc("glasgow", "Glasgow", "United Kingdom", "Europe"),
  loc("dublin", "Dublin", "United Kingdom", "Europe"),
  loc("southampton", "Southampton", "United Kingdom", "Europe"),
  loc("derby", "Derby", "United Kingdom", "Europe"),
  loc("surrey", "Surrey", "United Kingdom", "Europe"),
  loc("hampshire", "Hampshire", "United Kingdom", "Europe"),
  loc("uk", "UK", "United Kingdom", "Europe"),
  // 🇺🇸 United States
  loc("new-york", "New York", "United States", "North America"),
  loc("los-angeles", "Los Angeles", "United States", "North America"),
  loc("san-francisco", "San Francisco", "United States", "North America"),
  loc("san-jose", "San Jose", "United States", "North America"),
  loc("chicago", "Chicago", "United States", "North America"),
  loc("austin", "Austin", "United States", "North America"),
  loc("denver", "Denver", "United States", "North America"),
  loc("dallas", "Dallas", "United States", "North America"),
  loc("boston", "Boston", "United States", "North America"),
  loc("houston", "Houston", "United States", "North America"),
  loc("atlanta", "Atlanta", "United States", "North America"),
  loc("richmond", "Richmond", "United States", "North America"),
  loc("california", "California", "United States", "North America"),
  loc("florida", "Florida", "United States", "North America"),
  loc("texas", "Texas", "United States", "North America"),
  loc("us", "US", "United States", "North America"),
  // 🇨🇦 Canada
  loc("toronto", "Toronto", "Canada", "North America"),
  loc("vancouver", "Vancouver", "Canada", "North America"),
  loc("canada", "Canada", "Canada", "North America"),
  // 🇦🇺 Australia
  loc("melbourne", "Melbourne", "Australia", "Oceania"),
  loc("sydney", "Sydney", "Australia", "Oceania"),
  loc("brisbane", "Brisbane", "Australia", "Oceania"),
  loc("perth", "Perth", "Australia", "Oceania"),
  loc("adelaide", "Adelaide", "Australia", "Oceania"),
  loc("canberra", "Canberra", "Australia", "Oceania"),
  loc("gold-coast", "Gold Coast", "Australia", "Oceania"),
  loc("australia", "Australia", "Australia", "Oceania"),
  // 🇳🇿 New Zealand
  loc("auckland", "Auckland", "New Zealand", "Oceania"),
  loc("new-zealand", "New Zealand", "New Zealand", "Oceania"),
  // 🇸🇬 Singapore
  loc("singapore", "Singapore", "Singapore", "Asia"),
  // 🇭🇰 Hong Kong
  loc("hong-kong", "Hong Kong", "Hong Kong", "Asia"),
  // 🇲🇾 Malaysia
  loc("malaysia", "Malaysia", "Malaysia", "Asia"),
  // Other regions from first column
  loc("asia", "Asia", "Asia", "Asia"),
  loc("india", "India", "India", "Asia"),
  loc("bangladesh", "Bangladesh", "Bangladesh", "Asia"),
  loc("china", "China", "China", "Asia"),
  loc("egypt", "Egypt", "Egypt", "Africa"),
  loc("lagos", "Lagos", "Nigeria", "Africa"),
];

// Group locations by country for navigation
export const locationsByCountry: Record<string, LocationPage[]> = {};
locations.forEach((loc) => {
  if (!locationsByCountry[loc.country]) locationsByCountry[loc.country] = [];
  locationsByCountry[loc.country].push(loc);
});
