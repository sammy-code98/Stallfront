import Banner from "@/components/InfoBanner/Banner";
import {
  resources,
  reviewActions,
  type Resource,
} from "@/components/data/dashboard";
import { ResourceCard } from "@/components/Cards/ResourceCard";

export default function UnderReviewLayout({
  onResourceClick,
}: {
  onResourceClick: (title: string) => void;
}) {
  return (
    <div className="p-2 space-y-6">
      <Banner
        variant="red"
        title="Your store is under review"
        description="We're checking your details. Once your store is approved you can add products and start taking orders."
        actions={reviewActions}
        timeEstimate="In this demo, approval takes about 30 seconds. This page updates by itself."
      />

      <div className="bg-brand-white-400 p-4 rounded-xl my-4">
        <h2 className="text-sm lg:text-xl font-semibold text-gray-900 mb-4">
          Helpful reading while you wait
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
