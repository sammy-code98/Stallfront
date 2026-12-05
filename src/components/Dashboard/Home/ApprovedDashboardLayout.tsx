import Banner from "@/components/InfoBanner/Banner";
import { NextStepSection } from "@/components/Cards/ProductCard";
import { resources, type Resource } from "@/components/data/dashboard";
import { ResourceCard } from "@/components/Cards/ResourceCard";

export default function ApprovedDashboardLayout({
  onResourceClick,
}: {
  onResourceClick: (title: string) => void;
}) {
  return (
    <div className="p-2 space-y-6">
      <Banner
        variant="blue"
        title="Congratulations! Your Store Is Live"
        description="Your store has been approved and is now visible to buyers."
      />

      <NextStepSection />
      <div className="bg-brand-white-400 p-4 rounded-xl my-4">
        <h2 className="text-sm lg:text-xl font-semibold text-gray-900 mb-4">
          Helpful Resources While You Wait
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource: Resource, index: number) => (
            <ResourceCard
              key={index}
              title={resource.title}
              description={resource.description}
              onClick={() => onResourceClick(resource.title)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
