import { Avatar } from "@heroui/react";

interface ReviewCardI {
  avatarUrl: string;
  name: string;
  email: string;
  country?: string;
}

export default function ReviewCard(props: ReviewCardI) {
  return (
    <div className="py-4 px-6 border border-brand-white-200 bg-brand-white-100 rounded-xl">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div>
            <Avatar size="lg" src={props.avatarUrl} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-brand-black">
              {props.name}
            </h3>
            <p className="text-sm text-brand-grey">{props.email}</p>
          </div>
        </div>

        <div>
          <p className="text-base text-brand-black font-medium">
            {props.country}
          </p>
        </div>
      </div>
    </div>
  );
}
