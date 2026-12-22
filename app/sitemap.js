const baseUrl = "https://www.tairuaresidentialcare.co.nz";

const routes = [
  { path: "/", priority: 1.0 },
  { path: "/about-us", priority: 0.8 },
  { path: "/rest-home-care", priority: 0.8 },
  { path: "/hospital-care", priority: 0.8 },
  { path: "/moving-in", priority: 0.8 },
  { path: "/contact-us", priority: 0.7 },
];

export default function sitemap() {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
