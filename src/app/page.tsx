import { HomeSections } from "@/components/home-sections";
import { getHomepageData } from "@/lib/storefront";

export default async function HomePage() {
  const data = await getHomepageData();

  return (
    <div className="site-shell">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <HomeSections {...data} />
      </div>
    </div>
  );
}
