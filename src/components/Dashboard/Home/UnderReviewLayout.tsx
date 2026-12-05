import Banner from "@/components/InfoBanner/Banner";
import {
  resources,
  reviewActions,
  type Resource,
} from "@/components/data/dashboard";
import { ResourceCard } from "@/components/Cards/ResourceCard";

export default function UnderReviewLayout({
  // handleApprove,
  onResourceClick,
}: {
  handleApprove: () => void;
  onResourceClick: (title: string) => void;
}) {
  return (
    <div className="p-2 space-y-6">
      <Banner
        variant="red"
        title="Your Store Is Under Review"
        description="We're currently reviewing your store details. You'll be notified once your store is approved and ready to start receiving orders."
        actions={reviewActions}
        timeEstimate="Store reviews typically take 1-2 business days."
      />

      {/* <div className="p-4">
        <button
          onClick={handleApprove}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Simulate Store Approval (Test Button)
        </button>
      </div> */}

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
