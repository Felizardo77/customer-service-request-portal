"use client";

import { BiSolidMessageAltError } from "react-icons/bi";
import AppButton from "../../AppButton";
import EmptyStateBaseText from "./BaseText";

interface EmptyStateProps {
  stateImage?: React.ReactNode;
  stateText?: React.ReactNode;
  stateActions?: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onReload?: any;
}

export default function GlobalEmptyState({
  stateImage,
  stateText,
  stateActions,
  onReload,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center min-h-[60vh] justify-center text-center px-4">
      {stateImage ? (
        <div className="animate-float">{stateImage}</div>
      ) : (
        <div className="animate-float">
          <BiSolidMessageAltError />
        </div>
      )}

      <div className="flex flex-col gap-3">
        <div>{stateText ? stateText : <EmptyStateBaseText />}</div>
        <div>
          {stateActions ? (
            stateActions
          ) : (
            <AppButton onClick={onReload}>Tentar novamente</AppButton>
          )}
        </div>
      </div>
    </div>
  );
}
