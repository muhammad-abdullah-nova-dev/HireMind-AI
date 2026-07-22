export default function sitemap() {
  const baseUrl = "https://hiremind-ai.vercel.app"; // Update this with your actual production domain

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    // Add other public pages here if any are created in the future
  ];
}
