import { Button } from "@heroui/react";
import { RiCameraAiLine } from "react-icons/ri";
import { TbCloudUpload } from "react-icons/tb";

type ProfileImgUploaderT = {
  title: string;
  subText: string;
  isAllowTakeImage: boolean;
};

export default function ProfileImgUploader(props: ProfileImgUploaderT) {
  return (
    <>
      <div className="w-full p-4 border-2 border-brand-black2 rounded-xl flex flex-col md:flex-row md:justify-between md:items-center space-y-4">
        <div className="flex items-center space-x-4 w-full">
          <div className="rounded-full bg-brand-white-200 flex justify-center items-center h-[60px] w-[60px] border border-brand-white-300">
            <RiCameraAiLine className="text-2xl" />
          </div>

          <div className="space-y-1">
            <h5 className="text-sm text-brand-black font-semibold">
              {props.title}
            </h5>
            <p className="text-brand-grey text-xs">{props.subText}</p>
          </div>
        </div>
        <div className="flex justify-between items-center gap-4 w-full">
          <Button
            className="w-full bg-brand-white-100 border border-brand-black2 font-medium text-brand-black"
            variant="faded"
            size="md"
            radius="sm"
            endContent={<TbCloudUpload className="text-xl" />}
          >
            Upload
          </Button>
          {props.isAllowTakeImage && (
            <Button
              className="w-full bg-brand-black text-brand-white-100 font-medium"
              size="md"
              radius="sm"
            >
              Take Image
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
