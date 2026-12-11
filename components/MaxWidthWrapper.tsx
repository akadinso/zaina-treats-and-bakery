import { cn } from "cn";
import React from "react";

const MaxWidthWrapper = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={cn(`max-w-full mx-auto`, className)}>{children}</div>;
};

export default MaxWidthWrapper;
