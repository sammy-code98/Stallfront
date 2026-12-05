import { TbCloudUpload } from "react-icons/tb";

export default function DocUploader() {
  return (
    <div className="w-full py-6 px-4 border-2 border-brand-black2 rounded-xl flex flex-col justify-center items-center space-y-4">
      <div className="rounded-full bg-brand-white-200 flex justify-center items-center h-[60px] w-[60px] border border-brand-white-300">
        <TbCloudUpload className="text-2xl" />
      </div>
      <div className="space-y-2 flex flex-col justify-center items-center">
        <p className="text-base text-brand-grey">
          <span className="cursor-pointer text-brand-black font-semibold">
            Click to upload
          </span>{" "}
          or drag and drop
        </p>
        <p className="text-sm text-brand-grey">PDF or PNG (max. 5MB)</p>
      </div>
    </div>
  );
}
