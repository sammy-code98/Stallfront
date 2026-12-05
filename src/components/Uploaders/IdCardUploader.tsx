import { Button } from "@heroui/react";
import { TbCloudUpload } from "react-icons/tb";

type IdCardUploaderT = {
  title: string;
  subText: string;
};
export default function IdCardUploader(props: IdCardUploaderT) {
  return (
    <div className="w-full p-4 border-2 border-brand-black2 rounded-xl flex flex-col justify-center items-center space-y-6">
      <div className="rounded-full bg-brand-black2 flex justify-center items-center h-[60px] w-[60px] border border-brand-white-300">
        <TbCloudUpload className="text-2xl text-brand-grey" />
      </div>

      <div className="space-y-1">
        <h5 className="text-brand-black font-medium text-base text-center">
          {props.title}
        </h5>
        <p className="text-sm text-brand-grey text-center max-w-xs">
          {props.subText}
        </p>
      </div>

      <div>
        <Button
          className="w-full bg-brand-white-100 border border-brand-black2 font-medium text-brand-black"
          variant="faded"
          size="md"
          radius="sm"
        >
          Choose a file
        </Button>
      </div>
    </div>
  );
}
