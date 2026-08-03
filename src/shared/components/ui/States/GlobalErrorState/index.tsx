"use client";

import { BiSolidMessageAltError } from "react-icons/bi";
import ErrorStateBaseText from "./BaseText";
import AppButton from "../../AppButton";

interface ErrorStateProps {
  stateImage?: React.ReactNode;
  stateText?: React.ReactNode;
  stateActions?: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onReload?: any;
}

export default function GlobalErrorState({
  stateImage,
  stateText,
  stateActions,
  onReload,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center min-h-[60vh] justify-center text-center px-4">
      {stateImage ? (
        <div className="animate-float">{stateImage}</div>
      ) : (
        <div className="animate-float text-destructive/80">
          <BiSolidMessageAltError size={64} />
        </div>
      )}

      <div className="flex flex-col items-center justify-center gap-3">
        <div>{stateText ? stateText : <ErrorStateBaseText />}</div>
        <div>
          {stateActions ? (
            stateActions
          ) : (
            <AppButton id="retry" role="button" onClick={onReload}>
              Tentar novamente{" "}
            </AppButton>
          )}
        </div>
      </div>
    </div>
  );
}
